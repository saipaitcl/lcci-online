// Counts study time: every 30 s, if the tab is visible and the student did something in the last 3 minutes.
(function () {
  var meta = document.querySelector('meta[name="csrf"]');
  if (!meta || !window.fetch) return;
  var token = meta.content;
  var lastAct = Date.now();
  ['mousemove', 'keydown', 'scroll', 'touchstart', 'click'].forEach(function (e) {
    window.addEventListener(e, function () { lastAct = Date.now(); }, { passive: true });
  });
  var m = location.pathname.match(/^\/lesson\/([\w-]+)/);
  var page = m ? m[1] : '';
  setInterval(function () {
    if (document.visibilityState !== 'visible') return;
    var playing = Array.prototype.some.call(document.querySelectorAll('video'), function (v) { return !v.paused && !v.ended; });
    if (playing) lastAct = Date.now(); // watching a lesson video counts as studying
    if (Date.now() - lastAct > 180000) return;
    fetch('/track', { method: 'POST', credentials: 'same-origin', keepalive: true,
      headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': token },
      body: JSON.stringify({ page: page }) }).catch(function () {});
  }, 30000);
})();
