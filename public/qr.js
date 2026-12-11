// Refresh the attendance QR and the present list every 10 seconds.
(function () {
  var page = document.querySelector('.qrpage');
  if (!page) return;
  var id = page.dataset.session;
  function esc(t) { var d = document.createElement('span'); d.textContent = t; return d.innerHTML; }
  function tick() {
    fetch('/staff/sessions/' + id + '/qr.json', { credentials: 'same-origin' })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        document.getElementById('qrbox').innerHTML = d.svg;
        document.getElementById('present').textContent = d.present;
        document.getElementById('total').textContent = d.total;
        document.getElementById('plist').innerHTML = d.people.map(function (p) {
          return '<span class="' + (p.ok ? 'ok' : '') + '">' + esc(p.name) + '</span>';
        }).join('');
        var st = document.getElementById('state');
        st.textContent = d.open ? 'QR က စက္ကန့် ၃၀ တိုင်း ပြောင်းပါတယ်။' : 'အတန်းချိန် မဟုတ်လို့ check-in ပိတ်ထားပါတယ်။';
        st.style.color = d.open ? '#C9D6E8' : '#F3CD75';
      })
      .catch(function () {});
  }
  setInterval(tick, 10000);
})();
