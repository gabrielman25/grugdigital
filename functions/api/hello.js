/* POST /api/hello · the Roblox to Minecraft Skin Converter's visit line, in the staff's Discord channel (the owner's call,
   December 2026: light analytics, so he can see who comes and what for).

   Body (JSON), either
   - { visit: { part, users, plays, why, device, from, pick, conv, dl, res, tpl, game, joins, shop, bodies, follow, min } }: one
     visit, sent by the converter when the page is put away (part 2, 3… when they came back and did more). Every value is
     checked against a fixed list or clamped to a small number, and the line is built only from this file's own words.
     The one exception is `users` (the owner's call, December 14, 2026, for testing): the Roblox usernames they looked
     up, each kept only if it has a Roblox username's shape (3 to 20 letters, digits or _), at most five, shown in code
     marks. SEND_USERNAMES turns them off. No name, no address, no id. Answers they didn't give say so.
   - { plays: 'roblox' | 'minecraft' | 'both' }: the older message (the itch.io page's answer alone), still accepted.

   The webhook address is the Cloudflare Pages secret DISCORD_WEBHOOK (Settings → Variables and Secrets) when it is set,
   otherwise WEBHOOK below (in this public repo, the owner's call); it is never on a page. Anyone holding the address
   could post to the channel or delete the webhook, and anyone can post to this endpoint; the owner accepts both (spam in
   the channel does no harm). With no secret set this answers
   204 and sends nothing. Nothing is kept here, and mentions are switched off. Discord's rate limit drops the extra lines
   on a busy minute. */

// The owner's call (December 14, 2026): the webhook is written here, in the public repo, because the Cloudflare secret
// wasn't set and he accepts the risk (spam in a public channel; someone could also delete the webhook, which would stop
// the lines: then make a new one and put it here). DISCORD_WEBHOOK, if it is ever set in Cloudflare, comes first.
const WEBHOOK = 'https://discord.com/api/webhooks/1581713891434700923/0hbQ4mOveECVk_V-d1HDsisd4_9C3SMCTD-2mA0RztGHHVgVxP6k-N9ZyXDj25KaDQSQ';
const SEND_USERNAMES = true;   // false: the line leaves the usernames out
const PLAYS = { roblox: 'Roblox player', minecraft: 'Minecraft player', both: 'Plays both' };
const WHY = { skin: 'wants a skin', dress: 'wants to dress up', play: 'wants to play', look: 'looking around' };
const FROM = { itch: 'itch.io', youtube: 'YouTube', google: 'Google', bing: 'Bing', discord: 'Discord', roblox: 'Roblox', tiktok: 'TikTok', reddit: 'Reddit', grug: 'grugdigital.com', app: 'the app', direct: 'direct', other: 'another site' };
const PICK = { username: 'typed a username', example: 'picked an example' };
const BODY = { mc: 'Minecraft', avatar: 'Blocky', kenney: 'Kenney' };
const FOLLOW = { discord: 'Discord', roblox: 'Roblox group', youtube: 'YouTube', tools: 'More Tools' };
const num = (v, max) => Math.max(0, Math.min(max, Math.floor(+v || 0)));
const list = (a, map) => (Array.isArray(a) ? a : []).filter(k => Object.hasOwn(map, k)).slice(0, 6).map(k => map[k]);
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
const done = (status = 204) => new Response(null, { status, headers: { 'cache-control': 'no-store' } });

function visitLine(v) {
  const bits = [];
  bits.push(`**${PLAYS[v.plays] || 'Plays: didn’t say'}**`);
  bits.push(WHY[v.why] || 'reason: didn’t say');
  bits.push(v.device === 'phone' ? 'phone' : 'desktop');
  bits.push('from ' + (FROM[v.from] || FROM.other));
  bits.push(PICK[v.pick] || 'picked nobody');
  const users = SEND_USERNAMES ? (Array.isArray(v.users) ? v.users : []).filter(u => typeof u === 'string' && /^[A-Za-z0-9_]{3,20}$/.test(u)).slice(0, 5) : [];
  if (users.length) bits.push('looked up ' + users.map(u => '`' + u + '`').join(', '));
  const conv = num(v.conv, 99); if (conv) bits.push(plural(conv, 'more username', 'more usernames'));
  const bodies = list(v.bodies, BODY); if (bodies.length) bits.push(bodies.join(' + '));
  const dl = num(v.dl, 99), tpl = num(v.tpl, 99);
  if (dl) bits.push(plural(dl, 'skin download', 'skin downloads') + (v.res === 64 ? ' (x8)' : v.res === 128 ? ' (x16)' : ''));
  if (tpl) bits.push(plural(tpl, 'template download', 'template downloads'));
  if (!dl && !tpl) bits.push('no download');
  bits.push(v.game === true ? 'tried the game' : 'no game');
  const joins = num(v.joins, 99); if (joins) bits.push(plural(joins, 'join', 'joins'));
  const shop = num(v.shop, 99); if (shop) bits.push(plural(shop, 'pet shop visit', 'pet shop visits'));
  const follow = list(v.follow, FOLLOW); if (follow.length) bits.push('opened ' + follow.join(', '));
  const min = num(v.min, 600); bits.push(min ? `${min} min` : 'under 1 min');
  const part = num(v.part, 20);
  return (part > 1 ? 'Update · ' : '') + bits.join(' · ');
}

export async function onRequest({ request, env, waitUntil }) {
  if (request.method !== 'POST') return done(405);
  let d;
  try { d = await request.json(); } catch (e) { return done(400); }
  let content;
  if (d && d.visit && typeof d.visit === 'object') content = visitLine(d.visit);
  else if (d && PLAYS[d.plays]) content = `New visitor from itch.io · **${PLAYS[d.plays]}**`;
  else return done(400);
  const hook = (env && env.DISCORD_WEBHOOK) || WEBHOOK;
  if (!hook || !/^https:\/\/(?:canary\.|ptb\.)?discord(?:app)?\.com\/api\/webhooks\//.test(hook)) return done();
  const send = fetch(hook, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ username: 'Roblox to Minecraft', content, allowed_mentions: { parse: [] } }),
  }).catch(() => {});
  if (waitUntil) waitUntil(send); else await send;
  return done();
}

