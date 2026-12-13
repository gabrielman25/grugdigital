/* POST /api/hello · tells the staff's Discord channel what visitors play, the owner's call (December 2026). The itch.io
   page (https://polysw.itch.io/roblox-to-minecraft, src/minecraft/itch/) asks "What do you play?" and opens the Roblox to
   Minecraft Skin Converter with ?plays=roblox | minecraft | both; the converter posts that answer here once per visit.
   Nothing else is sent: no username, no name, nothing about the visitor.

   Body (JSON): { plays: 'roblox' | 'minecraft' | 'both' }

   The webhook address is the Cloudflare Pages secret DISCORD_WEBHOOK (Settings → Variables and Secrets), never in this
   repo or on the itch.io page: anyone holding the address can post to the channel or delete the webhook. With no secret
   set this answers 204 and sends nothing. Nothing is kept here, and mentions are switched off. */

const PLAYS = { roblox: 'Roblox player', minecraft: 'Minecraft player', both: 'Plays both' };
const done = (status = 204) => new Response(null, { status, headers: { 'cache-control': 'no-store' } });

export async function onRequest({ request, env, waitUntil }) {
  if (request.method !== 'POST') return done(405);
  let d;
  try { d = await request.json(); } catch (e) { return done(400); }
  const plays = PLAYS[d && d.plays];
  if (!plays) return done(400);
  const hook = env && env.DISCORD_WEBHOOK;
  if (!hook || !/^https:\/\/(?:canary\.|ptb\.)?discord(?:app)?\.com\/api\/webhooks\//.test(hook)) return done();
  const send = fetch(hook, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ username: 'Roblox to Minecraft', content: `New visitor from itch.io · **${plays}**`, allowed_mentions: { parse: [] } }),
  }).catch(() => {});
  if (waitUntil) waitUntil(send); else await send;
  return done();
}
