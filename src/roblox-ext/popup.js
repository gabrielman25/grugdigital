/* Grug Skins · the toolbar button: the same home view as "Skins" in Roblox's menu (ui.js), from any tab. A skin is shown
   by the site's own page (GRUG_PANEL in site.js) in the frame. Nothing is made, or sent, until a button is pressed.
   Under it, a few of Grug Digital's own Roblox games: which ones is "games" in the settings. This window is the only place they are
   shown, never on roblox.com (the owner's call, January 1, 2027: Roblox doesn't allow changing how its pages show content). */
(async function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); }, frame = $('frame'), showing = null, mine = GrugUI.keeper();
  var ask = function (m) { return new Promise(function (ok) { chrome.runtime.sendMessage(m, function (r) { void chrome.runtime.lastError; ok(r); }); }); };
  var look = await GrugUI.wear(), kept = await chrome.storage.local.get(['lastName', 'hideQuick', 'hideGames']), C = await ask({ t: 'config' }), me = null;
  if (!C) return;

  function show(params, saved) {
    showing = GrugUI.card(saved); mine.start(saved);
    document.body.className = 'skin'; $('home').hidden = $('set').hidden = $('play').hidden = true; $('back').hidden = frame.hidden = false;
    frame.src = GRUG_PANEL + '?' + new URLSearchParams(params).toString();
  }
  function home() {
    frame.hidden = $('back').hidden = true; frame.src = 'about:blank'; document.body.className = ''; $('set').hidden = $('home').hidden = false;
    GrugUI.home($('home'), { me: me, links: C.links, mine: C.words.mine, last: kept.lastName }, {
      make: function (p) { if (p.u) { kept.lastName = p.u; chrome.storage.local.set({ lastName: p.u }); } show(p); },
      show: function (s) { show({ saved: 1 }, s); },
      find: async function (u) {   // in the tab being looked at if that's Roblox, otherwise a new one
        var t = (await chrome.tabs.query({ active: true, currentWindow: true }))[0];
        if (t && /^https:\/\/www\.roblox\.com\//.test(t.url || '')) await chrome.tabs.update(t.id, { url: u }); else await chrome.tabs.create({ url: u });
        window.close();
      },
      gallery: function () { ask({ t: 'gallery' }); window.close(); }
    });
    games();
  }
  var picked = null;   // drawn once each time the window opens: [{ id, name, icon }]
  async function games() {
    var G = C.games, box = $('play'), off = !G.on || kept.hideGames || !G.ids.length;
    show();
    if (off || picked) return;
    picked = [];
    var list = await ask({ t: 'games', ids: G.ids }) || [];
    if (list.length > 4) list = list.map(function (g) { return [Math.random(), g]; }).sort(function (a, b) { return a[0] - b[0]; }).map(function (x) { return x[1]; });
    picked = list.slice(0, Math.min(G.most, 4));   // one row, so the window never scrolls
    box.querySelector('b').textContent = G.tag; about(box.querySelector('p'), G.about);
    $('games').className = picked.length < 3 ? 'wide' : '';
    picked.forEach(function (g) {
      var a = document.createElement('a'), img = document.createElement('img'), name = document.createElement('span'), go = document.createElement('i');
      a.href = 'https://www.roblox.com/games/' + g.id + '/'; a.target = '_blank'; a.rel = 'noopener'; a.title = g.name;
      img.src = g.icon; img.alt = ''; name.textContent = g.name; go.textContent = 'Play';
      a.append(img, name, go); $('games').appendChild(a);
    });
    off = !!kept.hideGames || $('home').hidden; show();
    function show() {
      box.hidden = off || !picked || !picked.length;
      var site = $('home').querySelector('.site'); if (site) site.hidden = !box.hidden;   // the line under the heading links there too, and the window stays under Chrome's 600 pixels
    }
  }
  function about(p, text) {   // the settings' words, with Grug Digital in them as the way to our site
    var name = 'Grug Digital', at = text.indexOf(name), a = document.createElement('a');
    a.href = GRUG_SITE + '/'; a.target = '_blank'; a.rel = 'noopener'; a.textContent = name;
    p.append(text.slice(0, at), a, text.slice(at + name.length));
  }
  $('back').innerHTML = GrugUI.ICON.back; $('back').onclick = home;
  frame.addEventListener('load', function () { try { frame.contentWindow.postMessage({ type: 'grug-ext', v: 3, look: look, show: showing }, GRUG_SITE); } catch (e) {} });
  window.addEventListener('message', function (e) {
    if (e.origin !== GRUG_SITE || e.source !== frame.contentWindow || !e.data) return;
    if (e.data.type === 'grug-made') mine.made(e.data.made);
    if (e.data.type === 'grug-dl') ask({ t: 'save', name: e.data.name, url: e.data.url });
  });
  $('quick').checked = !kept.hideQuick;
  $('quick').onchange = function () { chrome.storage.local.set({ hideQuick: !this.checked }); };
  $('showGames').checked = !kept.hideGames;
  $('showGames').onchange = function () { kept.hideGames = !this.checked; chrome.storage.local.set({ hideGames: kept.hideGames }); games(); };
  if (GrugConfig.newer(C.extension.latest, chrome.runtime.getManifest().version)) { $('update').href = C.extension.url; $('update').hidden = false; }   // a zip never updates itself
  home();

  // who is signed in to Roblox: asked of Roblox, then of the open roblox.com tab
  me = await ask({ t: 'me' });
  if (!me || !me.id) {
    var tab = (await chrome.tabs.query({ active: true, currentWindow: true }))[0];
    me = tab ? await chrome.tabs.sendMessage(tab.id, { t: 'me?' }).catch(function () { return null; }) : null;
  }
  if (me && me.id && !$('home').hidden) home();
})();
