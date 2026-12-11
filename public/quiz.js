// Quiz: send each answer to the server, show right/wrong + explanation.
(function () {
  var token = document.querySelector('meta[name="csrf"]').content;
  document.querySelectorAll('.q').forEach(function (box) {
    var buttons = box.querySelectorAll('button[data-a]');
    var fb = box.querySelector('.fb');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        fetch('/lesson/' + box.dataset.lesson + '/check', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': token },
          body: JSON.stringify({ q: box.dataset.q, a: Number(btn.dataset.a) })
        })
          .then(function (r) { return r.json(); })
          .then(function (res) {
            buttons.forEach(function (b) { b.classList.remove('right', 'wrong', 'show'); });
            btn.classList.add(res.correct ? 'right' : 'wrong');
            if (!res.correct) buttons[res.right].classList.add('show');
            fb.hidden = false;
            fb.className = 'fb ' + (res.correct ? 'right' : 'wrong');
            fb.textContent = res.feedback;
          })
          .catch(function () { fb.hidden = false; fb.className = 'fb wrong'; fb.textContent = 'အင်တာနက် ချိတ်ဆက်မှု စစ်ပြီး ပြန်ကြိုးစားပါ။'; });
      });
    });
  });
})();
