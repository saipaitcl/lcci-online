require('./load-env');
const crypto = require('crypto');
const path = require('path');
const express = require('express');
const session = require('express-session');
const PgSession = require('connect-pg-simple')(session);
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const bcrypt = require('bcryptjs');
const db = require('./db');
const catalog = require('./content/catalog');

const PORT = process.env.PORT || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';
const LOCK_LEVELS = process.env.LOCK_LEVELS === 'true'; // Level 2 opens only after Level 1 is finished, etc.
const SCHOOL_PHONE = process.env.SCHOOL_PHONE || '09 25555 1924';

if (!process.env.SESSION_SECRET || process.env.SESSION_SECRET.length < 32) {
  console.error('SESSION_SECRET must be set (32+ random characters). See .env.example');
  process.exit(1);
}

const app = express();
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.set('trust proxy', 1); // behind Nginx

app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com', 'https://accounts.google.com/gsi/style'], // Google button injects a <style>
      styleSrcAttr: ["'unsafe-inline'"], // small inline style="" attributes in the templates
      fontSrc: ["'self'", 'https://fonts.gstatic.com'],
      scriptSrc: ["'self'", 'https://accounts.google.com/gsi/client'],
      connectSrc: ["'self'", 'https://accounts.google.com/gsi/'],
      imgSrc: ["'self'", 'data:', 'blob:', 'https://i.ytimg.com'],
      mediaSrc: ["'self'", 'blob:'],
      frameSrc: ['https://www.youtube-nocookie.com', 'https://www.youtube.com', 'https://accounts.google.com/gsi/']
    }
  },
  crossOriginOpenerPolicy: { policy: 'same-origin-allow-popups' }, // Google sign-in popup
  referrerPolicy: { policy: 'strict-origin-when-cross-origin' }
}));
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use('/static', express.static(path.join(__dirname, 'public'), { maxAge: '7d' }));

app.use(session({
  store: new PgSession({ pool: db.pool, createTableIfMissing: true }),
  name: 'lcci.sid',
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, sameSite: 'lax', secure: IS_PROD, maxAge: 30 * 24 * 3600 * 1000 }
}));

// ---------- CSRF (one token per session) ----------
app.use((req, res, next) => {
  if (!req.session.csrf) req.session.csrf = crypto.randomBytes(24).toString('hex');
  res.locals.csrf = req.session.csrf;
  res.locals.schoolPhone = SCHOOL_PHONE;
  res.locals.schoolAddress = process.env.SCHOOL_ADDRESS || 'ဗိုလ်ချုပ်လမ်းမကြီး၊ ဆန်ဆိုင်း၊ တာချီလိတ်';
  res.locals.user = req.session.user || null;
  if (req.method === 'POST') {
    const sent = req.body?._csrf || req.get('x-csrf-token');
    if (sent !== req.session.csrf) return res.status(403).send('Invalid form token. Please reload the page.');
  }
  next();
});

// ---------- roles & formatting ----------
const ROLE_LABEL = { admin: 'MD (Admin)', manager: 'Training Center Manager', academic: 'Academic Lead', frontdesk: 'Front Desk', teacher: 'ဆရာ/ဆရာမ', student: 'ကျောင်းသား' };
const STAFF_ROLES = ['admin', 'manager', 'academic', 'frontdesk', 'teacher'];
const TZ = 'Asia/Yangon';
app.locals.ROLE_LABEL = ROLE_LABEL;
app.locals.v = Date.now().toString(36); // cache-buster: new CSS/JS after every restart
app.locals.COURSE_COLOR = { 'computer-basic': '#0B63B6', lcci: '#0E2340', excel: '#1E7A46', 'advanced-office': '#0F766E', 'graphic-design': '#C2410C', autocad: '#5B3CC4', coding: '#334155', 'digital-marketing': '#9333EA', kids: '#BE185D' };
app.locals.fmt = {
  dt: (d) => (d ? new Date(d).toLocaleString('en-GB', { timeZone: TZ, day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit', hour12: true }) : '—'),
  d: (d) => (d ? new Date(d).toLocaleDateString('en-GB', { timeZone: TZ, day: '2-digit', month: 'short', year: 'numeric' }) : '—'),
  time: (d) => (d ? new Date(d).toLocaleTimeString('en-GB', { timeZone: TZ, hour: '2-digit', minute: '2-digit', hour12: true }) : '—'),
  thb: (n) => (Number(n) < 0 ? '-' : '') + '฿' + Math.abs(Number(n || 0)).toLocaleString('en-US'),
  pct: (n) => (n === null || n === undefined || Number.isNaN(n) ? '—' : Math.round(n) + '%'),
  // seconds → "1 နာရီ 25 မိနစ်"
  dur: (sec) => { const m = Math.round((sec || 0) / 60); if (!m) return '0 မိနစ်'; const h = Math.floor(m / 60); return (h ? h + ' နာရီ ' : '') + (m % 60 ? (m % 60) + ' မိနစ်' : '').trim(); },
  // time since → "5 မိနစ်အကြာ"
  ago: (d) => { if (!d) return 'မဝင်ဖူးသေး'; const m = Math.floor((Date.now() - new Date(d).getTime()) / 60000);
    if (m < 2) return 'ယခု online'; if (m < 60) return m + ' မိနစ်အကြာ'; const h = Math.floor(m / 60); if (h < 24) return h + ' နာရီအကြာ';
    const dd = Math.floor(h / 24); return dd + ' ရက်အကြာ'; }
};

// ---------- helpers ----------
// Also signs out anyone whose account was disabled after they logged in
async function needLogin(req, res, next) {
  if (!req.session.user) {
    if (req.method === 'GET') req.session.returnTo = req.originalUrl;
    return res.redirect('/login');
  }
  try {
    const { rows } = await db.query('SELECT active, pending FROM users WHERE id = $1', [req.session.user.id]);
    if (!rows[0] || !rows[0].active || rows[0].pending) return req.session.destroy(() => res.redirect('/login'));
    next();
  } catch (e) { next(e); }
}
const needAdmin = (req, res, next) => (req.session.user?.role === 'admin' ? next() : res.status(403).render('error', { message: 'Admin သာ ဝင်ခွင့်ရှိပါတယ်။', active: '' }));
// Teachers and admins: manage students
const needStaff = (req, res, next) => (STAFF_ROLES.includes(req.session.user?.role) ? next() : res.status(403).render('error', { message: 'ဝန်ထမ်းများ သာ ဝင်ခွင့်ရှိပါတယ်။', active: '' }));
// needRole('admin','manager') — only these roles
const needRole = (...roles) => (req, res, next) => (roles.includes(req.session.user?.role) ? next() : res.status(403).render('error', { message: 'ဒီစာမျက်နှာကို သင့်ရာထူးနဲ့ ဝင်ခွင့်မရှိပါ။', active: '' }));

async function getProgress(userId) {
  const { rows } = await db.query('SELECT lesson_id, quiz_score, quiz_total FROM progress WHERE user_id = $1', [userId]);
  return Object.fromEntries(rows.map((r) => [r.lesson_id, r]));
}

function levelSummary(courseObj, done) {
  return courseObj.levels.map((lv, i) => {
    const total = lv.lessons.length;
    const count = lv.lessons.filter((l) => done[l.id]).length;
    const prevDone = i === 0 || courseObj.levels[i - 1].lessons.every((l) => done[l.id]);
    const locked = LOCK_LEVELS && !prevDone;
    let status = 'မစရသေး';
    if (total && count === total) status = 'ပြီးပြီ';
    else if (count > 0) status = 'လေ့လာနေဆဲ';
    if (locked) status = 'မဖွင့်ရသေး';
    return { ...lv, total, count, pct: total ? Math.round((count / total) * 100) : 0, status, locked };
  });
}

function isLessonOpen(lesson, done) {
  if (!LOCK_LEVELS) return true;
  const s = levelSummary(catalog.courseById[lesson.courseId], done).find((l) => l.n === lesson.level);
  return !s.locked;
}

// ---------- free preview / paid access ----------
// Level 1, lessons 1–3 of every course are free. The rest opens once the student has a payment
// for a class of that course (a payment with no class opens every course). Staff always see everything.
const FREE_LESSONS = 3;
function isFreeLesson(ls) {
  const lesson = catalog.lessonById[ls.id] || ls;
  const c = catalog.courseById[lesson.courseId];
  const first = c && c.levels[0];
  if (!first || first.n !== lesson.level) return false;
  const i = first.lessons.findIndex((l) => l.id === lesson.id);
  return i > -1 && i < FREE_LESSONS;
}
async function paidCourses(uid) {
  const { rows } = await db.query(
    `SELECT DISTINCT COALESCE(b.course_id, '*') AS course_id FROM payments p LEFT JOIN batches b ON b.id = p.batch_id WHERE p.user_id = $1`, [uid]);
  return new Set(rows.map((r) => r.course_id));
}
const FREE_COURSES = new Set(['cq-master', 'cq-ai', 'cq-3d']);   // CodeQuest kids courses: free for everyone
async function hasPaidAccess(user, courseId) {
  if (FREE_COURSES.has(courseId)) return true;
  if (!user) return false;
  if (user.role !== 'student') return true;
  const paid = await paidCourses(user.id);
  return paid.has('*') || paid.has(courseId);
}
async function canOpenLesson(user, lesson) {
  return isFreeLesson(lesson) || hasPaidAccess(user, lesson.courseId);
}
app.locals.FREE_LESSONS = FREE_LESSONS;

// Courses a student takes: from their class (batch), their progress or the course they signed up for
async function studentCourses(uid, done) {
  const ids = new Set();
  (await db.query(`SELECT DISTINCT b.course_id FROM enrollments e JOIN batches b ON b.id = e.batch_id WHERE e.user_id = $1 AND e.active`, [uid]))
    .rows.forEach((r) => ids.add(r.course_id));
  Object.keys(done).forEach((id) => catalog.lessonById[id] && ids.add(catalog.lessonById[id].courseId));
  const u = (await db.query('SELECT interest FROM users WHERE id = $1', [uid])).rows[0];
  if (u && u.interest && catalog.courseById[u.interest]) ids.add(u.interest);
  return [...ids].map((id) => catalog.courseById[id]).filter((c) => c && c.levels.length);
}

// ---------- auth ----------
const loginLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 10, standardHeaders: true, legacyHeaders: false,
  handler: (req, res) => res.status(429).render('login', { error: 'ကြိုးစားမှု များလွန်းပါတယ်။ ၁၅ မိနစ်လောက် စောင့်ပြီးမှ ပြန်ဝင်ပါ။', last: '', chosen: catalog.courseById[req.body && req.body.course] || null }) });

// Public home page — PM Training Center programs
// Entry page: pick a course first, then log in
app.get('/', (req, res) => {
  if (req.session.user) return res.redirect(req.session.user.role === 'student' ? '/dashboard' : '/home');
  res.render('home', { categories: catalog.categories, STATUS: catalog.STATUS_LABEL });
});
app.get('/privacy', (req, res) => res.render('legal', { page: 'privacy' }));
app.get('/terms', (req, res) => res.render('legal', { page: 'terms' }));
app.get('/courses', (req, res) => res.render('courses', { categories: catalog.categories, STATUS: catalog.STATUS_LABEL }));

app.get('/login', (req, res) => {
  if (req.session.user) return res.redirect('/');
  const chosen = catalog.courseById[req.query.course] || null;
  res.render('login', { error: null, last: '', chosen });
});

app.post('/login', loginLimiter, async (req, res, next) => {
  try {
    const id = String(req.body.username || '').trim();
    const pw = String(req.body.password || '');
    const chosen = catalog.courseById[req.body.course] || null;
    const { rows } = await db.query(
      `SELECT * FROM users WHERE upper(student_code) = upper($1) OR upper(old_code) = upper($3) OR phone = $2
       ORDER BY (upper(student_code) = upper($1)) DESC LIMIT 1`, [normCode(id), normPhone(id), id]);
    const u = rows[0];
    if (!u || !(await bcrypt.compare(pw, u.password_hash))) {
      return res.status(401).render('login', { error: 'ID သို့မဟုတ် Password မှားနေပါတယ်။', last: id, chosen });
    }
    if (u.pending) {
      return res.status(403).render('login', { error: 'စာရင်းသွင်းမှုကို ဆရာ/ဆရာမ အတည်ပြုရန် စောင့်နေပါတယ်။ အတည်ပြုပြီးမှ ဝင်လို့ရပါမယ်။', last: id, chosen });
    }
    if (!u.active) {
      return res.status(403).render('login', { error: `ဒီအကောင့်ကို ပိတ်ထားပါတယ်။ ${SCHOOL_PHONE} ကို ဆက်သွယ်ပါ။`, last: id, chosen });
    }
    await db.query('UPDATE users SET last_login_at = now() WHERE id = $1', [u.id]);
    const back = req.session.returnTo; // kept across the session reset below
    req.session.regenerate((err) => {
      if (err) return next(err);
      req.session.user = { id: u.id, name: u.name, code: u.student_code, role: u.role };
      if (req.body.remember !== 'on') req.session.cookie.expires = false; // session cookie only
      if (back && (back.startsWith('/c/') || back.startsWith('/t/'))) return res.redirect(back);
      if (u.role === 'student' && chosen) {
        if (!u.interest) db.query('UPDATE users SET interest = $1 WHERE id = $2', [chosen.id, u.id]).catch(() => {});
        return res.redirect(`/course/${chosen.id}`);
      }
      res.redirect(u.role === 'student' ? '/dashboard' : '/home');
    });
  } catch (e) { next(e); }
});

app.post('/logout', (req, res) => req.session.destroy(() => res.redirect('/login')));

// ---------- self sign-up (teacher approves before first login) ----------
function normPhone(v) { return String(v || '').replace(/[\s-]/g, '').replace(/^\+?95/, '0'); }
// Student IDs: PM001, PM002 … (PM1000 after PM999). Skips any number already taken by hand.
async function giveCode(userId) {
  for (let i = 0; i < 50; i++) {
    const n = (await db.query("SELECT nextval('student_no_seq')::int AS n")).rows[0].n;
    const code = 'PM' + String(n).padStart(3, '0');
    const r = await db.query(
      'UPDATE users SET student_code = $1 WHERE id = $2 AND NOT EXISTS (SELECT 1 FROM users WHERE upper(student_code) = $1) RETURNING id', [code, userId]);
    if (r.rowCount) return code;
  }
  throw new Error('could not assign student code');
}
// "pm1", "PM 01", "pm001" → "PM001"
function normCode(v) {
  const m = String(v || '').trim().match(/^pm\s*-?\s*0*(\d+)$/i);
  return m ? 'PM' + m[1].padStart(3, '0') : String(v || '').trim();
}
const registerLimiter = rateLimit({ windowMs: 60 * 60 * 1000, limit: 5, standardHeaders: true, legacyHeaders: false,
  handler: (req, res) => res.status(429).render('register', { error: 'ကြိုးစားမှု များလွန်းပါတယ်။ ခဏနေမှ ပြန်ကြိုးစားပါ။', done: null, form: {}, courses: catalog.courses.filter((c) => c.status === 'open') }) });

app.get('/register', (req, res) => {
  if (req.session.user) return res.redirect('/dashboard');
  const gs = req.session.googleSignup;
  res.render('register', { error: null, done: null, google: gs || null, form: { interest: req.query.course || '', name: gs ? gs.name : '' }, courses: catalog.courses.filter((c) => c.status === 'open') });
});

app.post('/register', registerLimiter, async (req, res, next) => {
  const openCourses = catalog.courses.filter((c) => c.status === 'open');
  const form = { name: String(req.body.name || '').trim(), phone: String(req.body.phone || '').trim(), interest: String(req.body.interest || '') };
  if (!catalog.courseById[form.interest]) form.interest = '';
  const pw = String(req.body.password || '');
  const gs = req.session.googleSignup || null;
  const fail = (error) => res.status(400).render('register', { error, done: null, google: gs, form, courses: openCourses });
  try {
    if (form.name.length < 2) return fail('အမည် ထည့်ပါ။');
    const phone = normPhone(form.phone);
    if (!/^0\d{6,11}$/.test(phone)) return fail('ဖုန်းနံပါတ် မှန်အောင် ထည့်ပါ (ဥပမာ 09xxxxxxxxx)။');
    // With Google sign-up the password is optional (they log in with Google)
    if (!(gs && !pw)) {
      if (pw.length < 8) return fail('Password ကို စာလုံး ၈ လုံးအထက် ထားပါ။');
      if (pw !== String(req.body.password2 || '')) return fail('Password နှစ်ခု မတူပါ။');
    }
    const hash = await bcrypt.hash(pw || crypto.randomBytes(24).toString('hex'), 10);
    const { rows } = await db.query(
      `INSERT INTO users (student_code, phone, name, password_hash, active, pending, interest, email, google_sub)
       VALUES ($1, $2, $3, $4, FALSE, TRUE, NULLIF($5, ''), $6, $7) RETURNING id`,
      ['TMP-' + crypto.randomBytes(6).toString('hex'), phone, form.name, hash, form.interest, gs ? gs.email : null, gs ? gs.sub : null]);
    const code = await giveCode(rows[0].id);
    delete req.session.googleSignup;
    res.render('register', { error: null, done: { code, phone, google: gs ? gs.email : null }, google: null, form: {}, courses: openCourses });
  } catch (e) {
    if (e.code === '23505' && /email|google/.test(e.constraint || '')) return fail('ဒီ Gmail နဲ့ စာရင်းသွင်းပြီးသားပါ — Login ဝင်ပါ။');
    if (e.code === '23505') return fail('ဒီဖုန်းနံပါတ်နဲ့ စာရင်းသွင်းပြီးသားပါ။ Login ဝင်ပါ (သို့) ' + SCHOOL_PHONE + ' ကို ဆက်သွယ်ပါ။');
    next(e);
  }
});

// ---------- student pages ----------
app.get('/dashboard', needLogin, async (req, res, next) => {
  try {
    const uid = req.session.user.id;
    const done = await getProgress(uid);
    if (req.session.user.role !== 'student' && req.query.view !== 'student') return res.redirect('/home');
    const mine = await studentCourses(uid, done);
    const myCourses = mine.map((c) => ({ course: c, levels: levelSummary(c, done) }));
    const last = (await db.query('SELECT lesson_id FROM last_lesson WHERE user_id = $1', [uid])).rows[0];
    let cont = last && catalog.lessonById[last.lesson_id];
    if (!cont || done[cont.id]) {
      const pool = catalog.allLessons.filter((l) => mine.some((c) => c.id === l.courseId) && !done[l.id] && isLessonOpen(l, done));
      cont = pool.find((l) => l.content) || pool[0] || null;
    }
    const act = (await db.query(
      `SELECT d::date AS day, COALESCE(SUM(t.seconds), 0)::int AS secs
         FROM generate_series((now() AT TIME ZONE '${TZ}')::date - 6, (now() AT TIME ZONE '${TZ}')::date, '1 day') d
         LEFT JOIN study_time t ON t.day = d::date AND t.user_id = $1 GROUP BY d ORDER BY d`, [uid])).rows;
    const max = Math.max(60, ...act.map((a) => a.secs));
    const dayNames = ['နွေ', 'တ', 'အ', 'ဗ', 'ကြ', 'သော', 'စ'];
    const week = act.map((a) => ({ label: dayNames[new Date(a.day + 'T00:00:00').getDay()], h: Math.max(6, Math.round((a.secs / max) * 100)), views: a.secs, min: Math.round(a.secs / 60) }));
    const weekMin = week.reduce((t, d) => t + d.min, 0);
    // classes the student attended that ended in the last 14 days and are not rated yet
    const toRate = (await db.query(
      `SELECT s.id, s.starts_at, s.topic, b.name AS batch
         FROM attendance a JOIN class_sessions s ON s.id = a.session_id JOIN batches b ON b.id = s.batch_id
         LEFT JOIN ratings r ON r.session_id = s.id AND r.user_id = a.user_id
        WHERE a.user_id = $1 AND r.session_id IS NULL
          AND s.starts_at + make_interval(mins => s.duration_min) < now() + interval '30 minutes'
          AND s.starts_at > now() - interval '14 days'
        ORDER BY s.starts_at DESC LIMIT 3`, [uid])).rows;
    const myBatches = (await db.query(
      `SELECT b.id, b.name, b.schedule, b.room, u.name AS teacher,
              (SELECT COUNT(*) FROM class_sessions s WHERE s.batch_id = b.id AND s.starts_at < now())::int AS held,
              (SELECT COUNT(*) FROM attendance a JOIN class_sessions s ON s.id = a.session_id
                WHERE s.batch_id = b.id AND a.user_id = $1)::int AS attended,
              (SELECT MIN(starts_at) FROM class_sessions s WHERE s.batch_id = b.id AND s.starts_at > now() - interval '90 minutes') AS next_at
         FROM enrollments e JOIN batches b ON b.id = e.batch_id LEFT JOIN users u ON u.id = b.teacher_id
        WHERE e.user_id = $1 AND e.active AND b.active ORDER BY b.id`, [uid])).rows;
    const face = (await db.query('SELECT created_at, consent_by FROM face_profiles WHERE user_id = $1', [uid])).rows[0] || null;
    const vouchers = await app.locals.studentVouchers(uid);
    const flash = req.session.flash; delete req.session.flash;
    res.render('dashboard', { myCourses, cont, week, weekMin, toRate, myBatches, face, vouchers, flash, categories: catalog.categories, active: 'dashboard' });
  } catch (e) { next(e); }
});

app.get('/course', (req, res) => res.redirect(req.query.level ? `/course/lcci?level=${encodeURIComponent(req.query.level)}` : '/courses'));

// Course outline — public; lesson states for logged-in students
app.get('/course/:id', async (req, res, next) => {
  try {
    const c = catalog.courseById[req.params.id];
    if (!c) return res.status(404).render('error', { message: 'ဒီသင်တန်း မရှိပါ။', active: '' });
    const done = req.session.user ? await getProgress(req.session.user.id) : {};
    const levels = levelSummary(c, done);
    const n = parseInt(req.query.level, 10) || (levels[0] ? levels[0].n : 1);
    const lv = levels.find((l) => l.n === n) || levels[0] || null;
    const firstOpen = lv && lv.lessons.find((l) => !done[l.id]);
    const paid = await hasPaidAccess(req.session.user, c.id);
    const lessons = lv ? lv.lessons.map((l, i) => {
      const free = isFreeLesson(l);
      let state = lv.locked ? 'locked' : done[l.id] ? 'done' : (firstOpen && firstOpen.id === l.id && req.session.user ? 'now' : 'open');
      if (!free && !paid && state !== 'locked' && l.content) state = 'paid';
      return { ...l, n: i + 1, free, state };
    }) : [];
    res.render('course', { c, levels, lv, lessons, paid, vcount: await app.locals.videoCounts(), STATUS: catalog.STATUS_LABEL, categories: catalog.categories, active: 'course' });
  } catch (e) { next(e); }
});

app.get('/lesson/:id', needLogin, async (req, res, next) => {
  try {
    const lesson = catalog.lessonById[req.params.id];
    if (!lesson) return res.status(404).render('error', { message: 'ဒီသင်ခန်းစာ မရှိပါ။', active: '' });
    const uid = req.session.user.id;
    const done = await getProgress(uid);
    if (!(await canOpenLesson(req.session.user, lesson))) {
      const crs = catalog.courseById[lesson.courseId];
      const freeList = crs.levels[0].lessons.slice(0, FREE_LESSONS);
      return res.status(402).render('paywall', { lesson, crs, freeList, active: 'course' });
    }
    if (!isLessonOpen(lesson, done)) return res.status(403).render('error', { message: 'ဒီ Level ကို အရင် Level ပြီးမှ ဖွင့်ပေးပါမယ်။', active: '' });
    await db.query(`INSERT INTO activity (user_id, day, views) VALUES ($1, CURRENT_DATE, 1)
                    ON CONFLICT (user_id, day) DO UPDATE SET views = activity.views + 1`, [uid]);
    await db.query(`INSERT INTO last_lesson (user_id, lesson_id) VALUES ($1, $2)
                    ON CONFLICT (user_id) DO UPDATE SET lesson_id = $2, opened_at = now()`, [uid, lesson.id]);
    const c = catalog.courseById[lesson.courseId];
    const lv = c.levels.find((l) => l.n === lesson.level);
    const { prev, next: nxt } = catalog.neighbours(lesson.id);
    const videos = await app.locals.lessonVideos(lesson.id);
    const canEdit = ['admin', 'manager', 'academic', 'teacher'].includes(req.session.user.role);
    const isStaffUser = req.session.user && req.session.user.role !== 'student';
    const practiceFiles = (lessonFiles[lesson.id] || []).filter((f) => !f.staffOnly || isStaffUser)
      .map((f) => ({ ...f, url: `/lesson/${lesson.id}/file/${encodeURIComponent(f.name)}` }))
      .concat((await app.locals.lessonUploads(lesson.id)).filter((f) => !f.staff_only || isStaffUser)
        .map((f) => ({ title: f.title, desc: f.descr || '', staffOnly: f.staff_only, name: f.orig_name, url: `/media/file/${f.id}` })));
    const canPlay = c.game ? await hasPaidAccess(req.session.user, c.id) : false;
    res.render('lesson', { lesson, crs: c, lv, prev, next: nxt, done: !!done[lesson.id], videos, canEdit, canPlay, practiceFiles, active: 'course' });
  } catch (e) { next(e); }
});

// Check one quiz answer (answers stay on the server so students can't read them from the page)
// Practice files (Excel etc.) for a lesson — same access rule as the lesson itself
const lessonFiles = require('./content/files');
app.get('/lesson/:id/file/:name', needLogin, async (req, res, next) => {
  try {
    const lesson = catalog.lessonById[req.params.id];
    const f = lesson && (lessonFiles[lesson.id] || []).find((x) => x.name === req.params.name);
    if (f && f.staffOnly && req.session.user.role === 'student') return res.status(404).render('error', { message: 'ဖိုင် မတွေ့ပါ။', active: '' });
    if (!f) return res.status(404).render('error', { message: 'ဖိုင် မတွေ့ပါ။', active: '' });
    if (!(await canOpenLesson(req.session.user, lesson))) return res.redirect(`/lesson/${lesson.id}`);
    res.download(path.join(__dirname, 'files', 'lessons', f.name), f.name);
  } catch (e) { next(e); }
});

// Files staff uploaded to a lesson (stored on the server, not in git)
app.get('/media/file/:id', needLogin, async (req, res, next) => {
  try {
    const f = (await db.query('SELECT * FROM lesson_files WHERE id = $1', [req.params.id])).rows[0];
    const lesson = f && catalog.lessonById[f.lesson_id];
    const notFound = () => res.status(404).render('error', { message: 'ဖိုင် မတွေ့ပါ။', active: '' });
    if (!f || !lesson) return notFound();
    if (f.staff_only && req.session.user.role === 'student') return notFound();
    if (!(await canOpenLesson(req.session.user, lesson))) return res.redirect(`/lesson/${lesson.id}`);
    res.set('Cache-Control', 'private, no-store');
    res.download(path.join(app.locals.fileDir, path.basename(f.file_name)), f.orig_name);
  } catch (e) { next(e); }
});

app.post('/lesson/:id/check', needLogin, async (req, res) => {
  const lesson = catalog.lessonById[req.params.id];
  if (lesson && !(await canOpenLesson(req.session.user, lesson).catch(() => false))) return res.status(402).json({ error: 'locked' });
  const q = lesson?.content?.quiz?.[Number(req.body.q)];
  const a = Number(req.body.a);
  if (!q || !Number.isInteger(a) || a < 0 || a >= q.opts.length) return res.status(400).json({ error: 'bad request' });
  const correct = a === q.right;
  req.session.answers = req.session.answers || {};
  req.session.answers[lesson.id] = req.session.answers[lesson.id] || {};
  if (req.session.answers[lesson.id][req.body.q] === undefined) req.session.answers[lesson.id][req.body.q] = correct; // first try counts
  res.json({ correct, right: q.right, feedback: correct ? q.ok : q.no });
});

app.post('/lesson/:id/complete', needLogin, async (req, res, next) => {
  try {
    const lesson = catalog.lessonById[req.params.id];
    if (!lesson || !lesson.content) return res.redirect('/courses');
    if (!(await canOpenLesson(req.session.user, lesson))) return res.redirect(`/lesson/${lesson.id}`);
    const total = lesson.content.quiz.length;
    const tried = (req.session.answers || {})[lesson.id] || {};
    const score = Object.values(tried).filter(Boolean).length;
    await db.query(`INSERT INTO progress (user_id, lesson_id, quiz_score, quiz_total) VALUES ($1, $2, $3, $4)
                    ON CONFLICT (user_id, lesson_id) DO UPDATE SET quiz_score = GREATEST(progress.quiz_score, $3), completed_at = now()`,
      [req.session.user.id, lesson.id, score, total]);
    const { next: nxt } = catalog.neighbours(lesson.id);
    res.redirect(nxt ? `/lesson/${nxt.id}` : '/dashboard');
  } catch (e) { next(e); }
});

// ---------- admin (teachers) ----------
function randomPassword() {
  const chars = 'abcdefghjkmnpqrstuvwxyz23456789';
  return Array.from(crypto.randomBytes(8), (b) => chars[b % chars.length]).join('');
}

app.get('/admin', needLogin, needStaff, async (req, res, next) => {
  try {
    const { rows } = await db.query(
      `SELECT u.id, u.student_code, u.name, u.phone, u.active, u.pending, u.interest, u.created_at, u.last_login_at,
              COUNT(p.lesson_id)::int AS done
         FROM users u LEFT JOIN progress p ON p.user_id = u.id
        WHERE u.role = 'student' GROUP BY u.id ORDER BY u.student_code`);
    const flash = req.session.flash; delete req.session.flash;
    res.render('admin', { students: rows.filter((r) => !r.pending), pending: rows.filter((r) => r.pending), totalLessons: catalog.allLessons.filter((l) => l.content).length, courseTitle: (id) => (catalog.courseById[id] ? catalog.courseById[id].short : ''), flash, active: 'admin' });
  } catch (e) { next(e); }
});

app.post('/admin/students', needLogin, needStaff, async (req, res, next) => {
  try {
    const name = String(req.body.name || '').trim();
    const phone = String(req.body.phone || '').trim() || null;
    if (!name) { req.session.flash = { error: 'အမည် ထည့်ပါ။' }; return res.redirect('/admin'); }
    const wanted = normCode(req.body.code);
    const pw = randomPassword();
    const ins = await db.query('INSERT INTO users (student_code, phone, name, password_hash) VALUES ($1, $2, $3, $4) RETURNING id',
      [wanted || 'TMP-' + crypto.randomBytes(6).toString('hex'), phone ? normPhone(phone) : null, name, await bcrypt.hash(pw, 10)]);
    const code = wanted || await giveCode(ins.rows[0].id);
    req.session.flash = { ok: `ကျောင်းသားအသစ် ထည့်ပြီးပါပြီ — ID: ${code} · Password: ${pw} (ကျောင်းသားကို ပေးပါ၊ ဒီ password ကို နောက်ထပ် မပြတော့ပါ)` };
    res.redirect('/admin');
  } catch (e) {
    if (e.code === '23505') { req.session.flash = { error: 'ဒီ ID သို့မဟုတ် ဖုန်းနံပါတ် ရှိပြီးသားပါ။' }; return res.redirect('/admin'); }
    next(e);
  }
});

app.post('/admin/students/:id/reset', needLogin, needStaff, async (req, res, next) => {
  try {
    const pw = randomPassword();
    const { rows } = await db.query(`UPDATE users SET password_hash = $1 WHERE id = $2 AND role = 'student' RETURNING student_code`,
      [await bcrypt.hash(pw, 10), req.params.id]);
    req.session.flash = rows[0] ? { ok: `${rows[0].student_code} ရဲ့ Password အသစ် — ${pw}` } : { error: 'ကျောင်းသား မတွေ့ပါ။' };
    res.redirect(req.body.back === '/home' ? '/home' : '/admin');
  } catch (e) { next(e); }
});

app.post('/admin/students/:id/approve', needLogin, needStaff, async (req, res, next) => {
  try {
    const { rows } = await db.query(`UPDATE users SET pending = FALSE, active = TRUE WHERE id = $1 AND role = 'student' RETURNING student_code, name`, [req.params.id]);
    req.session.flash = rows[0] ? { ok: `${rows[0].name} (${rows[0].student_code}) ကို အတည်ပြုပြီးပါပြီ — အခု login ဝင်လို့ရပါပြီ။` } : { error: 'ကျောင်းသား မတွေ့ပါ။' };
    res.redirect(req.body.back === '/home' ? '/home' : '/admin');
  } catch (e) { next(e); }
});

app.post('/admin/students/:id/reject', needLogin, needStaff, async (req, res, next) => {
  try {
    await db.query(`DELETE FROM users WHERE id = $1 AND role = 'student' AND pending = TRUE`, [req.params.id]);
    req.session.flash = { ok: 'စာရင်းသွင်းမှုကို ပယ်ဖျက်ပြီးပါပြီ။' };
    res.redirect('/admin');
  } catch (e) { next(e); }
});

app.post('/admin/students/:id/toggle', needLogin, needStaff, async (req, res, next) => {
  try {
    await db.query(`UPDATE users SET active = NOT active WHERE id = $1 AND role = 'student'`, [req.params.id]);
    res.redirect('/admin');
  } catch (e) { next(e); }
});

// ---------- training center: batches, QR check-in, KPI, finance, staff ----------
require('./routes/staff')(app, { db, bcrypt, crypto, needLogin, needStaff, needRole, randomPassword, normPhone, ROLE_LABEL, TZ, catalog });
require('./routes/face')(app, { db, needLogin, needStaff, TZ });
require('./routes/usage')(app, { db, needLogin, needStaff, TZ, catalog });
require('./routes/vouchers')(app, { db, needLogin, TZ, catalog, STAFF_ROLES });
require('./routes/google-auth')(app, { db, crypto, needLogin, catalog, SCHOOL_PHONE });
require('./routes/games')(app, { needLogin, hasPaidAccess, catalog });
require('./routes/account-delete')(app, { db, needLogin, needRole, ROLE_LABEL });
require('./routes/teacher-checkin')(app, { db, crypto, needLogin, needStaff, needRole, TZ });
require('./routes/lessons-admin')(app, { db, needLogin, needRole, catalog });
app.get('/admin/teachers', (req, res) => res.redirect('/staff/people'));

// ---------- errors ----------
app.use((req, res) => res.status(404).render('error', { message: 'စာမျက်နှာ မတွေ့ပါ။', active: '' }));
app.use((err, req, res, _next) => {
  console.error(err);
  res.status(500).render('error', { message: 'တစ်ခုခု မှားသွားပါတယ်။ ခဏနေမှ ပြန်ကြိုးစားပါ။', active: '' });
});

db.migrate()
  .then(() => app.locals.loadLessonEdits())
  .then(() => {
    const server = app.listen(PORT, () => console.log(`LCCI Online running on http://localhost:${PORT}`));
    server.requestTimeout = 60 * 60 * 1000; // big video uploads on slow connections
  })
  .catch((e) => { console.error('Database error:', e.message); process.exit(1); });
