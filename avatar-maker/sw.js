// Network-first: always try for the latest version, fall back to the saved copy offline.
const CACHE = 'grug-avatar-maker-8fa706e499';
const CORE = [
  "./",
  "app.html",
  "characters.html",
  "index.html",
  "manifest.webmanifest",
  "pwa-assets/grug.css",
  "pwa-guard.js",
  "shell.css",
  "shell.js",
  "icons/apple-touch-icon.png",
  "icons/file-512.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/maskable-512.png",
  "pwa-assets/fonts/Fredoka.woff2",
  "pwa-assets/fonts/SchibstedGrotesk.woff2",
  "pwa-assets/logos/lockup-ink.svg",
  "pwa-assets/patterns/diamond.png"
];
const START = 'app.html';

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => Promise.all(CORE.map((u) => c.add(u).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;

  e.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
        }
        return res;
      })
      .catch(() =>
        caches.match(req, { ignoreSearch: true }).then((hit) =>
          hit || (req.mode === 'navigate' ? caches.match(START) : undefined)
        )
      )
  );
});
