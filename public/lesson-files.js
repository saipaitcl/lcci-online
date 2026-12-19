// Lesson editor: upload a practice file (multipart, CSRF token in a header), then reload.
(function () {
  var form = document.getElementById('fileform');
  if (!form) return;
  var msg = document.getElementById('filemsg');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var btn = form.querySelector('button[type=submit]');
    btn.disabled = true; msg.textContent = 'တင်နေပါတယ်…';
    fetch(form.getAttribute('action'), { method: 'POST', body: new FormData(form), credentials: 'same-origin', headers: { 'x-csrf-token': form.dataset.csrf } })
      .then(function (r) { return r.json().catch(function () { return { error: 'Upload မအောင်မြင်ပါ။' }; }); })
      .then(function (d) {
        if (d.ok) { location.hash = 'files'; location.reload(); return; }
        msg.textContent = d.error || 'Upload မအောင်မြင်ပါ။'; btn.disabled = false;
      })
      .catch(function () { msg.textContent = 'Upload မအောင်မြင်ပါ — ပြန်ကြိုးစားပါ။'; btn.disabled = false; });
  });
})();
