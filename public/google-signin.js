// "Sign in with Google" button (Google Identity Services). The ID token goes to our server, which checks it.
(function () {
  var box = document.querySelector('.gsi');
  if (!box) return;
  var err = box.querySelector('.gsi-err'), load = box.querySelector('.gsi-load'), tries = 0;
  function showErr(t) { err.textContent = t; err.hidden = false; }
  function start() {
    if (!window.google || !google.accounts || !google.accounts.id) {
      if (++tries > 60) { load.textContent = 'Google ခလုတ် မဖွင့်နိုင်ပါ — အင်တာနက် စစ်ပြီး ပြန်ဖွင့်ပါ (သို့) ID နဲ့ ဝင်ပါ။'; return; }
      return setTimeout(start, 150);
    }
    fetch('/auth/google/nonce', { credentials: 'same-origin' }).then(function (r) { return r.json(); }).then(function (n) {
      google.accounts.id.initialize({
        client_id: box.dataset.client, nonce: n.nonce, ux_mode: 'popup', auto_select: false, use_fedcm_for_prompt: true,
        callback: function (resp) {
          err.hidden = true;
          fetch('/auth/google/token', {
            method: 'POST', credentials: 'same-origin',
            headers: { 'Content-Type': 'application/json', 'x-csrf-token': box.dataset.csrf },
            body: JSON.stringify({ credential: resp.credential, mode: box.dataset.mode, course: box.dataset.course })
          }).then(function (r) { return r.json(); }).then(function (d) {
            if (d.redirect) location.href = d.redirect;
            else { showErr(d.error || 'Google login မအောင်မြင်ပါ။'); start(); }
          }).catch(function () { showErr('Google login မအောင်မြင်ပါ — ပြန်ကြိုးစားပါ။'); });
        }
      });
      var w = Math.min(400, box.clientWidth || 320);
      google.accounts.id.renderButton(box.querySelector('.gsi-btn'), { type: 'standard', theme: 'outline', size: 'large', shape: 'rectangular', text: box.dataset.text, logo_alignment: 'center', width: w });
      load.hidden = true;
    }).catch(function () { load.textContent = 'Google ခလုတ် မဖွင့်နိုင်ပါ — ID နဲ့ ဝင်ပါ။'; });
  }
  start();
})();
