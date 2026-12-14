/* POST /api/hello · the Roblox to Minecraft Skin Converter's visit line, in the staff's Discord channel (the owner's call,
   December 2026: light analytics, so he can see who comes and what for).

   Body (JSON), either
   - { visit: { part, tag, visits, users, plays, why, device, from, pick, conv, dl, res, tpl, game, joins, shop, bodies, follow, min } }: one
     visit, sent by the converter when the page is put away (part 2, 3… when they came back and did more). Every value is
     checked against a fixed list or clamped to a small number, and the line is built only from this file's own words.
     The one exception is `users` (the owner's call, December 14, 2026, for testing): the Roblox usernames they looked
     up, each kept only if it has a Roblox username's shape (3 to 20 letters, digits or _), at most five, shown in code
     marks. SEND_USERNAMES turns them off. `tag` and `visits`: the device's tag (a word from TAG_WORDS and three digits,
     made at random and kept in that browser) and how many visits it has made, so repeat visits show. No name, no
     address. Answers they didn't give say so. The message is a Discord card: one emoji line per thing, coloured by what
     they play, with `pic` (a bust of their character from the editor, a small JPEG) as its picture when it came.
     The Skins page (/skins/, where people land first since December 2026) sends the same note with `page: 'skins'` and
     three more: `tabs` (the parts of Skins they looked at), `items` (catalog pieces they turned into a skin, also
     `pick: 'item'`) and `ads` (how many itch.io ads they clicked), `survey` (what people from itch.io answered to "Why are you here?"), and what they looked at (the owner's call,
     December 2026): `path` (the parts of Skins in order, each skin and cape, and where on the site they went next),
     `skins` (the skins they opened), `adHits` (the itch.io ads they clicked, by page name) and `servers` (servers whose
     Website, Discord or IP they took). Each is checked against a shape and shown as links where it can be; `follow` can also be 'itch'.
   - { plays: 'roblox' | 'minecraft' | 'both' }: the older message (the itch.io page's answer alone), still accepted.
   - { made: { user, id, res, avatar }, skin }: a skin made on /skins/ from a Roblox username (the owner's call, December 2026:
     so he can check each one and add good ones to the converter's Skins himself). `user` must have a Roblox username's
     shape, `res` is 64 or 128, `avatar` (the player's Roblox picture) is used only when it is on Roblox's own picture
     server (*.rbxcdn.com), and `skin` must be a PNG data URL (checked by its first bytes), sent as a file named after the
     user. SEND_USERNAMES off leaves the name out (the skin and picture still come).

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
const PICK = { username: 'typed a username', example: 'picked an example', item: 'used catalog pieces' };
const PATHS = { skins: 'Skins', editor: 'Editor', servers: 'Servers', capes: 'Capes', faq: 'FAQ' };
const HOW = { site: 'website', discord: 'Discord', ip: 'copied IP' };
const SITE = 'https://grugdigital.com';
const NAMEOK = /^[A-Za-z0-9_]{1,16}$/, TEXTOK = /^[\p{L}\p{N} .,'!&:+()#|-]{1,40}$/u;
// the trail of a visit to Skins: Skins → Skin Dream → Servers → /packs/
function trail(v) {
  const skins = new Map((Array.isArray(v.skins) ? v.skins : []).filter(x => x && /^\d{1,6}$/.test(String(x.id)) && NAMEOK.test(x.n || '')).map(x => [String(x.id), x.n]));
  const steps = (Array.isArray(v.path) ? v.path : []).slice(0, 30).map(t => {
    if (typeof t !== 'string') return '';
    if (PATHS[t]) return PATHS[t];
    let m = /^skin:(\d{1,6})$/.exec(t); if (m) return skins.has(m[1]) ? `[${skins.get(m[1])}](${SITE}/skins/#/skin/${m[1]})` : 'a skin';
    m = /^cape:(.+)$/.exec(t); if (m && TEXTOK.test(m[1])) return m[1] + ' cape';
    m = /^go:(\/[a-z0-9\-\/]{0,60})$/.exec(t); if (m) return '\u{1F6AA} ' + m[1];
    return '';
  }).filter(Boolean);
  return { steps, skins: [...skins].map(([id, n]) => `[${n}](${SITE}/skins/#/skin/${id})`) };
}
const SURVEY = { convert: 'Convert their Roblox avatar', skin: 'Looking for a Minecraft skin', play: 'Play a game', assets: 'Looking for game assets', curious: 'Just curious' };
const TABS = { skins: 'Skins', skin: 'a skin\u2019s page', editor: 'Editor', servers: 'Servers', capes: 'Capes', faq: 'FAQ' };
const BODY = { mc: 'Minecraft', avatar: 'Blocky', kenney: 'Kenney' };
const FOLLOW = { discord: 'Discord', itch: 'itch.io', roblox: 'Roblox group', youtube: 'YouTube', tools: 'More Tools' };
const num = (v, max) => Math.max(0, Math.min(max, Math.floor(+v || 0)));
const list = (a, map) => (Array.isArray(a) ? a : []).filter(k => Object.hasOwn(map, k)).slice(0, 6).map(k => map[k]);
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
const done = (status = 204) => new Response(null, { status, headers: { 'cache-control': 'no-store' } });

// the device tags' words (the converter's TAG_WORDS: keep the two lists the same)
const TAG_WORDS = new Set(['Otter', 'Panda', 'Fox', 'Koala', 'Tiger', 'Llama', 'Moose', 'Gecko', 'Falcon', 'Badger', 'Walrus', 'Penguin', 'Rabbit', 'Turtle', 'Dolphin', 'Parrot', 'Beaver', 'Hedgehog', 'Lynx', 'Bison', 'Hippo', 'Lemur', 'Puffin', 'Raccoon', 'Salmon', 'Toucan', 'Yak', 'Zebra', 'Camel', 'Ferret', 'Goose', 'Heron']);
// a Roblox player's profile (the owner's call, December 2026: each username in a note is a link to it). By the player's
// number when we have it; otherwise by name, which Roblox sends on to the same page.
const profile = (user, id) => /^\d{1,15}$/.test(String(id || '')) ? `https://www.roblox.com/users/${id}/profile` : `https://www.roblox.com/users/profile?username=${encodeURIComponent(user)}`;
const tagOf = t => { const m = typeof t === 'string' && /^([A-Z][a-z]+)-(\d{3})$/.exec(t); return m && TAG_WORDS.has(m[1]) ? t : ''; };

// one line per thing, each with its emoji (the owner's call, December 14), under a heading with the device's tag
function visitLine(v) {
  const L = [];
  const tag = tagOf(v.tag), visits = num(v.visits, 9999), part = num(v.part, 20);
  const skins = v.page === 'skins';
  L.push((part > 1 ? '\u{1F501} Update \u00b7 ' : '\u{1F195} ') + (tag ? `**${tag}**` : '**no tag**') + (visits ? ` \u00b7 visit ${visits}` : '') + (skins ? ' \u00b7 Skins page' : ''));
  const survey = list(v.survey, SURVEY); if (survey.length) L.push('\u{1F4DD} itch.io survey: ' + survey.join(', '));
  L.push('\u{1F3AE} ' + (PLAYS[v.plays] || 'Plays: didn\u2019t say'));
  if (!skins) L.push('\u{1F3AF} ' + (WHY[v.why] ? WHY[v.why].replace(/^\w/, c => c.toUpperCase()) : 'Reason: didn\u2019t say'));
  L.push((v.device === 'phone' ? '\u{1F4F1} Phone' : '\u{1F4BB} Desktop') + ' \u00b7 from ' + (FROM[v.from] || FROM.other));
  const users = SEND_USERNAMES ? (Array.isArray(v.users) ? v.users : []).filter(u => typeof u === 'string' && /^[A-Za-z0-9_]{3,20}$/.test(u)).slice(0, 5) : [];
  const conv = num(v.conv, 99);
  const items = num(v.items, 99);
  L.push('\u{1F50E} ' + (PICK[v.pick] || (skins ? 'Made no skin' : 'Picked nobody')).replace(/^\w/, c => c.toUpperCase()) + (users.length ? ': ' + users.map(u => `[${u}](${profile(u)})`).join(', ') : '') + (conv ? ` (+${plural(conv, 'more lookup', 'more lookups')})` : '') + (items ? ` \u00b7 ${plural(items, 'catalog piece', 'catalog pieces')}` : ''));
  const tabs = list(v.tabs, TABS); if (skins && tabs.length) L.push('\u{1F4D1} Looked at ' + tabs.join(', '));
  const bodies = list(v.bodies, BODY); if (bodies.length) L.push('\u{1F455} ' + bodies.join(' + '));
  const dl = num(v.dl, 99), tpl = num(v.tpl, 99), d = [];
  if (dl) d.push(plural(dl, 'skin download', 'skin downloads') + (v.res === 64 ? ' (x8)' : v.res === 128 ? ' (x16)' : ''));
  if (tpl) d.push(plural(tpl, 'template download', 'template downloads'));
  L.push('\u2B07\uFE0F ' + (d.length ? d.join(', ') : 'No download'));
  const joins = num(v.joins, 99), shop = num(v.shop, 99), g = [v.game === true ? (skins ? 'Went to the game' : 'Tried the game') : 'No game'];
  if (joins) g.push(plural(joins, 'join', 'joins')); if (shop) g.push(plural(shop, 'pet shop visit', 'pet shop visits'));
  L.push('\u{1F579}\uFE0F ' + g.join(' \u00b7 '));
  const follow = list(v.follow, FOLLOW); if (follow.length) L.push('\u{1F517} Opened ' + follow.join(', '));
  const ads = num(v.ads, 99), hits = (Array.isArray(v.adHits) ? v.adHits : []).filter(x => typeof x === 'string' && /^[a-z0-9-]{1,60}$/.test(x)).slice(0, 12);
  if (hits.length) L.push('\u{1F6CD}\uFE0F itch.io ads clicked: ' + hits.map(x => `[${x}](https://polysw.itch.io/${x})`).join(', '));
  else if (ads) L.push('\u{1F6CD}\uFE0F ' + plural(ads, 'itch.io ad clicked', 'itch.io ads clicked'));
  if (skins) {
    const t = trail(v);
    if (t.skins.length) L.push('\u{1F440} Skins opened: ' + t.skins.join(', '));
    const sv = (Array.isArray(v.servers) ? v.servers : []).filter(x => x && TEXTOK.test(x.n || '') && HOW[x.how]).slice(0, 12);
    if (sv.length) L.push('\u{1F5A5}\uFE0F Servers: ' + sv.map(x => `${x.n} (${HOW[x.how]})`).join(', '));
    if (t.steps.length > 1) L.push('\u{1F9ED} ' + t.steps.join(' \u2192 '));
  }
  const min = num(v.min, 600); L.push('\u23F1\uFE0F ' + (min ? `${min} min` : 'Under 1 min'));
  return L.join('\n');
}

// the bust that comes with a visit (the converter's game frame takes it): a small JPEG, or nothing
function picOf(pic) {
  const m = typeof pic === 'string' && /^data:image\/jpeg;base64,([A-Za-z0-9+/=]{200,80000})$/.exec(pic);
  if (!m) return null;
  try { const b = Uint8Array.from(atob(m[1]), c => c.charCodeAt(0)); return b[0] === 0xff && b[1] === 0xd8 ? b : null; } catch (e) { return null; }
}
const COLOUR = { roblox: 0xe2231a, minecraft: 0x9be338, both: 0x6c00ff };
// a skin made on /skins/: a PNG, 64 x 64 or 128 x 128 (a few kilobytes)
function pngOf(pic) {
  const m = typeof pic === 'string' && /^data:image\/png;base64,([A-Za-z0-9+/=]{100,120000})$/.exec(pic);
  if (!m) return null;
  try { const b = Uint8Array.from(atob(m[1]), c => c.charCodeAt(0)); return b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47 ? b : null; } catch (e) { return null; }
}

export async function onRequest({ request, env, waitUntil }) {
  if (request.method !== 'POST') return done(405);
  let d;
  try { d = await request.json(); } catch (e) { return done(400); }
  const hook = (env && env.DISCORD_WEBHOOK) || WEBHOOK;
  if (!hook || !/^https:\/\/(?:canary\.|ptb\.)?discord(?:app)?\.com\/api\/webhooks\//.test(hook)) return done();
  let req;
  if (d && d.visit && typeof d.visit === 'object') {
    // a visit: a card (embed) with the heading line as its title, the rest as its text, and the bust as its picture
    const [title, ...rest] = visitLine(d.visit).split('\n'), pic = picOf(d.pic);
    const embed = { title: title.replace(/\*\*/g, ''), description: rest.join('\n'), color: COLOUR[d.visit.plays] || 0x8a837d };
    if (pic) embed.thumbnail = { url: 'attachment://avatar.jpg' };
    const payload = { username: 'Roblox to Minecraft', embeds: [embed], allowed_mentions: { parse: [] } };
    if (pic) {
      const form = new FormData();
      form.append('payload_json', JSON.stringify({ ...payload, attachments: [{ id: 0, filename: 'avatar.jpg' }] }));
      form.append('files[0]', new Blob([pic], { type: 'image/jpeg' }), 'avatar.jpg');
      req = { method: 'POST', body: form };
    } else req = { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload) };
  } else if (d && d.made && typeof d.made === 'object') {
    const png = pngOf(d.skin); if (!png) return done(400);
    const user = SEND_USERNAMES && typeof d.made.user === 'string' && /^[A-Za-z0-9_]{3,20}$/.test(d.made.user) ? d.made.user : '';
    const res = d.made.res === 128 ? 'x16 (128 \u00d7 128)' : 'x8 (64 \u00d7 64)';
    let av = ''; try { const u = new URL(String(d.made.avatar || '')); if (u.protocol === 'https:' && /(^|\.)rbxcdn\.com$/.test(u.hostname)) av = u.href; } catch (e) {}
    const file = (user || 'skin') + '-minecraft-skin.png', link = user ? profile(user, d.made.id) : '';
    const embed = { title: '\u{1F9F1} Skin made on Skins', description: (user ? '\u{1F464} [' + user + '](' + link + ') \u00b7 Roblox profile\n' : '') + (d.made.from === 'item' ? '\u{1F5BC}\uFE0F From a catalog picture they dropped in\n' : '') + '\u{1F4CF} ' + res + '\n\u{1F4CE} The skin file is attached', color: 0x2c7d46, image: { url: 'attachment://' + file } };
    if (link) embed.url = link;
    if (av) embed.thumbnail = { url: av };
    const form = new FormData();
    form.append('payload_json', JSON.stringify({ username: 'Roblox to Minecraft', embeds: [embed], allowed_mentions: { parse: [] }, attachments: [{ id: 0, filename: file }] }));
    form.append('files[0]', new Blob([png], { type: 'image/png' }), file);
    req = { method: 'POST', body: form };
  } else if (d && PLAYS[d.plays]) {
    req = { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ username: 'Roblox to Minecraft', content: `New visitor from itch.io \u00b7 **${PLAYS[d.plays]}**`, allowed_mentions: { parse: [] } }) };
  } else return done(400);
  const send = fetch(hook, req).catch(() => {});
  if (waitUntil) waitUntil(send); else await send;
  return done();
}
