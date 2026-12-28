/* GET /api/roblox?user=<username, user id or profile link> · what a Roblox player is wearing, for the Roblox to Minecraft
   Skin Converter (/roblox-to-minecraft/convert/), which can't ask Roblox itself: Roblox's web APIs send no CORS headers.

   { user: { id, name, displayName, headshot, avatar },          // headshot and full body, 420 x 420 (the face is cut from the headshot)
     shirt, pants, tshirt: <asset id or null>,                       // the classic Shirt, Pants and T-shirt they have on
     items: [{ id, name, type, thumb }],                            // just those classic pieces; thumb = 420 x 420 PNG
     body: { head, torso, rightArm, leftArm, rightLeg, leftLeg } }  // their body colours, '#rrggbb'

   GET /api/roblox?thumbs=<id>,… gives { thumbs: { id: url } }: full-body pictures for the converter's example tiles.

   GET /api/roblox?item=<catalog link or asset id> gives { item: { id, name, type, thumb } } for one classic Shirt, Pants or
   T-Shirt (type as in items above, thumb its 420 x 420 catalog picture), for "Export by individual accessory" on /skins/;
   anything else answers { error: 'notclothes' }, an unknown id { error: 'notfound' }.

   GET /api/roblox?games=<place id>,… gives { games: [{ id, name, icon, playing }] } for up to 40 public games (the number in
   roblox.com/games/<number>/), in the order asked: Grug's own games, shown in Charts by the Grug Skins extension. Games that
   are private or gone are left out. Kept ten minutes at Cloudflare's edge.

   Only classic clothing is listed (the owner's call): 3D layered clothing and accessories aren't pictures the converter
   can read. The thumbnails are Roblox's catalog pictures on tr.rbxcdn.com, which do send CORS headers, so the page fetches
   them itself. Errors: { error: 'name' | 'notfound' | 'roblox' } with 400, 200 or 502 (never 404: the middleware would
   hand a 404 to the legacy site).

   Nothing is stored about a visitor (the owner's rule): each answer is built from Roblox's public APIs and kept only by
   browsers for a minute; Cloudflare's edge keeps public username → id answers for a day. */

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';
const NAME = /^[A-Za-z0-9_]{3,20}$/;

// the classic clothing types the converter reads, in the order they're listed
const CLASSIC = { Shirt: 'shirt', Pants: 'pants', TShirt: 'tshirt' };
const ORDER = ['Shirt', 'TShirt', 'Pants'];
const BODY = { head: 'headColor3', torso: 'torsoColor3', rightArm: 'rightArmColor3', leftArm: 'leftArmColor3', rightLeg: 'rightLegColor3', leftLeg: 'leftLegColor3' };

const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status,
  headers: {
    'content-type': 'application/json; charset=utf-8',
    'access-control-allow-origin': '*',
    'cache-control': status === 200 && !body.error ? 'public, max-age=60' : 'no-store',
  },
});

async function rb(url, body, tries = 2, options) {
  const r = await fetch(url, {
    ...options,
    method: body ? 'POST' : 'GET',
    headers: { 'user-agent': UA, accept: 'application/json', ...(body ? { 'content-type': 'application/json' } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (r.status === 429 && tries > 1) { await new Promise(res => setTimeout(res, 700)); return rb(url, body, tries - 1, options); }   // busy: once more
  if (r.status === 404 || r.status === 400) return null;
  if (!r.ok) throw new Error('roblox ' + r.status + ' ' + url.split('?')[0]);
  return r.json();
}

// a username, a numeric id, or a profile link (roblox.com/users/123/profile) → { id, name, displayName }
async function findUser(q) {
  q = String(q || '').trim();
  const link = /roblox\.com\/(?:[a-z-]+\/)?users\/(\d+)/i.exec(q);
  const id = link ? link[1] : /^\d{1,15}$/.test(q) ? q : null;
  if (id) {
    const u = await rb(`https://users.roblox.com/v1/users/${id}`);
    if (u && u.id) return { id: u.id, name: u.name, displayName: u.displayName };
    if (link) return null;   // a link to nobody; a bare number may still be a username made of digits
  }
  q = q.replace(/^@/, '');
  if (!NAME.test(q)) return 'name';
  return byName(q);
}

/* username → user. Roblox's username lookup answers 429 to Cloudflare's shared addresses when it's busy, so: Cloudflare's
   edge cache first (a public name → id, kept a day; nothing about whoever asked), then the lookup, then the profile page's
   redirect (roblox.com/users/profile?username= → /users/<id>/profile), which is counted separately. */
async function byName(name) {
  const cache = typeof caches !== 'undefined' ? caches.default : null;
  const K = 'https://grugdigital.com/__cache/roblox-user/' + name.toLowerCase();
  if (cache) { try { const hit = await cache.match(K); if (hit) return hit.json(); } catch (e) {} }
  let u;
  try {
    const d = await rb('https://users.roblox.com/v1/usernames/users', { usernames: [name], excludeBannedUsers: true });
    const x = d && d.data && d.data[0];
    u = x ? { id: x.id, name: x.name, displayName: x.displayName } : null;
  } catch (e) {
    const r = await fetch('https://www.roblox.com/users/profile?username=' + encodeURIComponent(name), { redirect: 'manual', headers: { 'user-agent': UA } });
    const id = /\/users\/(\d+)\//.exec(r.headers.get('location') || '');
    if (!id) { if (r.status >= 300 && r.status < 400) return null; throw e; }
    const x = await rb(`https://users.roblox.com/v1/users/${id[1]}`);
    u = x && x.id ? { id: x.id, name: x.name, displayName: x.displayName } : { id: +id[1], name, displayName: name };
  }
  if (u && cache) { try { await cache.put(K, new Response(JSON.stringify(u), { headers: { 'content-type': 'application/json', 'cache-control': 'public, max-age=86400' } })); } catch (e) {} }
  return u;
}

// asset ids → { id: url } for the 420 x 420 catalog pictures; pictures Roblox is still drawing get one more try
async function thumbs(ids) {
  const out = {};
  for (let pass = 0; pass < 2; pass++) {
    const want = ids.filter(id => !out[id]);
    if (!want.length) break;
    if (pass) await new Promise(r => setTimeout(r, 1500));
    for (let i = 0; i < want.length; i += 50) {
      const d = await rb('https://thumbnails.roblox.com/v1/assets?assetIds=' + want.slice(i, i + 50).join(',') +
        '&returnPolicy=PlaceHolder&size=420x420&format=Png&isCircular=false');
      for (const t of (d && d.data) || []) if (t.state === 'Completed' && t.imageUrl) out[t.targetId] = t.imageUrl;
    }
  }
  return out;
}

const ASSET_TYPE = { 2: 'TShirt', 11: 'Shirt', 12: 'Pants' };
async function oneItem(q){
  const m = /roblox\.com\/(?:[a-z-]+\/)?(?:catalog|library)\/(\d{1,15})/i.exec(q || '') || /^\s*(\d{1,15})\s*$/.exec(q || '');
  if (!m) return json({ error: 'name' }, 400);
  try {
    const d = await rb(`https://economy.roblox.com/v2/assets/${m[1]}/details`);
    if (!d || !d.AssetId) return json({ error: 'notfound' });
    const type = ASSET_TYPE[d.AssetTypeId];
    if (!type) return json({ error: 'notclothes' });
    const pics = await thumbs([d.AssetId]);
    if (!pics[d.AssetId]) return json({ error: 'roblox' }, 502);
    return json({ item: { id: d.AssetId, name: String(d.Name || '').slice(0, 80), type, thumb: pics[d.AssetId] } });
  } catch (e) { return json({ error: 'roblox', detail: String(e.message || e).slice(0, 160) }, 502); }
}

async function gamesOf(q, waitUntil) {
  const ids = [...new Set(String(q || '').split(',').filter(x => /^\d{1,18}$/.test(x)))].slice(0, 40);
  if (!ids.length) return json({ error: 'name' }, 400);
  const cache = typeof caches !== 'undefined' ? caches.default : null, K = 'https://grugdigital.com/__cache/roblox-games/' + ids.join('-');
  if (cache) { try { const hit = await cache.match(K); if (hit) return hit; } catch (e) {} }
  try {
    const uni = {};   // place → universe, a few at a time
    for (let i = 0; i < ids.length; i += 8) await Promise.all(ids.slice(i, i + 8).map(async id => {
      const d = await rb(`https://apis.roblox.com/universes/v1/places/${id}/universe`).catch(() => null);
      if (d && d.universeId) uni[id] = d.universeId;
    }));
    const us = [...new Set(Object.values(uni))];
    if (!us.length) return json({ games: [] });
    const [info, pics] = await Promise.all([
      rb('https://games.roblox.com/v1/games?universeIds=' + us.join(',')),
      rb('https://thumbnails.roblox.com/v1/games/icons?universeIds=' + us.join(',') + '&returnPolicy=PlaceHolder&size=256x256&format=Png&isCircular=false'),
    ]);
    const byId = Object.fromEntries(((info && info.data) || []).map(g => [g.id, g]));
    const pic = Object.fromEntries(((pics && pics.data) || []).filter(t => t.state === 'Completed' && t.imageUrl).map(t => [t.targetId, t.imageUrl]));
    const games = ids.filter(id => byId[uni[id]] && pic[uni[id]]).map(id => ({ id, name: String(byId[uni[id]].name || '').slice(0, 100), icon: pic[uni[id]], playing: byId[uni[id]].playing || 0 }));
    const res = new Response(JSON.stringify({ games }), { headers: { 'content-type': 'application/json; charset=utf-8', 'access-control-allow-origin': '*', 'cache-control': 'public, max-age=600' } });
    if (cache && games.length) { const put = cache.put(K, res.clone()).catch(() => {}); if (waitUntil) waitUntil(put); }
    return res;
  } catch (e) { return json({ error: 'roblox', detail: String(e.message || e).slice(0, 160) }, 502); }
}

export async function onRequestGet({ request, waitUntil }) {
  const sp = new URL(request.url).searchParams, q = sp.get('user');
  if (sp.has('item')) return oneItem(sp.get('item'));
  if (sp.has('games')) return gamesOf(sp.get('games'), waitUntil);
  // ?thumbs=<id>,<id>,… : just the full-body pictures (150 x 150) of up to 20 players, for the example tiles
  if (sp.has('thumbs')) {
    const ids = (sp.get('thumbs') || '').split(',').filter(x => /^\d{1,15}$/.test(x)).slice(0, 20);
    if (!ids.length) return json({ error: 'name' }, 400);
    try {
      const d = await rb('https://thumbnails.roblox.com/v1/users/avatar?userIds=' + ids.join(',') + '&size=150x150&format=Png&isCircular=false');
      const thumbs = {};
      for (const t of (d && d.data) || []) if (t.state === 'Completed' && t.imageUrl) thumbs[t.targetId] = t.imageUrl;
      return new Response(JSON.stringify({ thumbs }), { headers: { 'content-type': 'application/json; charset=utf-8', 'access-control-allow-origin': '*', 'cache-control': 'public, max-age=3600' } });
    } catch (e) { return json({ error: 'roblox' }, 502); }
  }
  try {
    const user = await findUser(q);
    if (user === 'name') return json({ error: 'name' }, 400);
    if (!user) return json({ error: 'notfound' });

    const T = 'https://thumbnails.roblox.com/v1/users/';
    const [av, head, full] = await Promise.all([
      rb(`https://avatar.roblox.com/v2/avatar/users/${user.id}/avatar`),
      rb(`${T}avatar-headshot?userIds=${user.id}&size=420x420&format=Png&isCircular=false`).catch(() => null),
      rb(`${T}avatar?userIds=${user.id}&size=420x420&format=Png&isCircular=false`).catch(() => null),
    ]);
    if (!av) return json({ error: 'notfound' });
    const url = d => (d && d.data && d.data[0] && d.data[0].state === 'Completed' && d.data[0].imageUrl) || '';
    user.headshot = url(head); user.avatar = url(full);

    const worn = (av.assets || [])
      .map(a => ({ id: a.id, name: a.name, type: (a.assetType && a.assetType.name) || '' }))
      .filter(a => CLASSIC[a.type])
      .sort((a, b) => ORDER.indexOf(a.type) - ORDER.indexOf(b.type));
    const pics = worn.length ? await thumbs(worn.map(a => a.id)) : {};
    const items = worn.map(a => ({ ...a, thumb: pics[a.id] || '' })).filter(a => a.thumb);

    const c3 = av.bodyColor3s || {}, body = {};
    for (const [k, f] of Object.entries(BODY)) if (/^[0-9a-f]{6}$/i.test(c3[f] || '')) body[k] = '#' + c3[f].toLowerCase();
    const pick = type => { const a = items.find(i => i.type === type); return a ? a.id : null; };
    return json({ user, shirt: pick('Shirt'), pants: pick('Pants'), tshirt: pick('TShirt'), items, body: Object.keys(body).length === 6 ? body : null });
  } catch (e) {
    return json({ error: 'roblox', detail: String(e.message || e).slice(0, 160) }, 502);
  }
}

// The chain maker only needs a public headshot. POST keeps names out of
// addresses, edge cache keys and referrers. No avatar inventory or asset APIs.
export async function onRequestPost({request}) {
  const headers = request.headers, url = new URL(request.url);
  const reply = (value, status = 200) => new Response(JSON.stringify(value), {
    status, headers: {'Content-Type':'application/json; charset=utf-8',
      'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff',
      'Cross-Origin-Resource-Policy':'same-origin','Referrer-Policy':'no-referrer'}
  });
  const origin = headers.get('origin'), site = headers.get('sec-fetch-site');
  // Browsers can serialize the Origin of no-referrer POSTs as 'null'.
  if ((origin !== url.origin && !(site === 'same-origin' && (!origin || origin === 'null'))) ||
      (site && site !== 'same-origin')) return reply({error:'origin'},403);
  const bad = () => reply({error:'name'},400);
  if (url.search || headers.get('content-type') !== 'application/json' || headers.get('x-grug-portrait') !== '1'
      || !request.body || Number(headers.get('content-length')) > 64) return bad();
  let username;
  try {
    const reader = request.body.getReader(), bytes = new Uint8Array(64);
    let n = 0;
    for (;;) {
      const {value,done} = await reader.read();
      if (done) break;
      if (n + value.byteLength > 64) {await reader.cancel();return bad()}
      bytes.set(value,n);n += value.byteLength;
    }
    username = JSON.parse(new TextDecoder().decode(bytes.subarray(0,n)));
    if (typeof username !== 'string' || !NAME.test(username)) return bad();
  } catch {return bad()}
  try {
    const safe = {cache:'no-store', redirect:'error', credentials:'omit',
      referrerPolicy:'no-referrer', signal:AbortSignal.timeout(10500)};
    const result = await rb('https://users.roblox.com/v1/usernames/users',
      {usernames:[username],excludeBannedUsers:true},2,safe);
    if (!Array.isArray(result?.data)) return reply({error:'roblox'},502);
    if (!result.data.length) return reply({error:'notfound'});
    const id = result.data[0]?.id;
    if (!Number.isSafeInteger(id) || id <= 0) return reply({error:'roblox'},502);
    const picture = await rb('https://thumbnails.roblox.com/v1/users/avatar-headshot?userIds='
      +id+'&size=420x420&format=Png&isCircular=false',undefined,2,safe);
    const thumb = picture?.data?.find(t=>t?.targetId===id);
    if (!thumb || thumb.state !== 'Completed') return reply({error:thumb?.state==='Pending'?'pending':'unavailable'});
    if (typeof thumb.imageUrl !== 'string' || thumb.imageUrl.length > 1024 ||
        !/^https:\/\/tr\.rbxcdn\.com\/[A-Za-z0-9_./-]+$/.test(thumb.imageUrl) ||
        thumb.imageUrl.includes('..')) return reply({error:'unavailable'});
    return reply({headshot:thumb.imageUrl});
  } catch {return reply({error:'roblox'},502)}
}
