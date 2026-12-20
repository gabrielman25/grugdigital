/* =====================================================================
   PLAY: BLIND BOX SIMULATOR v2 (src/blind-box/play/*.js, joined in order by build.py, at the top of the script block "lobby").
   A fantasy town seen from above (the camera looks down at the player at about 55 degrees; arrows or a right-drag turn it,
   the wheel zooms). Buttons along the top take you to each zone. The town is in map.js, the numbers in data.js.
     Box Shop     walk up to any stand and the shop opens: swipe through today's boxes (made from seeds: plain ones every day,
                  deluxe every six hours, limited every two, with a countdown). Each box shows its price, its odds, and the
                  six pieces its next open can give (one of them, 1 in 6 each); the six are rolled again after every open.
     Opening      the camera comes in close: tap to shake (light leaks out in the tier's colour), tap, tap to tear it open.
     Pieces       every one is rolled live by the Accessory Generator (GrugAccessories.piece) from its own seed: no two alike.
                  Its traits (kind, shape, colour, pattern, finish, size) each have their own rarity; together they make its
                  tier. The Collection (the bag button, or the Gallery's desk) shows why a piece is rare, trait by trait.
     Gallery      your pinned (or rarest) pieces stand on the back wall's ledge and on podiums, turning.
     My Stall     stock tables with boxes, customers buy them, collect the till; unlock tables, a bigger sign.
     Charm Rain   30 seconds of falling charms. Free gift: one a day.
   Coins only from play; no real money; no accounts. Saved in this browser: localStorage 'grug.blindbox.v3' (the pieces'
   records), IndexedDB 'grug-blindbox' (their little pictures, which can always be made again from the seeds).
   Test handle: window.GrugBlindBox.
   ===================================================================== */
const PLAY = (() => {
'use strict';
const L = BB.L, PR = BB.PRICE, TIERS = BB.TIERS;
const $ = id => document.getElementById(id);
const now = () => performance.now() / 1000;
const today = () => { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
const ease = k => 1 - Math.pow(1 - clamp(k, 0, 1), 3), back = k => { k = clamp(k, 0, 1); const c = 1.7; return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); };
const angD = (a, b) => { let d = (b - a) % TAU; if (d > PI) d -= TAU; if (d < -PI) d += TAU; return d; };
let YY = 16;

/* ---------------- the save ---------------- */
const KEY = 'grug.blindbox.v3';
const fresh = () => ({ v: 3, coins: PR.start, inv: [], next: 1, pins: [], pools: {}, opened: 0, best: 0, daily: '', shop: { open: [1, 0, 0, 0], stock: [0, 0, 0, 0], till: 0, sign: 0, sold: 0 } });
let S = fresh();
try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.v === 3) S = Object.assign(fresh(), s, { shop: Object.assign(fresh().shop, s.shop || {}) });
  else { const o = JSON.parse(localStorage.getItem('grug.blindbox.v2')); if (o && typeof o.coins === 'number') { S.coins = Math.max(PR.start, o.coins | 0); if (o.shop) Object.assign(S.shop, o.shop); } } } catch (e) {}
let saveT = 0; const save = () => { clearTimeout(saveT); saveT = setTimeout(() => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }, 250); };

/* ---------------- seeds: one small random number maker (mulberry32 on a string's hash) ---------------- */
function hashStr(s) { let h = 2166136261 >>> 0; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function rngOf(s) { let a = hashStr(String(s)); return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const newSeed = () => (Date.now().toString(36) + '-' + Math.floor(Math.random() * 2 ** 32).toString(36) + '-' + (S.opened | 0));

/* ---------------- traits and rarity ----------------
   Every list is [key, label, weight, …]. A box can lean towards the rare end of a list (boost) and towards some
   palettes and one kind; a piece's rarity is always worked out from the plain weights, so it means the same everywhere. */
const LISTS = { kind: BB.KINDS, shape: BB.SHAPES, pal: BB.PALETTES.map(p => [p.id, p.label, p.w, p]), pat: BB.PATTERNS, fin: BB.FINISHES, size: BB.SIZES };
const TRAIT_WORD = { kind: 'Kind', shape: 'Shape', pal: 'Colour', pat: 'Pattern', fin: 'Finish', size: 'Size' };
const listOf = (t, kind) => (t === 'shape' || t === 'pat') ? LISTS[t][kind] : LISTS[t];
const entry = (t, kind, key) => listOf(t, kind).find(e => e[0] === key);
const chance = (t, kind, key) => { const l = listOf(t, kind), e = l.find(x => x[0] === key), sum = l.reduce((a, x) => a + x[2], 0); return e ? e[2] / sum : 1; };   // the plain odds of one trait
function wpick(list, r, boost, mult) {
  const mx = Math.max(...list.map(e => e[2])), k = clamp((boost - 1) * 0.12, 0, 0.62);
  const w = list.map(e => e[2] * Math.pow(mx / e[2], k) * (mult ? (mult[e[0]] || 1) : 1)), sum = w.reduce((a, b) => a + b, 0); let x = r() * sum;
  for (let i = 0; i < list.length; i++) { x -= w[i]; if (x <= 0) return list[i][0]; } return list[list.length - 1][0]; }
// a piece's spec: everything that makes it (the generator does the rest from the seed)
function rollSpec(box, seed) {
  const r = rngOf(seed), b = box || { boost: 1 }, kind = wpick(LISTS.kind, r, 1, b.kinds);
  return { s: seed, k: kind, sh: wpick(LISTS.shape[kind], r, b.boost), pal: wpick(LISTS.pal, r, b.boost, b.pals), pat: wpick(LISTS.pat[kind], r, b.boost), fin: wpick(LISTS.fin, r, b.boost), sz: wpick(LISTS.size, r, b.boost), box: b.name || 'Gift' };
}
const TRAITS_OF = sp => [['kind', sp.k], ['shape', sp.sh], ['pal', sp.pal], ['pat', sp.pat], ['fin', sp.fin], ['size', sp.sz]];
const oneIn = p => p >= 0.5 ? 1 : Math.round(1 / p);
function scoreOf(sp) { let p = 1; for (const [t, key] of TRAITS_OF(sp)) p *= chance(t, sp.k, key); return { p, sc: -Math.log10(p) }; }
// the tiers' thresholds on the score, from the plain weights (sampled once at start)
let CUT = [0, 1, 2, 3, 4, 5], SAMPLE = [];
function cuts() { const r = rngOf('tiers-v1'), sc = []; for (let i = 0; i < 20000; i++) sc.push(scoreOf(rollSpec(null, 'q' + i + '-' + r())).sc); sc.sort((a, b) => b - a);
  CUT = BB.TIER_Q.map(q => q >= 1 ? -1 : sc[Math.floor(q * sc.length)]); SAMPLE = sc; }
function topPct(sc) { let lo = 0, hi = SAMPLE.length; while (lo < hi) { const m = (lo + hi) >> 1; if (SAMPLE[m] > sc) lo = m + 1; else hi = m; } return Math.max(lo, 1) / SAMPLE.length * 100; }   // the share of pieces at least this rare
const topWord = sc => { const p = topPct(sc); return 'Top ' + (p >= 10 ? Math.round(p) : p >= 1 ? p.toFixed(1) : p.toFixed(2)) + '%'; };
const tierOf = sc => { let t = 0; for (let i = 1; i < CUT.length; i++) if (sc >= CUT[i]) t = i; return t; };
// a trait's own tier, by how rare it is: under 1 in 5 common … 1 in 400+ mythic
const traitTier = p => p > 0.2 ? 0 : p > 0.08 ? 1 : p > 0.03 ? 2 : p > 0.01 ? 3 : p > 0.0035 ? 4 : 5;
function finish(sp) { const s = scoreOf(sp); sp.sc = s.sc; sp.r = tierOf(s.sc); sp.one = oneIn(s.p); return sp; }

/* ---------------- boxes: made from seeds that change with the clock ---------------- */
function boxesNow() {
  const out = [], t = Date.now();
  for (const tier of ['limited', 'deluxe', 'plain']) { const T = BB.BOXES[tier], period = Math.floor(t / T.every);
    for (let i = 0; i < T.n; i++) { const id = tier + '-' + period + '-' + i, r = rngOf('box-' + id);
      const pick = a => a[Math.floor(r() * a.length)], name = pick(BB.BOX_ADJ) + ' ' + pick(BB.BOX_NOUN);
      const pals = {}, rare = BB.PALETTES.filter(p => p.w < 3), feat = [];
      for (let k = 0; k < 3; k++) feat.push(BB.PALETTES[Math.floor(r() * 12)]); feat.push(rare[Math.floor(r() * rare.length)]);
      feat.forEach(p => { pals[p.id] = (pals[p.id] || 1) * 4; });
      const focus = r() < 0.5 ? null : BB.KINDS[Math.floor(r() * BB.KINDS.length)][0], kinds = focus ? { [focus]: 8 } : null;
      out.push({ id, tier, name, price: T.price, boost: T.boost, pals, kinds, focus, feat: feat.map(p => p.id), ends: (period + 1) * T.every, icon: pick(BB.BOX_ICON),
        cols: [feat[0].cols[0], feat[1].cols[1], feat[3].cols[0]], odds: null }); } }
  return out;
}
let BOXES = [];
function oddsOf(box) {   // the share of each tier a box gives (sampled)
  if (box.odds) return box.odds; const n = [0, 0, 0, 0, 0, 0], N = 3000; for (let i = 0; i < N; i++) n[finish(rollSpec(box, box.id + '-odds-' + i)).r]++;
  return box.odds = n.map(v => v / N);
}
function poolOf(box) {   // the six its next open can give
  let p = S.pools[box.id]; if (!p || p.length !== 6) { p = S.pools[box.id] = []; for (let i = 0; i < 6; i++) p.push(finish(rollSpec(box, newSeed() + '-' + i))); save(); }
  return p;
}
function tidyPools() { const ids = new Set(BOXES.map(b => b.id)); for (const k of Object.keys(S.pools)) if (!ids.has(k) && k !== 'gift') delete S.pools[k]; }
const fmtTime = ms => { const m = Math.max(0, Math.round(ms / 60000)); return m >= 60 ? Math.floor(m / 60) + 'h ' + (m % 60) + 'm' : m + 'm'; };

/* ---------------- making the pieces: the Accessory Generator, loaded once, in the background ---------------- */
let GA = null;
const genReady = new Promise((ok, no) => { const go = () => { const s = document.createElement('script'); s.src = '/agents/accessories/gen.js'; s.onload = () => window.GrugAccessories.whenReady.then(() => { GA = window.GrugAccessories; ok(); }, no); s.onerror = () => no(new Error('generator')); document.head.appendChild(s); }; setTimeout(go, 600); });
let genQ = Promise.resolve();
const queue = f => (genQ = genQ.then(f, f));   // one piece at a time
function designOf(sp) {
  const sh = entry('shape', sp.k, sp.sh), pt = entry('pat', sp.k, sp.pat), r = rngOf('pat-' + sp.s), d = Object.assign({}, sh ? sh[3] : {}, pt ? pt[3] : {});
  for (const k in d) if (d[k] === 'P') d[k] = Math.floor(r() * 100);
  return d;
}
async function make(sp) {
  await genReady; const pal = entry('pal', sp.k, sp.pal)[3];
  return GA.piece({ kind: sp.k, seed: sp.s, theme: { label: pal.label, cols: pal.cols, metal: pal.metal, charm: null }, design: designOf(sp) });
}
const nameOf = (sp, base) => { const f = entry('fin', sp.k, sp.fin), z = entry('size', sp.k, sp.sz); return (z && sp.sz !== 'normal' ? z[1] + ' ' : '') + (f && sp.fin !== 'plain' ? f[1] + ' ' : '') + base; };

/* ---------------- finishes: done on the piece's picture ---------------- */
function hsl2rgb(h, s, l) { const f = n => { const k = (n + h * 12) % 12, a = s * Math.min(l, 1 - l); return l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)); }; return [f(0), f(8), f(4)]; }
function finishPic(src, fin, size) {
  const c = document.createElement('canvas'); c.width = c.height = size; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(src, 0, 0, size, size);
  if (fin === 'plain') return c;
  const im = x.getImageData(0, 0, size, size), d = im.data, r = rngOf('fin');
  for (let i = 0; i < d.length; i += 4) { if (!d[i + 3]) continue; let R = d[i] / 255, G = d[i + 1] / 255, Bl = d[i + 2] / 255; const l = 0.3 * R + 0.55 * G + 0.15 * Bl, px = (i >> 2) % size, py = (i >> 2) / size | 0;
    switch (fin) {
      case 'pastel': R = R * 0.55 + 0.45; G = G * 0.55 + 0.45; Bl = Bl * 0.55 + 0.45; break;
      case 'frost': R = l * 0.75 + 0.2; G = l * 0.85 + 0.25; Bl = l * 0.6 + 0.45; break;
      case 'chrome': { const v = clamp((l - 0.5) * 1.8 + 0.55, 0, 1); R = v * 0.92; G = v * 0.95; Bl = v; break; }
      case 'neon': { const m = (R + G + Bl) / 3; R = clamp(m + (R - m) * 2.2, 0, 1) * 1.1; G = clamp(m + (G - m) * 2.2, 0, 1) * 1.1; Bl = clamp(m + (Bl - m) * 2.2, 0, 1) * 1.1; break; }
      case 'glitter': if (r() < 0.07) { R = G = Bl = 1; } else { R *= 0.9; G *= 0.9; Bl *= 0.95; } break;
      case 'holo': case 'prism': { const h = ((px + py) / size * 1.5 + l * 0.6) % 1, c2 = hsl2rgb(h, 0.85, 0.65), m = fin === 'prism' ? 0.7 : 0.5; R = R * (1 - m) + c2[0] * m; G = G * (1 - m) + c2[1] * m; Bl = Bl * (1 - m) + c2[2] * m; break; }
      case 'gold': { const t = clamp(0.25 + l * 0.95, 0, 1); if (t < 0.55) { const k = t / 0.55; R = 0.42 + 0.43 * k; G = 0.27 + 0.36 * k; Bl = 0.04 + 0.09 * k; } else { const k = (t - 0.55) / 0.45; R = 0.85 + 0.15 * k; G = 0.63 + 0.32 * k; Bl = 0.13 + 0.49 * k; } break; }
    }
    d[i] = clamp(R, 0, 1) * 255; d[i + 1] = clamp(G, 0, 1) * 255; d[i + 2] = clamp(Bl, 0, 1) * 255; }
  x.putImageData(im, 0, 0); return c;
}
const GLOWS = { neon: 1, prism: 1, gold: 0 };

/* ---------------- pictures of pieces (for the shop and the collection), kept in IndexedDB by seed ---------------- */
const PICS = new Map();   // seed → canvas (with its finish)
let idb = null;
try { const rq = indexedDB.open('grug-blindbox', 1); rq.onupgradeneeded = () => rq.result.createObjectStore('pics'); rq.onsuccess = () => { idb = rq.result; }; } catch (e) {}
const idbGet = k => new Promise(ok => { if (!idb) return ok(null); try { const q = idb.transaction('pics').objectStore('pics').get(k); q.onsuccess = () => ok(q.result || null); q.onerror = () => ok(null); } catch (e) { ok(null); } });
const idbPut = (k, v) => { try { if (idb) idb.transaction('pics', 'readwrite').objectStore('pics').put(v, k); } catch (e) {} };
function picOf(sp) {   // → Promise of a 128 px canvas
  const have = PICS.get(sp.s); if (have) return Promise.resolve(have);
  return idbGet(sp.s).then(url => {
    if (url) return new Promise(ok => { const im = new Image(); im.onload = () => { const c = finishPic(im, 'plain', 128); PICS.set(sp.s, c); ok(c); }; im.onerror = () => ok(null); im.src = url; });
    return queue(async () => { if (PICS.get(sp.s)) return PICS.get(sp.s); const p = await make(sp); if (!sp.n) sp.n = nameOf(sp, p.name); const c = finishPic(p.thumb, sp.fin, 128); PICS.set(sp.s, c); try { idbPut(sp.s, c.toDataURL('image/webp', 0.85)); } catch (e) {} return c; });
  }).catch(() => null);
}
// a piece as something to draw in the world: mesh, picture, height
const MESH = new Map();   // seed → { m, tex, dy, glow } (or a promise of it)
function meshOf(sp) {
  let h = MESH.get(sp.s); if (h) return h.then ? null : h;
  MESH.set(sp.s, queue(async () => { const p = await make(sp); if (!sp.n) sp.n = nameOf(sp, p.name);
    const n = p.P.length / 3, lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for (let i = 0; i < n; i++) for (let c = 0; c < 3; c++) { const v = p.P[i * 3 + c]; if (v < lo[c]) lo[c] = v; if (v > hi[c]) hi[c] = v; }
    const ext = Math.max(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]) || 1, P = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) for (let c = 0; c < 3; c++) P[i * 3 + c] = (p.P[i * 3 + c] - (lo[c] + hi[c]) / 2) / ext;
    let src = p.texture; if (p.blend) { const t = document.createElement('canvas'); t.width = t.height = src.width; const tx = t.getContext('2d', { willReadFrequently: true }); tx.drawImage(src, 0, 0); const id = tx.getImageData(0, 0, t.width, t.height); for (let i = 3; i < id.data.length; i += 4) id.data[i] = id.data[i] > 30 ? 255 : 0; tx.putImageData(id, 0, 0); src = t; }
    const out = { m: GFX.mesh({ P, N: p.N, T: p.T, I: p.I }), tex: LOBBY.texture(finishPic(src, sp.fin, 256), true), dy: (hi[1] - lo[1]) / ext, glow: !!GLOWS[sp.fin] };
    MESH.set(sp.s, out); return out; }).catch(e => { console.warn('piece', e); MESH.delete(sp.s); }));
  return null;
}
