/* POST /api/hello · the Roblox to Minecraft Skin Converter's visit line (every note's format: src/discord/README.md), in the staff's Discord channel (the owner's call,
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
   - { picks: { id, part, from, device, arms, res, skins, head, want, pet, wolf-armor, cat, horse, horse-armor, sword, shield, armor,
     headpiece, flint-and-steel, guns-and-bows, bed, shulker-box, steps, dl } }: what a visitor of /skins/ chose
     (/skins/picks.js; the owner's call, December 24, 2026, in place of the two questions). It holds no username, device tag, picture or
     address, and any that are sent are dropped. Values are checked by shape and length, not against a list, so a new hat or
     animal needs no change here: short ids of small letters, digits and dashes, numbers, and limits on how many. It is posted
     a few seconds late, at a random moment, so it doesn't land right under the same visitor's visit note.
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
const WHY = { skin: 'wants a skin', dress: 'wants to dress up', play: 'wants to play', look: 'looking around', game: 'makes a game', wear: 'makes clothes' };
const FROM = { itch: 'itch.io', youtube: 'YouTube', google: 'Google', bing: 'Bing', discord: 'Discord', roblox: 'Roblox', tiktok: 'TikTok', reddit: 'Reddit', grug: 'grugdigital.com', app: 'the app', direct: 'direct', other: 'another site' };
const PICK = { username: 'typed a username', example: 'picked an example', item: 'used catalog pieces', extension: 'brought a skin from the extension' };
const PATHS = { skins: 'Skins', editor: 'Editor', servers: 'Servers', capes: 'Capes', faq: 'FAQ' };
const HOW = { site: 'website', discord: 'Discord', ip: 'copied IP' };
const SITE = 'https://grugdigital.com';
const NAMEOK = /^[A-Za-z0-9_]{1,16}$/, TEXTOK = /^[\p{L}\p{N} .,'!&:+()#|-]{1,40}$/u;
// the trail of a visit to Skins, checked: raw steps (skins, skin:<id>, cape:<name>, go:/<page>/…) and the skins' names
function trail(v) {
  const skins = new Map((Array.isArray(v.skins) ? v.skins : []).filter(x => x && /^\d{1,6}$/.test(String(x.id)) && NAMEOK.test(x.n || '')).map(x => [String(x.id), x.n]));
  const raw = (Array.isArray(v.path) ? v.path : []).slice(0, 30).filter(t => typeof t === 'string' && (PATHS[t] || /^skin:\d{1,6}$/.test(t) || (/^cape:(.+)$/.test(t) && TEXTOK.test(t.slice(5))) || /^go:\/[a-z0-9\-\/]{0,60}$/.test(t)));
  return { raw, skinList: [...skins].slice(0, 20).map(([id, n]) => [+id, n]) };
}
// the path as words: Skins → Dream → Servers → Migrator cape → 🚪 /packs/
function trailText(o) {
  const names = new Map(o.skins.map(([id, n]) => [String(id), n]));
  return o.path.map(t => PATHS[t] || (t.startsWith('skin:') ? (names.has(t.slice(5)) ? `[${names.get(t.slice(5))}](${SITE}/skins/#/skin/${t.slice(5)})` : 'a skin') : t.startsWith('cape:') ? t.slice(5) + ' cape' : '\u{1F6AA} ' + t.slice(3)));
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
/* ---------- the format (the owner's call, December 2026: the notes are read back into a dashboard) ----------
   Every note has the same shape, described in src/discord/README.md: a title "<emoji> <Kind> · …", then one line per
   thing, always in the same order, each "<emoji> **<Label>:** <value>" ("—" when there is nothing), and a footer that
   is the same facts as one line of JSON after "grug/1 " (FMT below), for a program to read. Change the two together,
   and bump the version in FMT when a key changes meaning. */
const FMT = 'grug/1 ';
const line = (emoji, label, value) => `${emoji} **${label}:** ${value === '' || value == null ? '—' : value}`;
const footer = o => {   // the JSON line, kept under Discord's 2048 characters (the path goes first, then the lists)
  let t = FMT + JSON.stringify(o);
  for (const k of ['path', 'servers', 'skins', 'adHits', 'users']) { if (t.length <= 2000) break; o[k] = Array.isArray(o[k]) ? o[k].slice(0, 3) : o[k]; t = FMT + JSON.stringify(o); }
  for (const k of ['shield', 'armor', 'sword', 'cat', 'horse', 'horse-armor', 'pet']) { if (t.length <= 2000) break; const g = o[k]; if (g && typeof g === 'object') o[k] = Object.fromEntries(Object.entries(g).filter(([x]) => ['design', 'kind', 'family', 'animal', 'color', 'pattern', 'px', 'how'].includes(x))); t = FMT + JSON.stringify(o); }   // a long note about picks: the small details go, the card above still has them
  return t.slice(0, 2040);
};

// one visit, checked: only values this file knows, numbers clamped, names in their shapes
function visitData(v) {
  const skins = v.page === 'skins', t = skins ? trail(v) : { steps: [], skins: [], raw: [], skinList: [] };
  return {
    k: 'visit', page: skins ? 'skins' : 'converter', tag: tagOf(v.tag), n: num(v.visits, 9999), part: Math.max(1, num(v.part, 20)),
    device: v.device === 'phone' ? 'phone' : 'desktop', from: FROM[v.from] ? v.from : 'other',
    survey: (Array.isArray(v.survey) ? v.survey : []).filter(k => Object.hasOwn(SURVEY, k)).slice(0, 5),
    plays: PLAYS[v.plays] ? v.plays : '', why: !skins && WHY[v.why] ? v.why : '',
    pick: PICK[v.pick] ? v.pick : '', users: SEND_USERNAMES ? (Array.isArray(v.users) ? v.users : []).filter(u => typeof u === 'string' && /^[A-Za-z0-9_]{3,20}$/.test(u)).slice(0, 5) : [],
    more: num(v.conv, 99), items: num(v.items, 99), dl: num(v.dl, 99), res: v.res === 64 || v.res === 128 ? v.res : 0, tpl: num(v.tpl, 99),
    game: v.game === true, joins: num(v.joins, 99), shop: num(v.shop, 99),
    bodies: (Array.isArray(v.bodies) ? v.bodies : []).filter(k => Object.hasOwn(BODY, k)).slice(0, 3),
    follow: (Array.isArray(v.follow) ? v.follow : []).filter(k => Object.hasOwn(FOLLOW, k)).slice(0, 6),
    ads: num(v.ads, 99), adHits: (Array.isArray(v.adHits) ? v.adHits : []).filter(x => typeof x === 'string' && /^[a-z0-9-]{1,60}$/.test(x)).slice(0, 12),
    skins: t.skinList, servers: skins ? (Array.isArray(v.servers) ? v.servers : []).filter(x => x && TEXTOK.test(x.n || '') && HOW[x.how]).slice(0, 12).map(x => [x.n, x.how]) : [],
    path: t.raw, min: num(v.min, 600)
  };
}
// the card: its title and its lines, in the fixed order
function visitCard(o) {
  const skins = o.page === 'skins', L = [], cap = x => x.replace(/^\w/, c => c.toUpperCase());
  const title = (o.part > 1 ? '\u{1F501} Update' : '\u{1F195} Visit') + ' · ' + (o.tag || 'no tag') + (o.n ? ` · #${o.n}` : '') + ' · ' + (skins ? 'Skins' : 'Converter');
  L.push(line('\u{1F4F1}', 'Device', cap(o.device)));
  L.push(line('\u{1F310}', 'From', FROM[o.from]));
  L.push(line('\u{1F4DD}', 'Survey', o.survey.map(k => SURVEY[k]).join(', ')));
  L.push(line('\u{1F3AE}', 'Plays', { roblox: 'Roblox', minecraft: 'Minecraft', both: 'Both' }[o.plays] || ''));
  if (!skins) L.push(line('\u{1F3AF}', 'Wants', WHY[o.why] ? cap(WHY[o.why]) : ''));
  const made = []; if (o.pick) made.push(cap(PICK[o.pick])); if (o.more) made.push(plural(o.more, 'more lookup', 'more lookups')); if (o.items) made.push(plural(o.items, 'catalog piece', 'catalog pieces'));
  L.push(line('\u{1F50E}', 'Made', made.join(' · ')));
  L.push(line('\u{1F464}', 'Usernames', o.users.map(u => `[${u}](${profile(u)})`).join(', ')));
  const d = []; if (o.dl) d.push(plural(o.dl, 'skin', 'skins') + (o.res === 64 ? ' (x8)' : o.res === 128 ? ' (x16)' : '')); if (o.tpl) d.push(plural(o.tpl, 'template', 'templates'));
  L.push(line('⬇️', 'Downloads', d.join(' · ')));
  const g = []; if (o.game) g.push(skins ? 'Went to the game' : 'Tried the game'); if (o.joins) g.push(plural(o.joins, 'join', 'joins')); if (o.shop) g.push(plural(o.shop, 'pet shop visit', 'pet shop visits'));
  L.push(line('\u{1F579}️', 'Game', g.join(' · ')));
  if (!skins) L.push(line('\u{1F455}', 'Bodies', o.bodies.map(k => BODY[k]).join(' + ')));
  L.push(line('\u{1F517}', 'Opened', o.follow.map(k => FOLLOW[k]).join(', ')));
  L.push(line('\u{1F6CD}️', 'Ads clicked', o.adHits.length ? o.adHits.map(x => `[${x}](https://polysw.itch.io/${x})`).join(', ') : o.ads ? String(o.ads) : ''));
  if (skins) {
    L.push(line('\u{1F440}', 'Skins opened', o.skins.map(([id, n]) => `[${n}](${SITE}/skins/#/skin/${id})`).join(', ')));
    L.push(line('\u{1F5A5}️', 'Servers', o.servers.map(([n, how]) => `${n} (${HOW[how]})`).join(', ')));
    L.push(line('\u{1F9ED}', 'Path', trailText(o).join(' → ')));
  }
  L.push(line('⏱️', 'Time', o.min ? `${o.min} min` : 'Under 1 min'));
  return { title, description: L.join('\n') };
}

/* ---------- the picks: what people chose, with nobody's name ---------- */
const ID = /^[a-z0-9][a-z0-9-]{0,31}$/, KEYOK = /^[a-z][a-z0-9]{0,15}$/, BY = { hand: 'by hand', random: 'Random', mixed: 'Random, then changed' }, STEPS = { skin: 'Skin', pet: 'Wolf', 'wolf-armor': 'Wolf armor', cat: 'Cat', horse: 'Horse', 'horse-armor': 'Horse armor', sword: 'Sword', shield: 'Shield', armor: 'Armor', headpiece: 'Headpiece', 'flint-and-steel': 'Flint and steel', 'guns-and-bows': 'Guns and bows', bed: 'Bed', 'shulker-box': 'Shulker box', finish: 'Finish' };
const PARTS = Object.keys(STEPS).slice(1, -1), idOf = v => typeof v === 'string' && ID.test(v) ? v : '';
// a group of picks ({ hair: ['curly', 'hand'], animal: 'fox', wear: ['hat'], px: 16 }): at most 16, each an id, a number or a short list of ids
function group(g) {
  const o = {}; if (!g || typeof g !== 'object' || Array.isArray(g)) return null;
  for (const k of Object.keys(g).slice(0, 16)) { const v = g[k]; if (!KEYOK.test(k)) continue; if (typeof v === 'number') o[k] = num(v, 999); else if (Array.isArray(v)) { const l = v.slice(0, 8).map(idOf); if (l[0]) o[k] = l.filter(Boolean); } else if (idOf(v)) o[k] = v; }
  return Object.keys(o).length ? o : null;
}
function picksData(p) {
  const o = { k: 'picks', id: /^[0-9a-f]{8}$/.test(p.id || '') ? p.id : '', part: Math.max(1, num(p.part, 20)), device: p.device === 'phone' ? 'phone' : 'desktop', from: p.from === 'itch' ? 'itch' : 'other', skins: num(p.skins, 99),
    arms: p.arms === 'thin' || p.arms === 'standard' ? p.arms : '', res: p.res === 64 || p.res === 128 ? p.res : 0, head: group(p.head) };
  for (const k of PARTS) o[k] = p[k] === 'skip' ? 'skip' : group(p[k]);
  o.want = group(p.want); o.steps = [...new Set(Array.isArray(p.steps) ? p.steps : [])].filter(s => Object.hasOwn(STEPS, s)).slice(0, 20); o.dl = {}; for (const k of ['skin8', 'skin16', 'pack']) { const n = num(p.dl && p.dl[k], 99); if (n) o.dl[k] = n; }
  return o;
}
function picksCard(o) {
  const L = [], w = v => String(v).replace(/-/g, ' '), cap = x => x.replace(/^\w/, c => c.toUpperCase()), end = o.steps.includes('finish');
  const says = (g, skip = []) => !g ? '' : g === 'skip' ? 'Skipped' : cap([...Object.keys(g).filter(k => k !== 'how'), ...(g.how ? ['how'] : [])].filter(k => !skip.includes(k) && (!Array.isArray(g[k]) || g[k].length)).map(k => k === 'px' ? 'x' + g[k] : k === 'how' ? (BY[g[k]] || '') : `${k} ${Array.isArray(g[k]) ? g[k].map(w).join(' + ') : w(g[k])}`).filter(Boolean).join(' \u00b7 ')).slice(0, 500);
  const head = o.head && Object.keys(o.head).filter(k => Array.isArray(o.head[k])).map(k => `${k} ${w(o.head[k][0] || '')}${BY[o.head[k][1]] ? ` (${BY[o.head[k][1]]})` : ''}`);
  L.push(line('\u{1F4F1}', 'Device', cap(o.device)));
  L.push(line('\u{1F310}', 'From', o.from === 'itch' ? 'itch.io' : 'Somewhere else'));
  L.push(line('\u{1F4AA}', 'Arms', o.arms ? cap(o.arms) + (o.res ? ` \u00b7 ${o.res === 128 ? 'x16' : 'x8'}` : '') : ''));
  L.push(line('\u{1F642}', 'Face', head ? cap([o.head.tone === 'changed' ? 'skin tone changed' : 'own skin tone', ...head].join(', ')).slice(0, 700) : ''));
  L.push(line('\u{1F4AC}', 'Said yes to', says(o.want)));
  L.push(line('\u{1F43A}', 'Wolf', says(o.pet)));
  L.push(line('\u{1F9B4}', 'Wolf armor', says(o['wolf-armor'])));
  L.push(line('\u{1F431}', 'Cat', says(o.cat)));
  L.push(line('\u{1F434}', 'Horse', says(o.horse)));
  L.push(line('\u{1F3C7}', 'Horse armor', says(o['horse-armor'])));
  L.push(line('\u{1F5E1}\uFE0F', 'Sword or tool', says(o.sword)));
  L.push(line('\u{1F6E1}\uFE0F', 'Shield', says(o.shield)));
  L.push(line('\u{1F455}', 'Armor', says(o.armor)));
  L.push(line('\u{1F409}', 'Headpiece', says(o.headpiece)));
  L.push(line('\u{1F525}', 'Flint and steel', says(o['flint-and-steel'])));
  L.push(line('\u{1F3F9}', 'Guns and bows', says(o['guns-and-bows'])));
  L.push(line('\u{1F6CF}\uFE0F', 'Bed', says(o.bed)));
  L.push(line('\u{1F4E6}', 'Shulker box', says(o['shulker-box'])));
  L.push(line('\u{1F9ED}', 'Steps', o.steps.map(s => STEPS[s]).join(' \u2192 ')));
  L.push(line('\u2B07\uFE0F', 'Downloads', [o.dl.skin8 && 'Skin x8', o.dl.skin16 && 'Skin x16', o.dl.pack && 'Pack'].filter(Boolean).join(', ')));
  return { title: `\u{1F3A8} Picks \u00b7 ${end ? 'Finished' : o.steps.length ? 'Got to ' + STEPS[o.steps[o.steps.length - 1]] : 'Nothing yet'}${o.part > 1 ? ' \u00b7 update' : ''}`, description: L.join('\n') };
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
  let req, late = 0;
  if (d && d.visit && typeof d.visit === 'object') {
    // a visit: a card (embed) with the heading line as its title, the rest as its text, and the bust as its picture
    const o = visitData(d.visit), card = visitCard(o), pic = picOf(d.pic);
    const embed = { ...card, color: COLOUR[o.plays] || 0x8a837d, footer: { text: footer(o) }, timestamp: new Date().toISOString() };
    if (pic) embed.thumbnail = { url: 'attachment://avatar.jpg' };
    const payload = { username: 'Roblox to Minecraft', embeds: [embed], allowed_mentions: { parse: [] } };
    if (pic) {
      const form = new FormData();
      form.append('payload_json', JSON.stringify({ ...payload, attachments: [{ id: 0, filename: 'avatar.jpg' }] }));
      form.append('files[0]', new Blob([pic], { type: 'image/jpeg' }), 'avatar.jpg');
      req = { method: 'POST', body: form };
    } else req = { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload) };
  } else if (d && d.picks && typeof d.picks === 'object') {
    const o = picksData(d.picks); if (!o.id || !o.steps.length) return done(400);
    req = { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ username: 'Roblox to Minecraft', embeds: [{ ...picksCard(o), color: 0x4fd8c4, footer: { text: footer(o) } }], allowed_mentions: { parse: [] } }) };
    late = waitUntil ? 2000 + Math.random() * 13000 : 0;
  } else if (d && d.made && typeof d.made === 'object') {
    const png = pngOf(d.skin); if (!png) return done(400);
    const user = SEND_USERNAMES && typeof d.made.user === 'string' && /^[A-Za-z0-9_]{3,20}$/.test(d.made.user) ? d.made.user : '';
    const res = d.made.res === 128 ? 'x16 (128 \u00d7 128)' : 'x8 (64 \u00d7 64)';
    let av = ''; try { const u = new URL(String(d.made.avatar || '')); if (u.protocol === 'https:' && /(^|\.)rbxcdn\.com$/.test(u.hostname)) av = u.href; } catch (e) {}
    const file = (user || 'skin') + '-minecraft-skin.png', link = user ? profile(user, d.made.id) : '';
    const from = d.made.from === 'item' ? 'item' : 'user', id = /^\d{1,15}$/.test(String(d.made.id || '')) ? String(d.made.id) : '', via = d.made.via === 'ext' ? 'ext' : 'skins';
    const embed = { title: '\u{1F9F1} Skin \u00b7 ' + (user || (from === 'item' ? 'catalog pieces' : 'no name')),
      description: [line('\u{1F464}', 'User', user ? `[${user}](${link})` : ''), line('\u{1F5BC}\uFE0F', 'Made from', from === 'item' ? 'Catalog pictures' : 'Roblox username'), line('\u{1F4CF}', 'Size', res), line('\u{1F9E9}', 'Via', via === 'ext' ? 'Chrome extension' : 'Skins page'), line('\u{1F4CE}', 'File', file)].join('\n'),
      color: 0x2c7d46, image: { url: 'attachment://' + file }, footer: { text: footer({ k: 'skin', user, id, from, res: d.made.res === 128 ? 128 : 64, via }) }, timestamp: new Date().toISOString() };
    if (link) embed.url = link;
    if (av) embed.thumbnail = { url: av };
    const form = new FormData();
    form.append('payload_json', JSON.stringify({ username: 'Roblox to Minecraft', embeds: [embed], allowed_mentions: { parse: [] }, attachments: [{ id: 0, filename: file }] }));
    form.append('files[0]', new Blob([png], { type: 'image/png' }), file);
    req = { method: 'POST', body: form };
  } else if (d && PLAYS[d.plays]) {
    req = { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ username: 'Roblox to Minecraft', content: `New visitor from itch.io \u00b7 **${PLAYS[d.plays]}**`, allowed_mentions: { parse: [] } }) };
  } else return done(400);
  const send = (late ? new Promise(ok => setTimeout(ok, late)) : Promise.resolve()).then(() => fetch(hook, req)).catch(() => {});
  if (waitUntil) waitUntil(send); else await send;
  return done();
}
