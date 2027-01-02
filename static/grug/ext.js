/* window.GrugExt: the visitor's Roblox character, skins and daily skin, for any page or game on this site.
   With the Grug Digital extension (src/roblox-ext/, its bridge.js runs on this site) they come from it. Without it, the same calls keep them in this
   browser, so a page never has to ask which it is. Nothing here is sent to a server.

     <script src="/static/grug/ext.js"></script>

     GrugExt.version            '1.0.0', or '' without the extension
     GrugExt.me()               Promise: { id, name, display, head } or null. head: the Roblox profile picture, a data address for an <img>.
                                me({ body: true }) adds body, the whole character, when the extension is there
     GrugExt.character()        Promise: what they wear on Roblox now, for a game to dress a player in, or null: { user, shirt, pants, tshirt, items:
                                [{ id, name, type, thumb }], body: { head, torso, … '#rrggbb' } }. Asks /api/roblox with their Roblox number
     GrugExt.skins()            Promise: the Minecraft skins they keep, newest first: [{ key, kind, name, user, ids, x8, x16, at }]. x8 and x16: PNG data addresses
     GrugExt.keep(skin, was)    Promise: its key. was: the key of the one it takes the place of
     GrugExt.remove(key)        Promise: the skin that is gone, to give to restore()
     GrugExt.restore(skin)
     GrugExt.today() / today(v) Promise: the daily skin as it stands / after a change (my-skins/today/today.js)
     GrugExt.name(username)     Promise: { me } or { error: 'name' | 'notfound' | 'roblox' }: that Roblox player's picture becomes the visitor's. Without the
                                extension the picture is looked up by /api/roblox, which keeps nothing
     GrugExt.forget()           without the extension: the picture is taken off again
     GrugExt.window(what, v)    only for the extension's own window (skins/ext/window/): every other page is refused. bridge.js says what it takes
     GrugExt.reload()           only for Update on /skins/: the extension starts again, with the files that are in its folder now
     GrugExt.on(f)              f('me' | 'skins' | 'today') after any of them changed, in any tab or in the extension's window; f('ext') when it is turned on
   The Roblox picture is also in localStorage 'grug.profile.v1' → roblox, where the site's top bar reads it (menu.js) before anything is drawn. */
(function () {
  'use strict';
  if (window.GrugExt) return;
  var root = document.documentElement, KEY = 'grug.profile.v1', fs = [], n = 0, waiting = {};
  var has = function () { return root.getAttribute('data-grug-ext') || ''; };
  var tell = function (what) { fs.slice().forEach(function (f) { try { f(what); } catch (e) { console.error(e); } }); };

  /* ---------- with the extension: notes to its bridge ---------- */
  function ask(what, value, win) {
    return new Promise(function (ok, no) {
      var id = ++n, t = setTimeout(function () { delete waiting[id]; no(new Error('The extension did not answer')); }, 15000);
      waiting[id] = function (d) { clearTimeout(t); delete waiting[id]; d.error ? no(new Error(d.error)) : ok(d.value); };
      window.postMessage({ type: 'grug-ask', id: id, ask: what, value: value, win: !!win }, location.origin);
    });
  }
  window.addEventListener('message', function (e) {
    if (e.source !== window || !e.data) return;
    if (e.data.type === 'grug-answer' && waiting[e.data.id]) waiting[e.data.id](e.data);
    if (e.data.type === 'grug-change' && typeof e.data.what === 'string') tell(e.data.what);
  });

  /* ---------- without it: this browser's own ---------- */
  var db = null;
  function table(mode) {
    if (!db) db = new Promise(function (ok, no) { var r = indexedDB.open('grug-my-skins', 1); r.onupgradeneeded = function () { r.result.createObjectStore('skins', { keyPath: 'key' }); r.result.createObjectStore('about'); }; r.onsuccess = function () { ok(r.result); }; r.onerror = function () { db = null; no(r.error); }; });
    return db.then(function (d) { return function (name) { return d.transaction(name, mode || 'readonly').objectStore(name); }; });
  }
  var done = function (r) { return new Promise(function (ok, no) { r.onsuccess = function () { ok(r.result); }; r.onerror = function () { no(r.error); }; }); };
  var other = 'BroadcastChannel' in window ? new BroadcastChannel('grug-my-skins') : null;
  if (other) other.onmessage = function (e) { if (!has()) tell(String(e.data)); };
  var changed = function (what, v) { tell(what); if (other) other.postMessage(what); return v; };
  var hash = function (s) { var h = 5381; for (var i = 0; i < s.length; i++) h = (h * 33 ^ s.charCodeAt(i)) >>> 0; return h.toString(36); };
  var profile = function () { try { var p = JSON.parse(localStorage.getItem(KEY) || 'null'); return p && typeof p === 'object' ? p : {}; } catch (e) { return {}; } };
  var mine = {
    skins: function () { return table().then(function (t) { return done(t('skins').getAll()); }).then(function (l) { return l.sort(function (a, b) { return b.at - a.at; }); }); },
    keep: function (v) {
      var m = v.skin, key = 'skin:' + (m.user ? 'u' + m.ids[0] + '-' + hash(m.x8) : 'i' + m.ids.slice().sort().join('-')), o = { key: key, kind: m.kind, name: String(m.name || '').slice(0, 200), user: m.user || '', ids: m.ids.map(String), x8: m.x8, x16: m.x16, at: Date.now() };
      return table('readwrite').then(function (t) { return done(t('skins').put(o)); }).then(function () { return v.was && v.was !== key ? mine.remove(v.was) : 0; }).then(function () { return changed('skins', key); });
    },
    remove: function (key) { return table('readwrite').then(function (t) { var s = t('skins'); return done(s.get(key)).then(function (o) { return done(s.delete(key)).then(function () { return changed('skins', o); }); }); }); },
    restore: function (o) { return table('readwrite').then(function (t) { return done(t('skins').put(o)); }).then(function () { return changed('skins'); }); },
    today: function (v) {
      if (!v) return table().then(function (t) { return done(t('about').get('today')); }).then(function (o) { return o || null; });
      return table('readwrite').then(function (t) { return done(t('about').put(v, 'today')); }).then(function () { return changed('today', v); });
    },
    me: function () { var r = profile().roblox; return Promise.resolve(r && r.id ? r : null); },
    name: function (u) {
      if (!/^[A-Za-z0-9_]{3,20}$/.test(u)) return Promise.resolve({ error: 'name' });
      return fetch('/api/roblox', { method: 'POST', headers: { 'content-type': 'application/json', 'x-grug-portrait': '1' }, body: JSON.stringify(u), referrerPolicy: 'no-referrer' }).then(function (r) { return r.json(); }).then(function (d) {
        if (!d || !d.headshot) return { error: d && d.error === 'notfound' ? 'notfound' : 'roblox' };
        return small(d.headshot).then(function (pic) { var me = { id: u, name: u, display: u, head: pic, from: 'typed' }; put(me); return { me: me }; });
      }).catch(function () { return { error: 'roblox' }; });
    }
  };
  function put(me) { var p = profile(); if (me) p.roblox = me; else delete p.roblox; try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) {} window.dispatchEvent(new CustomEvent('grug:profile')); changed('me'); }
  function small(u) {   // the picture itself, 150 across, so showing it asks nobody
    return fetch(u).then(function (r) { return r.blob(); }).then(createImageBitmap).then(function (b) { var c = document.createElement('canvas'); c.width = c.height = 150; c.getContext('2d').drawImage(b, 0, 0, 150, 150); return c.toDataURL('image/webp', .9); });
  }
  var call = function (what, v) { return has() ? ask(what, v) : mine[what](v); };

  window.GrugExt = {
    get version() { return has(); },
    me: function (o) { return call('me', o); },
    character: function () {
      return this.me().then(function (m) {
        return m && fetch('/api/roblox?user=' + encodeURIComponent(m.id)).then(function (r) { return r.json(); }).then(function (d) { return d && !d.error ? d : null; });
      }).catch(function () { return null; });
    },
    skins: function () { return call('skins'); },
    keep: function (skin, was) { return call('keep', { skin: skin, was: was || '' }); },
    remove: function (key) { return call('remove', key); },
    restore: function (skin) { return call('restore', skin); },
    today: function (v) { return call('today', v); },
    name: function (u) { return call('name', u); },
    window: function (what, v) { return has() ? ask(what, v, true) : Promise.reject(new Error('no extension')); },
    reload: function () { return has() ? ask('reload') : Promise.reject(new Error('no extension')); },
    forget: function () { if (!has()) put(null); },
    on: function (f) { fs.push(f); return function () { fs = fs.filter(function (x) { return x !== f; }); }; }
  };
})();
