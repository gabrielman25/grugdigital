/* Grug Skins (Chrome extension) · the background: asks grugdigital.com what a catalog item is, asks Roblox who is
   signed in, and saves skins to Downloads. The converting itself happens on grugdigital.com/skins/ext/ (shown in a
   panel on roblox.com), so a better converter reaches everyone without a new version of the extension. */
var SITE = 'https://grugdigital.com';
var items = new Map();   // item id → { id, name, type } (or { error }), for this browser session

function item(id) {
  if (items.has(id)) return Promise.resolve(items.get(id));
  return fetch(SITE + '/api/roblox?item=' + encodeURIComponent(id), { credentials: 'omit' })
    .then(function (r) { return r.json(); })
    .then(function (d) { var v = d && d.item ? { id: String(d.item.id), name: String(d.item.name || ''), type: d.item.type } : { error: (d && d.error) || 'roblox' }; if (!v.error || v.error !== 'roblox') items.set(id, v); return v; })
    .catch(function () { return { error: 'offline' }; });
}
function me() {   // the Roblox account signed in in this browser, if any
  return fetch('https://users.roblox.com/v1/users/authenticated', { credentials: 'include' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (d) { return d && d.id ? { id: String(d.id), name: String(d.name || ''), displayName: String(d.displayName || d.name || '') } : null; })
    .catch(function () { return null; });
}
function save(name, url) {   // a skin from the panel, into Downloads
  if (typeof url !== 'string' || !/^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(url) || url.length > 400000) return Promise.resolve(false);
  var file = String(name || 'minecraft-skin.png').replace(/[^A-Za-z0-9_. -]+/g, '').slice(0, 80) || 'minecraft-skin.png';
  if (!/\.png$/i.test(file)) file += '.png';
  return new Promise(function (ok) { chrome.downloads.download({ url: url, filename: file, saveAs: false }, function (id) { void chrome.runtime.lastError; ok(!!id); }); });
}

chrome.runtime.onMessage.addListener(function (m, sender, reply) {
  if (!m || typeof m.t !== 'string') return false;
  if (m.t === 'item' && /^\d{1,15}$/.test(String(m.id))) { item(String(m.id)).then(reply); return true; }
  if (m.t === 'me') { me().then(reply); return true; }
  if (m.t === 'save') { save(m.name, m.url).then(reply); return true; }
  return false;
});
