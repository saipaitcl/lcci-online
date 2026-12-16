// Sign in with Google (OpenID Connect, authorization-code flow). Needs GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in .env;
// without them the Google buttons stay hidden. Accounts are matched by linked Google ID, then by a verified email
// that staff or the user saved earlier. Unknown Gmail → student sign-up form (teacher still approves).
module.exports = function (app, { db, crypto, needLogin, catalog, SCHOOL_PHONE }) {
  const CLIENT_ID = process.env.GOOGLE_CLIENT_ID || '';
  const CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET || '';
  const enabled = !!(CLIENT_ID && CLIENT_SECRET);
  const AUTH_URL = 'https://accounts.google.com/o/oauth2/v2/auth';
  const TOKEN_URL = (process.env.NODE_ENV !== 'production' && process.env.GOOGLE_TOKEN_URL) || 'https://oauth2.googleapis.com/token';
  app.locals.googleEnabled = enabled;

  const redirectUri = (req) => process.env.GOOGLE_REDIRECT_URI || `${process.env.NODE_ENV === 'production' ? 'https' : req.protocol}://${req.get('host')}/auth/google/callback`;
  const flash = (req, type, msg) => { req.session.flash = { [type]: msg }; };
  const loginError = (res, msg) => res.status(400).render('login', { error: msg, last: '', chosen: null });

  function decodeIdToken(idToken) {
    const part = String(idToken || '').split('.')[1];
    if (!part) return null;
    try { return JSON.parse(Buffer.from(part, 'base64url').toString('utf8')); } catch (e) { return null; }
  }

  app.get('/auth/google', (req, res) => {
    if (!enabled) return res.redirect('/login');
    const mode = req.query.mode === 'link' ? 'link' : 'login';
    if (mode === 'link' && !req.session.user) return res.redirect('/login');
    const state = crypto.randomBytes(16).toString('hex');
    const nonce = crypto.randomBytes(16).toString('hex');
    req.session.google = { state, nonce, mode, course: catalog.courseById[req.query.course] ? req.query.course : '' };
    const q = new URLSearchParams({
      client_id: CLIENT_ID, redirect_uri: redirectUri(req), response_type: 'code',
      scope: 'openid email profile', state, nonce, prompt: 'select_account'
    });
    req.session.save(() => res.redirect(`${AUTH_URL}?${q}`));
  });

  app.get('/auth/google/callback', async (req, res, next) => {
    try {
      const g = req.session.google;
      delete req.session.google;
      if (!enabled || !g || !req.query.state || req.query.state !== g.state) return loginError(res, 'Google login မအောင်မြင်ပါ — ပြန်ကြိုးစားပါ။');
      if (req.query.error || !req.query.code) return loginError(res, 'Google login ကို ပယ်ဖျက်လိုက်ပါတယ်။');

      const tr = await fetch(TOKEN_URL, {
        method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ code: String(req.query.code), client_id: CLIENT_ID, client_secret: CLIENT_SECRET, redirect_uri: redirectUri(req), grant_type: 'authorization_code' })
      });
      const tok = await tr.json().catch(() => ({}));
      // The ID token comes straight from Google's token endpoint over TLS, so its claims can be read without a signature check.
      const p = tr.ok ? decodeIdToken(tok.id_token) : null;
      const goodIss = p && (p.iss === 'https://accounts.google.com' || p.iss === 'accounts.google.com');
      if (!p || !goodIss || p.aud !== CLIENT_ID || p.nonce !== g.nonce || (p.exp * 1000) < Date.now() || !p.sub) {
        return loginError(res, 'Google login မအောင်မြင်ပါ — ပြန်ကြိုးစားပါ။');
      }
      if (!p.email || p.email_verified === false) return loginError(res, 'ဒီ Google အကောင့်မှာ အတည်ပြုထားတဲ့ email မရှိပါ။');
      const email = String(p.email).toLowerCase();

      // ---- link Google to the signed-in account ----
      if (g.mode === 'link') {
        if (!req.session.user) return res.redirect('/login');
        const other = (await db.query('SELECT id FROM users WHERE (google_sub = $1 OR lower(email) = $2) AND id <> $3', [p.sub, email, req.session.user.id])).rows[0];
        if (other) { flash(req, 'error', `${email} ကို တခြားအကောင့်နဲ့ ချိတ်ထားပြီးသားပါ။`); return res.redirect('/account'); }
        await db.query('UPDATE users SET google_sub = $1, email = $2 WHERE id = $3', [p.sub, email, req.session.user.id]);
        flash(req, 'ok', `Google (${email}) ချိတ်ပြီးပါပြီ — နောက်တစ်ခါ «Google ဖြင့် ဝင်ရန်» နဲ့ ဝင်လို့ရပါပြီ။`);
        return res.redirect('/account');
      }

      // ---- sign in ----
      let u = (await db.query('SELECT * FROM users WHERE google_sub = $1', [p.sub])).rows[0];
      if (!u) {
        u = (await db.query('SELECT * FROM users WHERE lower(email) = $1 AND google_sub IS NULL', [email])).rows[0];
        if (u) await db.query('UPDATE users SET google_sub = $1 WHERE id = $2', [p.sub, u.id]);
      }
      if (!u) {
        // New person → student sign-up with name and Gmail filled in (no password needed)
        req.session.googleSignup = { sub: p.sub, email, name: String(p.name || '').slice(0, 80) };
        return res.redirect('/register' + (g.course ? `?course=${g.course}` : ''));
      }
      if (u.pending) return loginError(res, 'စာရင်းသွင်းမှုကို ဆရာ/ဆရာမ အတည်ပြုရန် စောင့်နေပါတယ်။ အတည်ပြုပြီးမှ ဝင်လို့ရပါမယ်။');
      if (!u.active) return loginError(res, `ဒီအကောင့်ကို ပိတ်ထားပါတယ်။ ${SCHOOL_PHONE} ကို ဆက်သွယ်ပါ။`);
      await db.query('UPDATE users SET last_login_at = now() WHERE id = $1', [u.id]);
      const back = req.session.returnTo;
      req.session.regenerate((err) => {
        if (err) return next(err);
        req.session.user = { id: u.id, name: u.name, code: u.student_code, role: u.role };
        if (back && (back.startsWith('/c/') || back.startsWith('/t/'))) return res.redirect(back);
        if (u.role === 'student' && g.course) return res.redirect(`/course/${g.course}`);
        res.redirect(u.role === 'student' ? '/dashboard' : '/home');
      });
    } catch (e) { next(e); }
  });

  // ---------- my account: link / unlink Google ----------
  app.get('/account', needLogin, async (req, res, next) => {
    try {
      const me = (await db.query('SELECT id, name, student_code, role, phone, email, google_sub FROM users WHERE id = $1', [req.session.user.id])).rows[0];
      const f = req.session.flash; delete req.session.flash;
      res.render('account', { me, flash: f, active: 'account' });
    } catch (e) { next(e); }
  });
  app.post('/account/google/unlink', needLogin, async (req, res, next) => {
    try {
      await db.query('UPDATE users SET google_sub = NULL WHERE id = $1', [req.session.user.id]);
      flash(req, 'ok', 'Google ချိတ်ဆက်မှု ဖြုတ်ပြီးပါပြီ — ID/ဖုန်း နဲ့ Password ဖြင့် ဆက်ဝင်လို့ရပါတယ်။');
      res.redirect('/account');
    } catch (e) { next(e); }
  });
};
