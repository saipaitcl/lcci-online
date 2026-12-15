// Front-desk teacher check-in screen: refresh the QR and today's list every 10 s.
(function () {
  if (!document.querySelector('.tqr')) return;
  function esc(t) { var d = document.createElement('span'); d.textContent = t; return d.innerHTML; }
  function tick() {
    fetch('/staff/teacher-qr.json', { credentials: 'same-origin' })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        document.getElementById('qrbox').innerHTML = d.svg;
        document.getElementById('present').textContent = d.people.filter(function (p) { return !p.out; }).length;
        document.getElementById('plist').innerHTML = d.people.length ? d.people.map(function (p) {
          return '<span class="' + (p.out ? 'out' : 'ok') + '">' + esc(p.name + ' · ' + p.in + (p.out ? ' – ' + p.out : '')) + '</span>';
        }).join('') : '<span class="muted-l">ဒီနေ့ check-in မရှိသေးပါ</span>';
      })
      .catch(function () {});
  }
  setInterval(tick, 10000);
})();
