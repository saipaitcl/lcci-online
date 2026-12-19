// Lesson videos + lesson editor.
// Staff (admin / manager / academic / teacher) can add videos to any lesson and revise its text and quiz.
// The built-in lesson (content/*.js) is kept untouched; edits are stored in lesson_edits and laid on top,
// so "မူလအတိုင်း ပြန်ထား" (reset) always works.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const multer = require('multer');

module.exports = function (app, { db, needLogin, needRole, catalog }) {
  const EDITORS = ['admin', 'manager', 'academic', 'teacher'];
  const UPLOAD_DIR = process.env.UPLOAD_DIR || path.join(__dirname, '..', '..', 'uploads');
  const VIDEO_DIR = path.join(UPLOAD_DIR, 'videos');
  fs.mkdirSync(VIDEO_DIR, { recursive: true });
  const MAX_MB = parseInt(process.env.VIDEO_MAX_MB, 10) || 1024;
  const OK_TYPES = { 'video/mp4': '.mp4', 'video/webm': '.webm', 'video/quicktime': '.mov', 'video/x-m4v': '.m4v' };

  const upload = multer({
    storage: multer.diskStorage({
      destination: VIDEO_DIR,
      filename: (req, file, cb) => cb(null, crypto.randomBytes(12).toString('hex') + (OK_TYPES[file.mimetype] || '.mp4'))
    }),
    limits: { fileSize: MAX_MB * 1024 * 1024, files: 1 },
    fileFilter: (req, file, cb) => cb(null, !!OK_TYPES[file.mimetype])
  });

  // ---------- lesson files (practice sheets, answer keys) ----------
  const FILE_DIR = path.join(UPLOAD_DIR, 'files');
  fs.mkdirSync(FILE_DIR, { recursive: true });
  const FILE_EXT = ['.xlsx', '.xls', '.csv', '.pdf', '.docx', '.doc', '.pptx', '.zip'];
  const fileUpload = multer({
    storage: multer.diskStorage({
      destination: FILE_DIR,
      filename: (req, file, cb) => cb(null, crypto.randomBytes(12).toString('hex') + path.extname(file.originalname).toLowerCase())
    }),
    limits: { fileSize: 50 * 1024 * 1024, files: 1 },
    fileFilter: (req, file, cb) => cb(null, FILE_EXT.includes(path.extname(file.originalname).toLowerCase()))
  });
  app.locals.fileDir = FILE_DIR;
  app.locals.lessonUploads = async (lessonId) =>
    (await db.query('SELECT id, title, descr, orig_name, size_bytes, staff_only FROM lesson_files WHERE lesson_id = $1 ORDER BY id', [lessonId])).rows;

  const flash = (req, type, msg) => { req.session.flash = { [type]: msg }; };
  const takeFlash = (req) => { const f = req.session.flash; delete req.session.flash; return f; };

  // ---------- text <-> simple markup (**bold**, `code`, new line) ----------
  const decode = (t) => t.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
  const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  function toEdit(html) {
    if (html == null) return '';
    return decode(String(html)
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<b>([\s\S]*?)<\/b>/gi, '**$1**')
      .replace(/<strong>([\s\S]*?)<\/strong>/gi, '**$1**')
      .replace(/<code>([\s\S]*?)<\/code>/gi, '`$1`')
      .replace(/<[^>]+>/g, ''));
  }
  function toHtml(text) {
    if (text == null) return '';
    return esc(String(text).trim())
      .replace(/\*\*([\s\S]+?)\*\*/g, '<b>$1</b>')
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\r?\n/g, '<br>');
  }
  const lines = (t) => String(t || '').split(/\r?\n/).map((s) => s.trim()).filter(Boolean);

  // ---------- apply stored edits on top of the built-in lessons ----------
  const clone = (o) => (o == null ? o : JSON.parse(JSON.stringify(o)));
  function applyEdit(ls, data) {
    if (ls._orig === undefined) ls._orig = { title: ls.title, en: ls.en, simple: ls.simple, content: clone(ls.content) };
    const o = ls._orig;
    ls.title = (data && data.title) || o.title;
    ls.en = (data && data.en) || o.en;
    ls.simple = (data && data.simple) || o.simple;
    const c = clone(o.content) || {
      what: { heading: '', body: '' }, why: { heading: '', body: '' },
      how: { heading: 'ဘယ်လိုလုပ်လဲ', rules: [], example: null, glossary: [] }, quiz: [], takeaways: []
    };
    if (data) {
      if (data.what) { c.what.heading = data.what.heading || c.what.heading; c.what.body = toHtml(data.what.body); c.what.example = data.what.example ? toHtml(data.what.example) : undefined; }
      if (data.why) { c.why.heading = data.why.heading || c.why.heading; c.why.body = toHtml(data.why.body); }
      if (data.steps) {
        c.how.example = c.how.example || { title: 'ဥပမာ', steps: [] };
        if (data.exTitle) c.how.example.title = data.exTitle;
        c.how.example.steps = data.steps.map(toHtml);
      }
      if (data.check !== undefined && c.how.example) c.how.example.check = data.check || undefined;
      if (data.takeaways) c.takeaways = data.takeaways;
      if (data.quiz) c.quiz = data.quiz.map((q) => ({ text: q.text, opts: q.opts, right: q.right, ok: 'မှန်ပါတယ်! ' + (q.ok || ''), no: q.no || 'ပြန်စဉ်းစားကြည့်ပါ။' }));
      c.note = data.note ? toHtml(data.note) : undefined;
    }
    ls.content = c;
    ls.edited = data ? { at: data._at, by: data._by } : null;
    // lessonById holds copies — update the lesson object inside the course too (course page, lists)
    const crs = catalog.courseById[ls.courseId];
    const lv = crs && crs.levels.find((l) => l.n === ls.level);
    const raw = lv && lv.lessons[ls.index];
    if (raw && raw !== ls) Object.assign(raw, { title: ls.title, en: ls.en, simple: ls.simple, content: ls.content, edited: ls.edited });
  }
  async function loadEdits() {
    const rows = (await db.query('SELECT e.lesson_id, e.data, e.updated_at, u.name FROM lesson_edits e LEFT JOIN users u ON u.id = e.updated_by')).rows;
    for (const r of rows) {
      const ls = catalog.lessonById[r.lesson_id];
      if (ls) applyEdit(ls, { ...r.data, _at: r.updated_at, _by: r.name });
    }
  }
  app.locals.loadLessonEdits = loadEdits; // called once the database is ready

  // ---------- videos for a lesson (used by the lesson page) ----------
  app.locals.lessonVideos = async (lessonId) =>
    (await db.query('SELECT id, title, kind, youtube_id, duration_sec, mime FROM lesson_videos WHERE lesson_id = $1 ORDER BY sort, id', [lessonId])).rows;
  app.locals.videoCounts = async () => {
    const m = {};
    (await db.query('SELECT lesson_id, COUNT(*)::int AS n FROM lesson_videos GROUP BY lesson_id')).rows.forEach((r) => { m[r.lesson_id] = r.n; });
    return m;
  };

  // Stream a video (logged-in users only; Range requests work for seeking)
  app.get('/media/video/:id', needLogin, async (req, res, next) => {
    try {
      const v = (await db.query("SELECT file_name, mime FROM lesson_videos WHERE id = $1 AND kind = 'file'", [req.params.id])).rows[0];
      if (!v) return res.sendStatus(404);
      const file = path.join(VIDEO_DIR, path.basename(v.file_name));
      if (!fs.existsSync(file)) return res.sendStatus(404);
      res.sendFile(file, { headers: { 'Content-Type': v.mime || 'video/mp4', 'Cache-Control': 'private, max-age=86400' } });
    } catch (e) { next(e); }
  });

  // ---------- list of all lessons to revise ----------
  app.get('/staff/lessons', needLogin, needRole(...EDITORS), async (req, res, next) => {
    try {
      const course = catalog.courseById[req.query.course] || catalog.courses[0];
      const counts = await app.locals.videoCounts();
      res.render('staff/lessons', { courses: catalog.courses, course, counts, flash: takeFlash(req), active: 'lessons' });
    } catch (e) { next(e); }
  });

  // ---------- editor page ----------
  app.get('/staff/lessons/:id', needLogin, needRole(...EDITORS), async (req, res, next) => {
    try {
      const ls = catalog.lessonById[req.params.id];
      if (!ls) return res.redirect('/staff/lessons');
      const videos = (await db.query(
        `SELECT v.*, u.name AS uploader FROM lesson_videos v LEFT JOIN users u ON u.id = v.uploaded_by
          WHERE v.lesson_id = $1 ORDER BY v.sort, v.id`, [ls.id])).rows;
      const edit = (await db.query('SELECT data FROM lesson_edits WHERE lesson_id = $1', [ls.id])).rows[0];
      const c = ls.content || { what: {}, why: {}, how: {}, quiz: [], takeaways: [] };
      const ex = (c.how && c.how.example) || {};
      const form = {
        title: ls.title, en: ls.en, simple: ls.simple,
        whatHeading: (c.what && c.what.heading) || '', whatBody: toEdit(c.what && c.what.body), whatExample: toEdit(c.what && c.what.example),
        whyHeading: (c.why && c.why.heading) || '', whyBody: toEdit(c.why && c.why.body),
        exTitle: ex.title || '', steps: (ex.steps || []).map(toEdit).join('\n'), check: ex.check || '',
        takeaways: (c.takeaways || []).join('\n'), note: toEdit(c.note),
        quiz: (c.quiz || []).map((q) => ({ text: q.text, opts: q.opts.slice(), right: q.right, ok: String(q.ok || '').replace(/^မှန်ပါတယ်!\s*/, ''), no: q.no || '' }))
      };
      const crs = catalog.courseById[ls.courseId];
      const files = (await db.query(
        `SELECT f.*, u.name AS uploader FROM lesson_files f LEFT JOIN users u ON u.id = f.uploaded_by WHERE f.lesson_id = $1 ORDER BY f.id`, [ls.id])).rows;
      res.render('staff/lesson-edit', { ls, crs, videos, files, form, edited: !!edit, maxMb: MAX_MB, flash: takeFlash(req), active: 'lessons' });
    } catch (e) { next(e); }
  });

  // save text + quiz
  app.post('/staff/lessons/:id/text', needLogin, needRole(...EDITORS), async (req, res, next) => {
    try {
      const ls = catalog.lessonById[req.params.id];
      if (!ls) return res.redirect('/staff/lessons');
      const b = req.body;
      const s = (v, n) => String(v || '').trim().slice(0, n);
      const quiz = [];
      for (let i = 0; i < 8; i++) {
        const text = s(b[`q${i}_text`], 400);
        const opts = [0, 1, 2, 3].map((j) => s(b[`q${i}_o${j}`], 200));
        const filled = opts.map((o, j) => ({ o, j })).filter((x) => x.o);
        if (!text || filled.length < 2) continue;
        const rightOld = parseInt(b[`q${i}_right`], 10);
        const right = filled.findIndex((x) => x.j === rightOld);
        quiz.push({ text, opts: filled.map((x) => x.o), right: right < 0 ? 0 : right, ok: s(b[`q${i}_ok`], 500), no: s(b[`q${i}_no`], 300) });
      }
      const data = {
        title: s(b.title, 120), en: s(b.en, 120), simple: s(b.simple, 200),
        what: { heading: s(b.whatHeading, 200), body: s(b.whatBody, 6000), example: s(b.whatExample, 2000) },
        why: { heading: s(b.whyHeading, 200), body: s(b.whyBody, 4000) },
        exTitle: s(b.exTitle, 200), steps: lines(b.steps).slice(0, 20).map((x) => x.slice(0, 600)), check: s(b.check, 400),
        takeaways: lines(b.takeaways).slice(0, 8).map((x) => x.slice(0, 200)), note: s(b.note, 6000),
        quiz
      };
      if (!data.title || !data.what.body) { flash(req, 'error', 'ခေါင်းစဉ် နဲ့ "ဘာလဲ" ရှင်းလင်းချက် မဖြစ်မနေ လိုပါတယ်။'); return res.redirect(`/staff/lessons/${ls.id}#text`); }
      if (!quiz.length) { flash(req, 'error', 'Quiz မေးခွန်း အနည်းဆုံး ၁ ပုဒ် (အဖြေ ၂ ခုနဲ့) လိုပါတယ်။'); return res.redirect(`/staff/lessons/${ls.id}#quiz`); }
      await db.query(
        `INSERT INTO lesson_edits (lesson_id, data, updated_by, updated_at) VALUES ($1, $2, $3, now())
         ON CONFLICT (lesson_id) DO UPDATE SET data = EXCLUDED.data, updated_by = EXCLUDED.updated_by, updated_at = now()`,
        [ls.id, data, req.session.user.id]);
      applyEdit(ls, { ...data, _at: new Date(), _by: req.session.user.name });
      flash(req, 'ok', 'သင်ခန်းစာ ပြင်ဆင်ချက် သိမ်းပြီးပါပြီ — ကျောင်းသားတွေ ချက်ချင်း မြင်ရပါပြီ။');
      res.redirect(`/staff/lessons/${ls.id}`);
    } catch (e) { next(e); }
  });

  app.post('/staff/lessons/:id/reset', needLogin, needRole('admin', 'manager', 'academic'), async (req, res, next) => {
    try {
      const ls = catalog.lessonById[req.params.id];
      if (!ls) return res.redirect('/staff/lessons');
      await db.query('DELETE FROM lesson_edits WHERE lesson_id = $1', [ls.id]);
      applyEdit(ls, null);
      flash(req, 'ok', 'မူလ သင်ခန်းစာ အတိုင်း ပြန်ထားပြီးပါပြီ။');
      res.redirect(`/staff/lessons/${ls.id}`);
    } catch (e) { next(e); }
  });

  // ---------- videos: upload file ----------
  app.post('/staff/lessons/:id/videos/upload', needLogin, needRole(...EDITORS), (req, res, next) => {
    const ls = catalog.lessonById[req.params.id];
    if (!ls) return res.status(404).json({ error: 'သင်ခန်းစာ မတွေ့ပါ။' });
    upload.single('video')(req, res, async (err) => {
      try {
        if (err) return res.status(400).json({ error: err.code === 'LIMIT_FILE_SIZE' ? `ဖိုင် ${MAX_MB} MB ထက် ကြီးနေပါတယ်။` : 'Upload မအောင်မြင်ပါ — ပြန်ကြိုးစားပါ။' });
        if (!req.file) return res.status(400).json({ error: 'MP4 / WebM / MOV ဗီဒီယိုဖိုင် ရွေးပါ။' });
        const title = String(req.body.title || '').trim().slice(0, 150) || ls.title;
        const dur = Math.round(Number(req.body.duration)) || null;
        const sort = (await db.query('SELECT COALESCE(MAX(sort), 0) + 1 AS s FROM lesson_videos WHERE lesson_id = $1', [ls.id])).rows[0].s;
        await db.query(
          `INSERT INTO lesson_videos (lesson_id, title, kind, file_name, orig_name, mime, size_bytes, duration_sec, sort, uploaded_by)
           VALUES ($1, $2, 'file', $3, $4, $5, $6, $7, $8, $9)`,
          [ls.id, title, req.file.filename, String(req.file.originalname).slice(0, 200), req.file.mimetype, req.file.size, dur, sort, req.session.user.id]);
        flash(req, 'ok', `ဗီဒီယို "${title}" တင်ပြီးပါပြီ။`);
        res.json({ ok: true });
      } catch (e) { next(e); }
    });
  });

  // ---------- lesson files: upload / delete ----------
  app.post('/staff/lessons/:id/files/upload', needLogin, needRole(...EDITORS), (req, res, next) => {
    const ls = catalog.lessonById[req.params.id];
    if (!ls) return res.status(404).json({ error: 'သင်ခန်းစာ မတွေ့ပါ။' });
    fileUpload.single('file')(req, res, async (err) => {
      try {
        if (err) return res.status(400).json({ error: err.code === 'LIMIT_FILE_SIZE' ? 'ဖိုင် 50 MB ထက် ကြီးနေပါတယ်။' : 'Upload မအောင်မြင်ပါ — ပြန်ကြိုးစားပါ။' });
        if (!req.file) return res.status(400).json({ error: 'Excel / PDF / Word / PowerPoint / ZIP ဖိုင် ရွေးပါ။' });
        const orig = path.basename(String(req.file.originalname)).slice(0, 200);
        const title = String(req.body.title || '').trim().slice(0, 150) || orig;
        const staffOnly = req.body.staff_only === '1' || req.body.staff_only === 'on';
        await db.query(
          `INSERT INTO lesson_files (lesson_id, title, descr, file_name, orig_name, size_bytes, staff_only, uploaded_by)
           VALUES ($1, $2, NULLIF($3, ''), $4, $5, $6, $7, $8)`,
          [ls.id, title, String(req.body.descr || '').trim().slice(0, 600), req.file.filename, orig, req.file.size, staffOnly, req.session.user.id]);
        flash(req, 'ok', `ဖိုင် "${title}" တင်ပြီးပါပြီ${staffOnly ? ' (ဆရာ/ဝန်ထမ်းသာ မြင်ရ)' : ''}။`);
        res.json({ ok: true });
      } catch (e) { next(e); }
    });
  });
  app.post('/staff/files/:fid/delete', needLogin, needRole(...EDITORS), async (req, res, next) => {
    try {
      const f = (await db.query('SELECT * FROM lesson_files WHERE id = $1', [req.params.fid])).rows[0];
      if (!f) return res.redirect('/staff/lessons');
      await db.query('DELETE FROM lesson_files WHERE id = $1', [f.id]);
      fs.unlink(path.join(FILE_DIR, path.basename(f.file_name)), () => {});
      flash(req, 'ok', `ဖိုင် "${f.title}" ဖျက်ပြီးပါပြီ။`);
      res.redirect(`/staff/lessons/${f.lesson_id}#files`);
    } catch (e) { next(e); }
  });

  // ---------- videos: YouTube link ----------
  function youtubeId(u) {
    const m = String(u || '').trim().match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([A-Za-z0-9_-]{11})/);
    return m ? m[1] : (/^[A-Za-z0-9_-]{11}$/.test(String(u || '').trim()) ? String(u).trim() : null);
  }
  app.post('/staff/lessons/:id/videos/link', needLogin, needRole(...EDITORS), async (req, res, next) => {
    try {
      const ls = catalog.lessonById[req.params.id];
      if (!ls) return res.redirect('/staff/lessons');
      const id = youtubeId(req.body.url);
      if (!id) { flash(req, 'error', 'YouTube link မမှန်ပါ — ဥပမာ https://youtu.be/xxxxxxxxxxx'); return res.redirect(`/staff/lessons/${ls.id}#videos`); }
      const title = String(req.body.title || '').trim().slice(0, 150) || ls.title;
      const sort = (await db.query('SELECT COALESCE(MAX(sort), 0) + 1 AS s FROM lesson_videos WHERE lesson_id = $1', [ls.id])).rows[0].s;
      await db.query(
        `INSERT INTO lesson_videos (lesson_id, title, kind, youtube_id, sort, uploaded_by) VALUES ($1, $2, 'youtube', $3, $4, $5)`,
        [ls.id, title, id, sort, req.session.user.id]);
      flash(req, 'ok', `YouTube ဗီဒီယို "${title}" ထည့်ပြီးပါပြီ။`);
      res.redirect(`/staff/lessons/${ls.id}#videos`);
    } catch (e) { next(e); }
  });

  app.post('/staff/videos/:vid/:action', needLogin, needRole(...EDITORS), async (req, res, next) => {
    try {
      const v = (await db.query('SELECT * FROM lesson_videos WHERE id = $1', [req.params.vid])).rows[0];
      if (!v) return res.redirect('/staff/lessons');
      const back = `/staff/lessons/${v.lesson_id}#videos`;
      if (req.params.action === 'delete') {
        await db.query('DELETE FROM lesson_videos WHERE id = $1', [v.id]);
        if (v.file_name) fs.unlink(path.join(VIDEO_DIR, path.basename(v.file_name)), () => {});
        flash(req, 'ok', `ဗီဒီယို "${v.title}" ဖျက်ပြီးပါပြီ။`);
      } else if (req.params.action === 'rename') {
        const t = String(req.body.title || '').trim().slice(0, 150);
        if (t) await db.query('UPDATE lesson_videos SET title = $1 WHERE id = $2', [t, v.id]);
      } else if (req.params.action === 'up' || req.params.action === 'down') {
        const list = (await db.query('SELECT id FROM lesson_videos WHERE lesson_id = $1 ORDER BY sort, id', [v.lesson_id])).rows.map((r) => r.id);
        const i = list.indexOf(v.id); const j = req.params.action === 'up' ? i - 1 : i + 1;
        if (j >= 0 && j < list.length) { [list[i], list[j]] = [list[j], list[i]]; }
        for (let k = 0; k < list.length; k++) await db.query('UPDATE lesson_videos SET sort = $1 WHERE id = $2', [k + 1, list[k]]);
      }
      res.redirect(back);
    } catch (e) { next(e); }
  });
};
