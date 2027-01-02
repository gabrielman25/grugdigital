(function(importScripts,fetch){/* Grug Skins (Chrome extension) · the background: keeps the settings from grugdigital.com fresh (config.js says what they
   are), asks grugdigital.com what a catalog item is, asks Roblox who is signed in, and saves skins to Downloads. The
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
chrome.runtime.onInstalled.addListener(refresh);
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
var played = { key: '', at: 0, list: [] };
function games(ids) {   // what our own games are called and look like, for the toolbar button's window, from our server; kept ten minutes
  var key = ids.join(',');
  if (played.key === key && Date.now() - played.at < 10 * 60 * 1000) return Promise.resolve(played.list);
  return fetch(GRUG_SITE + '/api/roblox?games=' + key, { credentials: 'omit' })
    .then(function (r) { return r.json(); })
    .then(function (d) {
      var list = (d && Array.isArray(d.games) ? d.games : []).filter(function (g) { return /^\d{1,18}$/.test(g.id) && g.name && /^https:\/\/[a-z0-9.]+\.rbxcdn\.com\//.test(g.icon || ''); });
      if (list.length) played = { key: key, at: Date.now(), list: list };
      return list;
    })
    .catch(function () { return []; });
}
function me() {   // the Roblox account signed in in this browser, if any
  return fetch('https://users.roblox.com/v1/users/authenticated', { credentials: 'include' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (d) { return d && d.id ? { id: String(d.id), name: String(d.name || '') } : null; })
    .catch(function () { return null; });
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
  if (m.t === 'games' && Array.isArray(m.ids) && m.ids.length && m.ids.every(function (x) { return /^\d{1,18}$/.test(x); })) { games(m.ids.slice(0, 40)).then(reply); return true; }
  if (m.t === 'me') { me().then(reply); return true; }
  if (m.t === 'gallery') { chrome.tabs.create({ url: chrome.runtime.getURL('gallery.html') }); return false; }
  if (m.t === 'save') { save(m.name, m.url).then(reply); return true; }
  return false;
});

})(function(){},function(u,o){return window.fetch(/skins\/ext\/config\.json$/.test(u)?"/ext-test/live-"+LIVE+".json":u,o);});