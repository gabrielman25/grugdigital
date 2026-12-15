/* Grug Skins (Chrome extension) · what the panel on roblox.com, the toolbar button and the My skins page share: the look,
   the home view (Make my skin, a username, Find shirts, Find pants, the last few skins), and the skins kept in this
   browser.
   The look is Roblox's. Every colour is a --r-… name: on roblox.com they point at Roblox's own named colours, live
   (T, below); elsewhere they are the values last seen there ('look' in storage), so the toolbar button and My skins are
   dark when the player's Roblox is. */
var GrugUI = (function () {
  'use strict';
  var FONT = '"Builder Sans","Helvetica Neue",Arial,sans-serif';
  // ours: [Roblox's name, today's light value for the day that name goes away]
  var NAMES = {
    std: ['action-standard-background', 'rgba(27,37,75,.12)'], stdOn: ['action-standard-foreground', '#202227'],
    main: ['action-emphasis-background', '#335fff'], mainOn: ['action-emphasis-foreground', '#f7f7f8'],
    over: ['action-over-media-background', '#202227'], overOn: ['action-over-media-foreground', '#f7f7f8'],
    hover: ['state-hover', 'rgba(27,37,75,.08)'], press: ['state-press', 'rgba(27,37,75,.12)'],
    page: ['surface-0', '#fff'], panel: ['surface-100', '#f7f7f8'], raised: ['surface-200', '#fff'],
    text: ['content-emphasis', '#202227'], soft: ['content-default', '#494d5a'], quiet: ['content-muted', '#6a6f81'], line: ['stroke-default', 'rgba(27,37,75,.12)']
  };
  var T = {}; Object.keys(NAMES).forEach(function (k) { T[k] = 'var(--color-' + NAMES[k][0] + ',' + NAMES[k][1] + ')'; });
  var svg = function (d) { return '<svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">' + d + '</svg>'; };
  var ICON = {
    skin: svg('<rect x="2.75" y="2.75" width="14.5" height="14.5" rx="2.5"/><path fill="currentColor" stroke="none" d="M6 7h2.5v2.5H6zM11.5 7H14v2.5h-2.5zM6 11h1.5v1.5h5V11H14v1.5h-1.5V14h-5v-1.5H6z"/>'),
    shirts: svg('<path d="M7 3L2.5 5.5l1.7 4L6 8.8V17h8V8.8l1.8.7 1.7-4L13 3c-.4 1.5-1.5 2.3-3 2.300S7.4 4.5 7 3z"/>'),
    pants: svg('<path d="M5.5 3h9L16 17h-4l-2-8.500L8 17H4z"/><path d="M5.2 6h9.6"/>'),
    back: svg('<path d="M12 4.500L6.5 10l5.5 5.5"/>'), close: svg('<path d="M5 5l10 10M15 5L5 15"/>'),
    bin: svg('<path d="M3.5 5.500h13M8 5.500V3.500h4v2M5 5.500l.8 11h8.400l.8-11M8.5 8.500v5M11.5 8.500v5"/>')
  };
  var layer = function (c) { return 'background-image:linear-gradient(' + c + ',' + c + ')'; };   // Roblox lays its hover and press shades over a button's colour
  var css =
    '*{box-sizing:border-box}[hidden]{display:none!important}' +
    'button,input,a{font-family:' + FONT + '}:focus-visible{outline:2px solid var(--r-text);outline-offset:2px}' +
    'button,.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;border:0;border-radius:8px;cursor:pointer;background-color:var(--r-std);color:var(--r-stdOn);font-weight:600;text-decoration:none;white-space:nowrap}' +
    'button:hover,.btn:hover{' + layer('var(--r-hover)') + '}button:active,.btn:active{' + layer('var(--r-press)') + '}' +
    '.ib{width:32px;height:32px;flex:none;background-color:transparent}' +
    '.home{flex:1;display:flex;flex-direction:column;gap:12px;padding:4px 16px 16px;overflow:auto}' +
    '.home .mine{height:48px;flex:none;background-color:var(--r-main);color:var(--r-mainOn);font-size:16px}' +
    '.home form{display:flex;gap:8px;margin:0}' +
    '.home input{flex:1;min-width:0;height:40px;border:1px solid var(--r-line);border-radius:8px;padding:0 12px;font-weight:500;font-size:14px;background:var(--r-page);color:var(--r-text)}' +
    '.home form button{height:40px;padding:0 16px;font-size:14px}.home.first form button{background-color:var(--r-main);color:var(--r-mainOn)}' +
    '.find{display:flex;gap:8px}.find .btn{flex:1;height:48px;font-size:14px}' +
    '.home .site{align-self:center;height:28px;flex:none;padding:0 12px;font-size:12px;background-color:transparent;color:var(--r-quiet)}' +
    '.mineTop{display:flex;align-items:center;margin-top:4px}.mineTop b{flex:1;font-size:16px;font-weight:700}.mineTop button{height:32px;padding:0 12px;font-size:12px}' +
    '.few{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.few button{padding:8px 0;height:92px}.few canvas{height:76px;image-rendering:pixelated}';

  // ---------- the skins kept in this browser: one storage key each, 'skin:<what it was made from>' ----------
  var PNG = /^data:image\/png;base64,[A-Za-z0-9+\/=]{100,400000}$/, KINDS = { shirt: 'Shirt', tshirt: 'T-shirt', pants: 'Pants', outfit: 'Outfit' };
  function hash(s) { var h = 5381; for (var i = 0; i < s.length; i++) h = (h * 33 ^ s.charCodeAt(i)) >>> 0; return h.toString(36); }
  function keep(m) {   // m: what skins/ext/ says it made. The same thing made again moves to the front; a player in new clothes is a new outfit
    if (!m || !Object.prototype.hasOwnProperty.call(KINDS, m.kind) || !PNG.test(m.x8) || !PNG.test(m.x16) || !Array.isArray(m.ids)) return;
    var ids = m.ids.filter(function (x) { return /^\d{1,15}$/.test(x); }).slice(0, 3), user = /^[A-Za-z0-9_]{3,20}$/.test(m.user || '') ? m.user : '';
    if (!ids.length) return;
    var key = 'skin:' + (user ? 'u' + ids[0] + '-' + hash(m.x8) : 'i' + ids.slice().sort().join('-')), o = {};
    o[key] = { key: key, kind: m.kind, name: String(m.name || KINDS[m.kind]).slice(0, 200), user: user, ids: ids, x8: m.x8, x16: m.x16, at: Date.now() };
    try { chrome.storage.local.set(o); } catch (e) {}
  }
  function skins() {   // newest first
    return new Promise(function (ok) {
      try { chrome.storage.local.get(null, function (o) { ok(Object.keys(o || {}).filter(function (k) { return k.indexOf('skin:') === 0; }).map(function (k) { return o[k]; }).sort(function (a, b) { return b.at - a.at; })); }); } catch (e) { ok([]); }
    });
  }
  var sub = function (s) { return s.user ? '@' + s.user : s.kind === 'outfit' ? 'Minecraft outfit' : 'Minecraft ' + (s.kind === 'pants' ? 'pants' : s.kind === 'tshirt' ? 'T-shirt' : 'shirt'); };

  // the skin standing up, front (and back beside it), drawn flat: [x, y, w, h] on the skin at 64 x 64, and where it goes
  var FRONT = [[8, 8, 8, 8, 4, 0], [20, 20, 8, 12, 4, 8], [44, 20, 4, 12, 0, 8], [36, 52, 4, 12, 12, 8], [4, 20, 4, 12, 4, 20], [20, 52, 4, 12, 8, 20],
    [40, 8, 8, 8, 4, 0], [20, 36, 8, 12, 4, 8], [44, 36, 4, 12, 0, 8], [52, 52, 4, 12, 12, 8], [4, 36, 4, 12, 4, 20], [4, 52, 4, 12, 8, 20]];
  var BACK = [[24, 8, 8, 8, 4, 0], [32, 20, 8, 12, 4, 8], [52, 20, 4, 12, 12, 8], [44, 52, 4, 12, 0, 8], [12, 20, 4, 12, 8, 20], [28, 52, 4, 12, 4, 20],
    [56, 8, 8, 8, 4, 0], [32, 36, 8, 12, 4, 8], [52, 36, 4, 12, 12, 8], [60, 52, 4, 12, 0, 8], [12, 36, 4, 12, 8, 20], [12, 52, 4, 12, 4, 20]];
  function paint(url, back) {
    var c = document.createElement('canvas'), k = 2, b = atob(url.split(',')[1]), bytes = new Uint8Array(b.length);
    for (var i = 0; i < b.length; i++) bytes[i] = b.charCodeAt(i);
    c.width = (back ? 38 : 16) * k; c.height = 32 * k;
    createImageBitmap(new Blob([bytes], { type: 'image/png' })).then(function (im) {
      var x = c.getContext('2d'), s = im.width / 64; x.imageSmoothingEnabled = false;
      (back ? [[FRONT, 0], [BACK, 22]] : [[FRONT, 0]]).forEach(function (v) { v[0].forEach(function (p) { x.drawImage(im, p[0] * s, p[1] * s, p[2] * s, p[3] * s, (p[4] + v[1]) * k, p[5] * k, p[2] * k, p[3] * k); }); });
    }).catch(function () {});
    return c;
  }

  /* the home view, into el. on: { make(params), show(skin), find(url), gallery() }; state: { me: { id, name } or null, links, mine (words), last } */
  function home(el, state, on) {
    el.className = 'home' + (state.me ? '' : ' first');
    el.innerHTML = '<button class="mine" type="button" hidden>' + ICON.skin + '<span></span></button>' +
      '<form><input name="u" aria-label="Roblox username" placeholder="Roblox username" maxlength="20" autocomplete="off" spellcheck="false" required><button>Make skin</button></form>' +
      '<div class="find"><a class="btn" data-k="shirts">' + ICON.shirts + 'Find shirts</a><a class="btn" data-k="pants">' + ICON.pants + 'Find pants</a></div>' +
      '<div class="mineTop" hidden><b>My skins</b><button type="button">See all</button></div><div class="few"></div>' +
      '<a class="btn site" href="https://grugdigital.com/" target="_blank" rel="noopener">Grug Digital</a>';
    var mine = el.querySelector('.mine'), f = el.querySelector('form');
    if (state.me) { mine.hidden = false; mine.lastChild.textContent = state.mine; mine.title = state.me.name ? '@' + state.me.name : ''; mine.onclick = function () { on.make({ user: state.me.id }); }; }
    if (state.last) f.u.value = state.last;
    f.onsubmit = function (e) { e.preventDefault(); var u = f.u.value.trim(); if (u) on.make({ u: u }); };
    el.querySelectorAll('.find a').forEach(function (a) { a.href = state.links[a.dataset.k]; a.onclick = function (e) { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); on.find(a.href); }; });
    el.querySelector('.mineTop button').onclick = on.gallery;
    skins().then(function (list) {
      el.querySelector('.mineTop').hidden = !list.length;
      var few = el.querySelector('.few'); few.textContent = '';
      list.slice(0, 4).forEach(function (s) {
        var b = document.createElement('button'); b.type = 'button'; b.title = s.name; b.setAttribute('aria-label', s.name);
        b.appendChild(paint(s.x8)); b.onclick = function () { on.show(s); }; few.appendChild(b);
      });
    });
  }

  // off roblox.com: wear the colours and font last seen there. → Promise of that look, to hand to the page in the frame
  function wear() {
    return new Promise(function (ok) {
      chrome.storage.local.get('look', function (o) {
        var look = o.look || {}, st = document.documentElement.style;
        if (!o.look) Object.keys(NAMES).forEach(function (k) { look[k] = NAMES[k][1]; });
        Object.keys(NAMES).forEach(function (k) { st.setProperty('--r-' + k, look[k] || NAMES[k][1]); });
        ['500', '600', '700'].forEach(function (w) {
          var file = { 500: 'Medium', 600: 'SemiBold', 700: 'Bold' }[w];
          var u = (look.font && look.font[w]) || 'https://cdn.foundation.roblox.com/current/fonts/builder-sans/BuilderSans-' + file + '.woff2';
          if (/^https:\/\/[a-z.]+\.(roblox|rbxcdn)\.com\/[^"\\]+$/.test(u)) { var f = new FontFace('Builder Sans', 'url("' + u + '")', { weight: w }); document.fonts.add(f); }
        });
        var s = document.createElement('style'); s.textContent = css + 'html,body{font:500 14px/1.4 ' + FONT + '}html{background:var(--r-panel);color:var(--r-text)}'; document.head.prepend(s);
        // plain rgb() for the page in the frame, which takes nothing else
        var probe = document.createElement('i'), out = { font: look.font || {} }; document.body.appendChild(probe);
        Object.keys(NAMES).forEach(function (k) { probe.style.color = look[k] || NAMES[k][1]; out[k] = getComputedStyle(probe).color; }); probe.remove();
        ok(out);
      });
    });
  }
  return { T: T, FONT: FONT, ICON: ICON, KINDS: KINDS, css: css, layer: layer, keep: keep, skins: skins, sub: sub, paint: paint, home: home, wear: wear };
})();
