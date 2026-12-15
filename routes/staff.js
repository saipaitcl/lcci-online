// Training center: batches, class sessions, QR check-in, ratings, KPI, finance, staff accounts.
const QRCode = require('qrcode');

module.exports = function (app, { db, bcrypt, crypto, needLogin, needStaff, needRole, randomPassword, normPhone, ROLE_LABEL, TZ, catalog }) {
  const batchCourses = catalog.courses.filter((c) => c.status !== 'later' || c.levels.length);
  const courseName = (id) => (catalog.courseById[id] ? catalog.courseById[id].short : id);
  const MANAGE = ['admin', 'manager', 'academic'];          // create batches / sessions
  const MONEY_ALL = ['admin', 'manager'];                   // expenses, teacher pay, summary
  const MONEY_FEES = ['admin', 'manager', 'frontdesk'];     // student fees
  const PEOPLE = ['admin', 'manager'];                      // staff accounts
  const QR_WINDOW_MS = 30 * 1000;                           // QR code changes every 30 s
  const ON_TIME_MIN = 5;                                    // teacher counts as on time up to 5 min late
  const CHECKIN_EARLY_MIN = 15;                             // students may check in 15 min before class

  const isRole = (req, list) => list.includes(req.session.user.role);
  const flash = (req, type, msg) => { req.session.flash = { [type]: msg }; };
  const takeFlash = (req) => { const f = req.session.flash; delete req.session.flash; return f; };
  const int = (v, d = 0) => { const n = parseInt(String(v).replace(/[,\s฿]/g, ''), 10); return Number.isFinite(n) ? n : d; };

  // "2027-01" -> { month: '2027-01', start: '2027-01-01' }; default = this month in Yangon
  function monthOf(q) {
    const now = new Date().toLocaleDateString('en-CA', { timeZone: TZ }).slice(0, 7);
    const m = /^\d{4}-\d{2}$/.test(q || '') ? q : now;
    return { month: m, start: m + '-01' };
  }
  function shiftMonth(m, by) {
    const [y, mo] = m.split('-').map(Number);
    const d = new Date(Date.UTC(y, mo - 1 + by, 1));
    return d.toISOString().slice(0, 7);
  }

  async function staffList(roles) {
    const { rows } = await db.query(`SELECT id, name, role FROM users WHERE role = ANY($1) AND active ORDER BY name`, [roles]);
    return rows;
  }

  // Teachers only see their own batches
  async function loadBatch(req, id) {
    const { rows } = await db.query(
      `SELECT b.*, u.name AS teacher_name FROM batches b LEFT JOIN users u ON u.id = b.teacher_id WHERE b.id = $1`, [id]);
    const b = rows[0];
    if (!b) return null;
    if (req.session.user.role === 'teacher' && b.teacher_id !== req.session.user.id) return null;
    return b;
  }

  // ---------- QR token ----------
  function qrToken(session, windowIndex) {
    return crypto.createHmac('sha256', session.qr_secret).update(`${session.id}:${windowIndex}`).digest('hex').slice(0, 12);
  }
  const currentWindow = () => Math.floor(Date.now() / QR_WINDOW_MS);
  function sessionWindowOpen(s) {
    const start = new Date(s.starts_at).getTime();
    const end = start + s.duration_min * 60000;
    const now = Date.now();
    return now >= start - CHECKIN_EARLY_MIN * 60000 && now <= end;
  }
  function baseUrl(req) { return `${req.protocol}://${req.get('host')}`; }

  // =====================================================================
  // BATCHES
  // =====================================================================
  app.get('/staff/batches', needLogin, needStaff, async (req, res, next) => {
    try {
      const mine = req.session.user.role === 'teacher';
      const { rows } = await db.query(
        `SELECT b.*, u.name AS teacher_name,
                (SELECT COUNT(*) FROM enrollments e WHERE e.batch_id = b.id AND e.active)::int AS students,
                (SELECT MIN(starts_at) FROM class_sessions s WHERE s.batch_id = b.id AND s.starts_at > now() - make_interval(mins => s.duration_min)) AS next_at,
                (SELECT id FROM class_sessions s WHERE s.batch_id = b.id AND s.starts_at > now() - make_interval(mins => s.duration_min) ORDER BY starts_at LIMIT 1) AS next_id
           FROM batches b LEFT JOIN users u ON u.id = b.teacher_id
          WHERE ($1::int IS NULL OR b.teacher_id = $1)
          ORDER BY b.active DESC, b.id DESC`, [mine ? req.session.user.id : null]);
      res.render('staff/batches', {
        batches: rows, teachers: await staffList(['teacher', 'academic', 'manager']), courses: batchCourses, courseName,
        canManage: isRole(req, MANAGE), flash: takeFlash(req), active: 'batches'
      });
    } catch (e) { next(e); }
  });

  app.post('/staff/batches', needLogin, needRole(...MANAGE), async (req, res, next) => {
    try {
      const b = req.body;
      if (!String(b.name || '').trim()) { flash(req, 'error', 'အတန်းအမည် ထည့်ပါ။'); return res.redirect('/staff/batches'); }
      const { rows } = await db.query(
        `INSERT INTO batches (name, level, teacher_id, start_date, schedule, room, monthly_fee, rate_per_session, course_id)
         VALUES ($1, $2, $3, NULLIF($4, '')::date, $5, $6, $7, $8, $9) RETURNING id`,
        [b.name.trim(), int(b.level, 1), int(b.teacher_id) || null, b.start_date || '', b.schedule || '', b.room || '', int(b.monthly_fee), int(b.rate_per_session), catalog.courseById[b.course_id] ? b.course_id : 'lcci']);
      flash(req, 'ok', 'အတန်းအသစ် ဖွင့်ပြီးပါပြီ — ကျောင်းသားထည့်ပြီး အချိန်ဇယား ထည့်ပါ။');
      res.redirect(`/staff/batches/${rows[0].id}`);
    } catch (e) { next(e); }
  });

  app.get('/staff/batches/:id', needLogin, needStaff, async (req, res, next) => {
    try {
      const b = await loadBatch(req, req.params.id);
      if (!b) return res.status(404).render('error', { message: 'အတန်း မတွေ့ပါ။', active: '' });
      const students = (await db.query(
        `SELECT u.id, u.name, u.student_code, u.phone, e.joined_on, e.voucher_no,
                (SELECT COUNT(*) FROM attendance a JOIN class_sessions s ON s.id = a.session_id WHERE s.batch_id = $1 AND a.user_id = u.id)::int AS attended
           FROM enrollments e JOIN users u ON u.id = e.user_id
          WHERE e.batch_id = $1 AND e.active ORDER BY u.name`, [b.id])).rows;
      const sessions = (await db.query(
        `SELECT s.*, t.name AS teacher_name,
                (SELECT COUNT(*) FROM attendance a WHERE a.session_id = s.id)::int AS present,
                (SELECT ROUND(AVG(score), 1) FROM ratings r WHERE r.session_id = s.id) AS rating
           FROM class_sessions s LEFT JOIN users t ON t.id = s.teacher_id
          WHERE s.batch_id = $1 ORDER BY s.starts_at`, [b.id])).rows;
      const held = sessions.filter((s) => new Date(s.starts_at) < new Date()).length;
      const candidates = isRole(req, ['teacher']) ? [] : (await db.query(
        `SELECT id, name, student_code FROM users
          WHERE role = 'student' AND active AND NOT pending
            AND id NOT IN (SELECT user_id FROM enrollments WHERE batch_id = $1 AND active)
          ORDER BY name`, [b.id])).rows;
      res.render('staff/batch', {
        b, students, sessions, held, candidates,
        teachers: await staffList(['teacher', 'academic', 'manager']), courses: batchCourses, courseName,
        canManage: isRole(req, MANAGE), canEnroll: !isRole(req, ['teacher']),
        flash: takeFlash(req), now: new Date(), active: 'batches'
      });
    } catch (e) { next(e); }
  });

  app.post('/staff/batches/:id/edit', needLogin, needRole(...MANAGE), async (req, res, next) => {
    try {
      const b = req.body;
      await db.query(
        `UPDATE batches SET name = $2, level = $3, teacher_id = $4, start_date = NULLIF($5, '')::date, schedule = $6,
                room = $7, monthly_fee = $8, rate_per_session = $9, active = $10, course_id = $11 WHERE id = $1`,
        [req.params.id, String(b.name || '').trim() || 'Batch', int(b.level, 1), int(b.teacher_id) || null, b.start_date || '',
          b.schedule || '', b.room || '', int(b.monthly_fee), int(b.rate_per_session), b.active === 'on', catalog.courseById[b.course_id] ? b.course_id : 'lcci']);
      flash(req, 'ok', 'အတန်း အချက်အလက် သိမ်းပြီးပါပြီ။');
      res.redirect(`/staff/batches/${req.params.id}`);
    } catch (e) { next(e); }
  });

  app.post('/staff/batches/:id/enroll', needLogin, needRole('admin', 'manager', 'academic', 'frontdesk'), async (req, res, next) => {
    try {
      const uid = int(req.body.user_id);
      if (uid) {
        await db.query(
          `INSERT INTO enrollments (batch_id, user_id, voucher_no, enrolled_by, enrolled_at) VALUES ($1, $2, nextval('enroll_voucher_seq'), $3, now())
           ON CONFLICT (batch_id, user_id) DO UPDATE SET active = TRUE`, [req.params.id, uid, req.session.user.id]);
        flash(req, 'ok', 'ကျောင်းသား ထည့်ပြီးပါပြီ — သင်တန်းလက်ခံ ဘောင်ချာ ပရင့်ထုတ်ပေးပါ။');
        return res.redirect(`/vouchers/enroll/${req.params.id}/${uid}?back=/staff/batches/${req.params.id}`);
      }
      res.redirect(`/staff/batches/${req.params.id}`);
    } catch (e) { next(e); }
  });

  app.post('/staff/batches/:id/unenroll/:uid', needLogin, needRole('admin', 'manager', 'academic', 'frontdesk'), async (req, res, next) => {
    try {
      await db.query('UPDATE enrollments SET active = FALSE WHERE batch_id = $1 AND user_id = $2', [req.params.id, req.params.uid]);
      flash(req, 'ok', 'ကျောင်းသားကို ဒီအတန်းကနေ ဖယ်ပြီးပါပြီ (တက်ရောက်မှု မှတ်တမ်း မပျက်ပါ)။');
      res.redirect(`/staff/batches/${req.params.id}`);
    } catch (e) { next(e); }
  });

  // Add a timetable: chosen weekdays × N weeks, or one class
  app.post('/staff/batches/:id/sessions', needLogin, needRole(...MANAGE), async (req, res, next) => {
    try {
      const b = await loadBatch(req, req.params.id);
      if (!b) return res.redirect('/staff/batches');
      const from = String(req.body.from || '');
      const time = String(req.body.time || '');
      if (!/^\d{4}-\d{2}-\d{2}$/.test(from) || !/^\d{2}:\d{2}$/.test(time)) {
        flash(req, 'error', 'စမည့်ရက် နဲ့ အချိန် ထည့်ပါ။'); return res.redirect(`/staff/batches/${b.id}`);
      }
      const duration = Math.min(600, Math.max(15, int(req.body.duration, 90)));
      const weeks = Math.min(52, Math.max(1, int(req.body.weeks, 1)));
      let days = [].concat(req.body.days || []).map(Number).filter((d) => d >= 0 && d <= 6);
      const first = new Date(from + 'T00:00:00Z');
      if (!days.length) days = [first.getUTCDay()];
      const dates = [];
      for (let i = 0; i < weeks * 7; i++) {
        const d = new Date(first.getTime() + i * 86400000);
        if (days.includes(d.getUTCDay())) dates.push(d.toISOString().slice(0, 10));
      }
      for (const d of dates.slice(0, 200)) {
        await db.query(
          `INSERT INTO class_sessions (batch_id, teacher_id, starts_at, duration_min, topic, qr_secret)
           VALUES ($1, $2, ($3::date + $4::time) AT TIME ZONE '${TZ}', $5, $6, $7)`,
          [b.id, b.teacher_id, d, time, duration, req.body.topic || null, crypto.randomBytes(16).toString('hex')]);
      }
      flash(req, 'ok', `အတန်းချိန် ${dates.length} ခု ထည့်ပြီးပါပြီ။`);
      res.redirect(`/staff/batches/${b.id}`);
    } catch (e) { next(e); }
  });

  app.post('/staff/sessions/:id/delete', needLogin, needRole(...MANAGE), async (req, res, next) => {
    try {
      const { rows } = await db.query(
        `DELETE FROM class_sessions WHERE id = $1 AND teacher_checkin_at IS NULL
           AND NOT EXISTS (SELECT 1 FROM attendance WHERE session_id = $1) RETURNING batch_id`, [req.params.id]);
      if (rows[0]) flash(req, 'ok', 'အတန်းချိန် ဖျက်ပြီးပါပြီ။');
      else flash(req, 'error', 'စတင်ပြီးသား (သို့) တက်ရောက်သူရှိတဲ့ အတန်းချိန်ကို မဖျက်နိုင်ပါ။');
      res.redirect('back');
    } catch (e) { next(e); }
  });

  // =====================================================================
  // CLASS SESSION: teacher starts class → QR on the screen → students scan
  // =====================================================================
  async function loadSession(req, id) {
    const { rows } = await db.query(
      `SELECT s.*, b.name AS batch_name, b.teacher_id AS batch_teacher, t.name AS teacher_name
         FROM class_sessions s JOIN batches b ON b.id = s.batch_id LEFT JOIN users t ON t.id = s.teacher_id
        WHERE s.id = $1`, [id]);
    const s = rows[0];
    if (!s) return null;
    const u = req.session.user;
    if (u.role === 'teacher' && s.teacher_id !== u.id && s.batch_teacher !== u.id) return null;
    return s;
  }

  async function sessionPresence(s) {
    const { rows } = await db.query(
      `SELECT u.name, u.student_code, a.checked_at FROM enrollments e JOIN users u ON u.id = e.user_id
         LEFT JOIN attendance a ON a.session_id = $1 AND a.user_id = u.id
        WHERE e.batch_id = $2 AND e.active ORDER BY a.checked_at NULLS LAST, u.name`, [s.id, s.batch_id]);
    return rows;
  }

  async function qrSvg(req, s) {
    const url = `${baseUrl(req)}/c/${s.id}.${qrToken(s, currentWindow())}`;
    return QRCode.toString(url, { type: 'svg', margin: 1, errorCorrectionLevel: 'M', color: { dark: '#0E2340', light: '#FFFFFF' } });
  }

  app.post('/staff/sessions/:id/start', needLogin, needStaff, async (req, res, next) => {
    try {
      const s = await loadSession(req, req.params.id);
      if (!s) return res.redirect('/staff/batches');
      const start = new Date(s.starts_at).getTime();
      if (Date.now() < start - 30 * 60000) {
        flash(req, 'error', 'အတန်းချိန် မတိုင်သေးပါ — စတင်ချိန်မတိုင်ခင် မိနစ် ၃၀ အတွင်းမှ စလို့ရပါမယ်။');
        return res.redirect(`/staff/batches/${s.batch_id}`);
      }
      // Teacher check-in (used for the punctuality KPI); a substitute who starts the class becomes its teacher
      await db.query(
        `UPDATE class_sessions SET teacher_checkin_at = COALESCE(teacher_checkin_at, now()),
                teacher_id = CASE WHEN teacher_checkin_at IS NULL AND $2 = 'teacher' THEN $3 ELSE teacher_id END
          WHERE id = $1`, [s.id, req.session.user.role, req.session.user.id]);
      res.redirect(`/staff/sessions/${s.id}/${req.body.mode === 'face' ? 'face' : 'qr'}`);
    } catch (e) { next(e); }
  });

  app.get('/staff/sessions/:id/qr', needLogin, needStaff, async (req, res, next) => {
    try {
      const s = await loadSession(req, req.params.id);
      if (!s) return res.status(404).render('error', { message: 'အတန်းချိန် မတွေ့ပါ။', active: '' });
      const people = await sessionPresence(s);
      res.render('staff/qr', { s, svg: await qrSvg(req, s), people, open: sessionWindowOpen(s), active: 'batches' });
    } catch (e) { next(e); }
  });

  app.get('/staff/sessions/:id/qr.json', needLogin, needStaff, async (req, res, next) => {
    try {
      const s = await loadSession(req, req.params.id);
      if (!s) return res.status(404).json({});
      const people = await sessionPresence(s);
      res.json({
        svg: await qrSvg(req, s), open: sessionWindowOpen(s),
        present: people.filter((p) => p.checked_at).length, total: people.length,
        people: people.map((p) => ({ name: p.name, ok: !!p.checked_at }))
      });
    } catch (e) { next(e); }
  });

  // Staff can mark a student present by hand (phone broken, etc.)
  app.post('/staff/sessions/:id/mark', needLogin, needStaff, async (req, res, next) => {
    try {
      const s = await loadSession(req, req.params.id);
      if (!s) return res.redirect('/staff/batches');
      const uid = int(req.body.user_id);
      if (req.body.present === '1') {
        await db.query("INSERT INTO attendance (session_id, user_id, method) VALUES ($1, $2, 'manual') ON CONFLICT DO NOTHING", [s.id, uid]);
      } else {
        await db.query('DELETE FROM attendance WHERE session_id = $1 AND user_id = $2', [s.id, uid]);
      }
      res.redirect(`/staff/sessions/${s.id}/attendance`);
    } catch (e) { next(e); }
  });

  app.get('/staff/sessions/:id/attendance', needLogin, needStaff, async (req, res, next) => {
    try {
      const s = await loadSession(req, req.params.id);
      if (!s) return res.status(404).render('error', { message: 'အတန်းချိန် မတွေ့ပါ။', active: '' });
      const { rows } = await db.query(
        `SELECT u.id, u.name, u.student_code, a.checked_at, a.method, r.score, r.comment
           FROM enrollments e JOIN users u ON u.id = e.user_id
           LEFT JOIN attendance a ON a.session_id = $1 AND a.user_id = u.id
           LEFT JOIN ratings r ON r.session_id = $1 AND r.user_id = u.id
          WHERE e.batch_id = $2 AND e.active ORDER BY u.name`, [s.id, s.batch_id]);
      res.render('staff/attendance', { s, rows, active: 'batches' });
    } catch (e) { next(e); }
  });

  // ---------- student scans the QR ----------
  app.get('/c/:code', needLogin, async (req, res, next) => {
    try {
      const u = req.session.user;
      const m = /^(\d+)\.([a-f0-9]{12})$/.exec(req.params.code);
      const show = (ok, title, text, s) => res.status(ok ? 200 : 400).render('checkin', { ok, title, text, s: s || null, active: 'dashboard' });
      if (!m) return show(false, 'QR မမှန်ပါ', 'အတန်းထဲက screen ပေါ်က QR ကို ပြန် scan ပါ။');
      if (u.role !== 'student') return show(false, 'ကျောင်းသားအကောင့်နဲ့ scan ပါ', 'ဒီ QR က ကျောင်းသား တက်ရောက်မှု မှတ်ရန်ပါ။');
      const s = (await db.query(
        `SELECT s.*, b.name AS batch_name FROM class_sessions s JOIN batches b ON b.id = s.batch_id WHERE s.id = $1`, [m[1]])).rows[0];
      if (!s) return show(false, 'အတန်း မတွေ့ပါ', 'ဆရာ/ဆရာမကို မေးပါ။');
      const w = currentWindow();
      if (m[2] !== qrToken(s, w) && m[2] !== qrToken(s, w - 1)) {
        return show(false, 'QR သက်တမ်း ကုန်သွားပါပြီ', 'QR က စက္ကန့် ၃၀ တိုင်း ပြောင်းပါတယ်။ screen ပေါ်က QR အသစ်ကို ပြန် scan ပါ။', s);
      }
      if (!sessionWindowOpen(s)) return show(false, 'အတန်းချိန် မဟုတ်ပါ', 'အတန်းစချိန် မိနစ် ၁၅ အလိုကနေ အတန်းပြီးချိန်အထိသာ check-in လုပ်လို့ရပါတယ်။', s);
      const enrolled = (await db.query('SELECT 1 FROM enrollments WHERE batch_id = $1 AND user_id = $2 AND active', [s.batch_id, u.id])).rows[0];
      if (!enrolled) return show(false, 'ဒီအတန်းမှာ စာရင်းမရှိပါ', 'Front Desk ကို ပြောပြီး ဒီအတန်းထဲ ထည့်ခိုင်းပါ။', s);
      await db.query("INSERT INTO attendance (session_id, user_id, method) VALUES ($1, $2, 'qr') ON CONFLICT DO NOTHING", [s.id, u.id]);
      show(true, 'တက်ရောက်မှု မှတ်ပြီးပါပြီ', `${s.batch_name} — ${new Date().toLocaleTimeString('en-GB', { timeZone: TZ, hour: '2-digit', minute: '2-digit', hour12: true })}`, s);
    } catch (e) { next(e); }
  });

  // ---------- student rates a class (1–5) ----------
  app.post('/rate/:sessionId', needLogin, async (req, res, next) => {
    try {
      const score = int(req.body.score);
      if (score >= 1 && score <= 5) {
        const attended = (await db.query('SELECT 1 FROM attendance WHERE session_id = $1 AND user_id = $2', [req.params.sessionId, req.session.user.id])).rows[0];
        if (attended) {
          await db.query(
            `INSERT INTO ratings (session_id, user_id, score, comment) VALUES ($1, $2, $3, NULLIF($4, ''))
             ON CONFLICT (session_id, user_id) DO UPDATE SET score = $3, comment = NULLIF($4, '')`,
            [req.params.sessionId, req.session.user.id, score, String(req.body.comment || '').slice(0, 500)]);
          flash(req, 'ok', 'အမှတ်ပေးတဲ့အတွက် ကျေးဇူးတင်ပါတယ်။');
        }
      }
      res.redirect('/dashboard');
    } catch (e) { next(e); }
  });

  // =====================================================================
  // KPI — per teacher, per month
  // =====================================================================
  async function teacherKpi(start, teacherId) {
    const { rows } = await db.query(
      `WITH m AS (SELECT ($1::date::timestamp AT TIME ZONE '${TZ}') AS a, (($1::date + interval '1 month')::timestamp AT TIME ZONE '${TZ}') AS b),
       ses AS (
         SELECT s.*, b.rate_per_session,
                (SELECT COUNT(*) FROM enrollments e WHERE e.batch_id = s.batch_id AND e.active) AS enrolled,
                (SELECT COUNT(*) FROM attendance a WHERE a.session_id = s.id) AS present
           FROM class_sessions s JOIN batches b ON b.id = s.batch_id, m
          WHERE s.starts_at >= m.a AND s.starts_at < m.b AND s.starts_at < now() AND s.teacher_id IS NOT NULL)
       SELECT u.id, u.name, u.role,
              COUNT(ses.id)::int AS scheduled,
              COUNT(ses.teacher_checkin_at)::int AS taught,
              COUNT(*) FILTER (WHERE ses.teacher_checkin_at <= ses.starts_at + interval '${ON_TIME_MIN} minutes')::int AS on_time,
              COALESCE(SUM(ses.present), 0)::int AS present,
              COALESCE(SUM(ses.enrolled), 0)::int AS seats,
              COALESCE(SUM(ses.rate_per_session) FILTER (WHERE ses.teacher_checkin_at IS NOT NULL), 0)::int AS pay,
              (SELECT ROUND(AVG(r.score), 2) FROM ratings r JOIN ses s2 ON s2.id = r.session_id WHERE s2.teacher_id = u.id) AS rating,
              (SELECT COUNT(*) FROM ratings r JOIN ses s2 ON s2.id = r.session_id WHERE s2.teacher_id = u.id)::int AS ratings,
              (SELECT ROUND(AVG(p.quiz_score::numeric / NULLIF(p.quiz_total, 0)) * 100, 1)
                 FROM progress p WHERE p.user_id IN (
                   SELECT e.user_id FROM enrollments e JOIN batches b ON b.id = e.batch_id WHERE b.teacher_id = u.id AND e.active)) AS quiz,
              (SELECT COUNT(*) FROM progress p WHERE p.user_id IN (
                   SELECT e.user_id FROM enrollments e JOIN batches b ON b.id = e.batch_id WHERE b.teacher_id = u.id AND e.active))::int AS lessons_done,
              (SELECT tp.paid_at FROM teacher_payouts tp WHERE tp.teacher_id = u.id AND tp.for_month = $1::date) AS paid_at
         FROM users u LEFT JOIN ses ON ses.teacher_id = u.id
        WHERE u.role IN ('teacher', 'academic', 'manager') AND u.active
          AND ($2::int IS NULL OR u.id = $2)
        GROUP BY u.id
       HAVING COUNT(ses.id) > 0 OR u.role = 'teacher' OR u.id = $2
        ORDER BY u.name`, [start, teacherId || null]);
    return rows.map((r) => {
      const punctual = r.scheduled ? (r.on_time / r.scheduled) * 100 : null;
      const attendance = r.seats ? (r.present / r.seats) * 100 : null;
      const quiz = r.quiz === null ? null : Number(r.quiz);
      const ratingPct = r.rating === null ? null : (Number(r.rating) / 5) * 100;
      const parts = [punctual, attendance, quiz, ratingPct].filter((x) => x !== null);
      return { ...r, punctual, attendance, quiz, ratingPct, score: parts.length ? parts.reduce((a, b) => a + b, 0) / parts.length : null };
    });
  }

  app.get('/staff/kpi', needLogin, needStaff, async (req, res, next) => {
    try {
      const { month, start } = monthOf(req.query.month);
      const own = req.session.user.role === 'teacher' || req.session.user.role === 'frontdesk';
      if (req.session.user.role === 'frontdesk') return res.status(403).render('error', { message: 'KPI ကို Manager / Academic Lead သာ ကြည့်နိုင်ပါတယ်။', active: '' });
      const rows = await teacherKpi(start, own ? req.session.user.id : null);
      res.render('staff/kpi', { rows, month, prev: shiftMonth(month, -1), next: shiftMonth(month, 1), own, ON_TIME_MIN, active: 'kpi' });
    } catch (e) { next(e); }
  });

  // =====================================================================
  // FINANCE (฿) — fees, expenses, teacher pay, monthly summary
  // =====================================================================
  app.get('/staff/finance', needLogin, needRole(...MONEY_FEES), async (req, res, next) => {
    try {
      const { month, start } = monthOf(req.query.month);
      const full = isRole(req, MONEY_ALL);
      const tab = full ? (req.query.tab || 'fees') : 'fees';
      const data = { month, prev: shiftMonth(month, -1), next: shiftMonth(month, 1), tab, full, flash: takeFlash(req), active: 'finance' };

      // student fees due this month: every active enrollment in an active batch that started by month end
      data.fees = (await db.query(
        `SELECT u.id AS user_id, u.name, u.student_code, b.id AS batch_id, b.name AS batch, b.monthly_fee AS due,
                COALESCE((SELECT SUM(amount) FROM payments p WHERE p.user_id = u.id AND p.batch_id = b.id AND p.for_month = $1::date), 0)::int AS paid
           FROM enrollments e JOIN users u ON u.id = e.user_id JOIN batches b ON b.id = e.batch_id
          WHERE e.active AND b.active AND (b.start_date IS NULL OR b.start_date < ($1::date + interval '1 month'))
          ORDER BY b.name, u.name`, [start])).rows;
      data.payments = (await db.query(
        `SELECT p.*, u.name, b.name AS batch, r.name AS receiver FROM payments p
           LEFT JOIN users u ON u.id = p.user_id LEFT JOIN batches b ON b.id = p.batch_id LEFT JOIN users r ON r.id = p.received_by
          WHERE p.for_month = $1::date ORDER BY p.paid_at DESC`, [start])).rows;

      if (full) {
        data.expenses = (await db.query(
          `SELECT x.*, b.name AS batch FROM expenses x LEFT JOIN batches b ON b.id = x.batch_id
            WHERE x.spent_on >= $1::date AND x.spent_on < ($1::date + interval '1 month') ORDER BY x.spent_on DESC, x.id DESC`, [start])).rows;
        data.teacherPay = await teacherKpi(start, null);
        data.batches = (await db.query('SELECT id, name FROM batches ORDER BY active DESC, name')).rows;
        const income = data.payments.reduce((a, p) => a + p.amount, 0);
        const expenses = data.expenses.reduce((a, x) => a + x.amount, 0);
        const teacherPay = data.teacherPay.reduce((a, t) => a + t.pay, 0);
        const due = data.fees.reduce((a, f) => a + f.due, 0);
        data.summary = { income, expenses, teacherPay, profit: income - expenses - teacherPay, due, outstanding: Math.max(0, due - data.fees.reduce((a, f) => a + Math.min(f.paid, f.due), 0)) };
        data.byBatch = (await db.query(
          `SELECT b.name, COALESCE(SUM(p.amount), 0)::int AS income,
                  (SELECT COUNT(*) FROM enrollments e WHERE e.batch_id = b.id AND e.active)::int AS students
             FROM batches b LEFT JOIN payments p ON p.batch_id = b.id AND p.for_month = $1::date
            GROUP BY b.id ORDER BY income DESC`, [start])).rows;
      }
      res.render('staff/finance', data);
    } catch (e) { next(e); }
  });

  app.post('/staff/finance/payments', needLogin, needRole(...MONEY_FEES), async (req, res, next) => {
    try {
      const { month, start } = monthOf(req.body.month);
      const amount = int(req.body.amount);
      if (amount <= 0) { flash(req, 'error', 'ငွေပမာဏ ထည့်ပါ။'); return res.redirect(`/staff/finance?month=${month}`); }
      const ins = await db.query(
        `INSERT INTO payments (user_id, batch_id, for_month, amount, method, note, received_by) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id`,
        [int(req.body.user_id), int(req.body.batch_id) || null, start, amount, req.body.method || 'Cash', req.body.note || null, req.session.user.id]);
      flash(req, 'ok', `ငွေလက်ခံ ${'฿' + amount.toLocaleString('en-US')} မှတ်ပြီးပါပြီ — ဘောင်ချာ ပရင့်ထုတ်ပေးပါ။`);
      res.redirect(`/vouchers/receipt/${ins.rows[0].id}?back=/staff/finance?month=${month}`);
    } catch (e) { next(e); }
  });

  app.post('/staff/finance/payments/:id/delete', needLogin, needRole(...MONEY_ALL), async (req, res, next) => {
    try {
      await db.query('DELETE FROM payments WHERE id = $1', [req.params.id]);
      flash(req, 'ok', 'ငွေလက်ခံ မှတ်တမ်း ဖျက်ပြီးပါပြီ။');
      res.redirect('back');
    } catch (e) { next(e); }
  });

  app.post('/staff/finance/expenses', needLogin, needRole(...MONEY_ALL), async (req, res, next) => {
    try {
      const amount = int(req.body.amount);
      const month = String(req.body.spent_on || '').slice(0, 7);
      if (amount <= 0 || !req.body.category) { flash(req, 'error', 'အမျိုးအစား နဲ့ ငွေပမာဏ ထည့်ပါ။'); return res.redirect('/staff/finance?tab=expenses'); }
      await db.query(
        `INSERT INTO expenses (spent_on, category, amount, note, batch_id, created_by) VALUES (COALESCE(NULLIF($1, '')::date, CURRENT_DATE), $2, $3, $4, $5, $6)`,
        [req.body.spent_on || '', req.body.category, amount, req.body.note || null, int(req.body.batch_id) || null, req.session.user.id]);
      flash(req, 'ok', 'အသုံးစရိတ် မှတ်ပြီးပါပြီ။');
      res.redirect(`/staff/finance?tab=expenses&month=${month}`);
    } catch (e) { next(e); }
  });

  app.post('/staff/finance/expenses/:id/delete', needLogin, needRole(...MONEY_ALL), async (req, res, next) => {
    try {
      await db.query('DELETE FROM expenses WHERE id = $1', [req.params.id]);
      flash(req, 'ok', 'အသုံးစရိတ် ဖျက်ပြီးပါပြီ။');
      res.redirect('back');
    } catch (e) { next(e); }
  });

  app.post('/staff/finance/payout', needLogin, needRole(...MONEY_ALL), async (req, res, next) => {
    try {
      const { month, start } = monthOf(req.body.month);
      const [t] = await teacherKpi(start, int(req.body.teacher_id));
      if (t && t.pay > 0) {
        await db.query(
          `INSERT INTO teacher_payouts (teacher_id, for_month, sessions, amount, paid_by) VALUES ($1, $2, $3, $4, $5)
           ON CONFLICT (teacher_id, for_month) DO UPDATE SET sessions = $3, amount = $4, paid_by = $5, paid_at = now()`,
          [t.id, start, t.taught, t.pay, req.session.user.id]);
        flash(req, 'ok', `${t.name} — ${month} လစာ ${'฿' + t.pay.toLocaleString('en-US')} ပေးပြီးအဖြစ် မှတ်ပြီးပါပြီ။`);
      }
      res.redirect(`/staff/finance?tab=pay&month=${month}`);
    } catch (e) { next(e); }
  });

  // =====================================================================
  // STAFF ACCOUNTS (MD / Manager)
  // =====================================================================
  app.get('/staff/people', needLogin, needRole(...PEOPLE), async (req, res, next) => {
    try {
      const { rows } = await db.query(
        `SELECT id, student_code, name, phone, role, active, last_login_at FROM users WHERE role <> 'student'
          ORDER BY array_position(ARRAY['admin','manager','academic','frontdesk','teacher'], role), name`);
      const assignable = req.session.user.role === 'admin' ? ['manager', 'academic', 'frontdesk', 'teacher'] : ['academic', 'frontdesk', 'teacher'];
      res.render('staff/people', { staff: rows, assignable, flash: takeFlash(req), active: 'people' });
    } catch (e) { next(e); }
  });

  function canTouch(req, role) {
    if (role === 'admin') return false;
    if (role === 'manager') return req.session.user.role === 'admin';
    return true;
  }

  app.post('/staff/people', needLogin, needRole(...PEOPLE), async (req, res, next) => {
    try {
      const name = String(req.body.name || '').trim();
      const code = String(req.body.code || '').trim().toLowerCase();
      const role = String(req.body.role || 'teacher');
      if (/^pm\d+$/.test(code)) { flash(req, 'error', 'PM + ဂဏန်း ပုံစံ ID ကို ကျောင်းသားများအတွက် သီးသန့် ထားပါတယ် — တခြား Login ID ရွေးပါ။'); return res.redirect('/staff/people'); }
      if (!name || !/^[a-z0-9._-]{3,30}$/.test(code) || !['manager', 'academic', 'frontdesk', 'teacher'].includes(role) || !canTouch(req, role)) {
        flash(req, 'error', 'အမည်၊ Login ID (အင်္ဂလိပ်စာ/ဂဏန်း ၃ လုံးအထက်၊ space မပါ) နဲ့ ရာထူး မှန်အောင် ထည့်ပါ။');
        return res.redirect('/staff/people');
      }
      const pw = randomPassword();
      const phone = String(req.body.phone || '').trim();
      await db.query(`INSERT INTO users (student_code, phone, name, password_hash, role) VALUES ($1, $2, $3, $4, $5)`,
        [code, phone ? normPhone(phone) : null, name, await bcrypt.hash(pw, 10), role]);
      flash(req, 'ok', `${ROLE_LABEL[role]} အကောင့် ဖွင့်ပြီးပါပြီ — Login ID: ${code} · Password: ${pw} (ဒီ password ကို နောက်ထပ် မပြတော့ပါ)`);
      res.redirect('/staff/people');
    } catch (e) {
      if (e.code === '23505') { flash(req, 'error', 'ဒီ Login ID သို့မဟုတ် ဖုန်းနံပါတ် ရှိပြီးသားပါ။'); return res.redirect('/staff/people'); }
      next(e);
    }
  });

  async function targetRole(id) {
    const { rows } = await db.query('SELECT role FROM users WHERE id = $1', [id]);
    return rows[0] && rows[0].role;
  }

  app.post('/staff/people/:id/role', needLogin, needRole(...PEOPLE), async (req, res, next) => {
    try {
      const cur = await targetRole(req.params.id);
      const role = String(req.body.role || '');
      if (cur && cur !== 'student' && canTouch(req, cur) && canTouch(req, role) && ['manager', 'academic', 'frontdesk', 'teacher'].includes(role)) {
        await db.query('UPDATE users SET role = $1 WHERE id = $2', [role, req.params.id]);
        flash(req, 'ok', 'ရာထူး ပြောင်းပြီးပါပြီ။');
      }
      res.redirect('/staff/people');
    } catch (e) { next(e); }
  });

  app.post('/staff/people/:id/reset', needLogin, needRole(...PEOPLE), async (req, res, next) => {
    try {
      const cur = await targetRole(req.params.id);
      if (!cur || cur === 'student' || !canTouch(req, cur)) return res.redirect('/staff/people');
      const pw = randomPassword();
      const { rows } = await db.query('UPDATE users SET password_hash = $1 WHERE id = $2 RETURNING student_code', [await bcrypt.hash(pw, 10), req.params.id]);
      flash(req, 'ok', `${rows[0].student_code} ရဲ့ Password အသစ် — ${pw}`);
      res.redirect('/staff/people');
    } catch (e) { next(e); }
  });

  app.post('/staff/people/:id/toggle', needLogin, needRole(...PEOPLE), async (req, res, next) => {
    try {
      const cur = await targetRole(req.params.id);
      if (cur && cur !== 'student' && canTouch(req, cur)) await db.query('UPDATE users SET active = NOT active WHERE id = $1', [req.params.id]);
      res.redirect('/staff/people');
    } catch (e) { next(e); }
  });

  // =====================================================================
  // HOME — one page per role (MD / Staff / Teacher). Students use /dashboard.
  // =====================================================================
  const LOCAL_NOW = `(now() AT TIME ZONE '${TZ}')`;
  async function todaySessions(teacherId) {
    return (await db.query(
      `SELECT s.id, s.batch_id, s.starts_at, s.duration_min, s.topic, s.teacher_checkin_at, b.name AS batch, b.room, b.course_id,
              t.name AS teacher,
              (SELECT COUNT(*) FROM enrollments e WHERE e.batch_id = s.batch_id AND e.active)::int AS enrolled,
              (SELECT COUNT(*) FROM attendance a WHERE a.session_id = s.id)::int AS present
         FROM class_sessions s JOIN batches b ON b.id = s.batch_id LEFT JOIN users t ON t.id = s.teacher_id
        WHERE (s.starts_at AT TIME ZONE '${TZ}')::date = ${LOCAL_NOW}::date
          AND ($1::int IS NULL OR s.teacher_id = $1 OR b.teacher_id = $1)
        ORDER BY s.starts_at`, [teacherId || null])).rows.map(sessionState);
  }
  function sessionState(x) {
    const st = new Date(x.starts_at).getTime(); const en = st + x.duration_min * 60000; const now = Date.now();
    x.state = now > en ? 'done' : now >= st - 30 * 60000 ? 'live' : 'later';
    x.canStart = now >= st - 30 * 60000 && now <= en;
    return x;
  }
  async function pendingSignups() {
    return (await db.query(
      `SELECT id, name, phone, student_code, interest, created_at FROM users
        WHERE role = 'student' AND pending ORDER BY created_at DESC LIMIT 8`)).rows
      .map((u) => ({ ...u, course: (catalog.courseById[u.interest] || {}).short || '' }));
  }
  async function idleStudents(teacherId, limit) {
    return (await db.query(
      `SELECT u.id, u.name, u.student_code, u.phone, GREATEST(u.last_seen_at, u.last_login_at) AS last_seen, b.name AS batch
         FROM enrollments e JOIN users u ON u.id = e.user_id JOIN batches b ON b.id = e.batch_id
        WHERE e.active AND b.active AND u.active AND ($1::int IS NULL OR b.teacher_id = $1)
          AND NOT EXISTS (SELECT 1 FROM study_time t WHERE t.user_id = u.id AND t.day >= ${LOCAL_NOW}::date - 6)
        ORDER BY GREATEST(u.last_seen_at, u.last_login_at) NULLS FIRST LIMIT $2`, [teacherId || null, limit])).rows;
  }

  app.get('/home', needLogin, needStaff, async (req, res, next) => {
    try {
      const u = req.session.user;
      const { month, start } = monthOf();
      const sessions = await todaySessions(u.role === 'teacher' ? u.id : null);
      const flashMsg = takeFlash(req);

      // ---------------- TEACHER ----------------
      if (u.role === 'teacher') {
        const next = (await db.query(
          `SELECT s.id, s.batch_id, s.starts_at, s.duration_min, s.topic, s.teacher_checkin_at, b.name AS batch, b.room, b.course_id,
                  (SELECT COUNT(*) FROM enrollments e WHERE e.batch_id = s.batch_id AND e.active)::int AS enrolled,
                  (SELECT COUNT(*) FROM attendance a WHERE a.session_id = s.id)::int AS present
             FROM class_sessions s JOIN batches b ON b.id = s.batch_id
            WHERE (s.teacher_id = $1 OR b.teacher_id = $1) AND s.starts_at + make_interval(mins => s.duration_min) > now()
            ORDER BY s.starts_at LIMIT 6`, [u.id])).rows.map(sessionState);
        const batches = (await db.query(
          `SELECT b.id, b.name, b.schedule, b.course_id,
                  (SELECT COUNT(*) FROM enrollments e WHERE e.batch_id = b.id AND e.active)::int AS students,
                  (SELECT COUNT(*) FROM class_sessions s WHERE s.batch_id = b.id AND s.starts_at < now())::int AS held,
                  (SELECT COUNT(*) FROM attendance a JOIN class_sessions s ON s.id = a.session_id WHERE s.batch_id = b.id)::int AS present_total,
                  (SELECT COALESCE(SUM(t.seconds), 0) FROM study_time t JOIN enrollments e ON e.user_id = t.user_id
                    WHERE e.batch_id = b.id AND e.active AND t.day >= ${LOCAL_NOW}::date - 6)::int AS study7
             FROM batches b WHERE b.teacher_id = $1 AND b.active ORDER BY b.name`, [u.id])).rows;
        batches.forEach((b) => { b.att = b.held && b.students ? (b.present_total / (b.held * b.students)) * 100 : null; });
        const kpi = (await teacherKpi(start, u.id))[0] || null;
        const ratings = (await db.query(
          `SELECT r.score, r.comment, r.created_at, b.name AS batch FROM ratings r
             JOIN class_sessions s ON s.id = r.session_id JOIN batches b ON b.id = s.batch_id
            WHERE s.teacher_id = $1 AND r.comment IS NOT NULL AND r.comment <> '' ORDER BY r.created_at DESC LIMIT 4`, [u.id])).rows;
        const idle = await idleStudents(u.id, 8);
        const checkin = await app.locals.staffCheckinToday(u.id);
        return res.render('staff/home-teacher', { next, batches, kpi, ratings, idle, month, checkin, flash: flashMsg, active: 'home' });
      }

      // ---------------- MD (admin / manager) ----------------
      if (['admin', 'manager'].includes(u.role)) {
        const counts = (await db.query(
          `SELECT (SELECT COUNT(*) FROM users WHERE role = 'student' AND active AND NOT pending)::int AS students,
                  (SELECT COUNT(*) FROM users WHERE role = 'student' AND pending)::int AS pending,
                  (SELECT COUNT(*) FROM batches WHERE active)::int AS batches,
                  (SELECT COUNT(*) FROM users WHERE role IN ('teacher','academic') AND active)::int AS teachers,
                  (SELECT COUNT(*) FROM users WHERE role = 'student' AND created_at >= $1::date)::int AS new_month,
                  (SELECT COUNT(DISTINCT user_id) FROM study_time WHERE day >= ${LOCAL_NOW}::date - 6)::int AS learners7,
                  (SELECT COALESCE(SUM(seconds), 0) FROM study_time WHERE day >= ${LOCAL_NOW}::date - 6)::int AS study7`, [start])).rows[0];
        const att = (await db.query(
          `SELECT COALESCE(SUM((SELECT COUNT(*) FROM attendance a WHERE a.session_id = s.id)), 0)::int AS present,
                  COALESCE(SUM((SELECT COUNT(*) FROM enrollments e WHERE e.batch_id = s.batch_id AND e.active)), 0)::int AS seats
             FROM class_sessions s WHERE s.starts_at >= now() - interval '7 days' AND s.starts_at < now()`)).rows[0];
        const money = (await db.query(
          `SELECT (SELECT COALESCE(SUM(amount), 0) FROM payments WHERE for_month = $1::date)::int AS income,
                  (SELECT COALESCE(SUM(amount), 0) FROM expenses WHERE spent_on >= $1::date AND spent_on < $1::date + interval '1 month')::int AS expenses,
                  (SELECT COALESCE(SUM(b.monthly_fee), 0) FROM enrollments e JOIN batches b ON b.id = e.batch_id
                    WHERE e.active AND b.active AND (b.start_date IS NULL OR b.start_date < $1::date + interval '1 month'))::int AS due`, [start])).rows[0];
        const teachers = await teacherKpi(start, null);
        money.teacherPay = teachers.reduce((a, t) => a + t.pay, 0);
        money.profit = money.income - money.expenses - money.teacherPay;
        money.outstanding = Math.max(0, money.due - money.income);
        const byCourse = (await db.query(
          `SELECT b.course_id, COUNT(DISTINCT e.user_id)::int AS n FROM enrollments e JOIN batches b ON b.id = e.batch_id
            WHERE e.active AND b.active GROUP BY b.course_id`)).rows;
        const interest = (await db.query(
          `SELECT interest AS course_id, COUNT(*)::int AS n FROM users WHERE role = 'student' AND interest IS NOT NULL GROUP BY interest`)).rows;
        const courses = catalog.courses.map((c) => ({
          id: c.id, no: c.no, short: c.short,
          enrolled: (byCourse.find((x) => x.course_id === c.id) || {}).n || 0,
          interest: (interest.find((x) => x.course_id === c.id) || {}).n || 0
        }));
        const cMax = Math.max(1, ...courses.map((c) => Math.max(c.enrolled, c.interest)));
        courses.forEach((c) => { c.pe = Math.round(c.enrolled / cMax * 100); c.pi = Math.round(c.interest / cMax * 100); });
        const pending = await pendingSignups();
        return res.render('staff/home-md', { counts, att, money, teachers, courses, sessions, pending, month, flash: flashMsg, active: 'home' });
      }

      // ---------------- STAFF (front desk / academic lead) ----------------
      const pending = await pendingSignups();
      let unpaid = [];
      if (u.role === 'frontdesk') {
        unpaid = (await db.query(
          `SELECT u.id AS user_id, u.name, u.student_code, u.phone, b.name AS batch, b.monthly_fee AS due,
                  COALESCE((SELECT SUM(amount) FROM payments p WHERE p.user_id = u.id AND p.batch_id = b.id AND p.for_month = $1::date), 0)::int AS paid
             FROM enrollments e JOIN users u ON u.id = e.user_id JOIN batches b ON b.id = e.batch_id
            WHERE e.active AND b.active AND b.monthly_fee > 0 AND (b.start_date IS NULL OR b.start_date < ($1::date + interval '1 month'))
            ORDER BY b.name, u.name`, [start])).rows.filter((r) => r.paid < r.due);
      }
      const idle = await idleStudents(null, 10);
      const week = (await db.query(
        `SELECT s.id, s.batch_id, s.starts_at, b.name AS batch, t.name AS teacher, s.teacher_checkin_at
           FROM class_sessions s JOIN batches b ON b.id = s.batch_id LEFT JOIN users t ON t.id = s.teacher_id
          WHERE s.starts_at > now() AND s.starts_at < now() + interval '7 days' AND (s.starts_at AT TIME ZONE '${TZ}')::date > ${LOCAL_NOW}::date
          ORDER BY s.starts_at LIMIT 10`)).rows;
      res.render('staff/home-staff', { sessions, pending, unpaid, idle, week, month, flash: flashMsg, active: 'home' });
    } catch (e) { next(e); }
  });
};
