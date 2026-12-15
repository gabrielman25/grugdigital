/* Grug Skins (Chrome extension) · on roblox.com, in Roblox's own look:
   - a small button on every classic shirt, T-shirt and pants card, styled like Roblox's "3D" switch, which opens out to
     "Minecraft shirt" (or pants) when the card is pointed at; the same button, full width, under Add to cart on an item's
     own page;
   - "Skins" in Roblox's top menu: your outfit as a skin. On a profile, a button next to Add Friend makes that player's.
     Where Roblox has no place for one, the same thing is a small button at the bottom right.
   Each opens a panel on the right with grugdigital.com/skins/ext/ in it, which does the converting. The last shirt,
   T-shirt and pants made are remembered, so a shirt can be worn with the pants made before ("Wear with").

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
  var FONT = '"Builder Sans","Helvetica Neue",Arial,sans-serif';
  var ICON = '<svg viewBox="0 0 20 20" width="20" height="20" fill="none" aria-hidden="true"><rect x="2.75" y="2.75" width="14.5" height="14.5" rx="2.5" stroke="currentColor" stroke-width="1.5"/><path fill="currentColor" d="M6 7h2.5v2.5H6zM11.5 7H14v2.5h-2.5zM6 11h1.5v1.5h5V11H14v1.5h-1.5V14h-5v-1.5H6z"/></svg>';
  // Roblox's colours by name, with today's light value behind each
  var T = {
    std: 'var(--color-action-standard-background,rgba(27,37,75,.12))', stdOn: 'var(--color-action-standard-foreground,#202227)',
    main: 'var(--color-action-emphasis-background,#335fff)', mainOn: 'var(--color-action-emphasis-foreground,#f7f7f8)',
    over: 'var(--color-action-over-media-background,#202227)', overOn: 'var(--color-action-over-media-foreground,#f7f7f8)',
    hover: 'var(--color-state-hover,rgba(27,37,75,.08))', press: 'var(--color-state-press,rgba(27,37,75,.12))',
    page: 'var(--color-surface-0,#fff)', panel: 'var(--color-surface-100,#f7f7f8)', raised: 'var(--color-surface-200,#fff)',
    text: 'var(--color-content-emphasis,#202227)', quiet: 'var(--color-content-muted,#6a6f81)', line: 'var(--color-stroke-default,rgba(27,37,75,.12))'
  };
  var layer = function (c) { return 'background-image:linear-gradient(' + c + ',' + c + ')'; };   // Roblox lays its hover and press shades over a button's colour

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
        b.innerHTML = ICON + '<span></span>';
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
    var big = document.querySelector('.grugmc-big'), kind = page.info && API_KIND[page.info.type];
    if (big && (!kind || big.dataset.id !== id || !C.on.item)) { big.remove(); big = null; }
    if (!kind || !C.on.item) return null;
    var go = function () { openItem({ id: id, name: page.info.name, kind: kind }); };
    if (big) return null;
    var buy = one(document, C.item.after);
    if (!buy) return { label: C.words[kind], wide: true, act: go };
    big = document.createElement('button'); big.type = 'button'; big.className = 'grugmc-big'; big.dataset.id = id;
    big.innerHTML = ICON + '<span></span>'; big.lastChild.textContent = C.words[kind];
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
        a.addEventListener('click', function (e) { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); openMine(); });
        li.appendChild(a); menu.appendChild(li);
      }
      var link = li.firstChild;
      if (link.textContent !== C.words.nav) link.textContent = C.words.nav;
      if (link.title !== C.words.mine) link.title = C.words.mine;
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
    var b = document.querySelector('.grugmc-player'), on = id && C.on.player;
    if (b && (!on || b.dataset.id !== id)) { b.remove(); b = null; }
    if (b || !on) return !!b;
    var by = all(document, C.player.after).filter(function (e) { return e.offsetWidth && (e.matches('button') || e.querySelector('button')); })[0];
    if (!by) return false;
    b = document.createElement('button'); b.type = 'button'; b.className = 'grugmc-player'; b.dataset.id = id;
    b.innerHTML = ICON + '<span></span>'; b.lastChild.textContent = C.words.player;
    b.addEventListener('click', function () { frame({ user: id }, true); });
    by.parentNode.insertBefore(b, by.nextSibling);
    return true;
  }

  // ---------- the panel and the quick button, in a shadow root so Roblox's styles stay out ----------
  var root = null, $ = function (s) { return root.querySelector(s); };
  function mount() {
    if (root && root.host.isConnected) return;
    var host = document.createElement('div'); host.id = 'grug-skins';
    document.body.appendChild(host);   // in <body>: Roblox's colours are set there, by theme
    root = host.attachShadow({ mode: 'open' });
    root.innerHTML = '<style>' +
      ':host{all:initial}*{box-sizing:border-box}[hidden]{display:none!important}' +
      'button,input,a{font-family:' + FONT + '}:focus-visible{outline:2px solid ' + T.text + ';outline-offset:2px}' +
      '.panel{position:fixed;top:56px;right:16px;z-index:2147483000;width:min(380px,calc(100vw - 32px));height:min(640px,calc(100vh - 72px));display:flex;flex-direction:column;background:' + T.panel + ';border:1px solid ' + T.line + ';border-radius:12px;' +
        'box-shadow:0 8px 32px rgba(0,0,0,.24);overflow:hidden;font:500 14px/1.4 ' + FONT + ';color:' + T.text + ';animation:in .18s ease}' +
      '@keyframes in{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:none}}' +
      '@media (prefers-reduced-motion:reduce){.panel{animation:none}.fab span{transition:none!important}}' +
      '.top{display:flex;align-items:center;gap:8px;padding:12px 12px 8px 16px}' +
      '.top b{flex:1;font-weight:700;font-size:20px}' +
      'button{border:0;cursor:pointer;background-color:' + T.std + ';color:' + T.stdOn + '}button:hover{' + layer(T.hover) + '}button:active{' + layer(T.press) + '}' +
      '.x{display:grid;place-items:center;width:32px;height:32px;border-radius:8px;background-color:transparent}' +
      '.wear{display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:0 16px 8px}.wear span{font-weight:600;font-size:12px;color:' + T.quiet + '}' +
      '.chip{max-width:100%;display:inline-flex;align-items:center;gap:6px;height:32px;padding:0 12px;border-radius:999px;font-weight:600;font-size:12px}' +
      '.chip em{font-style:normal;opacity:.7}.chip b{max-width:150px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:600}' +
      '.chip[aria-pressed=true]{background-color:' + T.over + ';color:' + T.overOn + '}' +
      'iframe{flex:1;width:100%;border:0}' +
      '.ask{flex:1;display:flex;flex-direction:column;justify-content:center;gap:12px;padding:16px}.ask h2{margin:0;font-size:24px;font-weight:700}' +
      '.ask input{height:40px;border:1px solid ' + T.line + ';border-radius:8px;padding:0 12px;font-weight:500;font-size:16px;background:' + T.page + ';color:' + T.text + '}' +
      '.ask button{height:40px;border-radius:8px;background-color:' + T.main + ';color:' + T.mainOn + ';font-weight:600;font-size:16px}' +
      '.slow{margin:0 16px 16px;padding:10px;border-radius:8px;background:' + T.std + ';color:' + T.stdOn + ';font-weight:600;text-align:center;text-decoration:none}' +
      '.fab{position:fixed;z-index:2147482999;display:inline-flex;align-items:center;height:40px;padding:0 10px;border:1px solid ' + T.line + ';border-radius:8px;background-color:' + T.raised + ';color:' + T.text + ';font-weight:600;font-size:14px;white-space:nowrap;box-shadow:0 2px 8px rgba(0,0,0,.16)}' +
      '.fab span{max-width:0;overflow:hidden;opacity:0;line-height:1.3;transition:max-width .18s ease,opacity .18s ease,margin .18s ease}' +
      '.fab.wide span,.fab:hover span,.fab:focus-visible span{max-width:200px;opacity:1;margin:0 4px 0 8px}' +
      '</style>' +
      '<button class="fab" hidden>' + ICON + '<span></span></button>' +
      '<section class="panel" hidden aria-label="Minecraft skin">' +
        '<div class="top"><b>Grug Skins</b><button class="chip other" hidden>Someone else</button><button class="x" aria-label="Close"><svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/></svg></button></div>' +
        '<div class="wear" hidden></div>' +
        '<form class="ask" hidden><h2>Whose outfit?</h2><input name="u" aria-label="Roblox username" placeholder="Roblox username" maxlength="20" autocomplete="off" spellcheck="false" required><button>Make the skin</button></form>' +
        '<iframe title="Minecraft skin"></iframe>' +
        '<a class="slow" target="_blank" rel="noopener" hidden>Open on grugdigital.com</a>' +
      '</section>';
    $('.x').onclick = close;
    $('.other').onclick = askName;
    $('.ask').onsubmit = function (e) { e.preventDefault(); var u = this.u.value.trim(); if (u) frame({ u: u }, true); };
    $('iframe').addEventListener('load', function () { try { this.contentWindow.postMessage({ type: 'grug-ext', v: 2, look: look() }, GRUG_SITE); } catch (e) {} });
    $('.panel').addEventListener('keydown', function (e) { e.stopPropagation(); if (e.key === 'Escape') close(); });   // Roblox's shortcuts stay out of the box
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
  function frame(params, player) {
    open();
    var url = PANEL + '?' + new URLSearchParams(params).toString();
    $('.ask').hidden = true; $('.other').hidden = !player; $('.slow').hidden = true; if (player) $('.wear').hidden = true;
    $('iframe').hidden = false; $('iframe').src = url;
    clearTimeout(slow); slow = setTimeout(function () { $('.slow').href = url; $('.slow').hidden = false; }, 12000);   // the page never said hello: offer it in a tab
  }
  function askName() {
    open(); clearTimeout(slow);
    $('iframe').hidden = true; $('iframe').src = 'about:blank'; $('.slow').hidden = true; $('.other').hidden = true; $('.wear').hidden = true;
    $('.ask').hidden = false; $('.ask').u.focus();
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

  // a catalog item, worn with the other pieces made before (unless they're switched off in "Wear with")
  var off = {};
  async function openItem(it) {
    var outfit = (await store.get('outfit')) || {};
    outfit[it.kind] = { id: it.id, name: it.name || WORD[it.kind] };
    store.set('outfit', outfit);
    mount();
    var wear = $('.wear'), others = Object.keys(WORD).filter(function (k) { return k !== it.kind && outfit[k] && /^\d+$/.test(outfit[k].id); });
    var go = function () { frame({ item: [it.id].concat(others.filter(function (k) { return !off[k]; }).map(function (k) { return outfit[k].id; })).join(',') }); };
    wear.hidden = !others.length;
    wear.innerHTML = '<span>Wear with</span>';
    others.forEach(function (k) {
      var c = document.createElement('button'); c.className = 'chip'; c.innerHTML = '<em></em><b></b>';
      c.firstChild.textContent = WORD[k]; c.lastChild.textContent = outfit[k].name; c.setAttribute('aria-pressed', String(!off[k]));
      c.onclick = function () { off[k] = !off[k]; c.setAttribute('aria-pressed', String(!off[k])); go(); };
      wear.appendChild(c);
    });
    go();
  }
  function signedIn() { var m = document.querySelector('meta[name="user-data"]'), id = m && m.getAttribute('data-userid'); return /^\d{1,15}$/.test(id || '') ? { id: id, name: m.getAttribute('data-name') || '' } : null; }
  async function openMine() { var me = signedIn() || await ask({ t: 'me' }); if (me && me.id) frame({ user: me.id }, true); else askName(); }

  window.addEventListener('message', function (e) {   // from the panel's page: it's up, or Download was pressed
    if (e.origin !== GRUG_SITE || !e.data || !root || e.source !== $('iframe').contentWindow) return;
    if (e.data.type === 'grug-ready') { clearTimeout(slow); $('.slow').hidden = true; }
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
    else if (m && !onProfile) want = { label: C.words.player, wide: true, act: function () { frame({ user: m.id }, true); } };
    else if (onPage(C.pages.mine, path)) want = { label: C.words.mine, wide: true, act: openMine };
    else want = inMenu ? null : { label: C.words.mine, wide: false, act: openMine };
    quick(); cards();
  }
  addEventListener('resize', function () { soon(); });
  var t = 0;
  function soon() { if (!t) t = setTimeout(function () { t = 0; route(); }, 300); }
  Promise.all([ask({ t: 'config' }), store.get('hideQuick')]).then(function (a) {
    if (!a[0]) return;
    C = a[0]; hideQuick = !!a[1]; route();
    new MutationObserver(soon).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['src', 'href'] });
  });
  chrome.storage.onChanged.addListener(function (ch) {   // new settings from the site, or the popup's switch: no reload needed
    if (ch.config && ch.config.newValue) C = ch.config.newValue;
    if (ch.hideQuick) hideQuick = !!ch.hideQuick.newValue;
    if (C && (ch.config || ch.hideQuick)) route();
  });
  chrome.runtime.onMessage.addListener(function (m, s, reply) { if (m && m.t === 'me?') reply(signedIn()); });   // the toolbar button asks who is signed in here
})();
