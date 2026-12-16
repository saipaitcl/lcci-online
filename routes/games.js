// CodeQuest kids games (static web apps in /games/<id>), served at /play/<id>/.
// FREE_GAMES = true: open to everyone, no login or payment needed (MD's choice, Dec 2026).
// Set it to false to go back to login + paid access.
const FREE_GAMES = true;
const path = require('path');
const express = require('express');

module.exports = function (app, { needLogin, hasPaidAccess, catalog }) {
  const GAMES = ['cq-master', 'cq-ai', 'cq-3d'];
  // The games are self-contained pages with inline scripts/styles, so they get their own CSP (scoped to /play/<id>/).
  const CSP = [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' https://telegram.org",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "media-src 'self' data: blob:",
    "font-src 'self' data:",
    "connect-src 'self'",
    "worker-src 'self'",
    "manifest-src 'self'",
    "frame-ancestors 'self'",
    "object-src 'none'",
    "base-uri 'self'"
  ].join('; ');

  for (const id of GAMES) {
    const dir = path.join(__dirname, '..', 'games', id);
    app.use(`/play/${id}`, (req, res, next) => (FREE_GAMES ? next() : needLogin(req, res, next)), async (req, res, next) => {
      try {
        if (!FREE_GAMES && !(await hasPaidAccess(req.session.user, id))) {
          if (req.path === '/' || req.path.endsWith('.html')) return res.redirect(`/course/${id}?locked=1`);
          return res.status(402).end();
        }
        res.setHeader('Content-Security-Policy', CSP);
        next();
      } catch (e) { next(e); }
    }, express.static(dir, {
      maxAge: '1d',
      setHeaders: (res, file) => {
        if (/(^|[\\/])(sw\.js|index\.html|manifest\.json)$/.test(file)) res.setHeader('Cache-Control', 'no-cache, max-age=0, must-revalidate');
      }
    }));
  }
  app.locals.freeGames = FREE_GAMES;
  app.locals.isFreeCourse = (courseId) => FREE_GAMES && GAMES.includes(courseId);
  app.locals.gameUrl = (id) => (GAMES.includes(id) ? `/play/${id}/` : null);
};
