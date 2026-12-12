// Lesson editor: video upload with progress, confirm before delete/reset.
(function () {
  var token = document.querySelector('meta[name="csrf"]').content;
  document.querySelectorAll('form.confirm').forEach(function (f) {
    f.addEventListener('submit', function (e) { if (!window.confirm(f.getAttribute('data-msg'))) e.preventDefault(); });
  });
  var form = document.getElementById('upform');
  if (!form) return;
  var file = document.getElementById('vfile');
  var msg = document.getElementById('upmsg');
  var bar = form.querySelector('.upbar');
  var btn = document.getElementById('upbtn');
  var maxMb = Number(form.getAttribute('data-max'));
  var duration = '';
  file.addEventListener('change', function () {
    duration = ''; msg.textContent = '';
    var f = file.files[0]; if (!f) return;
    var mb = f.size / 1048576;
    if (mb > maxMb) { msg.textContent = 'ဖိုင် ' + mb.toFixed(0) + ' MB — ' + maxMb + ' MB ထက် ကြီးနေပါတယ်။ YouTube (Unlisted) နဲ့ တင်ပါ။'; return; }
    msg.textContent = f.name + ' · ' + mb.toFixed(1) + ' MB';
    var t = document.getElementById('vtitle');
    if (!t.value) t.value = f.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ');
    try {
      var v = document.createElement('video'); v.preload = 'metadata';
      v.onloadedmetadata = function () { duration = Math.round(v.duration || 0); URL.revokeObjectURL(v.src);
        if (duration) msg.textContent += ' · ' + Math.floor(duration / 60) + ':' + String(duration % 60).padStart(2, '0'); };
      v.src = URL.createObjectURL(f);
    } catch (e) {}
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = file.files[0];
    if (!f) { msg.textContent = 'ဗီဒီယိုဖိုင် ရွေးပါ။'; return; }
    if (f.size / 1048576 > maxMb) return;
    var fd = new FormData();
    fd.append('title', document.getElementById('vtitle').value);
    fd.append('duration', duration);
    fd.append('video', f);
    var xhr = new XMLHttpRequest();
    xhr.open('POST', form.getAttribute('action'));
    xhr.setRequestHeader('X-CSRF-Token', token);
    bar.hidden = false; btn.disabled = true; file.disabled = true;
    xhr.upload.onprogress = function (ev) {
      if (!ev.lengthComputable) return;
      var p = Math.round(ev.loaded / ev.total * 100);
      bar.querySelector('div').style.width = p + '%'; bar.querySelector('span').textContent = p + '%';
      msg.textContent = p < 100 ? 'တင်နေပါတယ်… Page ကို မပိတ်ပါနဲ့' : 'သိမ်းနေပါတယ်…';
    };
    xhr.onload = function () {
      var r = {}; try { r = JSON.parse(xhr.responseText); } catch (e2) {}
      if (xhr.status === 200 && r.ok) { location.href = location.pathname + '#videos'; location.reload(); return; }
      msg.textContent = r.error || ('Upload မအောင်မြင်ပါ (' + xhr.status + ')'); btn.disabled = false; file.disabled = false;
    };
    xhr.onerror = function () { msg.textContent = 'Internet ပြတ်သွားပါတယ် — ပြန်ကြိုးစားပါ။'; btn.disabled = false; file.disabled = false; };
    xhr.send(fd);
  });
})();
