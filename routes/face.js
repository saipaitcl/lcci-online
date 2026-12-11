// Face attendance — register a student's face (with consent), then scan faces at the classroom kiosk.
// Privacy: no photo is ever sent or stored. The browser turns the camera image into 128 numbers
// (a face descriptor); only those numbers are saved, and matching happens on the server.

module.exports = function (app, { db, needLogin, needStaff, TZ }) {
  const MATCH_MAX = 0.45;      // distance below this = same person (face-api default 0.6 is too loose)
  const MATCH_MARGIN = 0.06;   // best match must beat the 2nd best by this much
  const DUPLICATE_MAX = 0.40;  // registering a face this close to another student's is refused
  const CHECKIN_EARLY_MIN = 15;

  const flash = (req, type, msg) => { req.session.flash = { [type]: msg }; };
  const takeFlash = (req) => { const f = req.session.flash; delete req.session.flash; return f; };

  function distance(a, b) {
    let s = 0;
    for (let i = 0; i < 128; i++) { const d = a[i] - b[i]; s += d * d; }
    return Math.sqrt(s);
  }
  function cleanDescriptor(d) {
    if (!Array.isArray(d) || d.length !== 128) return null;
    const out = d.map(Number);
    return out.every((x) => Number.isFinite(x) && Math.abs(x) < 10) ? out : null;
  }
  function windowOpen(s) {
    const start = new Date(s.starts_at).getTime();
    const now = Date.now();
    return now >= start - CHECKIN_EARLY_MIN * 60000 && now <= start + s.duration_min * 60000;
  }

  // Teachers only see their own batches (same rule as routes/staff.js)
  async function loadBatch(req, id) {
    const b = (await db.query('SELECT * FROM batches WHERE id = $1', [id])).rows[0];
    if (!b) return null;
    if (req.session.user.role === 'teacher' && b.teacher_id !== req.session.user.id) return null;
    return b;
  }
  async function loadSession(req, id) {
    const s = (await db.query(
      `SELECT s.*, b.name AS batch_name, b.teacher_id AS batch_teacher FROM class_sessions s
         JOIN batches b ON b.id = s.batch_id WHERE s.id = $1`, [id])).rows[0];
    if (!s) return null;
    const u = req.session.user;
    if (u.role === 'teacher' && s.teacher_id !== u.id && s.batch_teacher !== u.id) return null;
    return s;
  }
  // Is this student in a batch the current staff member may manage?
  async function studentInMyBatch(req, uid, batchId) {
    const b = await loadBatch(req, batchId);
    if (!b) return null;
    const st = (await db.query(
      `SELECT u.id, u.name, u.student_code FROM enrollments e JOIN users u ON u.id = e.user_id
        WHERE e.batch_id = $1 AND e.user_id = $2 AND e.active AND u.role = 'student'`, [b.id, uid])).rows[0];
    return st ? { b, st } : null;
  }

  // ---------- list of students in a batch + face status ----------
  app.get('/staff/batches/:id/faces', needLogin, needStaff, async (req, res, next) => {
    try {
      const b = await loadBatch(req, req.params.id);
      if (!b) return res.redirect('/staff/batches');
      const { rows } = await db.query(
        `SELECT u.id, u.name, u.student_code, f.created_at AS face_at, f.consent_by
           FROM enrollments e JOIN users u ON u.id = e.user_id LEFT JOIN face_profiles f ON f.user_id = u.id
          WHERE e.batch_id = $1 AND e.active ORDER BY u.name`, [b.id]);
      res.render('staff/faces', { b, rows, flash: takeFlash(req), active: 'batches' });
    } catch (e) { next(e); }
  });

  // ---------- register a face ----------
  app.get('/staff/batches/:bid/faces/:uid', needLogin, needStaff, async (req, res, next) => {
    try {
      const ok = await studentInMyBatch(req, req.params.uid, req.params.bid);
      if (!ok) return res.redirect('/staff/batches');
      const has = (await db.query('SELECT 1 FROM face_profiles WHERE user_id = $1', [ok.st.id])).rows[0];
      res.render('staff/face-enroll', { b: ok.b, st: ok.st, has: !!has, active: 'batches' });
    } catch (e) { next(e); }
  });

  app.post('/staff/batches/:bid/faces/:uid', needLogin, needStaff, async (req, res, next) => {
    try {
      const ok = await studentInMyBatch(req, req.params.uid, req.params.bid);
      if (!ok) return res.status(403).json({ error: 'ခွင့်မရှိပါ။' });
      const d = cleanDescriptor(req.body.descriptor);
      const consent = String(req.body.consent_by || '').trim().slice(0, 120);
      if (!d) return res.status(400).json({ error: 'မျက်နှာ data မမှန်ပါ — ပြန်ကြိုးစားပါ။' });
      if (!consent || req.body.consent !== true) return res.status(400).json({ error: 'သဘောတူညီချက် လိုအပ်ပါတယ်။' });
      // Refuse if this face already belongs to someone else
      const others = (await db.query(
        'SELECT f.user_id, f.descriptor, u.name FROM face_profiles f JOIN users u ON u.id = f.user_id WHERE f.user_id <> $1', [ok.st.id])).rows;
      for (const o of others) {
        if (distance(d, o.descriptor) < DUPLICATE_MAX) {
          return res.status(409).json({ error: `ဒီမျက်နှာက «${o.name}» နဲ့ အရမ်းတူနေပါတယ်။ ကျောင်းသား မှန်မမှန် စစ်ပါ။` });
        }
      }
      const samples = Math.max(1, Math.min(20, parseInt(req.body.samples, 10) || 1));
      await db.query(
        `INSERT INTO face_profiles (user_id, descriptor, samples, consent_by, enrolled_by) VALUES ($1, $2, $3, $4, $5)
         ON CONFLICT (user_id) DO UPDATE SET descriptor = EXCLUDED.descriptor, samples = EXCLUDED.samples,
           consent_by = EXCLUDED.consent_by, enrolled_by = EXCLUDED.enrolled_by, created_at = now()`,
        [ok.st.id, d, samples, consent, req.session.user.id]);
      flash(req, 'ok', `${ok.st.name} ရဲ့ မျက်နှာ မှတ်ပြီးပါပြီ။`);
      res.json({ ok: true, next: `/staff/batches/${ok.b.id}/faces` });
    } catch (e) { next(e); }
  });

  app.post('/staff/batches/:bid/faces/:uid/delete', needLogin, needStaff, async (req, res, next) => {
    try {
      const ok = await studentInMyBatch(req, req.params.uid, req.params.bid);
      if (!ok) return res.redirect('/staff/batches');
      await db.query('DELETE FROM face_profiles WHERE user_id = $1', [ok.st.id]);
      flash(req, 'ok', `${ok.st.name} ရဲ့ မျက်နှာ data ကို ဖျက်ပြီးပါပြီ။`);
      res.redirect(`/staff/batches/${ok.b.id}/faces`);
    } catch (e) { next(e); }
  });

  // A student can delete their own face data any time
  app.post('/me/face/delete', needLogin, async (req, res, next) => {
    try {
      await db.query('DELETE FROM face_profiles WHERE user_id = $1', [req.session.user.id]);
      flash(req, 'ok', 'မျက်နှာ data ကို ဖျက်ပြီးပါပြီ။ QR နဲ့ ဆက် check-in လုပ်လို့ရပါတယ်။');
      res.redirect('/dashboard');
    } catch (e) { next(e); }
  });

  // ---------- classroom kiosk ----------
  async function presence(s) {
    const { rows } = await db.query(
      `SELECT u.name, a.checked_at, (f.user_id IS NOT NULL) AS has_face FROM enrollments e JOIN users u ON u.id = e.user_id
         LEFT JOIN attendance a ON a.session_id = $1 AND a.user_id = u.id
         LEFT JOIN face_profiles f ON f.user_id = u.id
        WHERE e.batch_id = $2 AND e.active ORDER BY a.checked_at NULLS LAST, u.name`, [s.id, s.batch_id]);
    return rows;
  }

  app.get('/staff/sessions/:id/face', needLogin, needStaff, async (req, res, next) => {
    try {
      const s = await loadSession(req, req.params.id);
      if (!s) return res.status(404).render('error', { message: 'အတန်းချိန် မတွေ့ပါ။', active: '' });
      const people = await presence(s);
      res.render('staff/face-kiosk', { s, people, open: windowOpen(s), active: 'batches' });
    } catch (e) { next(e); }
  });

  app.post('/staff/sessions/:id/face-match', needLogin, needStaff, async (req, res, next) => {
    try {
      const s = await loadSession(req, req.params.id);
      if (!s) return res.status(404).json({ status: 'error' });
      if (!windowOpen(s)) return res.json({ status: 'closed' });
      const d = cleanDescriptor(req.body.descriptor);
      if (!d) return res.status(400).json({ status: 'error' });
      const { rows } = await db.query(
        `SELECT u.id, u.name, f.descriptor FROM enrollments e JOIN users u ON u.id = e.user_id
           JOIN face_profiles f ON f.user_id = u.id
          WHERE e.batch_id = $1 AND e.active AND u.active`, [s.batch_id]);
      let best = null; let second = Infinity;
      for (const r of rows) {
        const dist = distance(d, r.descriptor);
        if (!best || dist < best.dist) { if (best) second = best.dist; best = { ...r, dist }; } else if (dist < second) second = dist;
      }
      if (!best || best.dist > MATCH_MAX) return res.json({ status: 'unknown' });
      if (second - best.dist < MATCH_MARGIN) return res.json({ status: 'unsure' });
      const ins = await db.query(
        `INSERT INTO attendance (session_id, user_id, method) VALUES ($1, $2, 'face') ON CONFLICT DO NOTHING RETURNING checked_at`,
        [s.id, best.id]);
      const people = await presence(s);
      res.json({
        status: ins.rowCount ? 'ok' : 'already', name: best.name,
        time: new Date().toLocaleTimeString('en-GB', { timeZone: TZ, hour: '2-digit', minute: '2-digit', hour12: true }),
        present: people.filter((p) => p.checked_at).length, total: people.length,
        people: people.map((p) => ({ name: p.name, ok: !!p.checked_at }))
      });
    } catch (e) { next(e); }
  });
};
