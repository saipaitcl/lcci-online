// Lesson video playlist: switch between videos, pause the others.
(function () {
  var box = document.querySelector('.vplayer');
  if (!box) return;
  var slots = box.querySelectorAll('.vslot');
  var picks = box.querySelectorAll('.vpick');
  function show(i) {
    slots.forEach(function (s) {
      var on = s.getAttribute('data-i') === String(i);
      s.hidden = !on;
      var v = s.querySelector('video');
      if (v && !on) v.pause();
      if (!on) { var f = s.querySelector('iframe'); if (f) { var src = f.src; f.src = src; } }
    });
    picks.forEach(function (p) { p.classList.toggle('on', p.getAttribute('data-i') === String(i)); });
  }
  picks.forEach(function (p) { p.addEventListener('click', function () { show(p.getAttribute('data-i')); }); });
  // auto-advance to the next file video
  slots.forEach(function (s) {
    var v = s.querySelector('video');
    if (v) v.addEventListener('ended', function () { var n = Number(s.getAttribute('data-i')) + 1; if (n < slots.length) show(n); });
  });
})();
