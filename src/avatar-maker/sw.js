/* Grug Avatar Maker: the service worker (written to avatar-maker/sw.js by src/avatar-maker/build.py; don't edit there).

   The whole app works offline, and keeps itself up to date while there is a connection:
   - offline.json (src/avatar-maker/offline.py) lists every file the app uses, the editor's engines, the Sketch overlay
     and all 47 characters of General 1 included, each with its size and a hash, and a version made of those hashes.
   - Whenever the installed app is opened (and every 30 minutes while it is open) it asks this to check offline.json
     (a demo in a browser tab never asks, so it never downloads the lot). A new version is
     downloaded in the background into a cache of its own, reusing files whose hash hasn't changed, and only when every
     file is in does it become the app's version. Until then the old one keeps working, so the app is never half new.
   - Pages hear about it (postMessage 'am-offline'): progress while downloading, then ready, so the app can say
     "Ready offline" and show a bar meanwhile. shell.js draws that.
   - Listed files are answered from the saved version first (fast, and the same with or without a connection); anything
     else goes to the network and is kept as a spare copy for when there's no connection. */
// v2: the first version kept the host's redirect (Cloudflare serves app.html at /app) as the saved page, and Chrome
// won't open an app page from a saved redirect ("site can't be reached"): every cache name changed so those go.
const META = 'am-meta-2', RUNTIME = 'am-runtime-2', PREFIX = 'am-v2-';
// A page the host redirected (app.html -> app) is kept as a plain response: Chrome refuses a redirected response for a
// page load. Its body and headers are copied; only the "redirected" mark goes.
const clean = async r => (r && r.redirected) ? new Response(await r.blob(), { status: r.status, statusText: r.statusText, headers: r.headers }) : r;
const SCOPE = new URL('./', self.location).pathname;   // /avatar-maker/
const LIST = SCOPE + 'offline.json';
let current = null;          // { version, files: { path: hash }, at, cache }
let job = null;              // the download under way
let state = { type: 'idle' };

const metaGet = async () => { try { const r = await (await caches.open(META)).match('/__am_current'); return r ? r.json() : null; } catch (e) { return null; } };
const metaPut = async v => (await caches.open(META)).put('/__am_current', new Response(JSON.stringify(v), { headers: { 'content-type': 'application/json' } }));
const ready = (async () => { current = await metaGet(); })();

// Compare offline.py's short revision checksums before activating any new engines and models.
// The edge host can inject tags or rewrite links on HTML pages.
async function usable(response, file) {
  if (!response?.ok || response.status !== 200) return false;
  const html = file.u.endsWith('/') || /\.html?$/.test(file.u);
  const page = (response.headers.get('content-type') || '').includes('text/html');
  if (html) {
    if (!page) return false;
    if (!file.page) return true; // earlier offline.json versions
    const body = await response.clone().text();
    return body.includes('am-page-' + file.page) && body.includes('</html>');
  }
  if (page) return false;
  const bytes = await response.clone().arrayBuffer();
  if (bytes.byteLength !== file.s) return false;
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-1', bytes));
  return Array.from(digest.subarray(0, 6), x => x.toString(16).padStart(2, '0')).join('') === file.h;
}

async function tell(msg) {
  state = msg;
  for (const c of await self.clients.matchAll({ type: 'window' })) {
    if (new URL(c.url).pathname.startsWith(SCOPE)) c.postMessage(Object.assign({ kind: 'am-offline' }, msg));
  }
}
const status = () => current ? { type: 'ready', version: current.version, at: current.at, bytes: current.bytes, checked: current.checked } : { type: 'none' };

async function check(force) {
  await ready;
  if (job) return job;
  job = (async () => {
    let list;
    try { const r = await fetch(LIST, { cache: 'no-store' }); if (!r.ok) throw new Error(r.status); list = await r.json(); }
    catch (e) { await tell(Object.assign(status(), { offline: true })); return; }   // no connection: stay as we are
    if (current && current.version === list.version && !force) { current.checked = Date.now(); await metaPut(current); await tell(Object.assign(status(), { checked: current.checked })); return; }
    const files = list.files;
    if (!/^[a-f0-9]{12}$/.test(list.version) || !Array.isArray(files) || !files.length
        || !files.every(f => f.u.startsWith('/') && new URL(f.u, location.href).origin === location.origin
          && Number.isSafeInteger(f.s) && f.s >= 0 && /^[a-f0-9]{12}$/.test(f.h))
        || !files.some(f => f.u === SCOPE + 'app.html') || !files.some(f => f.u === SCOPE + 'characters.html')) {
      throw Error('Incomplete Avatar Maker manifest');
    }
    const name = PREFIX + list.version, cache = await caches.open(name), old = current ? await caches.open(current.cache) : null;
    const total = files.reduce((n, f) => n + f.s, 0);
    let done = 0, count = 0, failed = 0, lastTell = 0;
    const step = async f => {
      const key = new Request(f.u);
      const staged = await cache.match(key);
      if (staged && await usable(staged, f)) { done += f.s; count++; return; }
      if (old && current.files[f.u] === f.h) {
        const hit = await old.match(key);
        if (hit && await usable(hit, f)) { await cache.put(key, hit); done += f.s; count++; return; }
      }
      for (let tries = 0; tries < 3; tries++) {
        try {
          const r = await fetch(f.u, { cache: 'no-cache', signal: AbortSignal.timeout(45000) });
          if (await usable(r, f)) { await cache.put(key, await clean(r)); done += f.s; count++; return; }
        }
        catch (e) {}
        await new Promise(r => setTimeout(r, 800 * (tries + 1)));
      }
      failed++;
    };
    await tell({ type: 'progress', done, total, count, files: files.length, version: list.version, updating: !!current });
    let i = 0;
    const worker = async () => { while (i < files.length) { const f = files[i++]; await step(f);
      const now = Date.now(); if (now - lastTell > 250) { lastTell = now; await tell({ type: 'progress', done, total, count, files: files.length, version: list.version, updating: !!current }); } } };
    await Promise.all([worker(), worker(), worker(), worker()]);
    if (failed) { await tell(Object.assign(status(), { type: current ? 'ready' : 'none', incomplete: true, done, total })); return; }   // try again next time: the old version stays
    const prev = current;
    const next = { version: list.version, cache: name, at: Date.now(), checked: Date.now(), bytes: total, files: Object.fromEntries(files.map(f => [f.u, f.h])) };
    await metaPut(next);
    current = next;
    for (const k of await caches.keys()) if (k.startsWith(PREFIX) && k !== name) await caches.delete(k);
    const spare = await caches.open(RUNTIME);
    for (const req of await spare.keys()) if (current.files[new URL(req.url).pathname]) await spare.delete(req);
    await tell({ type: 'ready', version: current.version, at: current.at, bytes: total, updated: !!prev });
  })().catch(async e => {
    console.warn('Avatar Maker will retry its offline update', e);
    await tell(Object.assign(status(), { incomplete: true }));
  }).finally(() => { job = null; });
  return job;
}

// the app's own pages and shell, kept at once, so the app opens with no connection even before the full download
self.addEventListener('install', e => e.waitUntil((async () => {
  try {
    await ready;
    if (!current) {
      const rt = await caches.open(RUNTIME);
      const shell = ['characters.html', 'app.html', 'shell.js', 'shell.css', 'pwa-guard.js', 'manifest.webmanifest'];
      await Promise.all(shell.map(f => fetch(SCOPE + f, { cache: 'no-cache' })
        .then(async r => r.ok && rt.put(SCOPE + f, await clean(r))).catch(() => {})));
    }
  } catch (e) {}
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  // Cache storage belongs to the whole origin. Other Grug apps keep their own downloads.
  await ready;
  await self.clients.claim();   // the download starts when the installed app asks (shell.js), not for a demo in a browser tab
})()));
self.addEventListener('message', e => {
  const m = e.data || {};
  if (m.kind !== 'am-offline') return;
  if (m.ask === 'status') e.waitUntil(ready.then(() => e.source && e.source.postMessage(Object.assign({ kind: 'am-offline' }, job && state.type === 'progress' ? state : status()))));
  if (m.ask === 'check') e.waitUntil(check(!!m.force));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (url.pathname === LIST) return;   // always the network
  e.respondWith((async () => {
    await ready;
    // the host serves app.html at /app and index.html at the folder: any of those finds the saved copy
    const p = url.pathname, F = current ? current.files : {};
    const key = F[p] ? p : F[p + '.html'] ? p + '.html' : (p.endsWith('/') && F[p + 'index.html']) ? p + 'index.html' : p;
    if (current && current.files[key]) {   // part of the app: the saved version
      const hit = await (await caches.open(current.cache)).match(key);
      if (hit) return clean(hit);
    }
    try {
      const r = await fetch(req);
      if (r.ok && r.status === 200 && r.type === 'basic' && (p.startsWith(SCOPE) || p === '/api/itch-assets')) {
        (await caches.open(RUNTIME)).put(req, await clean(r.clone())).catch(() => {});
      }
      return r;
    } catch (err) {
      const spare = await (await caches.open(RUNTIME)).match(req, { ignoreSearch: true });
      if (spare) return clean(spare);
      if (req.mode === 'navigate' && current) { const start = await (await caches.open(current.cache)).match(SCOPE + 'characters.html'); if (start) return clean(start); }
      throw err;
    }
  })());
});
