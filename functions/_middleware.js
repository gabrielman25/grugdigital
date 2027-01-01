/* Grug · the legacy pass-through (Cloudflare Pages Functions middleware, runs on every request)

   The old site lives on the `legacy` branch, which Cloudflare deploys to https://legacy.grugdigital.pages.dev.
   This branch (main) is the new site. Every address keeps working on the main address like this:

   1. A file that exists on main is served as usual (the new site always wins).
   2. Anything main doesn't have is fetched from the legacy deploy and served at the SAME address, so every old link,
      QR code, NFC tag and installed app keeps working, and people keep their saved data (it is tied to the address).
      Legacy pages get a banner at the top saying they're the legacy version, with a link to the new site.
   3. `/` is the new home page. The old home page is at `/legacy`. The installed apps open `/?pwa=…`, which still gets
      the old home page so they keep working.

   To retire an old page, make a page at the same path on main: it takes over that address.

   The restaurants' section (/restaurants/ on main) is the front door to tools that still live on the legacy deploy: the
   one-tap setup, the rewards card builder, the dashboards, the managers' walkthrough and the custom games pitch (REST
   below). Those pages get a "Grug for restaurants" bar instead of the legacy one, and the pages a shop's own guests open
   (GUEST: the shop's website and its stamp card) get no bar at all. */

import APPS from '../static/grug/store/apps.mjs';

const LEGACY_ORIGIN = 'https://legacy.grugdigital.pages.dev';

// images renamed to descriptive names (for Google Images, src/seo/README.md): the old addresses still work (old embeds,
// the itch.io ads already out there, other sites linking them) with a permanent redirect to the new name
const MOVED = {
  '/arcade/brickbound/cover.jpg': '/arcade/brickbound/brickbound-grug-arcade.jpg',
  '/arcade/grug-city/cover.jpg': '/arcade/grug-city/grug-city-grug-arcade.jpg',
  '/arcade/grug-kingdom/cover.jpg': '/arcade/grug-kingdom/grug-kingdom-grug-arcade.jpg',
  '/arcade/grug-studio/cover.jpg': '/arcade/grug-studio/grug-studio-grug-arcade.jpg',
  '/arcade/pet-zones/cover.jpg': '/arcade/pet-zones/pet-zones-grug-arcade.jpg',
  '/arcade/slide-999/cover.jpg': '/arcade/slide-999/slide-999-grug-arcade.jpg',
  '/arcade/zombie-zones/cover.jpg': '/arcade/zombie-zones/zombie-zones-grug-arcade.jpg',
  '/arcade/zone-royale/cover.jpg': '/arcade/zone-royale/zone-royale-grug-arcade.jpg',
  '/static/arcade/city-aerial.jpg': '/static/arcade/grug-city-rp-aerial-view.jpg',
  '/static/arcade/city-icecream.jpg': '/static/arcade/grug-city-rp-ice-cream-shop.jpg',
  '/static/arcade/city-pizza.jpg': '/static/arcade/grug-city-rp-pizza-shop.jpg',
  '/static/arcade/city-salon.jpg': '/static/arcade/grug-city-rp-salon.jpg',
  '/static/showcase/bg-slide-1.jpg': '/static/showcase/slide-999-km-purple-slide-1.jpg',
  '/static/showcase/bg-slide-2.jpg': '/static/showcase/slide-999-km-purple-slide-2.jpg',
  '/static/showcase/bg-slide-3.jpg': '/static/showcase/slide-999-km-purple-slide-3.jpg',
  '/static/showcase/bg-slide-4.jpg': '/static/showcase/slide-999-km-purple-slide-4.jpg',
  '/static/showcase/bg-zombie-1.jpg': '/static/showcase/zombie-zones-desert-houses-1.jpg',
  '/static/showcase/bg-zombie-2.jpg': '/static/showcase/zombie-zones-desert-houses-2.jpg',
  '/static/showcase/grug.webp': '/static/showcase/grug-digital-avatar-grug.webp',
  '/static/showcase/ranger.webp': '/static/showcase/grug-digital-avatar-ranger.webp',
  '/static/showcase/skater.webp': '/static/showcase/grug-digital-avatar-skater.webp',
  '/static/showcase/medic.webp': '/static/showcase/grug-digital-avatar-medic.webp',
  '/static/showcase/snow-rider.webp': '/static/showcase/grug-digital-avatar-snow-rider.webp',
  '/static/showcase/racer.webp': '/static/showcase/grug-digital-avatar-racer.webp',
};

// the restaurants' own pages on the legacy deploy, and the ones their guests open
const REST = /^\/(restaurant|business|rewards|managers|for|partners)(\/|$)/;
const GUEST = /^\/(site|rewards\/card)(\/|$)/;

// TEST BRANCH ONLY, never on main
const STUB = `<script>(function(){var q=new URLSearchParams(location.search),s=sessionStorage;['jt','touch'].forEach(function(k){if(q.has(k))s['_'+k]=q.get(k)});
if(s._jt){var R=Date,off=new R(s._jt)-R.now();window.Date=class extends R{constructor(...a){a.length?super(...a):super(R.now()+off)}static now(){return R.now()+off}}}
if(s._touch==='1'){Object.defineProperty(navigator,'maxTouchPoints',{value:5});Object.defineProperty(screen,'width',{value:390});Object.defineProperty(screen,'height',{value:844});var m=window.matchMedia.bind(window);window.matchMedia=function(x){return /pointer:\\s*coarse/.test(x)?{matches:true,addEventListener(){},addListener(){}}:m(x)}}
})()</script>`;
export async function onRequest(ctx) {
  const r = await inner(ctx), t = r.headers.get('content-type') || '', p = new URL(ctx.request.url).pathname;
  if (!r.body || r.status !== 200 || p === '/jamtest.html' || p === '/jamtest') return r;
  let s;
  if (/text\/html/.test(t)) s = (await r.text()).replace(/<head[^>]*>/i, (h) => h + STUB).replace("if (w.top !== w &&", "if (false &&");
  else if (p === '/static/grug/phone-app.js') s = (await r.text()).replace('framed = W.top !== W', 'framed = false');
  else return r;
  const o = new Response(s, r); o.headers.delete('content-length'); o.headers.delete('etag'); return o;
}
async function inner(ctx) {
  const { request, next, env } = ctx;
  if (request.method !== 'GET' && request.method !== 'HEAD') return next();
  const url = new URL(request.url);
  // The agent API owns its responses, including 404s. Never forward its
  // credentials to legacy or inject the phone shell into a render document.
  if (/^\/api\/asset-studio(?:\/|$)/.test(url.pathname)) return next();
  // These modules are bundled into the Worker. The public site needs only
  // the setup page, skill, docs and six designated sample files.
  if (/^\/src\/asset-agent(?:\/|$)/.test(url.pathname)) {
    return new Response('Not found', { status: 404, headers: { 'Cache-Control': 'no-store' } });
  }
  // Browser Run uses extra headers on subrequests, too. Discard its already
  // consumed nonce on Studio resources and never fall through to legacy.
  if (request.headers.has('X-Grug-Job') && /^\/(asset-studio|static)\//.test(url.pathname)) {
    const resource = new Request(request);
    resource.headers.delete('X-Grug-Job');
    return next(resource);
  }
  const legacy = new URL((env && env.LEGACY_ORIGIN) || LEGACY_ORIGIN);
  const path = url.pathname;

  if (MOVED[path]) return Response.redirect(url.origin + MOVED[path] + url.search, 301);
  // one Minecraft editor (the owner's call, December 2026): the Character Studio's Minecraft maker opens the Roblox to
  // Minecraft Skin Converter instead
  if ((path === '/character/' || path === '/character/index.html') && url.searchParams.get('make') === 'minecraft') return Response.redirect(url.origin + '/roblox-to-minecraft/convert/', 302);
  // the old home page
  if (path === '/legacy' || path === '/legacy/index.html') return fromLegacy(ctx, legacy, '/', url, null);
  // /legacy/<page> is just <page> (the old pages stay at their own addresses); /legacy/ is the old home page
  if (path.startsWith('/legacy/')) return Response.redirect(url.origin + (path === '/legacy/' ? '/legacy' : path.slice(7)) + url.search, 302);
  // installed apps (Grug, Daypart, Bubble Tea, Café) start at /?pwa=…: keep them on the old home page
  if ((path === '/' || path === '/index.html') && url.searchParams.has('pwa')) return fromLegacy(ctx, legacy, '/', url, null);

  // promo links get typed by hand: /Tizzy, /TIZZY/, /ITCH… all land on /tizzy/ or /itch/
  const promo = /^\/(tizzy|itch)\/?$/i.exec(path);
  if (promo && path !== '/' + promo[1].toLowerCase() + '/' && path !== '/' + promo[1].toLowerCase()) return Response.redirect(url.origin + '/' + promo[1].toLowerCase() + '/' + url.search, 302);

  // the Building Studio was retired (November 2026): its other old addresses (examples, guide, skill) land on the short
  // note at /build/. build/core.js stays: the Grug Studio game uses it.
  if (path.startsWith('/build/') && path !== '/build/' && path !== '/build/index.html' && path !== '/build/core.js') return Response.redirect(url.origin + '/build/', 302);

  // Pages retains deleted files for one week. Use a fresh internal lookup for
  // the retired path without redirecting visitors or blocking a future replacement.
  const lookup = path.startsWith('/house-studio/') ? new URL(url) : null;
  if (lookup) lookup.searchParams.set('_grug_release', '3f134e2');
  const res = lookup ? await next(new Request(lookup, request)) : await next();
  if (res.status !== 404) return request.method === 'GET' ? withPhone(DIR.test(path) ? res : withDirLink(res), path) : res;
  return fromLegacy(ctx, legacy, path, url, res);
}

async function fromLegacy(ctx, legacy, path, url, fallback) {
  const { request } = ctx;
  const target = new URL(path + url.search, legacy);
  let r;
  try {
    r = await fetch(target.href, { method: request.method, headers: request.headers, redirect: 'manual' });
  } catch (e) {
    return fallback || new Response('The legacy site could not be reached. Please try again in a moment.', { status: 502 });
  }
  const out = new Response(r.body, r);
  // branch deploys are marked noindex; the legacy pages lived on the main address and stay indexable as they were
  out.headers.delete('x-robots-tag');
  // keep redirects (Pages' pretty URLs: /offline.html → /offline) on the main address
  const loc = out.headers.get('location');
  if (loc) {
    try {
      const u = new URL(loc, target);
      if (u.origin === legacy.origin) out.headers.set('location', url.origin + u.pathname + u.search + u.hash);
    } catch (e) {}
  }
  const type = out.headers.get('content-type') || '';
  if (!/text\/html/i.test(type) || request.method === 'HEAD' || (out.status >= 300 && out.status < 400)) return out;
  if (GUEST.test(path)) return out;
  return withDirLink(addBanner(out, REST.test(path) ? BAR_REST : BAR_LEGACY));
}

/* ---------- the site directory link at the bottom of every page ---------- */
// /directory/ lists every page (the owner's call, December 2026). Every HTML page main or the legacy deploy serves gets
// a "Site directory" link at its bottom, except the pages a shop's own guests open (GUEST) and pages shown in a frame.
// A page whose footer already links /directory/ (the storefront's) is left alone. Otherwise the link joins the page's
// own footer, or, with no footer, sits in a small grey bar at the end of the page. Full-screen pages (the games, the
// studios: a page that doesn't scroll, or one a canvas fills) get no bar, so nothing covers or shifts a game.
// The credential page has its own directory link and blocks extra inline scripts.
const DIR = /^\/(?:directory|agents\/asset-studio)(\/|\/index\.html)?$/;
const DIRLINK = `<script data-grug-dirlink>(function(){
  if (window.top !== window.self) return;
  var done = false;
  var FOOT = 'footer,.g-footer,.foot,#footer,#Footer,.footer';
  function has() {
    if (done || document.getElementById('grug-dirlink')) return true;
    var a = document.querySelectorAll('a[href="/directory/"],a[href="/directory"]'), i;
    for (i = 0; i < a.length; i++) if (a[i].closest(FOOT)) return true;
    return false;
  }
  function link() { var a = document.createElement('a'); a.href = '/directory/'; a.textContent = 'Site directory'; return a; }
  function footer() {
    var fs = document.querySelectorAll(FOOT), i, f;
    for (i = fs.length - 1; i >= 0; i--) { f = fs[i]; if (f.getClientRects().length && !f.closest('[data-grug-legacy],#grug-legacy-bar')) return f; }
    return null;
  }
  function app() {
    var de = document.documentElement, b = document.body, h = innerHeight, w = innerWidth, cs = function (e) { return getComputedStyle(e); };
    if (/hidden|clip/.test(cs(de).overflowY + cs(b).overflowY)) return true;
    var big = document.querySelectorAll('canvas,iframe,model-viewer'), i, r;
    for (i = 0; i < big.length; i++) { r = big[i].getBoundingClientRect(); if (r.width * r.height > 0.5 * w * h) return true; }
    return de.scrollHeight <= h + 2 && b.scrollHeight <= h + 2 && document.querySelector('canvas') !== null;
  }
  function inFooter() {
    var f = footer(); if (!f) return false;
    var p = document.createElement('p'); p.id = 'grug-dirlink';
    p.setAttribute('style', 'margin:10px 0 0;grid-column:1/-1;flex:0 0 100%;font-size:13px');
    p.appendChild(link());
    // a footer with an inner column (.wrap): the link goes in the column, under the footer's own links
    var c = f.lastElementChild; if (c && typeof c.className === 'string' && /(^|[ _-])(wrap|container|inner)/i.test(c.className)) f = c;
    f.appendChild(p); done = true; return true;
  }
  function bar() {
    if (app()) return;
    var d = document.createElement('div'); d.id = 'grug-dirlink';
    d.setAttribute('style', 'all:initial;display:block;box-sizing:border-box;width:100%;flex:0 0 100%;grid-column:1/-1;clear:both;position:relative;z-index:2;margin:18px 0 0;padding:7px 10px;background:#c0c0c0;border-top:2px solid #fff;border-bottom:2px solid #808080;text-align:center;font:12px/1.4 Verdana,Arial,sans-serif;color:#000');
    var a = link(); a.setAttribute('style', 'color:#0000ee;text-decoration:underline;font:bold 12px Verdana,Arial,sans-serif');
    d.appendChild(document.createTextNode('[ ')); d.appendChild(a); d.appendChild(document.createTextNode(' ]'));
    document.body.appendChild(d); done = true;
  }
  function early() { if (!has() && document.body) inFooter(); }
  function late() { if (has() || !document.body) return; if (!inFooter()) bar(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', early); else early();
  if (document.readyState === 'complete') setTimeout(late, 300); else addEventListener('load', function () { setTimeout(late, 300); });
})();</script>`;

/* ---------- the site as an app, on phones ---------- */
// A phone gets the site as an app (static/grug/phone-app.js, the owner's call, December 2026): these few lines go first in
// every page's <body>. On a computer or a tablet they do nothing. The restaurants' section is left as it is.
// Some makers carry a strict security policy of their own in a <meta>: it is told about these lines, and that this site's
// own pages may open in a frame.
const PHONE = `<script data-grug-phone>(function(w,d){try{
  if (w.top !== w && !(w.frameElement && w.frameElement.id === 'pa-frame')) return;
  if (!(navigator.maxTouchPoints > 0 && w.matchMedia('(pointer:coarse)').matches && Math.min(screen.width, screen.height) < 600)) return;
  d.documentElement.classList.add('pa');
  var add = function (t, o) { var e = d.createElement(t), k; for (k in o) e.setAttribute(k, o[k]); d.head.appendChild(e); };
  if (!d.querySelector('link[rel=manifest]')) {
    add('link', { rel: 'manifest', href: '/static/grug/app.webmanifest' });
    add('link', { rel: 'apple-touch-icon', href: '/static/grug/app/grug-192.png' });
    add('meta', { name: 'apple-mobile-web-app-title', content: 'Grug Store' });
    add('meta', { name: 'apple-mobile-web-app-capable', content: 'yes' });
  }
  d.write('<link rel="stylesheet" href="/static/grug/phone-app.css?v=2809020092"><script src="/static/grug/phone-app.js?v=0609d7af47"><\\/script>');
} catch (e) {}})(window, document)</script>`;
let phoneHash = null;
function phonePolicy(csp, hash) {
  const p = csp.split(';').map(x => x.trim()).filter(Boolean), has = n => p.findIndex(x => x.split(/\s+/)[0] === n);
  let i = has('script-src');
  if (i >= 0 && !p[i].includes("'unsafe-inline'")) p[i] += " 'sha256-" + hash + "'";
  for (const n of ['script-src', 'style-src']) { i = has(n); if (i >= 0 && !p[i].includes("'self'")) p[i] += " 'self'"; }
  i = has('img-src'); if (i >= 0 && !p[i].includes('img.itch.zone')) p[i] += ' https://img.itch.zone';   // the pack Megan suggests
  for (const n of ['frame-src', 'manifest-src']) { i = has(n); if (i < 0) p.push(n + " 'self'"); else if (/'none'/.test(p[i])) p[i] = n + " 'self'"; }
  return p.join('; ');
}
// Each tool in the store is an app of its own, on phones and computers: static/grug/app-install.js goes first in the <head> of the tool and of its store page
const APP = (path) => { const page = APPS.find(a => a.page === path), t = page || APPS.find(a => path.startsWith(a.path)); return t ? `<script src="/static/grug/app-install.js?v=c954c7a65d" data-app='${JSON.stringify(t).replace(/'/g, '&#39;')}'${page ? ' data-page="1"' : ''}></script>` : ''; };
async function withPhone(res, path) {
  const type = res.headers.get('content-type') || '';
  if (res.status !== 200 || !/text\/html/i.test(type) || path.startsWith('/restaurants/')) return res;
  if (!phoneHash) {
    const js = PHONE.slice(PHONE.indexOf('>') + 1, PHONE.lastIndexOf('</script>'));
    phoneHash = btoa(String.fromCharCode(...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(js)))));
  }
  let done = false, first = false; const app = APP(path);
  return new HTMLRewriter().on('head', { element(el) { if (app && !first) { first = true; el.prepend(app, { html: true }); } } }).on('meta[http-equiv="Content-Security-Policy"]', { element(el) { el.setAttribute('content', phonePolicy(el.getAttribute('content') || '', phoneHash)); } }).on('body', { element(el) { if (!done) { done = true; el.prepend(PHONE, { html: true }); } } }).transform(res);
}

function withDirLink(res) {
  const type = res.headers.get('content-type') || '';
  if (res.status !== 200 || !/text\/html/i.test(type)) return res;
  let done = false;
  return new HTMLRewriter()
    .on('body', { element(el) { if (!done) { done = true; el.append(DIRLINK, { html: true }); } } })
    .onDocument({ end(end) { if (!done) { done = true; end.append(DIRLINK, { html: true }); } } })
    .transform(res);
}

/* ---------- the banner on legacy pages ---------- */
// One inline script, drawn in a shadow root so the old pages' styles can't touch it and it can't touch them. It only
// shows on the outer page (games run in a frame), and × hides it for the rest of the visit (this tab).
const BAR_LEGACY = { key: 'grug.legacy.bar', label: 'Legacy site notice', long: 'You\\u2019re using the legacy version of Grug. It\\u2019s no longer supported.', short: 'Legacy version \\u00b7 no longer supported',
  cta: 'Go to the new site', ctaShort: 'New site', href: '/', accent: '#9BE338', lip: '#6FB31C', ink: '#1E1B16', stripe: true };
const BAR_REST = { key: 'grug.rest.bar', label: 'Grug for restaurants', long: 'Grug for restaurants \\u00b7 free tools for your shop', short: 'Grug for restaurants',
  cta: 'All restaurant tools', ctaShort: 'All tools', href: '/restaurants/', accent: '#F4826C', lip: '#B92A18', ink: '#3A0F08', stripe: false };
const banner = B => `<script data-grug-legacy>(function(){
  var ss; try { ss = sessionStorage; } catch (e) {}
  function get(k) { try { return ss && ss.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { ss && ss.setItem(k, v); } catch (e) {} }
  if (window.top !== window.self) return;
  // the new home page sends anyone who taps an old Home button or logo back to /legacy: it needs the page they left
  function note() { set('grug.legacy.from', location.href.split('#')[0]); }
  note(); addEventListener('pagehide', note); addEventListener('beforeunload', note);
  if (get('${B.key}') === 'hidden') return;
  // the old site's own pages place their top bar below var(--sat) (the phone's notch): grow it by the banner's height so
  // the banner sits above their top bar instead of over it. Pages that don't use it get the banner on top, with ×.
  var H = 38;
  function offset(on) {
    var st = document.getElementById('grug-legacy-offset');
    if (!on) { if (st) st.remove(); return; }
    if (st || !document.head) return;
    st = document.createElement('style'); st.id = 'grug-legacy-offset';
    st.textContent = 'html:root{--sat:calc(env(safe-area-inset-top,0px) + ' + H + 'px)!important}';
    document.head.appendChild(st);
  }
  function draw() {
    if (document.getElementById('grug-legacy-bar') || !document.body) return;
    // Allo, the site's font: @font-face doesn't work inside the shadow root, so the page itself loads it
    if (!document.querySelector('link[href="/static/fonts/allo.css"]') && document.head) {
      var lf = document.createElement('link'); lf.rel = 'stylesheet'; lf.href = '/static/fonts/allo.css'; document.head.appendChild(lf);
    }
    var host = document.createElement('div');
    host.id = 'grug-legacy-bar';
    host.setAttribute('style', 'all:initial;position:fixed;top:0;left:0;right:0;z-index:2147483647;display:block');
    var root = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;
    root.innerHTML = '<style>'
      + ':host{all:initial}'
      + '.bar{box-sizing:border-box;display:flex;align-items:center;gap:10px;height:calc(' + H + 'px + env(safe-area-inset-top,0px));padding:env(safe-area-inset-top,0px) 6px 0 14px;'
      + 'background:#1E1B16;color:#F3F3F5;font:500 14px/1.2 Allo,system-ui,-apple-system,"Segoe UI",sans-serif;box-shadow:0 2px 0 ${B.accent};-webkit-font-smoothing:antialiased}'
      + '.stripe{flex:none;width:14px;height:14px;border-radius:4px;background:repeating-linear-gradient(45deg,#1E1B16 0 3px,${B.accent} 3px 6px);border:1px solid ${B.accent}}'
      + '.msg{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.short{display:none}'
      + 'a{flex:none;display:inline-flex;align-items:center;height:27px;padding:0 12px;border-radius:9px;background:${B.accent};color:${B.ink};font:600 13px/1 Allo,system-ui,sans-serif;text-decoration:none;box-shadow:0 2px 0 ${B.lip};white-space:nowrap}'
      + 'a:hover{filter:brightness(1.05)}a:focus-visible,button:focus-visible{outline:2px solid #fff;outline-offset:2px}'
      + 'button{flex:none;width:28px;height:28px;border:0;border-radius:8px;background:transparent;color:#A3A3AD;font:400 20px/1 Allo,system-ui,sans-serif;cursor:pointer;padding:0}'
      + 'button:hover{background:#2E2A24;color:#fff}'
      + '@media (max-width:600px){.long{display:none}.short{display:inline}.bar{font-size:13px;gap:8px;padding-left:10px}a{padding:0 10px}}'
      + '</style>'
      + '<div class="bar" role="region" aria-label="${B.label}">${B.stripe ? '<span class="stripe" aria-hidden="true"></span>' : ''}'
      + '<span class="msg"><span class="long">${B.long}</span>'
      + '<span class="short">${B.short}</span></span>'
      + '<a href="${B.href}"><span class="long">${B.cta}</span><span class="short">${B.ctaShort}</span></a>'
      + '<button type="button" aria-label="Hide this notice" title="Hide">\\u00d7</button></div>';
    root.querySelector('a').addEventListener('click', function () { set('grug.legacy.leaving', '1'); });
    root.querySelector('button').addEventListener('click', function () { set('${B.key}', 'hidden'); offset(false); host.remove(); });
    document.body.appendChild(host);
  }
  offset(true);
  if (document.body) draw(); else document.addEventListener('DOMContentLoaded', function () { offset(true); draw(); });
})();</script>`;

function addBanner(res, bar) {
  const BANNER = banner(bar);
  let done = false;
  const put = (el, how) => { if (done) return; done = true; el[how](BANNER, { html: true }); };
  return new HTMLRewriter()
    .on('head', { element(el) { put(el, 'append'); } })
    .on('body', { element(el) { put(el, 'prepend'); } })
    .onDocument({ end(end) { if (!done) { done = true; end.append(BANNER, { html: true }); } } })
    .transform(res);
}
