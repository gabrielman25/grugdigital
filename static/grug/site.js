/* The storefront's script (/, /packs/, /gold/, /toolbox/). Needs the brand kit's runtime (static/grug/grug.js).
   - Packs: read live from /api/itch-assets (functions/api/itch-assets.js), or the saved copy static/itch-assets.json
     when the live list can't be reached. The grids already hold cards written into the HTML by src/packs/storefront.py
     (for crawlers that don't run scripts); this replaces them with the live list. <div data-packs="4"> shows the newest four; <div data-packs="all"> shows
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
    // a category from the address (/packs/#characters: the menu's Asset packs links)
    var fromHash = function () { var k = location.hash.slice(1), b = k && k !== 'packs' ? document.querySelector('[data-cat="' + k.replace(/[^a-z]/g, '') + '"]') : null; if (b) { b.click(); try { b.scrollIntoView({ block: 'start' }); } catch (e) {} } };
    window.addEventListener('hashchange', fromHash); setTimeout(fromHash, 0);
    $$('[data-sort]').forEach(function (b) { b.addEventListener('click', function () { state.sort = b.dataset.sort; $$('[data-sort]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); draw(); }); });
    draw();
  }).catch(function () {
    boxes.forEach(function (box) { if (!box.querySelector('.g-item')) box.innerHTML = '<p class="g-small" style="grid-column:1/-1;text-align:center"><a class="g-link" href="https://polysw.itch.io/">See the packs on itch.io</a></p>'; });   // keeps the cards src/packs/storefront.py wrote into the page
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
