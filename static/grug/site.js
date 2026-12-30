/* The storefront's script (/, /packs/, /gold/, /toolbox/). Needs the brand kit's runtime (static/grug/grug.js).
   - Packs: static/grug/offers.json (what is for sale), with today's prices from /api/itch-assets (functions/api/itch-assets.js). The grids already hold
     cards written into the HTML by src/packs/storefront.py (for crawlers that don't run scripts); this replaces them. <div data-packs="4"> shows the newest four; <div data-packs="all"> shows
     every pack, filtered by the tray (data-cat) and sorted by the pills (data-sort).
   - Trays: the round arrow buttons scroll the list.
   - /wallet/: the name and PIN kept in this browser (static/grug/profile.js). The site has no accounts, no sign-up
     forms and no server that stores anything about a visitor: keep it that way. */
(function () {
  'use strict';
  var G = window.GRUG;
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  /* Packs come from two places: static/grug/offers.json (what each one holds, in our words, through GrugOffers) shows at once, and the live list from
     itch.io then brings today's prices, covers and new uploads that offers.json doesn't know yet. A category really filters, and stays in the address. */
  var CATS = { 8550309: 'characters', 8515954: 'accessories', 8550318: 'pets', 8550322: 'kits', 8607148: 'textures' };   // the itch collections
  var PACKS = ['characters', 'accessories', 'pets', 'kits', 'textures', 'more'];
  var O = window.GrugOffers, boxes = $$('[data-packs]');
  if (O && boxes.length) O.ready.then(function () {
    var state = { cat: 'all', sort: 'new', q: '' }, extra = [];
    var now = function (it) { var p = O.price(it).now; return p == null ? 999 : p; };
    function list() { return extra.concat(O.all.filter(function (it) { return PACKS.indexOf(it.cat) >= 0; })).sort(function (a, b) { return (b.id || 0) - (a.id || 0); }); }
    function draw() {
      boxes.forEach(function (box) {
        var items = list();
        if (box.dataset.packs !== 'all') items = items.slice(0, +box.dataset.packs || 4);
        else {
          if (state.cat !== 'all') items = items.filter(function (it) { return it.cat === state.cat; });
          if (state.q) items = items.filter(function (it) { var t = (it.name + ' ' + it.what + ' ' + (it.get || '') + ' ' + it.cat + ' ' + it['for'].join(' ')).toLowerCase(); return state.q.split(/\s+/).every(function (w) { return t.indexOf(w.length > 3 ? w.replace(/s$/, '') : w) >= 0; }); });
          if (state.sort === 'low') items.sort(function (a, b) { return now(a) - now(b); });
        }
        box.innerHTML = items.map(function (it) { return O.card(it); }).join('') || '<p class="fi-none">No pack like that yet. <a class="g-link" href="/asset-studio/">Find a 3D model</a></p>';
        G.hydrate(box);
      });
    }
    var pick = function (k) { state.cat = k; $$('[data-cat]').forEach(function (x) { x.setAttribute('aria-pressed', String(x.dataset.cat === k)); }); draw(); };
    $$('[data-cat]').forEach(function (b) { b.addEventListener('click', function (e) { e.preventDefault(); pick(b.dataset.cat); try { history.replaceState(history.state, '', location.pathname + (b.dataset.cat === 'all' ? '' : '#' + b.dataset.cat)); } catch (x) {} }); });
    var fromHash = function () { var k = location.hash.slice(1).replace(/[^a-z]/g, ''); if (document.querySelector('[data-cat="' + k + '"]')) pick(k); };   // /packs/#characters: the menu's links
    window.addEventListener('hashchange', fromHash);
    $$('[data-sort]').forEach(function (b) { b.addEventListener('click', function () { state.sort = b.dataset.sort; $$('[data-sort]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); draw(); }); });
    var q = document.querySelector('[data-packs-q]'); if (q) q.addEventListener('input', function () { state.q = q.value.trim().toLowerCase(); draw(); });
    draw(); fromHash();
    fetch('/api/itch-assets').then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (d) {
      O.live(d);
      extra = d.items.filter(function (f) { return !O.get(String(f.url).split('/').pop()); }).map(function (f) {
        var m = /^\$([\d.]+)$/.exec(f.price || '');
        return { slug: String(f.url).split('/').pop(), id: f.id, name: f.title, what: f.text || '', cat: CATS[(f.cats || [])[0]] || 'more', 'for': [], price: m ? +m[1] : f.price === 'Free' ? 0 : null, pic: /^https:\/\//.test(f.cover || '') ? f.cover : '' };
      });
      draw(); O.paint();
    }).catch(function () {});
  }).catch(function () {});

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

  /* /gold/: Grug Gold, sold on Gumroad. The settings, the licence check and the member test are the legacy site's module
     (/assets/gold.js → GrugGold, served here by the legacy pass-through), so the price and perks are written in one
     place: CLUB there. The key is checked with Gumroad from the browser and kept in the Pearls wallet in this browser;
     nothing is sent to Grug. Monthly Pearls are added once per calendar month, the same way /pearls.html does it. */
  var goldForm = document.getElementById('gold-form');
  if (goldForm) addEventListener('load', function () {
    var GG = window.GrugGold, GP = window.GrugPearls, say = function (t) { document.getElementById('gold-msg').textContent = t || ''; };
    if (!GG || !GG.CLUB || !GG.CLUB.productId) { say("Couldn't load Grug Gold. Try again in a bit."); return; }
    var C = GG.CLUB, T = C.tiers[0];
    var put = function (k, v) { $$('[data-gold="' + k + '"]').forEach(function (el) { if (k === 'link') el.href = v; else el.textContent = v; }); };
    put('price', T.price); put('monthly', T.monthly); put('phones', C.maxPhones); put('link', C.link);
    if (GP && GP.CFG) put('daily', GP.CFG.dailyGold);
    var monthKey = function () { var d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'); };
    function grant() {   // this month's Pearls, once
      var w = GG.wallet(), t = GG.member(w), c = w.club; if (!t || !c) return 0;
      c.granted = c.granted && typeof c.granted === 'object' ? c.granted : {};
      if (c.granted[monthKey()] || Date.now() < (+c.started || 0) + C.trialDays * 864e5) return 0;
      c.granted[monthKey()] = T.monthly; w.balance = (+w.balance || 0) + T.monthly; GG.setWallet(w); return T.monthly;
    }
    function paint(first) {
      var t = GG.member();
      document.getElementById('gold-out').hidden = !!t; document.getElementById('gold-in').hidden = !t;
      if (t) { var got = grant(); if (got) { say(got + ' Pearls added'); G.toast('+' + got + ' Pearls'); } else if (!first) say(''); }
    }
    goldForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var key = document.getElementById('gold-key').value.trim().toUpperCase(), btn = goldForm.querySelector('button');
      if (!/^[A-Z0-9-]{16,64}$/.test(key)) return say("That's not a licence key. Copy it from your Gumroad email.");
      btn.disabled = true; say('Checking with Gumroad…');
      var ready = GP && GP.start ? GP.start().catch(function () {}) : Promise.resolve();   // makes the wallet on a new browser
      ready.then(function () { return GG.verify(key, true); }).then(function (g) {
        if (!g.ok) return say(g.missing ? "Gumroad doesn't know that key." : "Couldn't reach Gumroad. Try again.");
        if (g.uses > C.maxPhones) return say('This key is already on ' + C.maxPhones + ' devices.');
        if (!g.active) return say('That membership has ended.');
        if (!g.tier) return say("Your membership is active, but it didn't match. Message us.");
        var w = GG.wallet();
        w.club = Object.assign({}, w.club, { key: key, tier: g.tier.id, active: true, checkedAt: Date.now(), ends: g.ends, started: g.started, since: (w.club && w.club.since) || Date.now() });
        GG.setWallet(w); say(''); paint();
      }, function () { say("Couldn't reach Gumroad. Try again."); }).then(function () { btn.disabled = false; });
    });
    addEventListener('grug:gold', function () { paint(); });
    GG.ensure().then(function () { paint(true); });
  });
})();
