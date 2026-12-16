// Sign in with Google (OpenID Connect, authorization-code flow). Needs GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in .env;
// without them the Google buttons stay hidden. Accounts are matched by linked Google ID, then by a verified email
// that staff or the user saved earlier. Unknown Gmail → student sign-up form (teacher still approves).
module.exports = function (app, { db, crypto, needLogin, catalog, SCHOOL_PHONE }) {
  // The client ID is public (it is sent to every browser), so a default is kept here. No client secret is needed:
  // the Google button gives the browser a signed ID token, which the server checks against Google's public keys.
  const CLIENT_ID = process.env.GOOGLE_CLIENT_ID || '776280992038-5aaamjdvkj1bthvdqgdh9c39vbk2d60s.apps.googleusercontent.com';
  const CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET || '';   // optional: only for the redirect fallback below
  const enabled = !!CLIENT_ID && process.env.GOOGLE_LOGIN !== 'off';
  const JWKS_URL = (process.env.NODE_ENV !== 'production' && process.env.GOOGLE_JWKS_URL) || 'https://www.googleapis.com/oauth2/v3/certs';
  app.locals.googleClientId = CLIENT_ID;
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

  // ---------- verify a Google ID token (RS256) with Google's public keys ----------
  let jwks = { keys: [], until: 0 };
  async function googleKeys(force) {
    if (!force && jwks.until > Date.now() && jwks.keys.length) return jwks.keys;
    const r = await fetch(JWKS_URL);
    const body = await r.json();
    const m = /max-age=(\d+)/.exec(r.headers.get('cache-control') || '');
    jwks = { keys: body.keys || [], until: Date.now() + (m ? Number(m[1]) : 3600) * 1000 };
    return jwks.keys;
  }
  async function verifyIdToken(token) {
    const parts = String(token || '').split('.');
    if (parts.length !== 3) return null;
    let head, p;
    try { head = JSON.parse(Buffer.from(parts[0], 'base64url')); p = JSON.parse(Buffer.from(parts[1], 'base64url')); } catch (e) { return null; }
    if (head.alg !== 'RS256' || !head.kid) return null;
    let jwk = (await googleKeys()).find((k) => k.kid === head.kid);
    if (!jwk) jwk = (await googleKeys(true)).find((k) => k.kid === head.kid);
    if (!jwk) return null;
    const ok = crypto.verify('RSA-SHA256', Buffer.from(parts[0] + '.' + parts[1]), crypto.createPublicKey({ key: jwk, format: 'jwk' }), Buffer.from(parts[2], 'base64url'));
    if (!ok) return null;
    const goodIss = p.iss === 'https://accounts.google.com' || p.iss === 'accounts.google.com';
    if (!goodIss || p.aud !== CLIENT_ID || !p.exp || p.exp * 1000 < Date.now() - 60000 || !p.sub) return null;
    return p;
  }

  // Signs in / links / starts sign-up for a verified Google identity. Calls done({ redirect }) or done({ error }).
  async function useGoogleIdentity(req, p, mode, course, done) {
    if (!p.email || p.email_verified === false) return done({ error: 'ဒီ Google အကောင့်မှာ အတည်ပြုထားတဲ့ email မရှိပါ။' });
    const email = String(p.email).toLowerCase();
    if (mode === 'link') {
      if (!req.session.user) return done({ redirect: '/login' });
      const other = (await db.query('SELECT id FROM users WHERE (google_sub = $1 OR lower(email) = $2) AND id <> $3', [p.sub, email, req.session.user.id])).rows[0];
      if (other) { flash(req, 'error', `${email} ကို တခြားအကောင့်နဲ့ ချိတ်ထားပြီးသားပါ။`); return done({ redirect: '/account' }); }
      await db.query('UPDATE users SET google_sub = $1, email = $2 WHERE id = $3', [p.sub, email, req.session.user.id]);
      flash(req, 'ok', `Google (${email}) ချိတ်ပြီးပါပြီ — နောက်တစ်ခါ «Google ဖြင့် ဝင်ရန်» နဲ့ ဝင်လို့ရပါပြီ။`);
      return done({ redirect: '/account' });
    }
    let u = (await db.query('SELECT * FROM users WHERE google_sub = $1', [p.sub])).rows[0];
    if (!u) {
      u = (await db.query('SELECT * FROM users WHERE lower(email) = $1 AND google_sub IS NULL', [email])).rows[0];
      if (u) await db.query('UPDATE users SET google_sub = $1 WHERE id = $2', [p.sub, u.id]);
    }
    if (!u) {
      req.session.googleSignup = { sub: p.sub, email, name: String(p.name || '').slice(0, 80) };
      return done({ redirect: '/register' + (course ? `?course=${course}` : '') });
    }
    if (u.pending) return done({ error: 'စာရင်းသွင်းမှုကို ဆရာ/ဆရာမ အတည်ပြုရန် စောင့်နေပါတယ်။ အတည်ပြုပြီးမှ ဝင်လို့ရပါမယ်။' });
    if (!u.active) return done({ error: `ဒီအကောင့်ကို ပိတ်ထားပါတယ်။ ${SCHOOL_PHONE} ကို ဆက်သွယ်ပါ။` });
    await db.query('UPDATE users SET last_login_at = now() WHERE id = $1', [u.id]);
    const back = req.session.returnTo;
    req.session.regenerate((err) => {
      if (err) return done({ error: 'Login မအောင်မြင်ပါ — ပြန်ကြိုးစားပါ။' });
      req.session.user = { id: u.id, name: u.name, code: u.student_code, role: u.role };
      let to = u.role === 'student' ? '/dashboard' : '/home';
      if (back && (back.startsWith('/c/') || back.startsWith('/t/'))) to = back;
      else if (u.role === 'student' && course) to = `/course/${course}`;
      done({ redirect: to });
    });
  }

  // ---------- Google button (Google Identity Services): nonce, then ID token posted here ----------
  app.get('/auth/google/nonce', (req, res) => {
    req.session.gNonce = crypto.randomBytes(16).toString('hex');
    res.set('Cache-Control', 'no-store').json({ nonce: req.session.gNonce });
  });
  app.post('/auth/google/token', async (req, res) => {
    const nonce = req.session.gNonce; delete req.session.gNonce;
    const fail = (msg) => res.status(400).json({ error: msg || 'Google login မအောင်မြင်ပါ — ပြန်ကြိုးစားပါ။' });
    try {
      if (!enabled) return fail();
      const p = await verifyIdToken(req.body.credential);
      if (!p || !nonce || p.nonce !== nonce) return fail();
      const mode = req.body.mode === 'link' ? 'link' : 'login';
      const course = catalog.courseById[req.body.course] ? req.body.course : '';
      await useGoogleIdentity(req, p, mode, course, (r) => (r.error ? fail(r.error) : res.json(r)));
    } catch (e) { console.error('google token', e.message); fail(); }
  });

  // ---------- redirect flow (fallback, only when GOOGLE_CLIENT_SECRET is set) ----------
  app.get('/auth/google', (req, res) => {
    if (!enabled || !CLIENT_SECRET) return res.redirect(req.query.mode === 'link' ? '/account' : '/login');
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
      if (!enabled || !CLIENT_SECRET || !g || !req.query.state || req.query.state !== g.state) return loginError(res, 'Google login မအောင်မြင်ပါ — ပြန်ကြိုးစားပါ။');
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
      await useGoogleIdentity(req, p, g.mode, g.course, (r) => (r.error ? loginError(res, r.error) : res.redirect(r.redirect)));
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
