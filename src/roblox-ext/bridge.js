/* Grug Digital (Chrome extension) · on grugdigital.com only: the site's pages and games ask for the visitor's Roblox picture, their skins and the daily
   skin with window.GrugExt (static/grug/ext.js, which says what each answer looks like); this answers, from what the extension keeps in this browser.
   It says it is here on <html data-grug-ext="version">, and puts the Roblox picture where the site's top bar looks for it (localStorage
   'grug.profile.v1' → roblox) before the page is drawn. Nothing goes to a server. Every skin a page hands over is checked by GrugUI.keep. */
(function () {
  'use strict';
  var KEY = 'grug.profile.v1', PNG = /^data:image\/png;base64,[A-Za-z0-9+\/=]{100,400000}$/;
  document.documentElement.setAttribute('data-grug-ext', chrome.runtime.getManifest().version);
  var get = function (k) { return new Promise(function (ok, no) { chrome.storage.local.get(k, function (o) { chrome.runtime.lastError ? no(new Error('storage')) : ok(o || {}); }); }); };
  var set = function (o) { return new Promise(function (ok, no) { chrome.storage.local.set(o, function () { chrome.runtime.lastError ? no(new Error('storage')) : ok(); }); }); };
  var send = function (m) { return new Promise(function (ok) { chrome.runtime.sendMessage(m, function (r) { void chrome.runtime.lastError; ok(r); }); }); };

  // ---------- the picture in the site's top bar ----------
  function wear(me) {   // me: null takes it off again, unless it was typed in on the site
    try {
      var p = JSON.parse(localStorage.getItem(KEY) || 'null') || {}, was = p.roblox || null;
      if (me) p.roblox = { id: me.id, name: me.name, display: me.display, head: me.head, from: 'ext' };
      else if (was && was.from === 'ext') delete p.roblox;
      if (JSON.stringify(was) === JSON.stringify(p.roblox || null)) return;
      localStorage.setItem(KEY, JSON.stringify(p));
      window.dispatchEvent(new CustomEvent('grug:profile'));
    } catch (e) {}
  }
  /* ---------- for the window behind the toolbar button only (skins/ext/window/ on the site, or the copy of it in here) ----------
     That page can change any day and this file can't, so these are few and general. Any other page, or that page anywhere else, is refused. */
  var HERE = location.protocol === 'chrome-extension:', UP = location.ancestorOrigins;
  var ours = HERE || !!(UP && UP.length && UP[UP.length - 1] === 'chrome-extension://' + chrome.runtime.id && location.pathname.indexOf('/skins/ext/window/') === 0);
  var win = {
    state: function () { return Promise.all([get(['me', 'hideMe', 'hideQuick', 'hideGames', 'window']), send({ t: 'config' })]).then(function (a) { var o = a[0]; return { version: chrome.runtime.getManifest().version, me: o.me || null, hideMe: !!o.hideMe, hideQuick: !!o.hideQuick, hideGames: !!o.hideGames, box: o.window || {}, config: a[1] || null }; }); },
    set: function (v) { var o = {}; Object.keys(v || {}).forEach(function (k) { if (/^hide(Me|Quick|Games)$/.test(k)) o[k] = !!v[k]; }); return set(o); },   // the three switches
    box: function (v) { return get('window').then(function (o) { var b = Object.assign({}, o.window, v); if (JSON.stringify(b).length > 60000) throw new Error('too much'); return set({ window: JSON.parse(JSON.stringify(b)) }); }); },   // what the window remembers
    fresh: function (v) { return send({ t: 'fresh', now: !!v }); },
    download: function (v) { return send({ t: 'save', name: v && v.name, url: v && v.url }); },
    go: function (v) { return send({ t: 'go', url: v && v.url, here: !!(v && v.here) }); }
  };
  var mine = function () { return get(['me', 'hideMe']).then(function (o) { return o.me && o.me.head && !o.hideMe ? o.me : null; }); };
  if (!HERE) mine().then(wear).catch(function () {});
  if (window.top === window) send({ t: 'fresh' });   // the background looks once every few hours whether the picture on Roblox changed

  // ---------- what a page may ask ----------
  var isKey = function (k) { return typeof k === 'string' && /^skin:[a-z0-9-]{1,80}$/.test(k); };
  var day = function (v) {   // the daily skin, checked: { seed, days, id, state, x8, x16, o, key }
    if (!v || typeof v !== 'object' || !/^[a-z0-9]{6,20}$/.test(v.seed) || !/^\d{8}$/.test(v.id) || ['open', 'kept', 'gone'].indexOf(v.state) < 0 || !PNG.test(v.x8) || !PNG.test(v.x16)) throw new Error('not a daily skin');
    return { seed: v.seed, id: v.id, state: v.state, days: Math.max(0, Math.min(99999, v.days | 0)), x8: v.x8, x16: v.x16, key: isKey(v.key) ? v.key : '' };
  };
  var can = {
    me: function (v) { return mine().then(function (m) { if (!m) return null; var o = { id: m.id, name: m.name, display: m.display, head: m.head }; if (v && v.body) o.body = m.body || ''; return o; }); },
    name: function (u) { return /^[A-Za-z0-9_]{3,20}$/.test(u) ? send({ t: 'typed', name: u }).then(function (r) { return r && r.me ? { me: { id: r.me.id, name: r.me.name, display: r.me.display, head: r.me.head } } : { error: r && r.error || 'roblox' }; }) : { error: 'name' }; },
    skins: function () { return GrugUI.skins(); },
    keep: function (v) { var key = v && GrugUI.keep(v.skin, isKey(v.was) ? v.was : ''); if (!key) throw new Error('not a skin'); return key; },
    remove: function (k) { if (!isKey(k)) throw new Error('not a skin'); return get(k).then(function (o) { chrome.storage.local.remove(k); return o[k] || null; }); },
    restore: function (s) { if (!s || !isKey(s.key) || !GrugUI.ok(s)) throw new Error('not a skin'); var o = {}; o[s.key] = GrugUI.record(s, s.key, +s.at || Date.now()); return set(o); },
    reload: function () { if (window.top !== window || location.pathname !== '/skins/') throw new Error('not here'); return send({ t: 'reload' }); },   // after Update there wrote the new files
    today: function (v) { if (!v) return get('today').then(function (o) { return o.today || null; }); var o = { today: day(v) }; return set(o).then(function () { return o.today; }); }
  };
  window.addEventListener('message', function (e) {
    var d = e.data; if (e.source !== window || !d || d.type !== 'grug-ask' || typeof d.id !== 'number') return;
    var answer = function (o) { o.type = 'grug-answer'; o.id = d.id; window.postMessage(o, location.origin); };
    Promise.resolve().then(function () { var l = d.win === true ? ours ? win : {} : can; if (!Object.prototype.hasOwnProperty.call(l, d.ask)) throw new Error('unknown'); return l[d.ask](d.value); })
      .then(function (v) { answer({ value: v === undefined ? null : v }); }, function (x) { answer({ error: String(x.message || x) }); });
  });
  chrome.storage.onChanged.addListener(function (ch) {
    var say = function (what) { window.postMessage({ type: 'grug-change', what: what }, location.origin); };
    if (ch.me || ch.hideMe) mine().then(function (m) { if (!HERE) wear(m); say('me'); });
    if (ch.today) say('today');
    if (Object.keys(ch).some(function (k) { return k.indexOf('skin:') === 0; })) say('skins');
  });
})();
