// Printable vouchers: enrollment voucher (EN-00001) and payment receipt (RC-00001).
// Staff can open any voucher (teachers: enrollment vouchers of their own batches only);
// a student can open their own.
const QRCode = require('qrcode');

module.exports = function (app, { db, needLogin, TZ, catalog, STAFF_ROLES }) {
  const MONEY = ['admin', 'manager', 'frontdesk'];
  const SITE = process.env.SITE_URL || 'https://learn.pmbusiness.cloud';
  const no = (prefix, n) => prefix + '-' + String(n).padStart(5, '0');
  const takeFlash = (req) => { const f = req.session.flash; delete req.session.flash; return f; };
  const safeBack = (b) => (typeof b === 'string' && /^\/[^/\\]/.test(b) ? b : null);
  const qr = (text) => QRCode.toString(text, { type: 'svg', margin: 0, errorCorrectionLevel: 'M', color: { dark: '#0E2340', light: '#FFFFFF' } });
  const monthLabel = (d) => {
    const dt = new Date(String(d).slice(0, 10) + 'T00:00:00');
    return dt.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
  };

  // ---------- enrollment voucher ----------
  app.get('/vouchers/enroll/:bid/:uid', needLogin, async (req, res, next) => {
    try {
      const me = req.session.user;
      const r = (await db.query(
        `SELECT e.batch_id, e.user_id, e.voucher_no, e.joined_on, e.enrolled_at, e.active,
                u.name, u.student_code, u.phone,
                b.name AS batch, b.level, b.schedule, b.room, b.start_date, b.monthly_fee, b.course_id, b.teacher_id,
                t.name AS teacher, eb.name AS enrolled_by
           FROM enrollments e JOIN users u ON u.id = e.user_id JOIN batches b ON b.id = e.batch_id
           LEFT JOIN users t ON t.id = b.teacher_id LEFT JOIN users eb ON eb.id = e.enrolled_by
          WHERE e.batch_id = $1 AND e.user_id = $2`, [req.params.bid, req.params.uid])).rows[0];
      if (!r) return res.status(404).render('error', { message: 'ဘောင်ချာ မတွေ့ပါ။', active: '' });
      const allowed = me.role === 'student' ? me.id === r.user_id
        : me.role === 'teacher' ? me.id === r.teacher_id
        : STAFF_ROLES.includes(me.role);
      if (!allowed) return res.status(403).render('error', { message: 'ဒီဘောင်ချာကို ကြည့်ခွင့် မရှိပါ။', active: '' });

      const course = catalog.courseById[r.course_id] || null;
      const paid = (await db.query(
        `SELECT COALESCE(SUM(amount), 0)::int AS s FROM payments WHERE user_id = $1 AND batch_id = $2`, [r.user_id, r.batch_id])).rows[0].s;
      res.render('voucher', {
        kind: 'enroll', r, course, paid,
        number: no('EN', r.voucher_no || 0),
        date: r.enrolled_at || r.joined_on,
        qrSvg: await qr(`${SITE}/login?course=${r.course_id}`),
        site: SITE.replace(/^https?:\/\//, ''),
        back: safeBack(req.query.back) || (me.role === 'student' ? '/dashboard' : `/staff/batches/${r.batch_id}`),
        monthLabel, flash: takeFlash(req)
      });
    } catch (e) { next(e); }
  });

  // ---------- payment receipt ----------
  app.get('/vouchers/receipt/:id', needLogin, async (req, res, next) => {
    try {
      const me = req.session.user;
      const r = (await db.query(
        `SELECT p.*, u.name, u.student_code, u.phone, b.name AS batch, b.level, b.schedule, b.monthly_fee, b.course_id,
                rc.name AS receiver
           FROM payments p LEFT JOIN users u ON u.id = p.user_id LEFT JOIN batches b ON b.id = p.batch_id
           LEFT JOIN users rc ON rc.id = p.received_by
          WHERE p.id = $1`, [req.params.id])).rows[0];
      if (!r) return res.status(404).render('error', { message: 'ဘောင်ချာ မတွေ့ပါ။', active: '' });
      const allowed = me.role === 'student' ? me.id === r.user_id : MONEY.includes(me.role);
      if (!allowed) return res.status(403).render('error', { message: 'ဒီဘောင်ချာကို ကြည့်ခွင့် မရှိပါ။', active: '' });

      // everything paid for the same student, batch and month (this receipt included)
      const month = (await db.query(
        `SELECT COALESCE(SUM(amount), 0)::int AS total, COUNT(*)::int AS n FROM payments
          WHERE user_id = $1 AND batch_id IS NOT DISTINCT FROM $2 AND for_month = $3`, [r.user_id, r.batch_id, r.for_month])).rows[0];
      const course = catalog.courseById[r.course_id] || null;
      res.render('voucher', {
        kind: 'receipt', r, course, month,
        balance: Math.max(0, (r.monthly_fee || 0) - month.total),
        number: no('RC', r.id),
        date: r.paid_at,
        qrSvg: await qr(`${SITE}/login`),
        site: SITE.replace(/^https?:\/\//, ''),
        back: safeBack(req.query.back) || (me.role === 'student' ? '/dashboard' : '/staff/finance'),
        monthLabel, flash: takeFlash(req)
      });
    } catch (e) { next(e); }
  });

  // ---------- a student's own vouchers (for the dashboard) ----------
  app.locals.studentVouchers = async (uid) => {
    const enr = (await db.query(
      `SELECT e.batch_id, e.voucher_no, b.name AS batch FROM enrollments e JOIN batches b ON b.id = e.batch_id
        WHERE e.user_id = $1 ORDER BY e.voucher_no DESC`, [uid])).rows;
    const pay = (await db.query(
      `SELECT p.id, p.amount, p.paid_at, p.for_month, b.name AS batch FROM payments p LEFT JOIN batches b ON b.id = p.batch_id
        WHERE p.user_id = $1 ORDER BY p.paid_at DESC LIMIT 12`, [uid])).rows;
    return { enr: enr.map((x) => ({ ...x, no: no('EN', x.voucher_no || 0) })), pay: pay.map((x) => ({ ...x, no: no('RC', x.id) })) };
  };
};
