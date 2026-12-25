/* A maker's page inside the site's one store (/store/), which opens it in a frame with ?in=store: the store has the bar, the way back and the footer, so this
   takes the page's own away, and "back" asks the store for the list. For the Roblox makers; Pack Shack's pages do it in static/pack-shack/shack.js.
   In <head>, before the styles:  <script src="/static/grug/in-store.js" data-list="faces" data-back="#back" data-hide=".g-nav,footer"></script>
   list: its id in static/pack-shack/store.json. Opened on one thing (#...), back leads to the store. Opened on the page's own list, back leads to that */
(function () {
  try { if (parent === window || !/[?&]in=store(&|$)/.test(location.search) || parent.location.origin !== location.origin) return; } catch (e) { return; }
  var d = document.currentScript.dataset, one = location.hash.length > 1, css = document.createElement('style');
  css.textContent = '.in-store :is(' + d.hide + '){display:none!important}'; document.head.appendChild(css); document.documentElement.classList.add('in-store');
  document.addEventListener('click', function (e) {
    var s = parent.GrugStore; if (!one || !e.target.closest(d.back) || !s || typeof s.go !== 'function') return;
    e.preventDefault(); e.stopImmediatePropagation(); s.go({ list: d.list });
  }, true);
})();
