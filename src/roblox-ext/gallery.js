/* Grug Skins · My skins: every outfit, shirt and pair of pants made with the extension, kept in this browser (ui.js).
   A card opens the skin in 3D, with its downloads and its head, in the panel's page (?saved=1). A head changed there is kept in the card's place.
   Customize opens it in the catalog on grugdigital.com/skins/, in a new tab (to-site.js: the skin travels in the address). */
(async function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); }, frame = $('#view iframe'), showing = null, kept = GrugUI.keeper(), tab = 'all', list = [];
  var TABS = { all: 'All', outfit: 'Outfits', shirt: 'Shirts', pants: 'Pants' };
  var inTab = function (s, t) { return t === 'all' || (s.kind === 'tshirt' ? 'shirt' : s.kind) === t; };
  var look = await GrugUI.wear();
  chrome.runtime.sendMessage({ t: 'config' }, function (c) {
    void chrome.runtime.lastError; if (!c) return;
    document.querySelectorAll('[data-find]').forEach(function (a) { a.href = c.links[a.dataset.find]; a.insertAdjacentHTML('afterbegin', GrugUI.ICON[a.dataset.find]); });
  });

  function draw() {
    var tabs = $('#tabs'), grid = $('#grid'), now = list.filter(function (s) { return inTab(s, tab); });
    tabs.textContent = ''; grid.textContent = ''; tabs.hidden = !list.length;
    Object.keys(TABS).forEach(function (t) {
      var b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-pressed', String(t === tab));
      b.textContent = TABS[t] + ' ' + list.filter(function (s) { return inTab(s, t); }).length;
      b.onclick = function () { tab = t; draw(); }; tabs.appendChild(b);
    });
    $('#none').hidden = !!now.length;
    now.forEach(function (s) {
      var c = document.createElement('div'), pic = document.createElement('button'), bin = document.createElement('button'), b = document.createElement('b'), small = document.createElement('small'), go = document.createElement('button');
      c.className = 'card'; pic.className = 'pic'; pic.type = bin.type = 'button'; bin.className = 'bin';
      pic.setAttribute('aria-label', s.name); pic.appendChild(GrugUI.paint(s, s.x16, 240)); pic.onclick = function () { open(s); };
      bin.innerHTML = GrugUI.ICON.bin; bin.setAttribute('aria-label', 'Remove ' + s.name); bin.onclick = function () { remove(s); };
      b.textContent = b.title = s.name; small.textContent = GrugUI.sub(s);
      go.type = 'button'; go.className = 'btn'; go.innerHTML = 'Customize' + GrugUI.ICON.out; go.setAttribute('aria-label', 'Customize ' + s.name + ' on Grug Digital');
      go.onclick = function () { window.open(GrugToSite.link(GRUG_SITE, s), '_blank', 'noopener'); };
      c.append(pic, bin, b, small, go); grid.appendChild(c);
    });
  }
  function open(s) {
    showing = GrugUI.card(s); kept.start(s);
    $('#view').hidden = false; frame.src = GRUG_PANEL + '?saved=1&k=' + encodeURIComponent(s.key);
  }
  function close() { $('#view').hidden = true; frame.src = 'about:blank'; }
  var gone = null, t = 0;
  function remove(s) {
    chrome.storage.local.remove(s.key); gone = s; close();
    $('#undo').hidden = false; clearTimeout(t); t = setTimeout(function () { $('#undo').hidden = true; }, 8000);
  }
  $('#undo button').onclick = function () { var o = {}; o[gone.key] = gone; chrome.storage.local.set(o); $('#undo').hidden = true; };
  $('#view .ib').innerHTML = GrugUI.ICON.close; $('#view .ib').onclick = close;
  addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  frame.addEventListener('load', function () { try { frame.contentWindow.postMessage({ type: 'grug-ext', v: 3, look: look, show: showing }, GRUG_SITE); } catch (e) {} });
  window.addEventListener('message', function (e) {
    if (e.origin !== GRUG_SITE || e.source !== frame.contentWindow || !e.data) return;
    if (e.data.type === 'grug-made') kept.made(e.data.made);
    if (e.data.type === 'grug-dl') chrome.runtime.sendMessage({ t: 'save', name: e.data.name, url: e.data.url });
  });
  var load = function () { return GrugUI.skins().then(function (l) { list = l; draw(); }); };
  chrome.storage.onChanged.addListener(function (ch) { if (Object.keys(ch).some(function (k) { return k.indexOf('skin:') === 0; })) load(); });
  load();
})();
