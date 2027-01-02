/* Grug Digital (Chrome extension) · the background: keeps the settings from grugdigital.com fresh (config.js says what they
   are), asks grugdigital.com what a catalog item is, asks Roblox who is signed in and for their profile picture, and saves skins to Downloads. The
   converting itself happens on grugdigital.com/skins/ext/, shown in a panel. */
importScripts('site.js', 'config.js');
var HOUR = 60 * 60 * 1000, RETRY = 5 * 60 * 1000;
var items = new Map();   // item id → { id, name, type } (or { error }), for this browser session

// ---------- the settings ----------
var builtIn = null, checking = null;
function base() {
  if (!builtIn) builtIn = fetch(chrome.runtime.getURL('config.json')).then(function (r) { return r.json(); });
  return builtIn;
}
// answered at once from what is kept here; when that is over an hour old, the site is asked too and open tabs get the new one
function config() {
  return Promise.all([base(), chrome.storage.local.get(['config', 'configAt', 'configTry'])]).then(function (a) {
    var b = a[0], s = a[1], now = Date.now();
    if (!(now - s.configAt < HOUR) && !(now - s.configTry < RETRY)) refresh();
    return s.config && s.config.rev >= b.rev ? GrugConfig.clean(s.config, b) : b;   // a new version's own copy beats an older saved one
  });
}
function refresh() {
  if (checking) return checking;
  chrome.storage.local.set({ configTry: Date.now() });
  checking = Promise.all([base(), fetch(GRUG_SITE + '/skins/ext/config.json', { credentials: 'omit', cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error('config ' + r.status); return r.json(); })])
    .then(function (a) {
      if (!a[1] || typeof a[1].rev !== 'number') throw new Error('config');
      return chrome.storage.local.set({ config: GrugConfig.clean(a[1], a[0]), configAt: Date.now() });
    })
    .catch(function () {})   // offline or a broken file: the last good settings stay
    .then(function () { checking = null; });
  return checking;
}
chrome.runtime.onInstalled.addListener(function () { refresh(); fresh(); });
chrome.runtime.onStartup.addListener(refresh);

// ---------- what the pages ask for ----------
function item(id) {
  if (items.has(id)) return Promise.resolve(items.get(id));
  return fetch(GRUG_SITE + '/api/roblox?item=' + encodeURIComponent(id), { credentials: 'omit' })
    .then(function (r) { return r.json(); })
    .then(function (d) {
      var v = d && d.item ? { id: String(d.item.id), name: String(d.item.name || ''), type: d.item.type } : { error: (d && d.error) || 'roblox' };
      if (v.error !== 'roblox') items.set(id, v);
      return v;
    })
    .catch(function () { return { error: 'offline' }; });
}
/* a page opened from the window: in the tab being looked at when that is Roblox and so is the page, otherwise in a new one. Only these sites */
var PLACES = /^(grugdigital\.com|www\.roblox\.com|polysw\.itch\.io|chromewebstore\.google\.com|discord\.gg|www\.youtube\.com|www\.instagram\.com|www\.minecraft\.net)$/;
function go(url, here) {
  var u; try { u = new URL(url); } catch (e) { return Promise.resolve(false); }
  if (u.origin !== GRUG_SITE && !(u.protocol === 'https:' && PLACES.test(u.hostname))) return Promise.resolve(false);
  return (here && u.hostname === 'www.roblox.com' ? chrome.tabs.query({ active: true, lastFocusedWindow: true }) : Promise.resolve([])).then(function (t) {
    return t[0] && /^https:\/\/www\.roblox\.com\//.test(t[0].url || '') ? chrome.tabs.update(t[0].id, { url: u.href }) : chrome.tabs.create({ url: u.href });
  }).then(function () { return true; }, function () { return false; });
}
// ---------- the Roblox profile picture, for the window and for grugdigital.com (bridge.js) ----------
/* 'me' in storage: { id, name, display, head, body, at, from }. head and body are the pictures themselves (data addresses), so showing them asks nobody.
   from: 'roblox' is whoever is signed in to Roblox in this browser, 'typed' a username typed in the window. All of it is asked of Roblox, by this
   browser: none of it goes to grugdigital.com. */
var FRESH = 3 * HOUR, making = null;
var json = function (u, o) { return fetch(u, o).then(function (r) { if (!r.ok) throw new Error(u.split('?')[0] + ' ' + r.status); return r.json(); }); };
function asData(u) {
  return fetch(u, { credentials: 'omit' }).then(function (r) { if (!r.ok) throw new Error('picture'); return r.blob(); }).then(function (b) {
    if (!/^image\/(png|webp|jpeg)$/.test(b.type) || b.size > 400000) throw new Error('picture');
    return b.arrayBuffer().then(function (a) { var s = '', x = new Uint8Array(a); for (var i = 0; i < x.length; i += 8192) s += String.fromCharCode.apply(null, x.subarray(i, i + 8192)); return 'data:' + b.type + ';base64,' + btoa(s); });
  });
}
function portrait(kind, id, size, again) {
  return json('https://thumbnails.roblox.com/v1/users/' + kind + '?userIds=' + id + '&size=' + size + '&format=Png&isCircular=false', { credentials: 'omit' }).then(function (d) {
    var t = d && d.data && d.data[0], u = t && t.state === 'Completed' && t.imageUrl;
    if (u && /^https:\/\/[a-z0-9.]+\.rbxcdn\.com\//.test(u)) return asData(u);
    if (!again) return new Promise(function (ok) { setTimeout(ok, 2000); }).then(function () { return portrait(kind, id, size, true); });   // Roblox is still drawing it
    throw new Error('picture');
  });
}
function who(name) {   // a typed name, or whoever is signed in → { id, name, display }, or null
  if (!name) return json('https://users.roblox.com/v1/users/authenticated', { credentials: 'include' }).then(function (d) { return d && d.id ? { id: String(d.id), name: String(d.name || ''), display: String(d.displayName || d.name || '') } : null; }).catch(function () { return null; });
  return json('https://users.roblox.com/v1/usernames/users', { method: 'POST', credentials: 'omit', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ usernames: [name], excludeBannedUsers: true }) })
    .then(function (d) { var u = d && d.data && d.data[0]; return u ? { id: String(u.id), name: String(u.name), display: String(u.displayName || u.name) } : null; });
}
function picture(u, from) {   // → what is kept
  return Promise.all([portrait('avatar-headshot', u.id, '150x150'), portrait('avatar', u.id, '352x352').catch(function () { return ''; })]).then(function (p) {
    var v = { id: u.id, name: u.name, display: u.display.slice(0, 40), head: p[0], body: p[1], at: Date.now(), from: from };
    return chrome.storage.local.set({ me: v }).then(function () { return v; });
  });
}
function typed(name) {   // → { me } or { error: 'notfound' | 'roblox' }
  return who(name).then(function (u) { return u ? picture(u, 'typed').then(function (v) { return { me: v }; }) : { error: 'notfound' }; }).catch(function () { return { error: 'roblox' }; });
}
function fresh(now) {   // the kept one, looked at again when it is hours old (now: at once). Somebody else signed in to Roblox: it is theirs then
  if (making) return making;
  making = chrome.storage.local.get(['me', 'meTry', 'hideMe']).then(function (s) {
    var old = s.me || null, t = Date.now();
    if (s.hideMe || !now && (t - (old ? old.at : 0) < FRESH || t - s.meTry < RETRY)) return old;
    chrome.storage.local.set({ meTry: t });
    return who().then(function (u) {
      if (!u && old) u = old;
      if (!u) return null;
      return picture(u, u === old ? old.from : 'roblox');
    }).catch(function () { return old; });   // offline, or Roblox is busy: the last one stays
  }).then(function (v) { making = null; return v; }, function () { making = null; return null; });
  return making;
}
function save(name, url) {   // a skin from the panel, into Downloads
  if (typeof url !== 'string' || url.length > 400000 || !/^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(url)) return Promise.resolve(false);
  var file = String(name || '').replace(/[^A-Za-z0-9_. -]+/g, '').replace(/^\.+/, '').slice(0, 80) || 'minecraft-skin.png';
  if (!/\.png$/i.test(file)) file += '.png';
  return new Promise(function (ok) { chrome.downloads.download({ url: url, filename: file, saveAs: false }, function (id) { void chrome.runtime.lastError; ok(!!id); }); });
}

chrome.runtime.onMessage.addListener(function (m, sender, reply) {
  if (!m || typeof m.t !== 'string') return false;
  if (m.t === 'config') { config().then(reply); return true; }
  if (m.t === 'item' && /^\d{1,15}$/.test(String(m.id))) { item(String(m.id)).then(reply); return true; }
  if (m.t === 'go') { go(m.url, !!m.here).then(reply); return true; }
  if (m.t === 'reload') { setTimeout(function () { chrome.runtime.reload(); }, 300); reply(true); return false; }   // Update on /skins/ put the new files in its folder
  if (m.t === 'me') { who().then(reply); return true; }
  if (m.t === 'fresh') { fresh(!!m.now).then(function (v) { reply(!!v); }); return true; }
  if (m.t === 'typed' && /^[A-Za-z0-9_]{3,20}$/.test(m.name)) { typed(m.name).then(reply); return true; }
  if (m.t === 'gallery') { chrome.tabs.create({ url: GRUG_SITE + '/my-skins/' }); return false; }
  if (m.t === 'save') { save(m.name, m.url).then(reply); return true; }
  return false;
});
