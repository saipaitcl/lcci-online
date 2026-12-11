// Face attendance — runs in the browser. Turns the camera image into a 128-number descriptor
// (no photo leaves the device) and sends only those numbers to the server.
(function () {
  var root = document.getElementById('face');
  if (!root || !window.faceapi) return;
  var mode = root.dataset.mode;
  var postUrl = root.dataset.post;
  var token = document.querySelector('meta[name="csrf"]').content;
  var video = document.getElementById('cam');
  var canvas = document.getElementById('overlay');
  var statusEl = document.getElementById('fstatus');
  var MODELS = '/static/vendor/face/models';
  var MIN_FACE = 110;           // face box must be at least this many px wide (close enough to the camera)
  var detectorOpts;

  function say(text, cls) { statusEl.textContent = text; statusEl.className = 'fstatus ' + (root.classList.contains('qrpage') ? 'dark ' : '') + (cls || ''); }
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function post(body) {
    return fetch(postUrl, { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': token }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().then(function (j) { j._status = r.status; return j; }); });
  }
  function average(list) {
    var out = new Array(128).fill(0);
    list.forEach(function (d) { for (var i = 0; i < 128; i++) out[i] += d[i] / list.length; });
    return out.map(function (x) { return Math.round(x * 1e6) / 1e6; });
  }
  function drawBox(det, color) {
    var ctx = canvas.getContext('2d');
    canvas.width = video.videoWidth; canvas.height = video.videoHeight;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (!det) return;
    var b = det.detection.box;
    ctx.lineWidth = 4; ctx.strokeStyle = color || '#F2B705';
    ctx.strokeRect(b.x, b.y, b.width, b.height);
  }
  async function detectAll() {
    return faceapi.detectAllFaces(video, detectorOpts).withFaceLandmarks().withFaceDescriptors();
  }
  function biggest(list) {
    return list.reduce(function (a, d) { return !a || d.detection.box.width > a.detection.box.width ? d : a; }, null);
  }

  async function start() {
    try {
      say('Model တွေ ဖွင့်နေပါတယ်… (ပထမဆုံး တစ်ခါ ၁၀–၂၀ စက္ကန့် ကြာနိုင်)');
      await faceapi.nets.tinyFaceDetector.loadFromUri(MODELS);
      await faceapi.nets.faceLandmark68Net.loadFromUri(MODELS);
      await faceapi.nets.faceRecognitionNet.loadFromUri(MODELS);
      detectorOpts = new faceapi.TinyFaceDetectorOptions({ inputSize: 320, scoreThreshold: 0.5 });
    } catch (e) { say('Model ဖွင့်လို့ မရပါ — Internet စစ်ပြီး Page ကို Refresh လုပ်ပါ။', 'bad'); return; }
    try {
      var stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } }, audio: false });
      video.srcObject = stream;
      await video.play();
    } catch (e) {
      say('ကင်မရာ ဖွင့်ခွင့် မရပါ — Browser ရဲ့ လိပ်စာဘား ဘေးက 🔒 မှာ Camera ကို Allow လုပ်ပြီး Refresh လုပ်ပါ။', 'bad');
      return;
    }
    if (mode === 'enroll') enrollReady(); else kioskLoop();
  }

  // ---------------- register a face ----------------
  function enrollReady() {
    var btn = document.getElementById('go');
    var consent = document.getElementById('consent');
    var who = document.getElementById('consent_by');
    var bar = document.getElementById('fbar');
    var busy = false;
    function check() { btn.disabled = busy || !(consent.checked && who.value.trim()); }
    consent.addEventListener('change', check); who.addEventListener('input', check); check();
    say('အဆင်သင့်ပါ — သဘောတူညီချက် ဖြည့်ပြီး "စတင်မှတ်မည်" နှိပ်ပါ။');

    // live preview box
    (async function preview() {
      while (!busy) {
        var list = await detectAll();
        drawBox(biggest(list), list.length === 1 ? '#1E7A46' : '#F2B705');
        await sleep(250);
      }
    })();

    btn.addEventListener('click', async function () {
      busy = true; check();
      var samples = [];
      var NEED = 6; var tries = 0;
      while (samples.length < NEED && tries < 80) {
        tries++;
        var list = await detectAll();
        var d = biggest(list);
        drawBox(d, list.length === 1 ? '#1E7A46' : '#B42318');
        if (list.length > 1) { say('ကင်မရာထဲမှာ လူတစ်ယောက်တည်း ရှိရပါမယ်။', 'warn'); await sleep(300); continue; }
        if (!d) { say('မျက်နှာ မတွေ့သေးပါ — ကင်မရာကို တည့်တည့် ကြည့်ပါ။', 'warn'); await sleep(300); continue; }
        if (d.detection.box.width < MIN_FACE) { say('နည်းနည်း နီးနီး လာပါ။', 'warn'); await sleep(300); continue; }
        if (d.detection.score < 0.7) { say('အလင်းရောင် နည်းနေပါတယ် — မျက်နှာကို အလင်းဘက် လှည့်ပါ။', 'warn'); await sleep(300); continue; }
        samples.push(Array.from(d.descriptor));
        bar.style.width = Math.round(samples.length / NEED * 100) + '%';
        say('မှတ်နေပါတယ် ' + samples.length + ' / ' + NEED + ' — ခေါင်းကို ဖြည်းဖြည်း နည်းနည်း လှည့်ပါ။');
        await sleep(450);
      }
      if (samples.length < NEED) { say('မှတ်လို့ မပြည့်ပါ — အလင်းကောင်းတဲ့နေရာမှာ ပြန်ကြိုးစားပါ။', 'bad'); busy = false; check(); bar.style.width = '0%'; return; }
      say('သိမ်းနေပါတယ်…');
      try {
        var res = await post({ descriptor: average(samples), samples: samples.length, consent: consent.checked, consent_by: who.value.trim() });
        if (res.ok) { say('✓ မှတ်ပြီးပါပြီ', 'good'); location.href = res.next; return; }
        say(res.error || 'သိမ်းလို့ မရပါ — ပြန်ကြိုးစားပါ။', 'bad');
      } catch (e) { say('Internet ချိတ်ဆက်မှု စစ်ပြီး ပြန်ကြိုးစားပါ။', 'bad'); }
      busy = false; check(); bar.style.width = '0%';
    });
  }

  // ---------------- classroom kiosk ----------------
  function showHit(name, text, cls) {
    var hit = document.getElementById('hit');
    document.getElementById('hitname').textContent = name;
    document.getElementById('hittext').textContent = text;
    hit.className = 'hit ' + cls; hit.hidden = false;
    clearTimeout(showHit.t); showHit.t = setTimeout(function () { hit.hidden = true; }, 2500);
  }
  function updateList(res) {
    if (res.present == null) return;
    document.getElementById('present').textContent = res.present;
    document.getElementById('total').textContent = res.total;
    var pl = document.getElementById('plist');
    var flags = {};
    Array.prototype.forEach.call(pl.children, function (el) { flags[el.textContent.replace(' ·QR', '')] = el.textContent.indexOf(' ·QR') > -1; });
    pl.innerHTML = '';
    res.people.forEach(function (p) {
      var s = document.createElement('span');
      s.textContent = p.name + (flags[p.name] ? ' ·QR' : '');
      if (p.ok) s.className = 'ok';
      pl.appendChild(s);
    });
  }

  async function kioskLoop() {
    if (root.dataset.open !== '1') { say('အတန်းချိန် မဟုတ်လို့ check-in ပိတ်ထားပါတယ်။', 'warn'); }
    else say('အဆင်သင့် — တစ်ယောက်ချင်း ကင်မရာကို ကြည့်ပါ။');
    var buf = []; var bufStart = 0; var coolUntil = 0;
    while (true) {
      var list;
      try { list = await detectAll(); } catch (e) { await sleep(500); continue; }
      var d = biggest(list);
      var now = Date.now();
      if (now < coolUntil) { drawBox(d, '#1E7A46'); await sleep(200); continue; }
      if (!d || d.detection.box.width < MIN_FACE) {
        drawBox(d, '#F2B705'); buf = [];
        if (!d) say('အဆင်သင့် — တစ်ယောက်ချင်း ကင်မရာကို ကြည့်ပါ။');
        else say('နည်းနည်း နီးနီး လာပါ။', 'warn');
        await sleep(250); continue;
      }
      if (list.length > 1 && list.filter(function (x) { return x.detection.box.width >= MIN_FACE; }).length > 1) {
        drawBox(d, '#B42318'); buf = []; say('တစ်ယောက်ချင်း လာပါ။', 'warn'); await sleep(300); continue;
      }
      drawBox(d, '#F2B705');
      if (!buf.length) bufStart = now;
      buf.push(Array.from(d.descriptor));
      say('စစ်နေပါတယ်…');
      if (now - bufStart > 2500) { buf = [buf[buf.length - 1]]; bufStart = now; }
      if (buf.length < 3) { await sleep(150); continue; }

      var desc = average(buf); buf = [];
      try {
        var res = await post({ descriptor: desc });
        if (res.status === 'ok') { showHit(res.name, '✓ မှတ်ပြီး · ' + res.time, 'good'); coolUntil = Date.now() + 3000; updateList(res); }
        else if (res.status === 'already') { showHit(res.name, 'မှတ်ပြီးသားပါ', 'good'); coolUntil = Date.now() + 2500; }
        else if (res.status === 'unsure') { say('သေချာ မသိရသေးပါ — ကင်မရာကို တည့်တည့် ပြန်ကြည့်ပါ။', 'warn'); coolUntil = Date.now() + 800; }
        else if (res.status === 'unknown') { showHit('မသိသော မျက်နှာ', 'ဆရာ/ဆရာမကို ပြောပါ — QR (သို့) စာရင်းမှာ မှတ်ပါ', 'bad'); coolUntil = Date.now() + 2500; }
        else if (res.status === 'closed') { say('အတန်းချိန် မဟုတ်လို့ check-in ပိတ်ထားပါတယ်။', 'warn'); coolUntil = Date.now() + 5000; }
        else { say('Login သက်တမ်း ကုန်သွားနိုင်ပါတယ် — Page ကို Refresh လုပ်ပါ။', 'bad'); coolUntil = Date.now() + 5000; }
      } catch (e) { say('Internet ချိတ်ဆက်မှု ပြတ်နေပါတယ်။', 'bad'); coolUntil = Date.now() + 3000; }
    }
  }

  start();
})();
