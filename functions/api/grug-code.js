/* POST /api/grug-code { code: "1234" } · is this a Grug Code from the Roblox game, and what does the wheel stop on?
     → { ok: true, slice, day }        slice: which of WHEEL (static/grug-code/settings.js); day: the day it was used (UTC), which the page keeps
     → { ok: false, why: 'wrong' | 'slow' | 'off' }
   GET · on a test link with no key set: { test: true, code }, so the step can be tried before there is a game. 404 everywhere else.

   The key is the Cloudflare secret GRUG_CODE_KEY, the same one as in the game's server script. Without it, test links use the public
   placeholder and grugdigital.com takes no codes at all.

   Four digits are quick to guess, so wrong codes are counted: TRIES in ten minutes from one address. The count is a number in Cloudflare's own
   cache under a scrambled name that changes every ten minutes; the address itself is never written anywhere, and nothing is kept about the
   visitor. The cache is per Cloudflare data centre, so this slows guessing down; a rate limiting rule in Cloudflare can stand in front of it. */
import { TEST_KEY, WINDOW, check, codeFor, hmac, slice, windowOf } from '../../src/grug-code/formula.js';
import S from '../../static/grug-code/settings.js';

const SLOT = 600, near = new Map();   // near: the same count in this copy of the function, for when the cache is a moment behind
const say = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
const live = url => /(^|\.)grugdigital\.com$/.test(new URL(url).hostname);
const keyOf = (env, url) => (env && env.GRUG_CODE_KEY) || (live(url) ? '' : TEST_KEY);

async function counter(key, request) {
  let ip = request.headers.get('cf-connecting-ip') || 'none';
  if (ip.includes(':')) ip = ip.split(':').slice(0, 4).join(':');   // one home has a whole IPv6 block
  const slot = Math.floor(Date.now() / 1000 / SLOT), id = (await hmac(key, `tries:${slot}:${ip}`)).slice(0, 32);
  const cache = typeof caches !== 'undefined' ? caches.default : null, at = `https://grugdigital.com/__cache/grug-code/${id}`;
  let n = near.get(id) || 0;
  try { const r = cache && await cache.match(at); if (r) n = Math.max(n, +await r.text() || 0); } catch (e) {}
  return { n, async add() {
    if (near.size > 5000) near.clear(); near.set(id, ++n);
    try { if (cache) await cache.put(at, new Response(String(n), { headers: { 'cache-control': `max-age=${SLOT}` } })); } catch (e) {} } };
}

export async function onRequest({ request, env }) {
  const key = keyOf(env, request.url);
  if (request.method === 'GET') return key === TEST_KEY && !live(request.url) ? say({ test: true, code: await codeFor(key, windowOf(Date.now())), changes: (windowOf(Date.now()) + 1) * WINDOW }) : say({}, 404);
  if (request.method !== 'POST') return say({}, 405);
  if (!key) return say({ ok: false, why: 'off' });
  let code = ''; try { code = String((await request.json()).code || ''); } catch (e) {}
  const tries = await counter(key, request);
  if (tries.n >= S.TRIES) return say({ ok: false, why: 'slow' });
  if (!await check(key, code, Date.now())) { await tries.add(); return say({ ok: false, why: 'wrong' }); }
  return say({ ok: true, slice: slice(S.WHEEL), day: new Date().toISOString().slice(0, 10) });
}
