/* GET /api/roblox?user=<username, user id or profile link> · what a Roblox player is wearing, for the Roblox to Minecraft
   Skin Converter (itch.io, src/minecraft/itch/), which can't ask Roblox itself: Roblox's web APIs send no CORS headers.

   { user: { id, name, displayName, headshot },
     shirt: <asset id or null>, pants: <asset id or null>,      // the classic Shirt and Pants they have on
     items: [{ id, name, type, thumb }] }                       // everything they wear, clothes first; thumb = 420 x 420 PNG

   The thumbnails are Roblox's catalog pictures on tr.rbxcdn.com, which do send CORS headers, so the page fetches them
   itself. Errors: { error: 'name' | 'notfound' | 'roblox' } with 400, 200 or 502 (never 404: the middleware would hand
   a 404 to the legacy site).

   Nothing is stored: each answer is built from Roblox's public APIs and kept only by browsers and Cloudflare's edge for a
   minute (the owner's rule: no server that keeps anything about a visitor). */

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';
const NAME = /^[A-Za-z0-9_]{3,20}$/;

// asset types: what counts as clothing (listed first), and what isn't something you'd see (left out)
const CLOTHES = ['Shirt', 'Pants', 'TShirt', 'ShirtAccessory', 'TShirtAccessory', 'PantsAccessory', 'JacketAccessory',
  'SweaterAccessory', 'ShortsAccessory', 'DressSkirtAccessory'];
const HIDDEN = /Animation$|^(Torso|RightArm|LeftArm|RightLeg|LeftLeg|Head|DynamicHead|EmoteAnimation|AvatarSpawnEffect|Face|LeftShoeAccessory|RightShoeAccessory|EyebrowAccessory|EyelashAccessory)$/;

const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status,
  headers: {
    'content-type': 'application/json; charset=utf-8',
    'access-control-allow-origin': '*',
    'cache-control': status === 200 && !body.error ? 'public, max-age=60' : 'no-store',
  },
});

async function rb(url, body, tries = 2) {
  const r = await fetch(url, {
    method: body ? 'POST' : 'GET',
    headers: { 'user-agent': UA, accept: 'application/json', ...(body ? { 'content-type': 'application/json' } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (r.status === 429 && tries > 1) { await new Promise(res => setTimeout(res, 700)); return rb(url, body, tries - 1); }   // busy: once more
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

export async function onRequestGet({ request }) {
  const q = new URL(request.url).searchParams.get('user');
  try {
    const user = await findUser(q);
    if (user === 'name') return json({ error: 'name' }, 400);
    if (!user) return json({ error: 'notfound' });

    const [av, head] = await Promise.all([
      rb(`https://avatar.roblox.com/v1/users/${user.id}/avatar`),
      rb(`https://thumbnails.roblox.com/v1/users/avatar-headshot?userIds=${user.id}&size=150x150&format=Png&isCircular=false`).catch(() => null),
    ]);
    if (!av) return json({ error: 'notfound' });
    user.headshot = (head && head.data && head.data[0] && head.data[0].imageUrl) || '';

    const rank = t => { const i = CLOTHES.indexOf(t); return i < 0 ? 99 : i; };
    const worn = (av.assets || [])
      .map(a => ({ id: a.id, name: a.name, type: (a.assetType && a.assetType.name) || '' }))
      .filter(a => a.type && !HIDDEN.test(a.type))
      .sort((a, b) => rank(a.type) - rank(b.type));
    const pics = worn.length ? await thumbs(worn.map(a => a.id)) : {};
    const items = worn.map(a => ({ ...a, thumb: pics[a.id] || '' }));

    const pick = type => { const a = items.find(i => i.type === type && i.thumb); return a ? a.id : null; };
    return json({ user, shirt: pick('Shirt'), pants: pick('Pants'), items });
  } catch (e) {
    return json({ error: 'roblox', detail: String(e.message || e).slice(0, 160) }, 502);
  }
}
