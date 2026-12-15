/* Grug Skins (Chrome extension) · on roblox.com, in Roblox's own look:
   - a small button on every classic shirt, T-shirt and pants card, styled like Roblox's "3D" switch, which opens out to
     "Minecraft shirt" (or pants) when the card is pointed at; the same button, full width, under Add to cart on an item's
     own page;
   - "Skins" in Roblox's top menu: the home view (ui.js), with Make my skin, Find shirts, Find pants and My skins. On a
     profile, a button next to Add Friend makes that player's skin.
     Where Roblox has no place for one, the same thing is a small button at the bottom right.
   - in Charts, a few of Grug Digital's own games, each marked "Sponsored" with an (i) that says who and why (C.games: which ones and how many are
     on the site). The switch for them is in the toolbar button.
   - whatever else the site asks for: buttons on any page that open a page of ours in the panel (C.buttons), and style
     rules (C.css). Never on the sign-in, settings and payment pages (PRIVATE).
   Each opens a panel on the right with grugdigital.com/skins/ext/ in it, which does the converting. The last shirt,
   T-shirt and pants made are remembered, so a shirt can be worn with the pants made before: tap them in "Wear with".

   Colours are Roblox's own named ones (--color-action-…), read live from the page, so light, dark and the seasonal themes
   are followed without doing anything; the value after each comma is only for the day a name goes away. The font is the
   page's (Builder Sans). Nothing green here: the brand is in the toolbar button.
   Where things are on Roblox's pages comes from the settings (C, see config.js), never from this file: when Roblox moves
   something, edit skins/ext/config.json on the site. */
(function () {
  'use strict';
  if (window.__grugSkins) return; window.__grugSkins = true;
  var PANEL = GRUG_SITE + '/skins/ext/', C = null;
  var WORD = { shirt: 'Shirt', tshirt: 'T-shirt', pants: 'Pants' }, API_KIND = { Shirt: 'shirt', TShirt: 'tshirt', Pants: 'pants' };
  var FONT = GrugUI.FONT, ICON = GrugUI.ICON, T = GrugUI.T, layer = GrugUI.layer;

  var ask = function (m) { return new Promise(function (ok) { try { chrome.runtime.sendMessage(m, function (r) { void chrome.runtime.lastError; ok(r); }); } catch (e) { ok(null); } }); };
  var store = {
    get: function (k) { return new Promise(function (ok) { try { chrome.storage.local.get(k, function (o) { ok((o || {})[k]); }); } catch (e) { ok(undefined); } }); },
    set: function (k, v) { var o = {}; o[k] = v; try { chrome.storage.local.set(o); } catch (e) {} }
  };
  // the settings' selectors, in order; one that isn't valid is skipped
  var all = function (from, list) { for (var i = 0; i < list.length; i++) { try { var r = from.querySelectorAll(list[i]); if (r.length) return Array.from(r); } catch (e) {} } return []; };
  var one = function (from, list) { return all(from, list)[0] || null; };
  // "/catalog/{id}" against the address, with or without a language in front (/de/catalog/123)
  var onPage = function (list, path) {
    for (var i = 0; i < list.length; i++) {
      var re = list[i].replace(/[-{}]/g, '\\$&').replace('\\{id\\}', '(\\d{1,15})');
      var m = new RegExp('^(?:/[a-z]{2}(?:-[a-z]{2,4})?)?' + re + '(?:/|$)', 'i').exec(path);
      if (m) return { id: m[1] || '' };
    }
    return null;
  };

  // ---------- the buttons in Roblox's own page ----------
  var css = document.createElement('style');
  css.textContent =
    '.grugmc-card{position:absolute;top:8px;right:8px;z-index:3;display:inline-flex;align-items:center;height:32px;padding:0 6px;border:0;border-radius:8px;background-color:' + T.std + ';color:' + T.stdOn + ';' +
      'font:600 14px/1 ' + FONT + ';white-space:nowrap;cursor:pointer;transition:background-color .15s ease,color .15s ease}' +
    '.grugmc-card span{max-width:0;overflow:hidden;opacity:0;line-height:1.3;transition:max-width .18s ease,opacity .18s ease,margin .18s ease}' +
    '.grugmc-host:hover .grugmc-card,.grugmc-card:focus-visible{background-color:' + T.over + ';color:' + T.overOn + '}' +
    '.grugmc-host:hover .grugmc-card span,.grugmc-card:focus-visible span{max-width:140px;opacity:1;margin:0 4px 0 6px}' +
    '.grugmc-host .grugmc-card:hover{opacity:.9}' +
    '@media (prefers-reduced-motion:reduce){.grugmc-card,.grugmc-card span{transition:none}}' +
    '.grugmc-spot{position:relative}' +
    '.grugmc-big,.grugmc-player{display:flex;align-items:center;justify-content:center;gap:8px;border:0;border-radius:8px;background-color:' + T.std + ';color:' + T.stdOn + ';white-space:nowrap;cursor:pointer}' +
    '.grugmc-big{width:100%;height:52px;margin-top:5px;font:500 20px/1 ' + FONT + '}' +
    '.grugmc-player{flex:none;height:40px;padding:0 16px;font:600 14px/1 ' + FONT + '}' +
    '.grugmc-big:hover,.grugmc-player:hover{' + layer(T.hover) + '}.grugmc-big:active,.grugmc-player:active{' + layer(T.press) + '}' +
    '.grugmc-card:focus-visible,.grugmc-big:focus-visible,.grugmc-player:focus-visible{outline:2px solid ' + T.text + ';outline-offset:2px}' +
    '.grugmc-main{background-color:' + T.main + ';color:' + T.mainOn + '}' +
    '.grugmc-tag{display:inline-flex;align-items:center;gap:4px;height:20px;padding:0 2px;color:' + T.soft + ';font:500 14px/20px ' + FONT + ';white-space:nowrap;cursor:pointer}.grugmc-tag svg{flex:none}' +
    '.grugmc-tight>li a{padding-left:10px!important;padding-right:10px!important}';
  (document.head || document.documentElement).appendChild(css);

  // what a card is selling: { id, kind, name }, or null when it isn't classic clothing
  function readCard(card, section) {
    var link = card.matches('a') ? card : one(card, C.cards.link);
    var at = link && onPage(C.pages.item, new URL(link.getAttribute('href') || '', location.href).pathname);
    if (!at || !at.id) return null;
    var pic = one(card, C.cards.picture), src = (pic && pic.getAttribute('src')) || '';
    var kind = src.split(/[/?]/).map(function (s) { return Object.prototype.hasOwnProperty.call(C.types, s) ? C.types[s] : ''; }).filter(Boolean)[0];
    // a picture address that names no type at all: go by the section of the Marketplace being looked at
    if (!kind && section && src && !/\/\d+\/\d+\/[A-Za-z]+\//.test(src)) kind = section;
    if (!kind) return null;
    var name = one(card, C.cards.name);
    return { id: at.id, kind: kind, name: ((name && name.textContent) || '').trim().slice(0, 80) };
  }
  function sectionKind() {
    if (!onPage(C.pages.list, location.pathname)) return '';
    var kind = '';
    new URLSearchParams(location.search).forEach(function (v) { if (Object.prototype.hasOwnProperty.call(C.sections, v)) kind = C.sections[v]; });
    return kind;
  }
  function cards() {
    var found = C.on.cards ? all(document, C.cards.card) : [], section = sectionKind();
    // no cards where the settings say: any link to an item with a picture in it will do until the settings are updated
    if (!found.length && C.on.cards) found = all(document, C.cards.link).filter(function (a) { return one(a, C.cards.picture); });
    var kept = new Set();
    found.forEach(function (card) {
      var it = readCard(card, section), b = card.querySelector('.grugmc-card');
      if (!it) return;
      if (!b) {
        b = document.createElement('button'); b.type = 'button'; b.className = 'grugmc-card';
        b.innerHTML = ICON.skin + '<span></span>';
        b.addEventListener('click', function (e) {
          e.preventDefault(); e.stopPropagation();
          var now = readCard(card, sectionKind()) || it;   // Roblox reuses cards, so read it again
          openItem(now);
        }, true);
        var spot = one(card, C.cards.spot) || card;
        spot.classList.add('grugmc-spot'); card.classList.add('grugmc-host'); spot.appendChild(b);
      }
      if (b.dataset.kind !== it.kind + C.words[it.kind]) {
        b.dataset.kind = it.kind + C.words[it.kind];
        b.lastChild.textContent = C.words[it.kind]; b.setAttribute('aria-label', C.words[it.kind]);
      }
      kept.add(b);
    });
    document.querySelectorAll('.grugmc-card').forEach(function (b) { if (!kept.has(b)) b.remove(); });
  }

  // an item's own page: what it is comes from grugdigital.com, asked once (and once more if Roblox was busy)
  var page = { id: '', info: null };
  function lookUp(id, again) {
    ask({ t: 'item', id: id }).then(function (info) {
      if (page.id !== id) return;
      if (again && (!info || info.error === 'roblox' || info.error === 'offline')) { setTimeout(function () { if (page.id === id) lookUp(id, false); }, 4000); return; }
      page.info = info; route();
    });
  }
  function itemPage(id) {   // → what the floating button should be when there's no Buy box to sit under
    if (page.id !== id) { page = { id: id, info: null }; if (id) lookUp(id, true); }
    var big = document.querySelector('.grugmc-big:not(.grugmc-site)'), kind = page.info && API_KIND[page.info.type];
    if (big && (!kind || big.dataset.id !== id || !C.on.item)) { big.remove(); big = null; }
    if (!kind || !C.on.item) return null;
    var go = function () { openItem({ id: id, name: page.info.name, kind: kind }); };
    if (big) return null;
    var buy = one(document, C.item.after);
    if (!buy) return { label: C.words[kind], wide: true, act: go };
    big = document.createElement('button'); big.type = 'button'; big.className = 'grugmc-big'; big.dataset.id = id;
    big.innerHTML = ICON.skin + '<span></span>'; big.lastChild.textContent = C.words[kind];
    big.addEventListener('click', go);
    buy.parentNode.insertBefore(big, buy.nextSibling);
    return null;
  }

  // "Skins" in Roblox's top menu: an item of the menu's own kind, so it wears the menu's styles. → is there one to see?
  function menuItem() {
    var seen = false;
    (C.on.nav && C.on.quick && !hideQuick ? all(document, C.nav.menu) : []).forEach(function (menu) {
      var li = menu.querySelector('.grugmc-nav'), next = menu.querySelector('a[class]');
      if (!li) {
        if (!next) return;
        li = document.createElement('li'); li.className = 'grugmc-nav';
        var a = document.createElement('a'); a.href = GRUG_SITE + '/skins/'; a.className = next.className;
        a.addEventListener('click', function (e) { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); openHome(); });
        li.appendChild(a); menu.appendChild(li);
      }
      var link = li.firstChild;
      if (link.textContent !== C.words.nav) link.textContent = C.words.nav;
      
      fit(menu, li);
      if (li.offsetWidth) seen = true;
    });
    if (!C.on.nav || !C.on.quick || hideQuick) document.querySelectorAll('.grugmc-nav').forEach(function (li) { li.parentNode.classList.remove('grugmc-tight'); li.remove(); });
    return seen;
  }
  // a narrow window: the menu's items sit closer, and if that isn't enough ours goes (the corner button takes over)
  function fit(menu, li) {
    if (menu.dataset.grugmc === String(innerWidth) + C.words.nav) return;
    menu.dataset.grugmc = String(innerWidth) + C.words.nav;
    var spills = function () { return li.getBoundingClientRect().right > menu.getBoundingClientRect().right + 1; };
    li.style.display = ''; menu.classList.remove('grugmc-tight');
    if (spills()) menu.classList.add('grugmc-tight');
    if (spills()) { li.style.display = 'none'; menu.classList.remove('grugmc-tight'); }
  }
  // a profile: next to Add Friend. → is there one?
  function playerButton(id) {
    var b = document.querySelector('.grugmc-player:not(.grugmc-site)'), on = id && C.on.player;
    if (b && (!on || b.dataset.id !== id)) { b.remove(); b = null; }
    if (b || !on) return !!b;
    var by = all(document, C.player.after).filter(function (e) { return e.offsetWidth && (e.matches('button') || e.querySelector('button')); })[0];
    if (!by) return false;
    b = document.createElement('button'); b.type = 'button'; b.className = 'grugmc-player'; b.dataset.id = id;
    b.innerHTML = ICON.skin + '<span></span>'; b.lastChild.textContent = C.words.player;
    b.addEventListener('click', function () { frame({ user: id }); });
    by.parentNode.insertBefore(b, by.nextSibling);
    return true;
  }

  // ---------- what the site can add without a new version ----------
  var PRIVATE = /^(?:\/[a-z]{2}(?:-[a-z]{2,4})?)?\/(?:login|newlogin|createaccount|signup|reset-?password|forgot|account|my\/account|transactions|upgrades|giftcards|redeem|premium|trades|crossdevicelogin)/i;
  var sheet = document.createElement('style');
  function siteLook(away) {
    var want = away ? '' : C.css;
    if (sheet.textContent !== want) sheet.textContent = want;
    if (want && !sheet.isConnected) (document.head || document.documentElement).appendChild(sheet);
  }
  function siteButtons(away) {
    var keep = new Set();
    (away ? [] : C.buttons).forEach(function (b) {
      var here = b.on && onPage(b.pages, location.pathname), at = here && all(document, b.at).filter(function (e) { return e.offsetWidth; })[0];
      if (!at) return;
      var el = Array.from(document.querySelectorAll('.grugmc-site')).filter(function (e) { return e.dataset.b === b.id && e.dataset.id === here.id; })[0];
      if (!el) {
        el = document.createElement('button'); el.type = 'button';
        el.dataset.b = b.id; el.dataset.id = here.id;
        el.addEventListener('click', function () { $open(b, here.id); });
        if (b.where === 'inside') at.appendChild(el); else at.parentNode.insertBefore(el, b.where === 'before' ? at : at.nextSibling);
      }
      if (el.textContent !== b.label) el.textContent = b.label;
      el.className = 'grugmc-site ' + (b.look === 'big' ? 'grugmc-big' : 'grugmc-player') + (b.look === 'main' ? ' grugmc-main' : '');
      keep.add(el);
    });
    document.querySelectorAll('.grugmc-site').forEach(function (e) { if (!keep.has(e)) e.remove(); });
  }
  function $open(b, id) { if (b.panel === 'home') openHome(); else frame({ on: location.pathname, id: id }, null, b.panel, b.label); }

  // Grug's games in Charts. Where each one goes is drawn once a visit, so nothing jumps about while the page is open
  var spread = null, gamesFor = '', gameList = [], hideGames = false;
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function gameTiles(away) {
    var G = C.games, on = !away && G.on && !hideGames && G.ids.length && onPage(G.pages, location.pathname);
    if (!on) { document.querySelectorAll('.grugmc-game').forEach(function (e) { e.remove(); }); spread = null; return; }
    var key = G.ids.join(',');
    if (gamesFor !== key) { gamesFor = key; gameList = []; spread = null; ask({ t: 'games', ids: G.ids }).then(function (l) { if (gamesFor === key) { gameList = l || []; route(); } }); return; }
    if (!gameList.length) return;
    var rows = all(document, G.row).filter(function (r) { return r.offsetWidth && r.children.length > 3; });
    if (!rows.length) return;
    if (!spread) spread = shuffle(gameList.slice()).slice(0, G.most).map(function (g) { return { game: g, at: 2 + Math.floor(Math.random() * 4) }; });   // among the ones in view, never first
    // one a row; a page that is a single long grid gets them further and further down it
    spread.forEach(function (s, i) {
      var row = rows[rows.length > 1 ? i : 0], at = rows.length > 1 ? s.at : s.at + i * 9;
      if (!row || row.querySelector('.grugmc-game[data-g="' + s.game.id + '"]')) return;
      var kids = Array.from(row.children).filter(function (k) { return !k.classList.contains('grugmc-game'); }), next = kids[at];
      var like = all(row, G.tile).filter(function (t) { return !t.classList.contains('grugmc-game'); })[0], tile = next && like && gameTile(like, s.game);
      if (tile) row.insertBefore(tile, next);
    });
  }
  function gameTile(like, g) {   // one of the row's own tiles, copied, so it is whatever Roblox's tiles are today
    var t = like.cloneNode(true), a = t.querySelector('a[href]'), img = one(t, C.games.picture), name = one(t, C.games.name), stats = one(t, C.games.stats);
    if (!a || !img || !name || !stats) return null;
    [t].concat(Array.from(t.querySelectorAll('*'))).forEach(function (e) { Array.from(e.attributes).forEach(function (x) { if (x.name === 'id' || /^data-/.test(x.name)) e.removeAttribute(x.name); }); });
    t.classList.add('grugmc-game'); t.dataset.g = g.id;
    a.href = 'https://www.roblox.com/games/' + g.id + '/'; a.removeAttribute('aria-hidden'); a.tabIndex = 0;
    img.removeAttribute('srcset'); img.src = g.icon; img.alt = g.name;
    name.textContent = g.name; name.title = g.name;
    stats.textContent = ''; stats.appendChild(sponsored());
    return t;
  }

  /* "Sponsored" and the (i) beside it, as Roblox shows it on its own sponsored tiles. Pointing at it (or tapping it, or
     reaching it with the keyboard) opens a box like Roblox's that says it is Grug Digital's and why it is there. */
  function sponsored() {
    var s = document.createElement('span'); s.className = 'grugmc-tag'; s.tabIndex = 0; s.setAttribute('role', 'button'); s.setAttribute('aria-label', C.games.tag + '. ' + C.games.about);
    s.innerHTML = '<span></span><svg viewBox="0 0 16 16" width="16" height="16" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="6.5" stroke="currentColor"/><path d="M8 7.250v3.750" stroke="currentColor" stroke-width="1.200" stroke-linecap="round"/><circle cx="8" cy="5" r=".8" fill="currentColor"/></svg>';
    s.firstChild.textContent = C.games.tag;
    s.addEventListener('mouseenter', function () { tip(s); }); s.addEventListener('focus', function () { tip(s); });
    s.addEventListener('mouseleave', tipAway); s.addEventListener('blur', tipAway);
    s.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); tip(s); });
    return s;
  }
  var tipT = 0;
  function tip(by) {
    mount(); clearTimeout(tipT);
    var b = $('.tip'), i = by.lastChild.getBoundingClientRect();
    b.querySelector('b').textContent = C.games.tag;
    var p = b.querySelector('p'), word = 'our website', at = C.games.about.lastIndexOf(word), link = b.querySelector('a');
    p.textContent = at < 0 ? C.games.about + ' ' : C.games.about.slice(0, at);
    link = link || document.createElement('a'); link.href = C.games.contact; link.target = '_blank'; link.rel = 'noopener'; link.textContent = word;
    p.appendChild(link); if (at >= 0) p.appendChild(document.createTextNode(C.games.about.slice(at + word.length)));
    b.hidden = false;
    var w = b.offsetWidth, h = b.offsetHeight, x = i.right + 4;   // right of the (i), or left of it at the edge of the window
    if (x + w > innerWidth - 8) x = Math.max(8, i.left - w - 4);
    b.style.left = x + 'px'; b.style.top = Math.max(8, Math.min(i.top - 8, innerHeight - h - 8)) + 'px';
  }
  function tipAway() { clearTimeout(tipT); tipT = setTimeout(function () { if (root) $('.tip').hidden = true; }, 180); }   // time to reach the link

  // ---------- the panel and the quick button, in a shadow root so Roblox's styles stay out ----------
  var root = null, $ = function (s) { return root.querySelector(s); };
  function mount() {
    if (root && root.host.isConnected) return;
    var host = document.createElement('div'); host.id = 'grug-skins';
    document.body.appendChild(host);   // in <body>: Roblox's colours are set there, by theme
    root = host.attachShadow({ mode: 'open' });
    root.innerHTML = '<style>:host{all:initial;' + Object.keys(T).map(function (k) { return '--r-' + k + ':' + T[k]; }).join(';') + '}' + GrugUI.css +
      '.panel{position:fixed;top:56px;right:16px;z-index:2147483000;width:min(380px,calc(100vw - 32px));height:min(640px,calc(100vh - 72px));display:flex;flex-direction:column;background:var(--r-panel);border:1px solid var(--r-line);border-radius:12px;' +
        'box-shadow:0 8px 32px rgba(0,0,0,.24);overflow:hidden;font:500 14px/1.4 ' + FONT + ';color:var(--r-text);animation:in .18s ease}' +
      '.panel.short{height:auto;max-height:calc(100vh - 72px)}' +
      '@keyframes in{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:none}}' +
      '@media (prefers-reduced-motion:reduce){.panel{animation:none}.fab span{transition:none!important}}' +
      '.top{display:flex;align-items:center;gap:4px;padding:12px 12px 8px 16px}.top b{flex:1;font-weight:700;font-size:20px}.back{margin-left:-8px}' +
      '.wear{display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:0 16px 8px}.wear span{font-weight:600;font-size:12px;color:var(--r-quiet)}' +
      '.chip{max-width:100%;gap:6px;height:32px;padding:0 12px;border-radius:999px;font-size:12px}' +
      '.chip em{font-style:normal;opacity:.7}.chip b{max-width:150px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:600}' +
      '.chip[aria-pressed=true]{background-color:var(--r-over);color:var(--r-overOn)}' +
      'iframe{flex:1;width:100%;border:0}' +
      '.slow{margin:0 16px 16px;height:40px;flex:none}' +
      '.fab{position:fixed;z-index:2147482999;gap:0;height:40px;padding:0 10px;border:1px solid var(--r-line);background-color:var(--r-raised);color:var(--r-text);font-size:14px;box-shadow:0 2px 8px rgba(0,0,0,.16)}' +
      '.fab span{max-width:0;overflow:hidden;opacity:0;line-height:1.3;transition:max-width .18s ease,opacity .18s ease,margin .18s ease}' +
      '.fab.wide span,.fab:hover span,.fab:focus-visible span{max-width:200px;opacity:1;margin:0 4px 0 8px}' +
      '.tip{position:fixed;z-index:2147483001;width:232px;padding:10px;border:1px solid rgba(255,255,255,.14);border-radius:8px;background:#121215;color:#f7f7f8;font:500 12px/17px ' + FONT + ';box-shadow:0 4px 16px rgba(0,0,0,.3)}.tip b{display:block;margin-bottom:4px;font-weight:700}.tip p{margin:0}.tip a{color:inherit;text-decoration:underline}' +
      '</style>' +
      '<div class="tip" role="tooltip" hidden><b></b><p></p></div>' +
      '<button class="fab" hidden>' + ICON.skin + '<span></span></button>' +
      '<section class="panel" hidden aria-label="Minecraft skin">' +
        '<div class="top"><button class="ib back" aria-label="Back" hidden>' + ICON.back + '</button><b>Grug Skins</b><button class="ib x" aria-label="Close">' + ICON.close + '</button></div>' +
        '<div class="wear" hidden></div>' +
        '<div class="home" hidden></div>' +
        '<iframe title="Minecraft skin"></iframe>' +
        '<a class="btn slow" target="_blank" rel="noopener" hidden>Open on grugdigital.com</a>' +
      '</section>';
    $('.tip').onmouseenter = function () { clearTimeout(tipT); }; $('.tip').onmouseleave = tipAway;
    addEventListener('scroll', function () { if (root) $('.tip').hidden = true; }, { passive: true, capture: true });
    $('.x').onclick = close;
    $('.back').onclick = openHome;
    $('iframe').addEventListener('load', function () { try { this.contentWindow.postMessage({ type: 'grug-ext', v: 2, look: look(), show: showing }, GRUG_SITE); } catch (e) {} });
    $('.panel').addEventListener('keydown', function (e) { e.stopPropagation(); if (e.key === 'Escape') close(); });   // Roblox's shortcuts stay out of the box
    store.set('look', look());   // for the toolbar button and My skins
  }
  // Roblox's colours and font as they are on this page now, for the page in the panel to wear
  function look() {
    var probe = document.createElement('i'), out = { font: fontFile() }; root.appendChild(probe);
    Object.keys(T).forEach(function (k) { probe.style.color = T[k]; out[k] = getComputedStyle(probe).color; });
    probe.remove();
    return out;
  }
  function fontFile() {   // { 500: address, 600: …, 700: … } of Builder Sans, from Roblox's own stylesheets
    var out = {};
    Array.from(document.styleSheets).forEach(function (s) {
      var rules; try { rules = s.cssRules; } catch (e) { return; }
      Array.from(rules || []).forEach(function (r) {
        if (!(r instanceof CSSFontFaceRule) || !/Builder Sans/.test(r.style.fontFamily) || /italic/i.test(r.style.fontStyle)) return;
        var w = r.style.fontWeight, u = /url\("?(https:[^")]+\.woff2)"?\)/.exec(r.style.getPropertyValue('src'));
        if (u && /^(500|600|700)$/.test(w) && !out[w]) out[w] = u[1];
      });
    });
    return out;
  }
  var slow = 0;
  function close() { if (!root) return; clearTimeout(slow); $('.panel').hidden = true; $('iframe').src = 'about:blank'; quick(); }
  function open() { mount(); $('.panel').hidden = false; quick(); }
  var showing = null;   // a skin from My skins, for the page in the panel to show as it is
  function frame(params, saved, page, title) {   // page: another page of ours than the skin maker, for C.buttons
    open(); $('.top b').textContent = title || 'Grug Skins'; showing = saved ? { name: saved.name, sub: GrugUI.sub(saved), user: saved.user, x8: saved.x8, x16: saved.x16 } : null;
    var url = (page ? GRUG_SITE + page : PANEL) + '?' + new URLSearchParams(params).toString();
    $('.panel').classList.remove('short');
    $('.home').hidden = true; $('.back').hidden = false; $('.slow').hidden = true; if (!params.item) $('.wear').hidden = true;
    $('iframe').hidden = false; $('iframe').src = url;
    clearTimeout(slow); slow = setTimeout(function () { if (saved) return; $('.slow').href = url; $('.slow').hidden = false; }, 12000);   // the page never said hello: offer it in a tab
  }
  async function openHome() {
    open(); clearTimeout(slow); $('.top b').textContent = 'Grug Skins';
    $('.panel').classList.add('short');
    $('iframe').hidden = true; $('iframe').src = 'about:blank'; $('.slow').hidden = true; $('.back').hidden = true; $('.wear').hidden = true; $('.home').hidden = false;
    var draw = function (me) {
      GrugUI.home($('.home'), { me: me, links: C.links, mine: C.words.mine }, {
        make: function (p) { frame(p); },
        show: function (s) { frame({ saved: 1 }, s); },
        find: function (u) { location.assign(u); },
        gallery: function () { ask({ t: 'gallery' }); }
      });
    };
    var here = signedIn(); draw(here);
    if (!here) { here = await ask({ t: 'me' }); if (here && here.id && !$('.home').hidden) draw(here); }
  }
  var want = null, hideQuick = false;   // want: what the quick button does on this page, { label, wide, act }
  function quick() {
    if (!want && !root) return;
    mount();
    var b = $('.fab');
    b.hidden = !want || !$('.panel').hidden;
    if (!want) return;
    b.querySelector('span').textContent = want.label; b.setAttribute('aria-label', want.label);
    b.classList.toggle('wide', !!want.wide);
    b.style.right = C.quick.right + 'px'; b.style.bottom = C.quick.bottom + 'px';
    b.onclick = want.act;
  }

  // a catalog item by itself; the other pieces made before are in "Wear with", off until tapped
  async function openItem(it) {
    var outfit = (await store.get('outfit')) || {};
    outfit[it.kind] = { id: it.id, name: it.name || WORD[it.kind] };
    store.set('outfit', outfit);
    mount();
    var on = {}, wear = $('.wear'), others = Object.keys(WORD).filter(function (k) { return k !== it.kind && outfit[k] && /^\d+$/.test(outfit[k].id); });
    var go = function () { frame({ item: [it.id].concat(others.filter(function (k) { return on[k]; }).map(function (k) { return outfit[k].id; })).join(',') }); };
    wear.hidden = !others.length;
    wear.innerHTML = '<span>Wear with</span>';
    others.forEach(function (k) {
      var c = document.createElement('button'); c.className = 'chip'; c.innerHTML = '<em></em><b></b>';
      c.firstChild.textContent = WORD[k]; c.lastChild.textContent = outfit[k].name; c.setAttribute('aria-pressed', 'false');
      c.onclick = function () { on[k] = !on[k]; c.setAttribute('aria-pressed', String(!!on[k])); go(); };
      wear.appendChild(c);
    });
    go();
  }
  function signedIn() { var m = document.querySelector('meta[name="user-data"]'), id = m && m.getAttribute('data-userid'); return /^\d{1,15}$/.test(id || '') ? { id: id, name: m.getAttribute('data-name') || '' } : null; }
  async function openMine() { var me = signedIn() || await ask({ t: 'me' }); if (me && me.id) frame({ user: me.id }); else openHome(); }

  window.addEventListener('message', function (e) {   // from the panel's page: it's up, or Download was pressed
    if (e.origin !== GRUG_SITE || !e.data || !root || e.source !== $('iframe').contentWindow) return;
    if (e.data.type === 'grug-ready') { clearTimeout(slow); $('.slow').hidden = true; }
    if (e.data.type === 'grug-made') GrugUI.keep(e.data.made);
    if (e.data.type === 'grug-dl') ask({ t: 'save', name: e.data.name, url: e.data.url });
  });

  // ---------- which page this is ----------
  var last = location.pathname;
  function route() {
    if (!C) return;
    var path = location.pathname, m, item = onPage(C.pages.item, path), show = C.on.quick && !hideQuick;
    if (last !== path && onPage(C.pages.item, last)) close();
    last = path;
    var instead = itemPage((item && item.id) || ''), inMenu = menuItem();
    m = onPage(C.pages.player, path);
    var onProfile = playerButton(m ? m.id : '');
    if (instead) want = instead;
    else if (!show) want = null;
    else if (m && !onProfile) want = { label: C.words.player, wide: true, act: function () { frame({ user: m.id }); } };
    else if (onPage(C.pages.mine, path)) want = { label: C.words.mine, wide: true, act: openMine };
    else want = inMenu ? null : { label: C.words.nav, wide: false, act: openHome };
    quick(); cards();
    var away = PRIVATE.test(path); siteLook(away); siteButtons(away); gameTiles(away);
  }
  addEventListener('resize', function () { soon(); });
  var t = 0;
  function soon() { if (!t) t = setTimeout(function () { t = 0; route(); }, 300); }
  Promise.all([ask({ t: 'config' }), store.get('hideQuick'), store.get('hideGames')]).then(function (a) {
    if (!a[0]) return;
    C = a[0]; hideQuick = !!a[1]; hideGames = !!a[2]; route();
    new MutationObserver(soon).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['src', 'href'] });
  });
  chrome.storage.onChanged.addListener(function (ch) {   // new settings from the site, or the popup's switch: no reload needed
    if (ch.config && ch.config.newValue) C = ch.config.newValue;
    if (ch.hideQuick) hideQuick = !!ch.hideQuick.newValue;
    if (ch.hideGames) hideGames = !!ch.hideGames.newValue;
    if (C && (ch.config || ch.hideQuick || ch.hideGames)) route();
  });
  chrome.runtime.onMessage.addListener(function (m, s, reply) { if (m && m.t === 'me?') reply(signedIn()); });   // the toolbar button asks who is signed in here
})();
