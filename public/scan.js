// In-app QR scanner: reads the check-in QR with the phone camera and opens it (same site only).
(function () {
  var video = document.getElementById('cam');
  if (!video) return;
  var cv = document.getElementById('cv'), ctx = cv.getContext('2d', { willReadFrequently: true });
  var msg = document.getElementById('msg'), startBtn = document.getElementById('start'), box = document.getElementById('scanbox');
  var stream = null, done = false, detector = null;
  if ('BarcodeDetector' in window) { try { detector = new window.BarcodeDetector({ formats: ['qr_code'] }); } catch (e) { detector = null; } }

  function say(t, bad) { msg.textContent = t; msg.className = 'scanmsg' + (bad ? ' bad' : ''); }

  // Only follow our own check-in links: /t/... (teacher) or /c/... (student)
  function handle(text) {
    var u;
    try { u = new URL(text, location.href); } catch (e) { return false; }
    if (u.host !== location.host || !/^\/(t|c)\/[0-9a-z.]+$/i.test(u.pathname)) {
      say('ဒီ QR က PM Training Center check-in QR မဟုတ်ပါ။', true);
      return false;
    }
    done = true; stop();
    if (navigator.vibrate) navigator.vibrate(80);
    say('QR ဖတ်ပြီးပါပြီ — မှတ်နေပါတယ်…');
    location.href = u.pathname;
    return true;
  }

  function decodeFrom(src, w, h) {
    cv.width = w; cv.height = h; ctx.drawImage(src, 0, 0, w, h);
    var img = ctx.getImageData(0, 0, w, h);
    var r = window.jsQR ? window.jsQR(img.data, w, h, { inversionAttempts: 'dontInvert' }) : null;
    return r ? r.data : null;
  }

  function loop() {
    if (done || !stream) return;
    if (video.readyState >= 2 && video.videoWidth) {
      if (detector) {
        detector.detect(video).then(function (codes) {
          if (codes.length && handle(codes[0].rawValue)) return;
          setTimeout(loop, 200);
        }).catch(function () { detector = null; setTimeout(loop, 200); });
        return;
      }
      var s = Math.min(1, 720 / Math.max(video.videoWidth, video.videoHeight));
      var t = decodeFrom(video, Math.round(video.videoWidth * s), Math.round(video.videoHeight * s));
      if (t && handle(t)) return;
    }
    setTimeout(loop, 250);
  }

  function stop() { if (stream) { stream.getTracks().forEach(function (t) { t.stop(); }); stream = null; } }

  startBtn.addEventListener('click', function () {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { say('ဒီ browser မှာ camera မရပါ — အောက်က «ဓာတ်ပုံ ရိုက်၍ Scan» ကို သုံးပါ။', true); return; }
    say('Camera ဖွင့်နေပါတယ်…');
    navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 }, height: { ideal: 720 } }, audio: false })
      .then(function (s) {
        stream = s; video.srcObject = s; video.play();
        box.classList.add('on'); say('QR ကို အကွက်ထဲ ချိန်ထားပါ…'); loop();
      })
      .catch(function () { say('Camera ဖွင့်ခွင့် မရပါ — browser setting မှာ Camera ကို Allow ပေးပါ၊ ဒါမှမဟုတ် ဓာတ်ပုံဖြင့် scan ပါ။', true); });
  });

  document.getElementById('photo').addEventListener('change', function (e) {
    var f = e.target.files && e.target.files[0]; if (!f) return;
    var img = new Image();
    img.onload = function () {
      var s = Math.min(1, 1200 / Math.max(img.width, img.height));
      var t = decodeFrom(img, Math.round(img.width * s), Math.round(img.height * s));
      URL.revokeObjectURL(img.src);
      if (!t) { say('ဓာတ်ပုံထဲမှာ QR မတွေ့ပါ — QR ကို အနီးကပ် ရှင်းရှင်း ပြန်ရိုက်ပါ။', true); return; }
      handle(t);
    };
    img.src = URL.createObjectURL(f);
  });
  window.addEventListener('pagehide', stop);
})();
