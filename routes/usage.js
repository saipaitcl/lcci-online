// Study time — record heartbeats from students, and show staff when / how long students study.

module.exports = function (app, { db, needLogin, needStaff, TZ, catalog }) {
  const BEAT = 30;               // seconds added per heartbeat
  const DAY_CAP = 12 * 3600;     // never count more than 12 h a day for one student
  const LOCAL = `(now() AT TIME ZONE '${TZ}')`;

  // ---------- heartbeat from public/track.js ----------
  app.post('/track', needLogin, async (req, res) => {
    try {
      const u = req.session.user;
      if (u.role !== 'student') return res.json({ ok: true });
      const now = Date.now();
      if (req.session.lastBeat && now - req.session.lastBeat < 20000) return res.json({ ok: true }); // too soon — ignore
      req.session.lastBeat = now;
      const page = String((req.body && req.body.page) || '');
      const lessonId = catalog.lessonById[page] ? page : '';
      const today = (await db.query(
        `SELECT COALESCE(SUM(seconds), 0)::int AS s FROM study_time WHERE user_id = $1 AND day = ${LOCAL}::date`, [u.id])).rows[0].s;
      if (today < DAY_CAP) {
        await db.query(
          `INSERT INTO study_time (user_id, day, hour, lesson_id, seconds)
           VALUES ($1, ${LOCAL}::date, EXTRACT(HOUR FROM ${LOCAL})::int, $2, $3)
           ON CONFLICT (user_id, day, hour, lesson_id) DO UPDATE SET seconds = study_time.seconds + EXCLUDED.seconds`,
          [u.id, lessonId, BEAT]);
      }
      await db.query('UPDATE users SET last_seen_at = now() WHERE id = $1', [u.id]);
      res.json({ ok: true });
    } catch (e) { res.status(500).json({ ok: false }); }
  });

  // Which students may this staff member see? (teachers: only students in their own batches)
  async function visibleBatches(req) {
    const u = req.session.user;
    const q = u.role === 'teacher'
      ? await db.query('SELECT id, name FROM batches WHERE teacher_id = $1 ORDER BY name', [u.id])
      : await db.query('SELECT id, name FROM batches ORDER BY name');
    return q.rows;
  }
  function studentFilter(req, batchId, params) {
    // returns SQL condition on users u
    const u = req.session.user;
    if (batchId) { params.push(batchId); return `u.id IN (SELECT user_id FROM enrollments WHERE batch_id = $${params.length} AND active)`; }
    if (u.role === 'teacher') {
      params.push(u.id);
      return `u.id IN (SELECT e.user_id FROM enrollments e JOIN batches b ON b.id = e.batch_id WHERE b.teacher_id = $${params.length} AND e.active)`;
    }
    return 'TRUE';
  }
  const HOUR_LABEL = (h) => (h === 0 ? '12AM' : h < 12 ? h + 'AM' : h === 12 ? '12PM' : (h - 12) + 'PM');
  const DAY_NAMES = ['နွေ', 'တနင်္လာ', 'အင်္ဂါ', 'ဗုဒ္ဓ', 'ကြာ', 'သောကြာ', 'စနေ'];

  // ---------- overview ----------
  app.get('/staff/usage', needLogin, needStaff, async (req, res, next) => {
    try {
      const days = [7, 14, 30].includes(parseInt(req.query.days, 10)) ? parseInt(req.query.days, 10) : 7;
      const batches = await visibleBatches(req);
      let batchId = parseInt(req.query.batch, 10) || null;
      if (batchId && !batches.some((b) => b.id === batchId)) batchId = null;

      const params = [days];
      const cond = studentFilter(req, batchId, params);
      const since = `${LOCAL}::date - ($1::int - 1)`;

      const students = (await db.query(
        `SELECT u.id, u.name, u.student_code, GREATEST(u.last_seen_at, u.last_login_at) AS last_seen_at,
                COALESCE(SUM(t.seconds), 0)::int AS secs,
                COUNT(DISTINCT t.day)::int AS active_days,
                (SELECT string_agg(b.name, ', ') FROM enrollments e JOIN batches b ON b.id = e.batch_id WHERE e.user_id = u.id AND e.active) AS batches
           FROM users u LEFT JOIN study_time t ON t.user_id = u.id AND t.day >= ${since}
          WHERE u.role = 'student' AND u.active AND NOT u.pending AND ${cond}
          GROUP BY u.id ORDER BY secs DESC, GREATEST(u.last_seen_at, u.last_login_at) DESC NULLS LAST, u.name`, params)).rows;
      const ids = students.map((s) => s.id);

      // per-day totals (for the chart) and per-student per-day (for sparklines)
      const daily = (await db.query(
        `SELECT d::date AS day, COALESCE(SUM(t.seconds), 0)::int AS secs, COUNT(DISTINCT t.user_id)::int AS people
           FROM generate_series(${since}, ${LOCAL}::date, '1 day') d
           LEFT JOIN study_time t ON t.day = d::date AND t.user_id = ANY($2::int[])
          GROUP BY d ORDER BY d`, [days, ids])).rows;
      const perDay = (await db.query(
        `SELECT user_id, day, SUM(seconds)::int AS secs FROM study_time
          WHERE day >= ${since} AND user_id = ANY($2::int[]) GROUP BY user_id, day`, [days, ids])).rows;
      const hours = (await db.query(
        `SELECT hour, SUM(seconds)::int AS secs FROM study_time
          WHERE day >= ${since} AND user_id = ANY($2::int[]) GROUP BY hour`, [days, ids])).rows;
      const today = (await db.query(
        `SELECT COUNT(DISTINCT user_id)::int AS n FROM study_time WHERE day = ${LOCAL}::date AND user_id = ANY($1::int[])`, [ids])).rows[0].n;

      const dayList = daily.map((d) => d.day);
      const spark = {};
      perDay.forEach((r) => { (spark[r.user_id] = spark[r.user_id] || {})[r.day] = r.secs; });
      students.forEach((s) => {
        const row = spark[s.id] || {};
        const mx = Math.max(60, ...dayList.map((d) => row[d] || 0));
        s.spark = dayList.map((d) => ({ day: d, secs: row[d] || 0, h: row[d] ? Math.max(8, Math.round(row[d] / mx * 100)) : 0 }));
      });

      const hourArr = Array.from({ length: 24 }, (_, h) => ({ h, label: HOUR_LABEL(h), secs: 0 }));
      hours.forEach((r) => { hourArr[r.hour].secs = r.secs; });
      const hMax = Math.max(60, ...hourArr.map((x) => x.secs));
      hourArr.forEach((x) => { x.pct = x.secs ? Math.max(4, Math.round(x.secs / hMax * 100)) : 0; });
      const peak = hourArr.slice().sort((a, b) => b.secs - a.secs).filter((x) => x.secs).slice(0, 3);

      const dMax = Math.max(60, ...daily.map((d) => d.secs));
      daily.forEach((d) => {
        const dt = new Date(d.day + 'T00:00:00');
        d.label = days <= 14 ? DAY_NAMES[dt.getDay()] : String(dt.getDate());
        d.date = dt.getDate() + '/' + (dt.getMonth() + 1);
        d.pct = d.secs ? Math.max(4, Math.round(d.secs / dMax * 100)) : 0;
      });

      const total = students.reduce((t, s) => t + s.secs, 0);
      const active = students.filter((s) => s.secs > 0).length;
      res.render('staff/usage', {
        students, daily, hourArr, peak, days, batches, batchId, today, total, activeN: active,
        avg: active ? total / active : 0, active: 'usage'
      });
    } catch (e) { next(e); }
  });

  // ---------- one student ----------
  app.get('/staff/usage/:uid', needLogin, needStaff, async (req, res, next) => {
    try {
      const params = [parseInt(req.params.uid, 10) || 0];
      const cond = studentFilter(req, null, params);
      const st = (await db.query(
        `SELECT u.id, u.name, u.student_code, u.phone, GREATEST(u.last_seen_at, u.last_login_at) AS last_seen_at, u.created_at FROM users u
          WHERE u.id = $1 AND u.role = 'student' AND ${cond}`, params)).rows[0];
      if (!st) return res.redirect('/staff/usage');

      const daily = (await db.query(
        `SELECT d::date AS day, COALESCE(SUM(t.seconds), 0)::int AS secs
           FROM generate_series(${LOCAL}::date - 29, ${LOCAL}::date, '1 day') d
           LEFT JOIN study_time t ON t.day = d::date AND t.user_id = $1 GROUP BY d ORDER BY d`, [st.id])).rows;
      const hours = (await db.query(
        `SELECT hour, SUM(seconds)::int AS secs FROM study_time WHERE user_id = $1 AND day >= ${LOCAL}::date - 29 GROUP BY hour`, [st.id])).rows;
      const lessons = (await db.query(
        `SELECT t.lesson_id, SUM(t.seconds)::int AS secs, MAX(t.day) AS last_day, p.completed_at, p.quiz_score, p.quiz_total
           FROM study_time t LEFT JOIN progress p ON p.user_id = t.user_id AND p.lesson_id = t.lesson_id
          WHERE t.user_id = $1 AND t.lesson_id <> ''
          GROUP BY t.lesson_id, p.completed_at, p.quiz_score, p.quiz_total ORDER BY MAX(t.day) DESC, secs DESC LIMIT 40`, [st.id])).rows;
      const totals = (await db.query(
        `SELECT COALESCE(SUM(seconds), 0)::int AS all_secs,
                COALESCE(SUM(seconds) FILTER (WHERE day >= ${LOCAL}::date - 6), 0)::int AS week_secs,
                COUNT(DISTINCT day) FILTER (WHERE day >= ${LOCAL}::date - 29)::int AS days30
           FROM study_time WHERE user_id = $1`, [st.id])).rows[0];

      const dMax = Math.max(60, ...daily.map((d) => d.secs));
      daily.forEach((d) => {
        const dt = new Date(d.day + 'T00:00:00');
        d.label = String(dt.getDate()); d.date = dt.getDate() + '/' + (dt.getMonth() + 1) + ' ' + DAY_NAMES[dt.getDay()];
        d.pct = d.secs ? Math.max(4, Math.round(d.secs / dMax * 100)) : 0;
      });
      const hourArr = Array.from({ length: 24 }, (_, h) => ({ h, label: HOUR_LABEL(h), secs: 0 }));
      hours.forEach((r) => { hourArr[r.hour].secs = r.secs; });
      const hMax = Math.max(60, ...hourArr.map((x) => x.secs));
      hourArr.forEach((x) => { x.pct = x.secs ? Math.max(4, Math.round(x.secs / hMax * 100)) : 0; });
      const peak = hourArr.slice().sort((a, b) => b.secs - a.secs).filter((x) => x.secs).slice(0, 3);
      lessons.forEach((l) => {
        const ls = catalog.lessonById[l.lesson_id];
        const c = ls && catalog.courseById[ls.courseId];
        l.title = ls ? ls.title : l.lesson_id;
        l.course = c ? c.short : '';
      });
      res.render('staff/usage-student', { st, daily, hourArr, peak, lessons, totals, active: 'usage' });
    } catch (e) { next(e); }
  });
};
