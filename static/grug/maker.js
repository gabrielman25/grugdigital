/* Small helpers for the maker pages (static/grug/maker.css). Load it after grug.js and before the page's own script.
     <select data-seg>                 drawn as a pill of buttons; the select stays and does the work
     <button data-panel="id">          a tab of the panel: shows <section id="id"> in the same .mk-panel
     MK.any(list)                      a random one */
(function () {
  'use strict';
  var all = function (q, el) { return [].slice.call((el || document).querySelectorAll(q)); };
  var native = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value');
  function seg(select) {
    if (select._seg) return select._seg;
    var box = document.createElement('div');
    box.className = 'mk-seg ' + (select.dataset.seg || '');
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', select.getAttribute('aria-label') || '');
    var paint = function () {
      var now = native.get.call(select);
      all('button', box).forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.value === now)); });
    };
    var build = function () {
      box.replaceChildren.apply(box, all('option', select).map(function (o) {
        var b = document.createElement('button');
        b.type = 'button'; b.dataset.value = o.value; b.disabled = o.disabled || select.disabled; b.hidden = o.hidden;
        b.textContent = o.dataset.short || o.textContent; b.title = o.textContent;
        b.onclick = function () {
          if (native.get.call(select) === o.value) return;
          native.set.call(select, o.value);
          select.dispatchEvent(new Event('input', { bubbles: true }));
          select.dispatchEvent(new Event('change', { bubbles: true }));
          paint();
        };
        return b;
      }));
      paint();
    };
    Object.defineProperty(select, 'value', { configurable: true, get: function () { return native.get.call(select); }, set: function (v) { native.set.call(select, v); paint(); } });
    select.addEventListener('change', paint);
    new MutationObserver(build).observe(select, { childList: true, subtree: true, attributes: true, attributeFilter: ['disabled', 'hidden'] });
    select.style.display = 'none';
    select.after(box);
    build();
    return (select._seg = box);
  }
  function show(id) {
    all('[data-panel]').forEach(function (b) {
      var on = b.dataset.panel === id, s = document.getElementById(b.dataset.panel);
      b.setAttribute('aria-pressed', String(on));
      if (s) s.hidden = !on;
    });
    var box = document.getElementById(id) && document.getElementById(id).closest('.mk-scroll');
    if (box) box.scrollTop = 0;
    document.dispatchEvent(new CustomEvent('mk:panel', { detail: id }));
  }
  function start() {
    all('select[data-seg]').forEach(seg);
    all('[data-panel]').forEach(function (b) { b.addEventListener('click', function () { show(b.dataset.panel); }); });
  }
  window.MK = { seg: seg, show: show, any: function (l) { return l[Math.floor(Math.random() * l.length)]; } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
