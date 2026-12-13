// GET /api/discord: how many are on Grug's Discord, for the converter's "Join community" button (December 2026).
// Discord's own invite endpoint gives an approximate online and member count for an invite, with no widget or bot needed.
// One answer is kept for five minutes in Cloudflare's cache, so a rush of visitors makes one request a few minutes, not
// one each. Nothing about the visitor is read, sent or kept. Discord sometimes refuses Cloudflare's servers: then this
// answers { online: null } and the page asks Discord itself (see the converter's 'Discord count').
const INVITE = '3ENePvNGJy';
const TTL = 300;

export async function onRequestGet(context) {
  const cache = caches.default, key = new Request('https://grugdigital.com/api/discord#v1');
  const hit = await cache.match(key);
  if (hit) return hit;
  let body = { online: null, members: null };
  try {
    const r = await fetch(`https://discord.com/api/v10/invites/${INVITE}?with_counts=true`, { headers: { 'User-Agent': 'DiscordBot (https://grugdigital.com, 1)' } });
    if (r.ok) { const d = await r.json(); body = { online: d.approximate_presence_count || null, members: d.approximate_member_count || null }; }
  } catch (e) {}
  const res = new Response(JSON.stringify(body), { headers: { 'Content-Type': 'application/json', 'Cache-Control': `public, max-age=${TTL}` } });
  if (body.online) context.waitUntil(cache.put(key, res.clone()));
  return res;
}
