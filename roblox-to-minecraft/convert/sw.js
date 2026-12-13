/* The Skin Converter as an installed app (December 13, 2026, the owner's call). Scoped to /roblox-to-minecraft/convert/
   only: the site's root /sw.js belongs to the old installed apps and must stay as it is (CLAUDE.md).
   Everything goes to the network first, so a new deploy shows at once; only when there's no connection does a page
   load get a small "you're offline" page instead. Nothing is cached, and nothing about the visitor is kept. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
const OFFLINE = '<!DOCTYPE html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Skin Converter</title>'
  + '<body style="margin:0;height:100vh;display:grid;place-items:center;background:#15161a;color:#fff;font:700 20px system-ui,sans-serif;text-align:center">'
  + '<div>No connection<br><button onclick="location.reload()" style="margin-top:18px;padding:12px 26px;border:0;border-radius:999px;background:#9be338;font:800 18px system-ui">Try again</button></div>';
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;   // everything else: the browser as usual
  e.respondWith(fetch(e.request).catch(() => new Response(OFFLINE, { headers: { 'content-type': 'text/html; charset=utf-8' } })));
});
