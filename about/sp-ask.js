// Writes the visitor's message while they choose, and puts it into the link that opens WhatsApp. Nothing is kept and nothing is sent from here.
(function () {
  'use strict';
  var box = document.querySelector('.pick'), link = document.getElementById('chat');
  if (!box || !link) return;
  var say = JSON.parse(box.getAttribute('data-say')), out = box.querySelector('.msg'), to = link.href.split('?')[0];
  var works = Array.prototype.slice.call(box.querySelectorAll('input[value]:not([data-any])')), any = box.querySelector('[data-any]');

  function join(a) { return a.length < 2 ? a.join('') : a.slice(0, -1).join(say.comma) + say.and_ + a[a.length - 1]; }
  function write() {
    var chosen = works.filter(function (x) { return x.checked; }).map(function (x) { return x.value; });
    var text = say.hello + (chosen.length ? say.like + join(chosen) + (any.checked ? say.both : say.next) : any.checked ? say.any : say.plain);
    out.textContent = text;
    link.href = to + '?text=' + encodeURIComponent(text);
  }
  Array.prototype.forEach.call(box.querySelectorAll('[hidden]'), function (x) { x.hidden = false; });
  box.addEventListener('change', write);
  write();                                                             // a browser may bring back what was chosen before
})();
