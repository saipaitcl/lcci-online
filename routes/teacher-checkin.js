// Teacher / staff QR check-in: a rotating QR on the front-desk screen; the first scan of a visit = in, the next = out.
const QRCode = require('qrcode');

module.exports = function (app, { db, crypto, needLogin, needStaff, needRole, TZ }) {
  const WINDOW_MS = 30 * 1000;       // QR changes every 30 s (a photo of it stops working)
  const MIN_STAY_MS = 2 * 60 * 1000; // a second scan within 2 min is a double scan, not a check-out
  const ON_TIME_MIN = 5;             // same grace as the class KPI
  const SCREEN = ['admin', 'manager', 'academic', 'frontdesk'];   // may open the QR screen and fix records
  const SECRET = 'teacher-checkin:' + (process.env.SESSION_SECRET || 'dev');

  const win = () => Math.floor(Date.now() / WINDOW_MS);
  const token = (w) => crypto.createHmac('sha256', SECRET).update(String(w)).digest('hex').slice(0, 12);
  const hhmm = (d) => new Date(d).toLocaleTimeString('en-GB', { timeZone: TZ, hour: '2-digit', minute: '2-digit', hour12: true });
  const durText = (ms) => { const m = Math.max(0, Math.round(ms / 60000)); const h = Math.floor(m / 60); return (h ? h + ' နာရီ ' : '') + (m % 60) + ' မိနစ်'; };
  const LOCAL = (col) => `(${col} AT TIME ZONE '${TZ}')`;
  const flash = (req, type, msg) => { req.session.flash = { [type]: msg }; };
  const takeFlash = (req) => { const f = req.session.flash; delete req.session.flash; return f; };
  function baseUrl(req) { return `${req.protocol}://${req.get('host')}`; }

  // Earliest class today for this teacher (for "late")
  async function firstClassToday(userId) {
    return (await db.query(
      `SELECT MIN(s.starts_at) AS t FROM class_sessions s JOIN batches b ON b.id = s.batch_id
        WHERE (s.teacher_id = $1 OR b.teacher_id = $1) AND ${LOCAL('s.starts_at')}::date = ${LOCAL('now()')}::date`, [userId])).rows[0].t;
  }

  async function todayList() {
    return (await db.query(
      `SELECT c.id, c.in_at, c.out_at, c.in_method, u.name, u.role FROM staff_checkins c JOIN users u ON u.id = c.user_id
        WHERE ${LOCAL('c.in_at')}::date = ${LOCAL('now()')}::date ORDER BY c.in_at`)).rows;
  }

  async function qrSvg(req) {
    const w = win();
    return QRCode.toString(`${baseUrl(req)}/t/${w}.${token(w)}`, { type: 'svg', margin: 1, errorCorrectionLevel: 'M', color: { dark: '#0E2340', light: '#FFFFFF' } });
  }

  // ---------- front-desk screen ----------
  app.get('/staff/teacher-qr', needLogin, needRole(...SCREEN), async (req, res, next) => {
    try { res.render('staff/teacher-qr', { svg: await qrSvg(req), list: await todayList(), active: 'checkins' }); } catch (e) { next(e); }
  });
  app.get('/staff/teacher-qr.json', needLogin, needRole(...SCREEN), async (req, res, next) => {
    try {
      const list = await todayList();
      res.json({ svg: await qrSvg(req), people: list.map((r) => ({ name: r.name, in: hhmm(r.in_at), out: r.out_at ? hhmm(r.out_at) : '' })) });
    } catch (e) { next(e); }
  });

  // ---------- in-app scanner (camera inside the website) ----------
  app.get('/scan', needLogin, async (req, res, next) => {
    try {
      const u = req.session.user;
      const today = u.role === 'student' ? [] : await app.locals.staffCheckinToday(u.id);
      res.render('scan', { today, active: 'scan' });
    } catch (e) { next(e); }
  });

  // ---------- teacher scans ----------
  app.get('/t/:code', needLogin, async (req, res, next) => {
    try {
      const u = req.session.user;
      const show = (ok, title, text) => res.status(ok ? 200 : 400).render('checkin', { ok, title, text, s: null, active: 'home' });
      const m = /^(\d+)\.([a-f0-9]{12})$/.exec(req.params.code);
      if (!m) return show(false, 'QR မမှန်ပါ', 'Front Desk screen ပေါ်က QR ကို ပြန် scan ပါ။');
      if (u.role === 'student') return show(false, 'ဆရာ/ဝန်ထမ်း အကောင့်နဲ့ scan ပါ', 'ဒီ QR က ဆရာများ ရုံးတက်/ဆင်း မှတ်ရန်ပါ။ ကျောင်းသား check-in က အတန်းထဲက QR ပါ။');
      const w = Number(m[1]); const now = win();
      if ((w !== now && w !== now - 1) || m[2] !== token(w)) {
        return show(false, 'QR သက်တမ်း ကုန်သွားပါပြီ', 'QR က စက္ကန့် ၃၀ တိုင်း ပြောင်းပါတယ်။ Screen ပေါ်က QR အသစ်ကို ပြန် scan ပါ။');
      }
      const open = (await db.query(
        `SELECT id, in_at FROM staff_checkins WHERE user_id = $1 AND out_at IS NULL
            AND ${LOCAL('in_at')}::date = ${LOCAL('now()')}::date ORDER BY in_at DESC LIMIT 1`, [u.id])).rows[0];
      if (open) {
        const stayed = Date.now() - new Date(open.in_at).getTime();
        if (stayed < MIN_STAY_MS) return show(true, 'Check-in ပြီးသားပါ', `${hhmm(open.in_at)} မှာ ရုံးတက် မှတ်ပြီးပါပြီ။ ပြန်ထွက်တဲ့အခါ ထပ် scan ပါ။`);
        await db.query("UPDATE staff_checkins SET out_at = now(), out_method = 'qr' WHERE id = $1", [open.id]);
        const total = (await db.query(
          `SELECT COALESCE(SUM(EXTRACT(EPOCH FROM (out_at - in_at))), 0)::int AS s FROM staff_checkins
            WHERE user_id = $1 AND out_at IS NOT NULL AND ${LOCAL('in_at')}::date = ${LOCAL('now()')}::date`, [u.id])).rows[0].s;
        return show(true, 'ရုံးဆင်း မှတ်ပြီးပါပြီ 👋', `${hhmm(open.in_at)} – ${hhmm(new Date())} · ဒီနေ့ စုစုပေါင်း ${durText(total * 1000)}`);
      }
      const row = (await db.query("INSERT INTO staff_checkins (user_id, in_method) VALUES ($1, 'qr') RETURNING in_at", [u.id])).rows[0];
      let note = '';
      if (u.role === 'teacher') {
        const first = await firstClassToday(u.id);
        if (first) {
          const lateMin = Math.round((new Date(row.in_at) - new Date(first)) / 60000);
          note = lateMin > ON_TIME_MIN ? ` · ပထမအတန်း (${hhmm(first)}) ထက် ${lateMin} မိနစ် နောက်ကျ` : ` · ပထမအတန်း ${hhmm(first)}`;
        }
      }
      show(true, 'ရုံးတက် မှတ်ပြီးပါပြီ ✅', `${hhmm(row.in_at)}${note}။ ပြန်ထွက်တဲ့အခါ QR ကို ထပ် scan ပါ။`);
    } catch (e) { next(e); }
  });

  // ---------- report ----------
  function monthOf(q) {
    const now = new Date().toLocaleDateString('en-CA', { timeZone: TZ }).slice(0, 7);
    return /^\d{4}-\d{2}$/.test(q || '') ? q : now;
  }
  function shiftMonth(m, by) { const [y, mo] = m.split('-').map(Number); return new Date(Date.UTC(y, mo - 1 + by, 1)).toISOString().slice(0, 7); }

  app.get('/staff/checkins', needLogin, needStaff, async (req, res, next) => {
    try {
      const u = req.session.user;
      const own = !SCREEN.includes(u.role);           // teachers see only themselves
      const month = monthOf(req.query.month);
      const who = own ? u.id : (parseInt(req.query.user, 10) || null);
      const days = (await db.query(
        `WITH d AS (
           SELECT c.user_id, ${LOCAL('c.in_at')}::date AS day, MIN(c.in_at) AS first_in, MAX(c.out_at) AS last_out,
                  COALESCE(SUM(EXTRACT(EPOCH FROM (c.out_at - c.in_at))) FILTER (WHERE c.out_at IS NOT NULL), 0)::int AS secs,
                  BOOL_OR(c.out_at IS NULL) AS open, COUNT(*)::int AS visits,
                  ARRAY_AGG(c.id ORDER BY c.in_at) AS ids
             FROM staff_checkins c
            WHERE to_char(${LOCAL('c.in_at')}, 'YYYY-MM') = $1 AND ($2::int IS NULL OR c.user_id = $2)
            GROUP BY c.user_id, day)
         SELECT d.*, u.name, u.role,
                (SELECT MIN(s.starts_at) FROM class_sessions s JOIN batches b ON b.id = s.batch_id
                  WHERE (s.teacher_id = d.user_id OR b.teacher_id = d.user_id) AND ${LOCAL('s.starts_at')}::date = d.day) AS first_class
           FROM d JOIN users u ON u.id = d.user_id ORDER BY d.day DESC, u.name`, [month, who])).rows;
      days.forEach((r) => { r.lateMin = r.first_class ? Math.round((new Date(r.first_in) - new Date(r.first_class)) / 60000) : null; r.late = r.lateMin !== null && r.lateMin > ON_TIME_MIN; });
      const sum = {};
      days.forEach((r) => {
        const s = sum[r.user_id] || (sum[r.user_id] = { name: r.name, role: r.role, user_id: r.user_id, days: 0, secs: 0, late: 0, open: 0 });
        s.days += 1; s.secs += r.secs; if (r.late) s.late += 1; if (r.open) s.open += 1;
      });
      const people = own ? [] : (await db.query("SELECT id, name, role FROM users WHERE role <> 'student' AND active ORDER BY name")).rows;
      const rows = own ? [] : (await db.query(
        `SELECT c.id, c.user_id, c.in_at, c.out_at, c.in_method, c.out_method, u.name FROM staff_checkins c JOIN users u ON u.id = c.user_id
          WHERE ${LOCAL('c.in_at')}::date >= ${LOCAL('now()')}::date - 2 ORDER BY c.in_at DESC LIMIT 60`)).rows;
      res.render('staff/checkins', {
        month, prev: shiftMonth(month, -1), next: shiftMonth(month, 1), days, summary: Object.values(sum).sort((a, b) => b.secs - a.secs),
        own, who, people, rows, canFix: SCREEN.includes(u.role), ON_TIME_MIN, flash: takeFlash(req), active: 'checkins'
      });
    } catch (e) { next(e); }
  });

  // ---------- manual fixes (phone broken, forgot to scan) ----------
  const toTs = (date, time) => (/^\d{4}-\d{2}-\d{2}$/.test(date || '') && /^\d{2}:\d{2}$/.test(time || '') ? `${date} ${time}` : null);
  app.post('/staff/checkins/add', needLogin, needRole(...SCREEN), async (req, res, next) => {
    try {
      const uid = parseInt(req.body.user_id, 10);
      const tin = toTs(req.body.date, req.body.in); const tout = req.body.out ? toTs(req.body.date, req.body.out) : null;
      if (!uid || !tin || (req.body.out && !tout)) { flash(req, 'error', 'ဝန်ထမ်း၊ ရက်စွဲ နဲ့ ရုံးတက်ချိန် ထည့်ပါ။'); return res.redirect('/staff/checkins'); }
      if (tout && tout <= tin) { flash(req, 'error', 'ရုံးဆင်းချိန်က ရုံးတက်ချိန်ထက် နောက်ကျရပါမယ်။'); return res.redirect('/staff/checkins'); }
      await db.query(
        `INSERT INTO staff_checkins (user_id, in_at, out_at, in_method, out_method, created_by)
         VALUES ($1, ($2::timestamp AT TIME ZONE '${TZ}'), ($3::timestamp AT TIME ZONE '${TZ}'), 'manual', CASE WHEN $3::text IS NULL THEN NULL ELSE 'manual' END, $4)
         ON CONFLICT DO NOTHING`, [uid, tin, tout, req.session.user.id]);
      flash(req, 'ok', 'လက်ဖြင့် မှတ်တမ်း ထည့်ပြီးပါပြီ။');
      res.redirect('/staff/checkins');
    } catch (e) { next(e); }
  });
  app.post('/staff/checkins/:id/out', needLogin, needRole(...SCREEN), async (req, res, next) => {
    try {
      const r = (await db.query(`SELECT in_at, ${LOCAL('in_at')}::date::text AS day FROM staff_checkins WHERE id = $1 AND out_at IS NULL`, [req.params.id])).rows[0];
      const t = r && (req.body.out ? toTs(r.day, req.body.out) : null);
      if (r && (t || !req.body.out)) {
        await db.query(
          `UPDATE staff_checkins SET out_at = GREATEST(in_at, ${t ? `($2::timestamp AT TIME ZONE '${TZ}')` : 'now()'}), out_method = 'manual', created_by = $${t ? 3 : 2} WHERE id = $1`,
          t ? [req.params.id, t, req.session.user.id] : [req.params.id, req.session.user.id]);
        flash(req, 'ok', 'ရုံးဆင်းချိန် ထည့်ပြီးပါပြီ။');
      }
      res.redirect('/staff/checkins');
    } catch (e) { next(e); }
  });
  app.post('/staff/checkins/:id/delete', needLogin, needRole('admin', 'manager'), async (req, res, next) => {
    try {
      await db.query('DELETE FROM staff_checkins WHERE id = $1', [req.params.id]);
      flash(req, 'ok', 'မှတ်တမ်း ဖျက်ပြီးပါပြီ။');
      res.redirect('/staff/checkins');
    } catch (e) { next(e); }
  });

  // used by the teacher home card
  app.locals.staffCheckinToday = async (userId) => (await db.query(
    `SELECT in_at, out_at FROM staff_checkins WHERE user_id = $1 AND ${LOCAL('in_at')}::date = ${LOCAL('now()')}::date ORDER BY in_at`, [userId])).rows;
};
