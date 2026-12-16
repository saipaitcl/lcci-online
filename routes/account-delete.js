// MD (admin) only: permanently delete a student or staff account, after a confirmation page.
// Study records, attendance, enrollments and check-ins are removed with the account. Fee payments stay in the
// finance totals (without the name). Teachers with pay records can't be deleted — close the account instead.
module.exports = function (app, { db, needLogin, needRole, ROLE_LABEL }) {
  const flash = (req, type, msg) => { req.session.flash = { [type]: msg }; };
  const backFor = (u) => (u.role === 'student' ? '/admin' : '/staff/people');

  async function load(id) {
    const u = (await db.query('SELECT id, name, student_code, role, phone, email, active FROM users WHERE id = $1', [id])).rows[0];
    if (!u) return null;
    const n = (await db.query(
      `SELECT (SELECT COUNT(*) FROM progress WHERE user_id = $1)::int AS lessons,
              (SELECT COUNT(*) FROM attendance WHERE user_id = $1)::int AS attended,
              (SELECT COUNT(*) FROM enrollments WHERE user_id = $1)::int AS classes,
              (SELECT COUNT(*) FROM payments WHERE user_id = $1)::int AS payments,
              (SELECT COALESCE(SUM(amount), 0) FROM payments WHERE user_id = $1)::int AS paid,
              (SELECT COUNT(*) FROM teacher_payouts WHERE teacher_id = $1)::int AS payouts,
              (SELECT COUNT(*) FROM batches WHERE teacher_id = $1)::int AS batches,
              (SELECT COUNT(*) FROM staff_checkins WHERE user_id = $1)::int AS checkins`, [id])).rows[0];
    return { u, n };
  }
  function blocker(req, u, n) {
    if (u.id === req.session.user.id) return 'ကိုယ့်အကောင့်ကို ကိုယ်တိုင် ဖျက်လို့ မရပါ။';
    if (n.payouts) return 'ဒီဆရာမှာ ဆရာခ ပေးချေမှု မှတ်တမ်း ရှိလို့ ဖျက်လို့ မရပါ (ငွေစာရင်း ပျက်မှာမို့)။ «ပိတ်မည်» ကို သုံးပါ — login ဝင်လို့ မရတော့ပါဘူး။';
    return null;
  }

  app.get('/admin/users/:id/delete', needLogin, needRole('admin'), async (req, res, next) => {
    try {
      const r = await load(req.params.id);
      if (!r) return res.status(404).render('error', { message: 'အကောင့် မတွေ့ပါ။', active: '' });
      if (r.u.role === 'admin') {
        const admins = (await db.query("SELECT COUNT(*)::int AS c FROM users WHERE role = 'admin' AND active")).rows[0].c;
        if (admins <= 1) return res.status(400).render('error', { message: 'နောက်ဆုံး MD (Admin) အကောင့်ကို ဖျက်လို့ မရပါ။', active: '' });
      }
      res.render('staff/delete-user', { ...r, block: blocker(req, r.u, r.n), back: backFor(r.u), error: null, active: r.u.role === 'student' ? 'admin' : 'people' });
    } catch (e) { next(e); }
  });

  app.post('/admin/users/:id/delete', needLogin, needRole('admin'), async (req, res, next) => {
    try {
      const r = await load(req.params.id);
      if (!r) return res.redirect('/admin');
      const block = blocker(req, r.u, r.n);
      const typed = String(req.body.confirm || '').trim().toUpperCase();
      if (block || typed !== String(r.u.student_code).toUpperCase()) {
        return res.status(400).render('staff/delete-user', { ...r, block, back: backFor(r.u), error: block ? null : 'အတည်ပြုရန် Login ID ကို အတိအကျ ရိုက်ပါ။', active: r.u.role === 'student' ? 'admin' : 'people' });
      }
      if (r.u.role === 'admin') {
        const admins = (await db.query("SELECT COUNT(*)::int AS c FROM users WHERE role = 'admin' AND active")).rows[0].c;
        if (admins <= 1) return res.redirect('/staff/people');
      }
      await db.query('DELETE FROM users WHERE id = $1', [r.u.id]);
      console.log(`account deleted: ${r.u.student_code} (${r.u.role}) by user ${req.session.user.id}`);
      flash(req, 'ok', `${r.u.name} (${r.u.student_code}) အကောင့်ကို အပြီးတိုင် ဖျက်ပြီးပါပြီ။`);
      res.redirect(backFor(r.u));
    } catch (e) { next(e); }
  });
};
