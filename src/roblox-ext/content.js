/* Grug Skins (Chrome extension) · on roblox.com:
   - a "Minecraft skin" button on every classic shirt, T-shirt and pants card (search, the catalog, recommendations):
     the card's picture address names its type (…/420/420/Shirt/…, Tshirt, Pants), so no lookup is needed;
   - a "Make a Minecraft skin" button under Buy / Add to cart on a classic shirt, T-shirt or pants page (checked with
     grugdigital.com's /api/roblox?item=);
   - "Turn my outfit into a Minecraft skin" on the avatar editor, and "…this avatar…" on a profile.
   Each opens a panel on the right with grugdigital.com/skins/ext/ in it, which does the converting. The last shirt,
   T-shirt and pants made are remembered, so a shirt can be worn with the pants made before ("Wear with"). */
(function () {
  'use strict';
  if (window.__grugSkins) return; window.__grugSkins = true;
  var SITE = 'https://grugdigital.com', PANEL = SITE + '/skins/ext/';
  var KIND = { Shirt: 'shirt', TShirt: 'tshirt', Pants: 'pants' }, WORD = { shirt: 'Shirt', tshirt: 'T-shirt', pants: 'Pants' };
  var ask = function (m) { return new Promise(function (ok) { try { chrome.runtime.sendMessage(m, function (r) { void chrome.runtime.lastError; ok(r); }); } catch (e) { ok(null); } }); };
  var store = {
    get: function (k) { return new Promise(function (ok) { chrome.storage.local.get(k, function (o) { ok((o || {})[k]); }); }); },
    set: function (k, v) { var o = {}; o[k] = v; chrome.storage.local.set(o); }
  };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  // ---------- the buttons in Roblox's own page ----------
  var pageCss = document.createElement('style');
  pageCss.textContent =
    '.grugmc-card{position:absolute;top:8px;right:8px;z-index:3;display:inline-flex;align-items:center;gap:5px;height:28px;padding:0 10px 0 6px;border:0;border-radius:999px;' +
      'background:#9BE338;color:#1F1A17;font:800 12px/1 "Builder Sans","Helvetica Neue",Arial,sans-serif;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.18);opacity:.92;transition:transform .12s,opacity .12s}' +
    '.grugmc-card:hover{opacity:1;transform:scale(1.05)}' +
    '.grugmc-card i,.grugmc-big i{display:inline-block;width:16px;height:16px;border-radius:3px;background:linear-gradient(#1F1A17 0 0) 3px 3px/4px 4px no-repeat,linear-gradient(#1F1A17 0 0) 9px 3px/4px 4px no-repeat,linear-gradient(#1F1A17 0 0) 5px 9px/6px 4px no-repeat,#FFFFFF}' +
    '.grugmc-big{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;height:48px;margin-top:10px;border:0;border-radius:8px;background:#9BE338;color:#1F1A17;' +
      'font:800 17px/1 "Builder Sans","Helvetica Neue",Arial,sans-serif;cursor:pointer}' +
    '.grugmc-big:hover{filter:brightness(1.05)}' +
    '.item-card-thumb-container{position:relative}';
  (document.head || document.documentElement).appendChild(pageCss);

  function cards() {
    document.querySelectorAll('.item-card-container').forEach(function (card) {
      if (card.querySelector('.grugmc-card')) return;
      var img = card.querySelector('img[src*="rbxcdn.com"]'), a = card.querySelector('a[href*="/catalog/"]');
      var m = img && /\/(Shirt|Tshirt|TShirt|Pants)\//.exec(img.getAttribute('src') || ''), id = a && /\/catalog\/(\d+)/.exec(a.getAttribute('href') || '');
      if (!m || !id) return;
      var where = card.querySelector('.item-card-thumb-container') || card;
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'grugmc-card'; b.title = 'Make a Minecraft skin';
      b.innerHTML = '<i></i>MC skin';
      b.addEventListener('click', function (e) {
        e.preventDefault(); e.stopPropagation();
        var name = (card.querySelector('.item-card-name') || {}).textContent || '';
        openItem({ id: id[1], name: name.trim(), kind: KIND[m[1] === 'Tshirt' ? 'TShirt' : m[1]] });
      }, true);
      where.appendChild(b);
    });
  }

  var itemState = { id: '', info: null };
  function itemPage(id) {
    if (itemState.id !== id) {
      itemState = { id: id, info: null };
      ask({ t: 'item', id: id }).then(function (info) { if (itemState.id === id) { itemState.info = info; itemButton(); } });
    }
    itemButton();
  }
  function itemButton() {
    var info = itemState.info;
    if (!info || !KIND[info.type] || document.querySelector('.grugmc-big')) return;
    var buy = document.querySelector('.item-purchase-btns-container');
    if (!buy) { floating('Make a Minecraft skin', function () { openItem({ id: info.id, name: info.name, kind: KIND[info.type] }); }); return; }
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'grugmc-big';
    b.innerHTML = '<i></i>Make a Minecraft skin';
    b.addEventListener('click', function () { openItem({ id: info.id, name: info.name, kind: KIND[info.type] }); });
    buy.parentNode.insertBefore(b, buy.nextSibling);
    floating(null);
  }

  // ---------- the panel (and the floating button), in a shadow root so Roblox's styles stay out ----------
  var host = null, root = null;
  function mount() {
    if (root) return;
    host = document.createElement('div'); host.id = 'grug-skins';
    document.documentElement.appendChild(host);
    root = host.attachShadow({ mode: 'open' });
    root.innerHTML = '<style>' +
      ':host{all:initial}*{box-sizing:border-box}' +
      '.panel{position:fixed;top:64px;right:16px;z-index:2147483000;width:380px;height:min(660px,calc(100vh - 80px));display:flex;flex-direction:column;background:#EFEFEF;border-radius:16px;' +
        'box-shadow:0 18px 50px rgba(0,0,0,.28);overflow:hidden;font:14px/1.3 "Builder Sans","Helvetica Neue",Arial,sans-serif;color:#1F1A17;animation:in .18s ease}' +
      '@keyframes in{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:none}}' +
      '.panel[hidden]{display:none}' +
      '.top{display:flex;align-items:center;gap:8px;padding:10px 10px 6px 12px}' +
      '.logo{display:grid;place-items:center;width:28px;height:28px;border-radius:7px;background:#9BE338;font-weight:900}' +
      '.top b{flex:1;font-weight:900;font-size:16px}' +
      '.x{position:relative;width:34px;height:34px;border:0;border-radius:50%;background:#EF5023;cursor:pointer}' +
      '.x:before,.x:after{content:"";position:absolute;left:9px;top:16px;width:16px;height:3px;border-radius:2px;background:#fff;transform:rotate(45deg)}.x:after{transform:rotate(-45deg)}' +
      '.wear{display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:0 12px 6px}' +
      '.wear[hidden]{display:none}' +
      '.wear span{font-weight:800;font-size:12px;color:#5F5B55}' +
      '.chip{max-width:100%;display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 10px;border:0;border-radius:999px;background:#fff;color:#1F1A17;font:700 12px/1 "Builder Sans","Helvetica Neue",Arial,sans-serif;cursor:pointer;overflow:hidden}' +
      '.chip em{font-style:normal;color:#5F5B55}' +
      '.chip b{max-width:150px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
      '.chip[aria-pressed=true]{background:#1F1A17;color:#fff}.chip[aria-pressed=true] em{color:#C9C9CF}' +
      'iframe{flex:1;width:100%;border:0;background:#EFEFEF}' +
      '.ask{flex:1;display:flex;flex-direction:column;justify-content:center;gap:10px;padding:16px}' +
      '.ask[hidden]{display:none}' +
      '.ask h2{margin:0;font-size:22px;font-weight:900}' +
      '.ask input{height:44px;border:0;border-radius:999px;padding:0 16px;font:600 15px "Builder Sans","Helvetica Neue",Arial,sans-serif;background:#fff}' +
      '.ask button{height:44px;border:0;border-radius:999px;background:#1F1A17;color:#fff;font:800 15px "Builder Sans","Helvetica Neue",Arial,sans-serif;cursor:pointer}' +
      '.fab{position:fixed;right:20px;bottom:20px;z-index:2147482999;display:inline-flex;align-items:center;gap:8px;height:48px;padding:0 18px 0 12px;border:0;border-radius:999px;' +
        'background:#9BE338;color:#1F1A17;font:800 15px/1 "Builder Sans","Helvetica Neue",Arial,sans-serif;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,.22)}' +
      '.fab[hidden]{display:none}' +
      '.fab i{width:20px;height:20px;border-radius:4px;background:linear-gradient(#1F1A17 0 0) 4px 4px/5px 5px no-repeat,linear-gradient(#1F1A17 0 0) 11px 4px/5px 5px no-repeat,linear-gradient(#1F1A17 0 0) 6px 11px/8px 5px no-repeat,#fff}' +
      '</style>' +
      '<button class="fab" hidden><i></i><span></span></button>' +
      '<section class="panel" hidden aria-label="Minecraft skin">' +
        '<div class="top"><span class="logo">G</span><b>Grug Skins</b><button class="x" aria-label="Close"></button></div>' +
        '<div class="wear" hidden></div>' +
        '<form class="ask" hidden><h2>Whose outfit?</h2><input name="u" placeholder="Roblox username" autocomplete="off" spellcheck="false" required><button>Make the skin</button></form>' +
        '<iframe title="Minecraft skin" allow="clipboard-write"></iframe>' +
      '</section>';
    root.querySelector('.x').onclick = close;
    root.querySelector('.ask').onsubmit = function (e) { e.preventDefault(); var u = this.u.value.trim(); if (u) frame({ u: u }); };
    root.querySelector('iframe').addEventListener('load', function () {
      try { this.contentWindow.postMessage({ type: 'grug-ext', v: 1 }, SITE); } catch (e) {}
    });
  }
  function close() { if (!root) return; root.querySelector('.panel').hidden = true; root.querySelector('iframe').src = 'about:blank'; }
  function frame(params) {
    mount();
    var p = root.querySelector('.panel'), f = root.querySelector('iframe');
    root.querySelector('.ask').hidden = true; f.hidden = false;
    f.src = PANEL + '?' + new URLSearchParams(params).toString();
    p.hidden = false;
  }
  var fabAct = null;
  function floating(label, act) {
    mount();
    var b = root.querySelector('.fab');
    fabAct = act || null;
    b.hidden = !label;
    if (label) b.querySelector('span').textContent = label;
    b.onclick = function () { if (fabAct) fabAct(); };
  }

  // a catalog item, worn with the other pieces made before (unless they're switched off in "Wear with")
  var off = {};
  async function openItem(it) {
    var outfit = (await store.get('outfit')) || {};
    outfit[it.kind] = { id: it.id, name: it.name || WORD[it.kind] };
    store.set('outfit', outfit);
    mount();
    var wear = root.querySelector('.wear'), others = Object.keys(outfit).filter(function (k) { return k !== it.kind && outfit[k] && /^\d+$/.test(outfit[k].id); });
    var draw = function () {
      wear.hidden = !others.length;
      wear.innerHTML = '<span>Wear with</span>' + others.map(function (k) {
        return '<button class="chip" data-k="' + k + '" aria-pressed="' + !off[k] + '"><em>' + WORD[k] + '</em><b>' + esc(outfit[k].name) + '</b></button>';
      }).join('');
      wear.querySelectorAll('.chip').forEach(function (c) { c.onclick = function () { off[c.dataset.k] = !off[c.dataset.k]; draw(); go(); }; });
    };
    var go = function () { frame({ item: [it.id].concat(others.filter(function (k) { return !off[k]; }).map(function (k) { return outfit[k].id; })).join(',') }); };
    draw(); go();
  }
  // a player's outfit: yours on the avatar editor, theirs on a profile
  async function openPlayer(id) {
    mount(); root.querySelector('.wear').hidden = true;
    if (!id) {
      var meta = document.querySelector('meta[name="user-data"]');
      id = meta && meta.getAttribute('data-userid');
      if (!id) { var me = await ask({ t: 'me' }); id = me && me.id; }
    }
    if (id) return frame({ user: id });
    var p = root.querySelector('.panel'), a = root.querySelector('.ask');
    root.querySelector('iframe').hidden = true; a.hidden = false; p.hidden = false; a.u.focus();
  }

  // the skin, saved through the extension (asked for by the panel)
  window.addEventListener('message', function (e) {
    if (e.origin !== SITE || !e.data || e.data.type !== 'grug-dl') return;
    if (!root || e.source !== root.querySelector('iframe').contentWindow) return;
    ask({ t: 'save', name: e.data.name, url: e.data.url });
  });

  // ---------- which page this is ----------
  var last = '';
  function route() {
    var path = location.pathname, m;
    if ((m = /^\/catalog\/(\d+)/.exec(path))) { if (last !== path) floating(null); itemPage(m[1]); }
    else if ((m = /^\/users\/(\d+)\/profile/.exec(path))) floating('Make this avatar a Minecraft skin', function () { openPlayer(m[1]); });
    else if (/^\/my\/avatar/.test(path)) floating('Make my outfit a Minecraft skin', function () { openPlayer(''); });
    else if (root) floating(null);
    if (last !== path && root && /^\/catalog\/\d+/.test(last)) close();
    last = path;
    cards();
  }
  var t = 0;
  new MutationObserver(function () { clearTimeout(t); t = setTimeout(route, 300); }).observe(document.documentElement, { childList: true, subtree: true });
  route();
  chrome.runtime.onMessage.addListener(function (m, s, reply) {   // the toolbar button asks who is signed in on this page
    if (m && m.t === 'me?') { var meta = document.querySelector('meta[name="user-data"]'); reply(meta ? { id: meta.getAttribute('data-userid'), name: meta.getAttribute('data-name') } : null); }
  });
})();
