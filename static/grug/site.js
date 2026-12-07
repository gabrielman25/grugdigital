/* The storefront's script (/, /packs/, /gold/, /toolbox/). Needs the brand kit's runtime (static/grug/grug.js).
   - Packs: read live from /api/itch-assets (functions/api/itch-assets.js), or the saved copy static/itch-assets.json
     when the live list can't be reached. <div data-packs="4"> shows the newest four; <div data-packs="all"> shows
     every pack, filtered by the tray (data-cat) and sorted by the pills (data-sort).
   - Trays: the round arrow buttons scroll the list.
   - /wallet/: the name and PIN kept in this browser (static/grug/profile.js). The site has no accounts, no sign-up
     forms and no server that stores anything about a visitor: keep it that way. */
(function () {
  'use strict';
  var G = window.GRUG;
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  /* each itch collection owns one colour and a short name */
  var CATS = {
    8550309: { key: 'characters', name: 'Characters', by: 'characters', accent: 'yellow' },
    8515954: { key: 'accessories', name: 'Hats', by: 'hats and accessories', accent: 'pink' },
    8550318: { key: 'pets', name: 'Pets', by: 'pets', accent: 'teal' },
    8550322: { key: 'kits', name: 'Kits', by: 'kits and props', accent: 'orange' }
  };
  var OTHER = { key: 'more', name: 'More', by: 'asset pack', accent: 'blue' };
  var catOf = function (it) { return CATS[(it.cats || [])[0]] || OTHER; };
  var cents = function (it) { var m = /([\d.]+)/.exec(it.price || ''); return m ? Math.round(parseFloat(m[1]) * 100) : 0; };
  var safe = function (u) { return /^https:\/\//.test(u || '') ? u : '#'; };

  function card(it) {
    var c = catOf(it), free = !cents(it);
    var sticker = free
      ? '<div class="g-sticker g-sticker--fun" data-g-accent="lime"><span>Free</span><b>' + esc(c.name) + '</b></div>'
      : '<div class="g-sticker" data-g-accent="' + (it['new'] ? 'purple' : c.accent) + '"><span>' + esc(it.price) + '</span><b>' + (it['new'] ? 'New' : esc(c.name)) + '</b></div>';
    return '<a class="g-item" data-g-accent="' + c.accent + '" href="' + esc(safe(it.url)) + '" rel="noopener">' + sticker +
      '<div class="g-cover">' + (it.cover ? '<img class="s-art" src="' + esc(safe(it.cover)) + '" alt="" loading="lazy">' : '<span class="g-cover-word">' + esc(it.title) + '</span>') + '</div>' +
      '<h3 class="g-title"><b>' + esc(it.title) + '</b> <span class="g-by">' + esc(c.by) + '</span></h3></a>';
  }

  function getPacks() {
    var get = function (u) { return fetch(u).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (d) { if (!d || !d.items || !d.items.length) throw new Error('empty'); return d; }); };
    return get('/api/itch-assets').catch(function () { return get('/static/itch-assets.json'); });
  }

  var boxes = $$('[data-packs]');
  if (boxes.length) getPacks().then(function (d) {
    var state = { cat: 'all', sort: 'new' };
    function draw() {
      boxes.forEach(function (box) {
        var items = d.items.slice();
        if (box.dataset.packs !== 'all') items = items.slice(0, +box.dataset.packs || 4);
        else {
          if (state.cat !== 'all') items = items.filter(function (it) { return catOf(it).key === state.cat; });
          if (state.sort === 'low') items.sort(function (a, b) { return cents(a) - cents(b); });
        }
        box.innerHTML = items.map(card).join('');
        G.hydrate(box);
      });
    }
    $$('[data-cat]').forEach(function (b) { b.addEventListener('click', function (e) { e.preventDefault(); state.cat = b.dataset.cat; $$('[data-cat]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); draw(); }); });
    $$('[data-sort]').forEach(function (b) { b.addEventListener('click', function () { state.sort = b.dataset.sort; $$('[data-sort]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); draw(); }); });
    draw();
  }).catch(function () {
    boxes.forEach(function (box) { box.innerHTML = '<p class="g-small" style="grid-column:1/-1;text-align:center"><a class="g-link" href="https://polysw.itch.io/">See the packs on itch.io</a></p>'; });
  });

  /* tray arrows */
  $$('.g-tray').forEach(function (tr) {
    var list = tr.querySelector('.g-tray-list');
    $$('.g-tray-btn', tr).forEach(function (b) {
      b.addEventListener('click', function () {
        var dir = +b.dataset.tray || 1, step = (list.firstElementChild ? list.firstElementChild.offsetWidth + 14 : 180) * 2;
        list.scrollTo({ left: list.scrollLeft + dir * step, behavior: 'smooth' });
      });
    });
  });

  /* /wallet/: the name, the PIN, the Pearls and Grug Gold, all kept in this browser (static/grug/profile.js, static/pearls.js) */
  var W = document.getElementById('wallet');
  if (W && window.GrugProfile) {
    var P = window.GrugProfile, $ = function (id) { return document.getElementById(id); };
    var paint = function () {
      var me = P.get(), locked = P.locked();
      $('w-hello').textContent = me.name ? 'Hi, ' + me.name : 'Hi';
      if (document.activeElement !== $('w-name')) $('w-name').value = me.name;
      $('w-locked').hidden = !locked; $('w-open').hidden = locked;
      $('w-pin-set').hidden = me.hasPin; $('w-pin-on').hidden = !me.hasPin;
      try { var w = JSON.parse(localStorage.getItem('grug.pearls.v1') || 'null') || {}; $('w-pearls').textContent = (+w.balance || 0).toLocaleString('en-US'); $('w-gold').textContent = w.club && w.club.active ? 'Member' : 'Not a member'; } catch (e) {}
    };
    $('w-name-form').addEventListener('submit', function (e) { e.preventDefault(); P.setName($('w-name').value); $('w-name').blur(); G.toast('Saved'); });
    $('w-pin-form').addEventListener('submit', function (e) { e.preventDefault(); P.setPin($('w-pin').value).then(function () { $('w-pin').value = ''; G.toast('PIN on'); }, function (err) { G.toast(err.message); }); });
    $('w-unlock-form').addEventListener('submit', function (e) { e.preventDefault(); P.unlock($('w-unlock').value).then(function (ok) { $('w-unlock').value = ''; G.toast(ok ? 'Unlocked' : 'Wrong PIN'); }); });
    $('w-lock').addEventListener('click', function () { P.lock(); });
    $('w-pin-off').addEventListener('click', function () { if (P.clearPin()) G.toast('PIN off'); });
    addEventListener('grug:profile', paint); paint();
  }
})();
