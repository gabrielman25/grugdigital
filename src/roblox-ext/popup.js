/* Grug Digital (Chrome extension) · the toolbar button's window: a frame with the site's page in it (skins/ext/window/), so the window can change without a
   new download. When the site can't be reached it shows window.html, the copy of that page this version came with. The page gets what it needs from
   bridge.js, and only these four notes are taken here, from that frame alone:
     grug-up              it is drawn
     grug-close           close the window
     grug-feel { buzz }   a short buzz, in browsers that run extensions on a phone
     grug-size { w, h }   another size, for a later look */
(function () {
  'use strict';
  var f = document.querySelector('iframe'), root = document.documentElement, from = GRUG_SITE, up = false;
  function own() { if (up || from !== GRUG_SITE) return; from = location.origin; f.src = 'window.html'; }
  addEventListener('message', function (e) {
    var d = e.data; if (e.source !== f.contentWindow || e.origin !== from || !d) return;
    if (d.type === 'grug-up') { up = true; f.classList.add('up'); }
    if (d.type === 'grug-close') window.close();
    if (d.type === 'grug-feel' && navigator.vibrate && Array.isArray(d.buzz)) try { navigator.vibrate(d.buzz.slice(0, 12).map(function (n) { return Math.max(0, Math.min(200, +n || 0)); })); } catch (x) {}
    if (d.type === 'grug-size') { var n = function (v, lo, hi) { return Math.max(lo, Math.min(hi, +v || lo)) + 'px'; }; root.style.setProperty('--w', n(d.w, 300, 780)); root.style.setProperty('--h', n(d.h, 300, 596)); }
  });
  // a low screen: Chrome gives the window less than it asks for
  function size() { if (innerHeight < 596 && innerHeight > 300 && !root.style.getPropertyValue('--w')) root.style.setProperty('--h', innerHeight + 'px'); }
  setTimeout(size, 120); setTimeout(size, 500);
  if (navigator.onLine === false) return own();
  f.onload = function () { setTimeout(own, 2500); };   // also when it is Chrome's "can't be reached" page
  f.src = GRUG_SITE + '/skins/ext/window/'; setTimeout(own, 6000);
})();
