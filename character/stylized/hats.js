/* Hats on her: Gabe's Hat Blender (31 types, hats-shapes.js) fitted to this head, painted flat and vivid in the page's
   look, with her hair pressed in under them.

   - A hat is data ({ kind: 'grug-hat', type, seed, cols, pat, icon, off, det }). item(n) is always the same hat, and what is
     saved in the character's JSON is the hat's data, so an old file never changes.
   - The fit is read from the head mesh the studio hands over (its shape as it is now, any of the twelve) and from how thick
     her hair is: the hat goes round the head plus a thin layer of pressed hair. It is made at head size 1 and scaled with
     the head, and it hangs on the Head mesh, so it follows every move and the Head tab's sliders.
   - Hair: made again by the studio's own hair maker (hairGeo, the same style), with bangs let down a little and buns and
     spikes put away (tails move below the rim), then every point is kept inside the hat: rays from the middle of the head
     say how far out the hat is in each direction, and the hair swells back to its own shape below the rim.
   - One texture, 1024 x 512: crown, brim, underside, band and flat colours. PSX and N64 redraw it the way the clothes are.
   - One thing on her head at a time: with a hat on, headphones and goggles pushed up into the hair are put away, and come
     back when the hat comes off. Glasses on her eyes stay. */
import { TYPES, HeadShape, blank, typeIndex, makeShape } from './hats-shapes.js';
import { thin } from './hat-thin.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { makeHelmets } from './helmets.js';

const STUD = 15, TAU = Math.PI * 2, PI = Math.PI;
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t, ss = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
// where a hat sits on this head, 15 to a stud, up from the chin: the line over the brows, the ears, the top
const MARKS0 = { brow: 13.3, browZ: 9.75, ear: 11.1, earZ: 0, top: 18.75, chin: 0, eye: [3, 10.2, 9.75], c: [0, 10, 0], tall: 0 }, MARKS = { ...MARKS0 };   // MARKS: of the head she has on (heads.js)

// what each type is called, how it is made (cloth, straw, knit, metal, chain, fur) and what it may wear
const KIND = {
  Baseball: ['Baseball cap', 'cloth', { icon: 0.6, pat: 0.35 }], 'Golf rope': ['Golf cap', 'cloth', { icon: 0.5, pat: 0.15 }], Trucker: ['Trucker cap', 'cloth', { icon: 0.8 }], Visor: ['Visor', 'cloth', { pat: 0.3 }],
  'Flat cap': ['Flat cap', 'cloth', { pat: 0.6 }], Newsboy: ['Newsboy cap', 'cloth', { pat: 0.45 }], Bucket: ['Bucket hat', 'cloth', { icon: 0.3, pat: 0.6 }], 'Sun hat': ['Sun hat', 'straw', {}], Cowboy: ['Cowboy hat', 'cloth', { pat: 0.15 }],
  Fedora: ['Fedora', 'cloth', { pat: 0.15 }], Boater: ['Boater', 'straw', {}], Bowler: ['Bowler hat', 'cloth', { pat: 0.12 }], 'Top hat': ['Top hat', 'cloth', { pat: 0.25 }], Sombrero: ['Sombrero', 'straw', {}], Beanie: ['Beanie', 'knit', { icon: 0.25, pat: 0.4 }],
  Beret: ['Beret', 'cloth', { pat: 0.25 }], Conical: ['Straw cone hat', 'straw', {}], Safari: ['Safari hat', 'cloth', {}], Viking: ['Viking helmet', 'metal', {}], Norman: ['Norman helmet', 'metal', {}], Kettle: ['Kettle helmet', 'metal', {}],
  'Great helm': ['Great helm', 'metal', {}], Corinthian: ['Corinthian helmet', 'metal', {}], Galea: ['Roman helmet', 'metal', {}], Kabuto: ['Samurai helmet', 'metal', {}], Coif: ['Chainmail hood', 'chain', {}], 'Royal crown': ['Crown', 'metal', {}],
  Wizard: ['Wizard hat', 'cloth', { pat: 0.7 }], Tricorn: ['Pirate hat', 'cloth', { icon: 0 }], Jester: ['Jester hat', 'cloth', {}], 'Beast hood': ['Animal hood', 'fur', {}],
};
// the pattern sheet's tiles that read well on a hat, by kind of hat
const TILES = { any: [1, 2, 6, 7, 14, 15, 29, 31, 60, 61, 62, 68, 69, 70, 74, 82, 84, 85, 86, 88, 89, 90, 115, 118, 139, 142, 143, 163, 164], Wizard: [84, 85, 86, 87, 117, 118], 'Flat cap': [14, 15, 60, 61, 62, 12, 13], Newsboy: [14, 15, 60, 61, 62, 13], 'Top hat': [1, 2, 60, 61, 68, 69] };
// how much of each tile is the pattern's colour (0.3 unless it is here)
const COVER = { 1: 0.5, 2: 0.5, 6: 0.5, 7: 0.5, 12: 0.06, 13: 0.12, 14: 0.5, 15: 0.5, 31: 0.57, 60: 0.5, 68: 0.4, 69: 0.35, 82: 0.41, 85: 0.38, 88: 0.4, 89: 0.39, 90: 0.58, 143: 0.45 };
const ICONS = ['star', 'heart', 'gem', 'paw_print', 'controller', 'joystick', 'rocketship', 'trophy', 'magic_wand', 'cube', 'coin', 'stars', 'sword', 'castle', 'bone', 'play', 'gift', 'key'];

// ---------- colours ----------
const rgb = h => { const v = parseInt(h.slice(1), 16); return [v >> 16 & 255, v >> 8 & 255, v & 255]; };
const hex = c => '#' + c.map(v => Math.round(cl(v, 0, 255)).toString(16).padStart(2, '0')).join('');
const lum = h => { const [r, g, b] = rgb(h); return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255; };
const toward = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
function oklch(L, C, h) {
  for (let c = C; c >= 0; c -= 0.005) {
    const a = c * Math.cos(h * PI / 180), b = c * Math.sin(h * PI / 180), l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3, m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3, q = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
    const lin = [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * q, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * q, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * q];
    if (lin.every(v => v >= -0.001 && v <= 1.001)) return hex(lin.map(v => 255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(Math.max(0, v), 1 / 2.4) - 0.055)));
  }
  return hex([L * 255, L * 255, L * 255]);
}
// the clean, full colours hats come in (by the catalogue's swatches), and what goes with them
const VIVID = { red: ['#e8323c', '#d91e4a'], orange: ['#ff8a1f', '#ff7043'], yellow: ['#ffd23a', '#ffe27a'], green: ['#2fb866', '#8fdc4a', '#17a08a'], blue: ['#2f6bf0', '#38a7f5', '#1f3fae'], purple: ['#8a4be0', '#b78bff'], pink: ['#ff5fa8', '#ff9ecb'], black: ['#1b1b20', '#2a2a33'], white: ['#ffffff', '#f7f1e6'] };
const FAMS = Object.keys(VIVID);
const PAIR = { red: ['white', 'yellow', 'black', 'blue', 'pink'], orange: ['white', 'blue', 'black', 'purple'], yellow: ['blue', 'pink', 'black', 'white', 'red'], green: ['white', 'yellow', 'pink', 'black'], blue: ['white', 'yellow', 'orange', 'pink'], purple: ['yellow', 'pink', 'white', 'green'], pink: ['white', 'red', 'purple', 'blue'], black: ['pink', 'yellow', 'white', 'red', 'green'], white: ['blue', 'red', 'pink', 'black', 'green'] };
const STRAW = ['#f6d58a', '#ffe2a3', '#f2c46b'], GOLD = '#ffc93c', SILVER = '#cfd8e3', BRONZE = '#e59a4e', HORN = '#fff0cf';
const WORD = { '#d91e4a': 'Ruby', '#ff7043': 'Coral', '#ffe27a': 'Butter', '#8fdc4a': 'Lime', '#17a08a': 'Teal', '#38a7f5': 'Sky', '#1f3fae': 'Navy', '#b78bff': 'Lavender', '#ff9ecb': 'Blush', '#f7f1e6': 'Cream', '#2a2a33': 'Charcoal', [GOLD]: 'Gold', [SILVER]: 'Silver', [BRONZE]: 'Bronze' };
const FAM_OF = Object.assign({ [GOLD]: 'yellow', [SILVER]: 'white', [BRONZE]: 'orange' }, ...STRAW.map(c => ({ [c]: 'yellow' })), ...FAMS.map(f => Object.fromEntries(VIVID[f].map(c => [c, f]))));
const rngOf = seed => { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };

export function makeHats(ctx) {
  const { THREE, soft, ramp, outlineMat, OUTLINE, el, state, getFrame } = ctx;
  const C = () => { const W = getFrame(); return W && W.__creator; };
  const TEXW = 1024, TEXH = 512, PAD = 5;
  const RECT = { crown: [0, 0, 1024, 304], brim: [0, 304, 1024, 96], under: [0, 400, 512, 32], horn: [512, 400, 128, 32], ear: [640, 400, 192, 32], band: [0, 432, 1024, 64], rope: [384, 494, 640, 18], strap: [834, 402, 188, 28] };

  // ---------- the endless list ----------
  // 31 in a row are 31 different types, so any stretch of the catalogue is varied; the seed picks everything else
  const ORDER = [0, 14, 6, 27, 8, 26, 2, 15, 30, 12, 3, 18, 7, 29, 5, 24, 9, 28, 1, 23, 13, 4, 21, 10, 25, 11, 16, 19, 17, 22, 20];
  const kinds = TYPES.map(t => [t.name, KIND[t.name][0]]), cache = new Map();
  function design(n) {
    const r = rngOf(n * 104729 + 911), ti = ORDER[n % 31], type = TYPES[ti].name, [label, make, may] = KIND[type], pick = a => a[Math.floor(r() * a.length)];
    let fam = pick(FAMS), main = pick(VIVID[fam]); const f2 = pick(PAIR[fam]), second = pick(VIVID[f2]), third = pick(VIVID[pick(PAIR[f2].filter(x => x !== fam))]);
    const cols = { main, brim: main, under: second, band: second, trim: third, extra: HORN, metal: r() < 0.6 ? GOLD : SILVER };
    const d = { kind: 'grug-hat', version: 1, type, seed: 1 + Math.floor(r() * 9000), cols, off: {}, det: {} };
    const jig = (k, s) => { d.off[k] = +((r() * 2 - 1) * s).toFixed(3); };
    jig('H', make === 'metal' ? 0.6 : 1.1); if (make === 'cloth' || make === 'straw') { jig('slF', 0.08); jig('slS', 0.1); jig('cuS', 0.2); }
    if (make === 'straw') { if (r() < 0.6 || type === 'Conical') { cols.main = cols.brim = cols.under = pick(STRAW); fam = 'yellow'; cols.word = 'Straw'; cols.band = main; } else cols.under = main; }
    if (make === 'metal') {
      const natural = r(), m = type === 'Royal crown' ? (natural < 0.6 ? GOLD : natural < 0.75 ? SILVER : null) : natural < 0.35 ? SILVER : natural < 0.5 ? GOLD : natural < 0.58 ? BRONZE : null;
      if (m) { cols.trim = main; cols.main = cols.brim = cols.under = m; cols.band = m === GOLD ? (type === 'Royal crown' ? '#ffb01f' : SILVER) : GOLD; fam = m === SILVER ? 'white' : m === GOLD ? 'yellow' : 'orange'; }
      else { cols.under = main; cols.band = r() < 0.7 ? GOLD : SILVER; }
      cols.crest = m ? main : second; cols.gemA = pick(VIVID[pick(['red', 'pink', 'blue'])]); cols.gemB = pick(VIVID[pick(['green', 'blue', 'purple'])]);
      if (type === 'Kabuto') { cols.brim = second; cols.extra = GOLD; } if (type === 'Galea' || type === 'Corinthian') cols.extra = cols.crest;
      if (type === 'Viking') d.det.horns = pick(['Viking', 'Viking', 'Bull', 'Ram']);
    }
    if (make === 'chain') { if (r() < 0.6) { cols.main = SILVER; cols.trim = main; fam = 'white'; } cols.band = second; }
    if (make === 'knit') { cols.band = r() < 0.5 ? main : second; cols.trim = second; d.det.top = r() < 0.62 ? 'Pom-pom' : 'None'; if (r() < 0.25) { d.det.ears = pick(['Cat', 'Bear', 'Bunny', 'Mouse']); d.det.top = 'None'; cols.extra = cols.main; cols.inner = second; } }
    if (make === 'fur') { d.det.ears = pick(['Bear', 'Cat', 'Fox', 'Bunny', 'Mouse', 'Bear']); cols.extra = main; cols.inner = second; cols.band = r() < 0.5 ? pick(VIVID.white) : second; }
    if (type === 'Jester') { cols.extra = main; cols.trim = GOLD; cols.block = second; cols.band = third; }
    if (type === 'Trucker') { if (r() < 0.75) { cols.block = pick(VIVID.white); cols.front = 1; } }
    else if (make === 'cloth' && ['Baseball', 'Newsboy', 'Golf rope'].includes(type) && r() < 0.35) { cols.brim = second; cols.under = second; if (r() < 0.4) cols.block = second; }
    else if (type === 'Bucket' && r() < 0.3) cols.brim = second;
    if (['Fedora', 'Cowboy', 'Top hat', 'Bowler', 'Tricorn'].includes(type)) { cols.under = main; if (r() < 0.3) d.det.side = 'Feather'; else if (type === 'Tricorn') d.det.side = 'Feather'; }
    if (type === 'Tricorn') { cols.trim = r() < 0.6 ? GOLD : second; cols.band = second; d.det.band = 'Ribbon'; }
    if (type === 'Boater') cols.stripe = third;
    if (type === 'Wizard') cols.band = r() < 0.5 ? GOLD : second;
    if (type === 'Bucket' && r() < 0.15) { d.det.ears = pick(['Cat', 'Bear', 'Bunny']); cols.extra = main; cols.inner = second; }
    if (type === 'Baseball' && r() < 0.08) { d.det.crest = 'Propeller'; cols.extra = second; }
    // a pattern or a badge on the front, one colour each
    if (may.pat && r() < may.pat && !cols.block) {
      const k = r(); d.pat = make === 'knit' ? { k: k < 0.6 ? 'rings' : 'tile', i: pick([7, 60, 61, 74, 84]), col: second, px: 3 + r() * 1.5 } : k < 0.14 && type !== 'Wizard' ? { k: 'stripes', col: second, px: 1.6 + r() * 1.4 } : k < 0.24 && type !== 'Wizard' ? { k: 'rings', col: second, px: 1.5 + r() * 1.5 } : { k: 'tile', i: pick(TILES[type] || TILES.any), col: second, px: 4.2 + r() * 3 };
      if (type === 'Wizard') d.pat.col = GOLD;
    }
    if (may.icon && !d.pat && r() < may.icon) d.icon = { id: pick(ICONS), col: cols.block && cols.front ? cols.main : cols.brim !== cols.main ? cols.brim : second };
    // called by the colour there is most of: crown, pattern, brim or cuff, front panels
    const area = {}, add = (c, w) => { area[c] = (area[c] || 0) + w; }, cov = d.pat ? (d.pat.k === 'tile' ? COVER[d.pat.i] ?? 0.3 : 0.5) : cols.block ? (cols.front ? 0.45 : 0.5) : 0, B = TYPES[ti].p;
    add(cols.main, 1 - cov); if (cov) add(d.pat ? d.pat.col : cols.block, cov); add(cols.brim, Math.min(0.7, (B.wF + B.wS + B.bill * 0.5) / 26)); if (TYPES[ti].d.band === 'Cuff') add(cols.band, make === 'knit' ? 0.5 : 0.1);
    const most = Object.keys(area).sort((a, b) => area[b] - area[a])[0]; if (most !== cols.main) delete cols.word; fam = FAM_OF[most] || fam;
    const it = { cat: 'hats', n, design: d, kind: type, main: most, fam };
    const word = cols.word || WORD[most] || fam[0].toUpperCase() + fam.slice(1), low = /^(Viking|Norman|Corinthian|Roman)/.test(label) ? label : label[0].toLowerCase() + label.slice(1);
    it.name = low.startsWith(word.toLowerCase() + ' ') ? word + low.slice(word.length) : word + ' ' + low;   // "Straw cone hat", not "Straw straw cone hat"
    d.name = it.name; delete cols.word;
    return it;
  }
  function item(n) { let it = cache.get(n); if (!it) { it = design(n); cache.set(n, it); if (cache.size > 3000) cache.delete(cache.keys().next().value); } return it; }
  // the next count hats from hat `from` that match { kind, col }: { items, next }
  function find(from, count, f = {}) {
    const items = []; let n = from;
    for (let tries = 0; items.length < count && tries < count * 31 * 40; tries++, n++) { if (f.kind && TYPES[ORDER[n % 31]].name !== f.kind) continue; const it = item(n); if (!f.col || it.fam === f.col) items.push(it); }
    return { items, next: n };
  }

  // ---------- her head and hair, as the studio made them ----------
  let head = null, orig = null, hairFrom = 0, hs = 1, skin = null, hairSpec = null, headKey = '';
  function readHead() {
    Object.assign(MARKS, MARKS0, ctx.heads && ctx.heads() && ctx.heads().marks()); { const F = C().FACE, e = F && F.eye || {}, q = ctx.heads && ctx.heads() && ctx.heads().eyes(e); MARKS.eyeX = +((q ? q.x : 0.267 * (e.x || 1)) * 15).toFixed(2); }   // eyeX: where her eyes really are, for the holes of a mask
    const c = C(), P = orig.attributes.position, U = orig.attributes.uv, n = P.count; const own = head.userData.toon; hs = own ? 1 : c.CH.headSize || 1; hairSpec = own ? null : c.CH.hair && c.CH.hair.on ? c.CH.hair : null;
    hairFrom = n; if (hairSpec) { const u = U.getX(n - 1), v = U.getY(n - 1); while (hairFrom > 0 && U.getX(hairFrom - 1) === u && U.getY(hairFrom - 1) === v) hairFrom--; }
    if (own) hairFrom = own.from;
    const p = new Float32Array(n * 3); for (let i = 0; i < n; i++) { p[i * 3] = -P.getX(i) / hs * STUD; p[i * 3 + 1] = P.getY(i) / hs * STUD; p[i * 3 + 2] = -P.getZ(i) / hs * STUD; }
    const I = orig.index.array, idx = []; for (let t = 0; t < I.length; t += 3) if (I[t] < hairFrom && Math.max(p[I[t] * 3 + 1], p[I[t + 1] * 3 + 1], p[I[t + 2] * 3 + 1]) < MARKS.top + 0.45) idx.push(I[t], I[t + 1], I[t + 2]);   // her skin, without the stud on a bald head
    skin = { p, idx, table: new HeadShape(p, idx, MARKS) };
    headKey = c.CH.head + '|' + JSON.stringify(MARKS) + '|' + Math.round(skin.table.T.reduce((a, b) => a + b, 0) * 10);
  }
  // how thick pressed hair lies under a hat (15 to a stud)
  const pressed = () => hairSpec ? cl(0.35 + 2.6 * Math.max(hairSpec.front.vol, hairSpec.back.vol), 0.35, 1.15) : 0.05;
  function fitHead() {
    const a = pressed(), key = headKey + '|' + a.toFixed(2); if (fitHead.key === key) return fitHead.shape;
    const q = skin.p.slice(), hi = MARKS.top / MARKS0.top; for (let i = 0; i < q.length; i += 3) { const r = Math.hypot(q[i], q[i + 2]) || 1, k = ss(7 * hi, 10 * hi, q[i + 1]); q[i] *= 1 + a * k / r * ss(0, 3, r); q[i + 2] *= 1 + a * k / r * ss(0, 3, r); if (q[i + 1] > 14 * hi) q[i + 1] += a * ss(14 * hi, 18 * hi, q[i + 1]); }
    fitHead.key = key; return fitHead.shape = new HeadShape(q, skin.idx, MARKS);
  }

  // ---------- the hat ----------
  const fit = { size: 0, up: 0, tilt: 0, tall: 0 };   // the sliders (Fine-tune)
  function settings(d) {
    const i = typeIndex(d.type), S = blank(); S.cw[i] = 1; S.bw[i] = 1; S.surf = TYPES[i].surf.map(s => ({ ...s })); S.seed = d.seed; Object.assign(S.off, d.off); Object.assign(S.det, d.det);
    S.size = 1 + fit.size / 100; S.tip = fit.tilt / 100; S.ht = 1 + fit.tall / 100; S.off.sit = (S.off.sit || 0) - fit.up / 10;
    for (const k of ['wF', 'wS', 'wB']) { const w = TYPES[i].p[k]; if (w > 9) S.off[k] = (S.off[k] || 0) - (w - 9) * 0.45; }   // very wide brims come in a little: she is narrower than a Roblox body
    return S;
  }
  const built = new Map();   // finished hats: the few last made
  function build(d) {
    if (d.helm) return helms.build(d);   // a helmet (helmets.js)
    const key = JSON.stringify([d, fit, state.texLook]) + fitHead.key; const old = built.get(key); if (old) { built.delete(key); built.set(key, old); return old; }
    const sh = makeShape(settings(d), fitHead()), F = sh.F, geo = assemble(sh, d), tex = paint(d, sh);
    // hat units → head space → the Head mesh's own space (which faces the other way)
    const P = geo.attributes.position, N = geo.attributes.normal, U = F.U, W = F.F;
    for (let i = 0; i < P.count; i++) { const p = F.out(P.getX(i), P.getY(i), P.getZ(i)), x = N.getX(i), y = N.getY(i), z = N.getZ(i); P.setXYZ(i, -p[0] / STUD, p[1] / STUD, -p[2] / STUD); N.setXYZ(i, -x, y * U[1] + z * W[1], -(y * U[2] + z * W[2])); }
    geo.computeBoundingSphere(); geo.computeBoundingBox();
    const h = { key, geo, line: welded(geo), tex, sh, cover: coverOf(sh), tris: geo.index.count / 3 };
    built.set(key, h); if (built.size > 6) { const [k, o] = built.entries().next().value; if (!worn || worn.h !== o) { built.delete(k); o.geo.dispose(); o.line.dispose(); o.tex.dispose(); } }
    return h;
  }
  // the same mesh for the outline, with one normal wherever points meet, so the line never splits open at an edge
  function welded(geo) {
    const g = geo.clone(), P = g.attributes.position, N = g.attributes.normal, m = new Map(), key = i => Math.round(P.getX(i) * 2e3) + ',' + Math.round(P.getY(i) * 2e3) + ',' + Math.round(P.getZ(i) * 2e3);
    for (let i = 0; i < P.count; i++) { const k = key(i), a = m.get(k); if (a) { a[0] += N.getX(i); a[1] += N.getY(i); a[2] += N.getZ(i); } else m.set(k, [N.getX(i), N.getY(i), N.getZ(i)]); }
    for (let i = 0; i < P.count; i++) { const a = m.get(key(i)), l = Math.hypot(...a); if (l > 0.05) N.setXYZ(i, a[0] / l, a[1] / l, a[2] / l); } return g;
  }
  // every part into one mesh, each on its place in the texture
  const CELL = ['main', 'metal', 'gemA', 'gemB', 'pearl', 'trim', 'brim', 'bandc', 'feather', 'second', 'extra', 'dark'];
  const PART = { Rope: 'bandc', Bow: 'bandc', Buckle: 'metal', Studs: 'metal', Feather: 'feather', Strap: 'dark', Button: 'main', 'Pom-pom': 'trim', Tips: 'trim', Crest: 'extra', Spikes: 'metal', Halo: 'metal', Hub: 'metal', BladeA: 'extra', BladeB: 'trim', GemsA: 'gemA', GemsB: 'gemB', Pearls: 'pearl', Wings: 'extra' };
  const cellUV = name => { const i = Math.max(0, CELL.indexOf(name)); return [(i * 32 + 16) / TEXW, (496 + 8) / TEXH]; };
  const TOL = { Crown: 0.22, Brim: 0.22, Band: 0.1, Rope: 0.12 };   // how far a part's surface may move when its rows and columns are thinned (hat-thin.js)
  function assemble(sh, d) {
    const list = [], done = {}, LIKE = { Band: 'Crown', Rope: 'Crown', Underbrim: 'Brim' };
    for (const part of sh.parts) {
      const { name, G } = part;
      if (name === 'Lining') continue;   // the crown is drawn from both sides instead
      const g = new THREE.BufferGeometry(); g.setAttribute('position', G.attributes.position.clone()); g.setAttribute('normal', G.attributes.normal.clone());
      const n = G.attributes.position.count, u = new Float32Array(n * 2), s = G.attributes.uv;
      const R = { Crown: RECT.crown, Brim: RECT.brim, Underbrim: RECT.under, Band: RECT.band, Horns: RECT.horn, Ears: RECT.ear, Rope: RECT.rope, Strap: RECT.strap }[name];
      for (let i = 0; i < n; i++) {
        if (!R) { u.set(cellUV(PART[name] || 'main'), i * 2); continue; }
        const a = cl(s.getX(i)), b = cl(s.getY(i)), h = name === 'Horns';
        u[i * 2] = (R[0] + PAD + (h ? b : a) * (R[2] - 2 * PAD)) / TEXW; u[i * 2 + 1] = (R[1] + PAD + (h ? 0.5 : b) * (R[3] - 2 * PAD)) / TEXH;
      }
      g.setAttribute('uv', new THREE.BufferAttribute(u, 2));
      g.setIndex(part.w ? thin(part, TOL[name] || 0.2, name === 'Crown' ? 16 : name === 'Brim' ? d.pat ? 28 : 18 : 3, done[LIKE[name]]) : G.index ? Array.from(G.index.array) : Array.from({ length: n }, (_, i) => i)); done[name] = part; list.push(g);
    }
    const out = mergeGeometries(list); list.forEach(g => g.dispose()); return out;
  }

  // ---------- the picture ----------
  // the pattern sheet the made clothes use (GRUG_PATTERNS), read from the hidden studio
  let sheet = null;
  async function load() {
    if (sheet) return; let W = getFrame(); for (let i = 0; i < 600 && !(W && W.GrugAcc); i++) { await new Promise(r => setTimeout(r, 100)); W = getFrame(); }
    await W.GrugAcc.engine(); const P = W.GRUG_PATTERNS, img = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = P.src; });
    const c = el('canvas', { width: img.width, height: img.height }), x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0); sheet = { T: P.tile, cols: P.cols, w: c.width, d: x.getImageData(0, 0, c.width, c.height).data };
  }
  const tileAt = (i, s, t) => { if (!sheet) return 0; const T = sheet.T, x = Math.floor((s - Math.floor(s)) * T), y = Math.floor((t - Math.floor(t)) * T); return sheet.d[((Math.floor(i / sheet.cols) * T + y) * sheet.w + (i % sheet.cols) * T + x) * 4] / 255; };
  function patAt(p, s, t) {   // 0..1: how much of the pattern's colour is here
    if (p.k === 'stripes') return ss(-0.08, 0.08, Math.sin(s / p.px * PI)); if (p.k === 'rings') return ss(-0.08, 0.08, Math.sin(t / p.px * PI)); return ss(0.4, 0.6, tileAt(p.i, s / p.px, t / p.px));
  }
  function paint(d, sh) {
    const cv = el('canvas', { width: TEXW, height: TEXH }), x = cv.getContext('2d', { willReadFrequently: true }), im = x.createImageData(TEXW, TEXH), D = im.data, c = d.cols, make = KIND[d.type][1];
    const { K, P, d: det, B } = sh, { bm, Rm, bW, H } = K, INK = [31, 26, 23], dark = (a, t) => toward(a, INK, t), WHITE = [255, 255, 255];
    const put = (px, py, q) => { const i = (py * TEXW + px) * 4; D[i] = q[0]; D[i + 1] = q[1]; D[i + 2] = q[2]; D[i + 3] = 255; };
    const main = rgb(c.main), brim = rgb(c.brim), band = rgb(c.band), trim = rgb(c.trim), block = c.block && rgb(c.block), patC = d.pat && rgb(d.pat.col);
    const seamOf = a => lum(hex(a)) < 0.14 ? toward(a, WHITE, 0.16) : dark(a, 0.3), soften = a => lum(hex(a)) < 0.14 ? toward(a, WHITE, 0.08) : dark(a, 0.12);
    // --- crown: u goes round her from back to back with the front in the middle, v from the top down to the rim
    { const [X, Y, w, h] = RECT.crown, np = det.panels, pw = np ? TAU / np : 0, cor = K.cor || bW * 0.45, ring = !np && make === 'cloth' && !P.open && ['Bucket', 'Top hat', 'Boater'].includes(d.type), Rmax = Math.max(...Rm);
      for (let j = 0; j < h; j++) {
        const v = cl((j + 0.5 - PAD) / (h - 2 * PAD)) * H, r0 = Math.min(H - 1, Math.floor(v)), f = v - r0, b = mix(bm[r0], bm[r0 + 1], f), R = mix(Rm[r0], Rm[r0 + 1], f), hb = bW - b;
        for (let i = 0; i < w; i++) {
          const th = -PI + TAU * ((i + 0.5 - PAD) / (w - 2 * PAD)); let col = main, seam = 0;
          if (np) { const g = (th + PI) / pw; let ds = Math.abs(g - Math.round(g)) * pw; const front = det.frontOne && Math.abs(th) < pw; if (front) ds = pw - Math.abs(th); seam = 1 - ss(0.05, 0.16, ds * R);
            if (block) col = c.front ? (front ? block : main) : ((Math.floor(g) + np) % 2 ? block : main);
            if (det.meshB && !front) { const a = Math.sin(th * 46) * Math.sin(b * 5.2); if (a > 0.45 && R > 2) col = seamOf(col); } }
          if (ring && Math.abs(b - cor * 0.7) < 0.09) seam = 1;
          if (patC) { let s, t; if (np) { const tc = (Math.floor((th + PI) / pw) + 0.5) * pw - PI; s = (th - (det.frontOne && Math.abs(th) < pw ? 0 : tc)) * R; t = b; } else if (b < cor * 0.7) { s = b * Math.sin(th); t = b * Math.cos(th); } else { const per = d.pat.px * (d.pat.k === 'stripes' ? 2 : 1), k = Math.max(1, Math.round(TAU * Rmax / per)); s = (th + PI) / TAU * k * per; t = b; }
            const a = patAt(d.pat, s, d.pat.k === 'rings' ? hb : t); if (a > 0) col = toward(col, patC, a); }
          if (make === 'knit') { const q = Math.cos(th * 44); if (q > 0.72) col = seamOf(col); else if (q < -0.8) col = toward(col, WHITE, 0.1); }
          if (make === 'straw') { const q = Math.abs(((hb / 1.15) % 1) - 0.5); if (q > 0.42) col = seamOf(col); }
          if (make === 'chain') { const row = Math.floor(hb / 0.95), t = hb / 0.95 - row, s = th * 26 / PI + (row % 2) * 0.5, u = s - Math.floor(s) - 0.5, e = Math.hypot(u * 1.9, (t - 0.1) * 1.15); if (e > 0.72 && e < 1) col = seamOf(col); }
          if (make === 'fur') { const k = 2.4, q = hb / k + 0.42 * Math.abs(((th * 11 / PI + Math.floor(hb / k) * 0.5) % 1 + 1) % 1 - 0.5) * 2, t = q - Math.floor(q); if (t < 0.13) col = seamOf(col); }
          if (make === 'metal' && hb > 1) { const q = Math.abs(th - 0.55), s = (1 - ss(0.1, 0.16, q)) * ss(0, 2, hb) * (1 - ss(bW * 0.55, bW * 0.7, hb)); if (s > 0) col = toward(col, WHITE, 0.45 * s); }
          if (seam > 0) col = toward(col, seamOf(col), seam);
          if (hb < 1.3 && (B || det.band !== 'None')) col = toward(col, dark(col, 0.22), 1 - ss(0, 1.3, hb));
          put(X + i, Y + j, col);
        }
      } }
    // --- brim and underside: u round her, v from the crown to the edge
    if (B) { const n = B.n, T = B.top.h, wd = B.wd, cols = B.cols, W = K.W;
      for (const [rect, top] of [[RECT.brim, 1], [RECT.under, 0]]) { const [X, Y, w, h] = rect, base = top ? brim : rgb(c.under), rows = top ? det.rows : 0, bind = det.bind;
        for (let i = 0; i < w; i++) { const u = cl((i + 0.5 - PAD) / (w - 2 * PAD)) * W, i0 = Math.min(W - 1, Math.floor(u)), f = u - i0, wide = mix(wd[i0], wd[i0 + 1], f);
          for (let j = 0; j < h; j++) { const v = cl((j + 0.5 - PAD) / (h - 2 * PAD)) * (top ? T : B.un.h), q = Math.min(1, v / n), out = q * wide; let col = base;
            if (patC && top && c.brim === c.main && d.pat.k === 'tile' && !P.bill) { const r0 = Math.min(n - 1, Math.floor(Math.min(v, n))), g = Math.min(1, v - r0), on = e => mix(mix(cols[i0][r0][e], cols[i0][r0 + 1][e], g), mix(cols[i0 + 1][r0][e], cols[i0 + 1][r0 + 1][e], g), f); col = toward(col, patC, patAt(d.pat, on(0), on(2))); }
            if (rows > 1 && wide > 1.2) { const s = out / wide * rows, t = Math.abs(s - Math.round(s)) * wide / rows; if (Math.round(s) > 0 && Math.round(s) < rows && t < 0.09) col = seamOf(col); }
            if (make === 'straw') { const t = Math.abs(((out / 1.15) % 1) - 0.5); if (t > 0.42) col = seamOf(col); }
            if (type3(d.type) && top) { const k = Math.floor(out / 1.8), t = out / 1.8 - k; if (t > 0.86) col = seamOf(col); }
            if (bind > 0.05 && wide - out < bind * 1.6 && wide > 1) col = trim;
            if (out < 1.1) col = toward(col, dark(col, top ? 0.24 : 0.3), 1 - ss(0, 1.1, out)); if (!top) col = soften(col);
            put(X + i, Y + j, col); } } } }
    // --- band, horns, ears, flat colours
    { const [X, Y, w, h] = RECT.band, stripe = c.stripe && rgb(c.stripe), plate = det.band === 'Plate', cuff = det.band === 'Cuff', lea = det.band === 'Leather', nr = plate ? 22 : 0;
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const u = (i + 0.5 - PAD) / (w - 2 * PAD), v = cl((j + 0.5 - PAD) / (h - 2 * PAD)); let col = band;
        if (stripe && v > 0.36 && v < 0.64) col = stripe;
        if (nr && P.bandH > 1.2) { const s = u * nr, a = (s - Math.floor(s) - 0.5) / nr * TAU * Rm[H], b = (v - 0.5) * P.bandH; if (Math.hypot(a, b) < 0.34) col = seamOf(col); }
        if (cuff && make === 'knit') { const q = Math.cos(u * TAU * 44); if (q > 0.6) col = seamOf(col); } else if (cuff) { const q = Math.abs(((u * 22) % 1) - 0.5) * 2; if (v > 0.62 && v - 0.62 < 0.12 + 0.2 * q && v - 0.62 > 0.2 * q) col = seamOf(col); }
        if (lea && P.bandH > 1.6 && (Math.abs(v - 0.2) < 0.045 || Math.abs(v - 0.8) < 0.045) && (u * 60) % 1 < 0.62) col = toward(col, WHITE, 0.5);
        put(X + i, Y + j, col); } }
    { const [X, Y, w, h] = RECT.horn, a = rgb(c.extra), tipC = d.type === 'Jester' ? a : dark(a, 0.3); for (let i = 0; i < w; i++) { const v = cl((i - PAD) / (w - 2 * PAD)); let col = toward(a, tipC, ss(0.62, 0.7, v)); if (d.type === 'Viking' && v < 0.62 && Math.abs(((v * 9) % 1) - 0.5) > 0.42) col = dark(a, 0.16); for (let j = 0; j < h; j++) put(X + i, Y + j, col); } }
    // a rope's twist and the holes of a cap's strap, drawn
    { const [X, Y, w, h] = RECT.rope, s = seamOf(band), n = Math.round(TAU * Rm[H] / 1.35); for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) { const q = i / w * n + j / h * 1.6; put(X + i, Y + j, q - Math.floor(q) < 0.26 ? s : band); } }
    { const [X, Y, w, h] = RECT.strap, a = soften(dark(brim, 0.25)), s = lum(hex(a)) < 0.2 ? toward(a, WHITE, 0.3) : dark(a, 0.45); for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) { const u = (i / w - 0.5) * 12.5, q = u - Math.round(u); put(X + i, Y + j, Math.abs(u) < 4 && Math.hypot(q * 15, (j - h * 0.5) * 1.7) < 4.6 ? s : a); } }
    { const [X, Y, w, h] = RECT.ear, a = rgb(c.extra), b = rgb(c.inner || c.extra); for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) { const u = (i - PAD) / (w - 2 * PAD), v = (j - PAD) / (h - 2 * PAD), q = (u - 0.75) * 4; put(X + i, Y + j, u > 0.5 && Math.abs(q) < 0.62 && v > 0.14 && v < 0.8 ? b : a); } }
    { const flat = { main, metal: rgb(c.metal), gemA: rgb(c.gemA || '#ff4f7d'), gemB: rgb(c.gemB || '#38a7f5'), pearl: rgb('#fff6e6'), trim, brim, bandc: band, feather: lum(c.trim) < 0.15 || c.trim === c.main ? rgb(c.metal) : trim, second: band, extra: rgb(c.crest || c.extra), dark: soften(dark(brim, 0.25)) };
      CELL.forEach((k, i) => { for (let a = 0; a < 32; a++) for (let b = 496; b < 512; b++) put(i * 32 + a, b, flat[k]); }); }
    x.putImageData(im, 0, 0);
    // a badge on the front: one of the brand kit's icons, one colour
    if (d.icon && window.GRUG_DATA && GRUG_DATA.icons[d.icon.id]) { const [X, Y, w, h] = RECT.crown, onCuff = det.band === 'Cuff', R = Rm[H], sx = (w - 2 * PAD) / (TAU * R);
      const size = P.open ? 3 : onCuff ? 3.4 : d.type === 'Bucket' ? 4.4 : 5, hb = P.open ? bW * 0.5 : onCuff ? 0 : (det.band === 'Rope' ? 1.2 : 0.2) + size * 0.5 + 1.5, sy = (h - 2 * PAD) / (bW - bm[0]);
      if (!onCuff) icon(x, d.icon, X + w / 2, Y + h - PAD - hb * sy, size * sx, size * sy); else { const [bx, by, bw, bh] = RECT.band; icon(x, d.icon, bx + bw / 2, by + bh / 2, (bh - 10) * 1.0 * ((bw - 10) / (TAU * R)) / ((bh - 10) / P.bandH), bh - 10); } }
    return texture(cv);
  }
  const type3 = t => t === 'Kabuto' || t === 'Galea';
  function icon(x, ic, cx, cy, w, h) {
    const svg = GRUG_DATA.icons[ic.id][0]; x.save(); x.translate(cx - w / 2, cy - h / 2); x.scale(w / 16, h / 16); x.fillStyle = ic.col;
    for (const m of svg.matchAll(/<path[^>]*?\sd="([^"]+)"[^>]*>/g)) x.fill(new Path2D(m[1]), /evenodd/.test(m[0]) ? 'evenodd' : 'nonzero'); x.restore();
  }
  // PSX, N64 or Clean, the way the page draws clothes: half size with 16 levels and a 4 x 4 dither; a third with 32 levels, drawn soft
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  function texture(cv) {
    const lk = state.texLook; let out = cv;
    if (lk === 'psx' || lk === 'n64') { const k = lk === 'psx' ? 2 : 3, w = Math.round(TEXW / k), h = Math.round(TEXH / k), c = el('canvas', { width: w, height: h }), x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.drawImage(cv, 0, 0, w, h);
      const im = x.getImageData(0, 0, w, h), a = im.data, ST = 255 / (lk === 'psx' ? 15 : 31);
      for (let y = 0; y < h; y++) for (let i = 0; i < w; i++) { const p = (y * w + i) * 4, t = lk === 'psx' ? (BAYER[(y & 3) * 4 + (i & 3)] + 0.5) / 16 - 0.5 : 0; for (let e = 0; e < 3; e++) a[p + e] = cl(Math.round(a[p + e] / ST + t) * ST, 0, 255); }
      x.putImageData(im, 0, 0); out = c; }
    const t = new THREE.CanvasTexture(out); t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
    if (lk === 'psx') { t.magFilter = THREE.NearestFilter; t.minFilter = THREE.LinearFilter; t.generateMipmaps = false; } else { t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 4; }
    return t;
  }

  // ---------- her hair under it ----------
  const NT = 180, NE = 91, STEP = PI / 90;
  // how far out the hat is in every direction from the middle of her head (0: no hat there), and the rim's height all round
  function coverOf(sh) {
    const take = names => { const p = [], idx = []; for (const { name, G } of sh.parts) if (names.includes(name)) { const P = G.attributes.position, o = p.length / 3; for (let i = 0; i < P.count; i++) p.push(...sh.F.out(P.getX(i), P.getY(i), P.getZ(i))); const I = G.index.array; for (let i = 0; i < I.length; i++) idx.push(I[i] + o); } return idx.length ? new HeadShape(p, idx, MARKS).L : new Float32Array(NT * NE); };
    const crown = take(['Crown']), brim = take(['Underbrim']), skinT = skin.table.T, off = new Float32Array(NT * NE), deep = new Float32Array(NT * NE);
    for (let k = 0; k < off.length; k++) { const a = Math.min(crown[k] || 1e3, brim[k] || 1e3); off[k] = a > 900 ? 1e3 : a - skinT[k] - (crown[k] ? 0.42 : 0.7); deep[k] = crown[k] ? 1e3 : 0; }
    const near = off.slice(); for (let e = 1; e < NE - 1; e++) for (let a = 0; a < NT; a++) for (let u = -1; u < 2; u++) for (let v = -1; v < 2; v++) off[e * NT + a] = Math.min(off[e * NT + a], near[(e + u) * NT + (a + v + NT) % NT]);   // a cell of care all round, for thin bills
    const first = new Float32Array(NT * NE); for (let k = 0; k < first.length; k++) first[k] = Math.min(crown[k] || 1e3, brim[k] || 1e3);
    spread(off, skinT, 1.05); spread(deep, skinT, 1);
    const g = sh.K.g, rim = new Float32Array(72).fill(NaN), rad = new Float32Array(72);
    for (let i = 0; i < g.w * 4; i++) { const f = i / 4, a = Math.floor(f), t = f - a, A = g.id(a, g.h) * 3, B = g.id(a + 1, g.h) * 3, p = sh.F.out(mix(g.P[A], g.P[B], t), mix(g.P[A + 1], g.P[B + 1], t), mix(g.P[A + 2], g.P[B + 2], t)), k = ((Math.round(Math.atan2(p[0], p[2]) / TAU * 72) % 72) + 72) % 72; rim[k] = p[1]; rad[k] = Math.hypot(p[0], p[2]); }
    for (let i = 0; i < 72; i++) if (rim[i] !== rim[i]) { rim[i] = rim[(i + 71) % 72]; rad[i] = rad[(i + 71) % 72]; }
    return { off, deep, first, rim, rad, open: sh.P.open > 0, hood: sh.P.faceH > 2 };
  }
  // the smallest value within reach, growing by `slope` for every unit moved over the skin
  function spread(M, R, slope) {
    for (let pass = 0; pass < 3; pass++) for (const dir of [1, -1]) for (let q = 0; q < M.length; q++) { const k = dir > 0 ? q : M.length - 1 - q, e = Math.floor(k / NT), a = k - e * NT, d = R[k] * STEP, ce = Math.max(0.08, Math.cos((e - 45) * STEP)); let v = M[k];
      const look = (e2, a2, s) => { if (e2 < 0 || e2 >= NE) return; const w = M[e2 * NT + (a2 + NT) % NT] + s * slope; if (w < v) v = w; };
      look(e - dir, a, d); look(e, a - dir, d * ce); look(e - dir, a - 1, d * Math.hypot(1, ce)); look(e - dir, a + 1, d * Math.hypot(1, ce)); M[k] = v; }
  }
  const at = (M, x, y, z, L) => { const e = Math.min(NE - 1.001, Math.max(0, Math.asin(cl(y / L, -1, 1)) / STEP + 45)), a = ((Math.atan2(x, z) / STEP) + NT) % NT, r = Math.floor(e), i = Math.floor(a) % NT, f = e - r, g = a - Math.floor(a), j = (i + 1) % NT; return mix(mix(M[r * NT + i], M[r * NT + j], g), mix(M[(r + 1) * NT + i], M[(r + 1) * NT + j], g), f); };
  function hatHair(cv) {
    if (head.userData.toon) return under2(cv);
    if (!hairSpec) return null; const h = JSON.parse(JSON.stringify(hairSpec)), own = ctx.heads && ctx.heads(), rimAt = a => (own ? own.level(cv.rim[((Math.round(a / 5) % 72) + 72) % 72] / STUD) : cv.rim[((Math.round(a / 5) % 72) + 72) % 72] / STUD) + 4, front = rimAt(0);
    if (!cv.hood) for (const p of h.pts) if (Math.abs(p.a) <= 50 && p.y > 4.78 && p.y < 5.03) p.y = Math.min(p.y, front - 0.1);   // bangs pushed down by the hat, so they still show
    h.tufts = (h.tufts || []).map(t => { t = { ...t }; const up = /Spike|Antenna/.test(t.kind) || (t.kind === 'Bun' && !t.mirror);
      if (up) return cv.open && t.q < 0.6 ? t : null; if (t.kind === 'Bun' && cv.hood) return null;
      const y = Math.min(rimAt(t.a), rimAt(-t.a)) - t.rad * (t.kind === 'Bun' ? 1.05 : 0.75); t.q = Math.max(t.q, 1 + 4.8 - y); t.lift = Math.min(t.lift, t.kind === 'Bun' ? -4 : -12); return t; }).filter(Boolean);
    let g, capN; try { g = C().hairGeo(h); capN = h.tufts.length ? C().hairGeo(Object.assign({}, h, { tufts: [] })).p.length / 3 : g.p.length / 3; } catch (e) { return null; } if (!g) return null;
    return tuckIn(g, capN, cv);
  }
  // a head that brings its own hair (toon.js): that hair, squeezed the same way
  function under2(cv) { const P = orig.attributes.position, n = P.count - hairFrom, p = new Array(n * 3), I = orig.index.array, i = []; for (let k = 0; k < n; k++) { p[k * 3] = -P.getX(hairFrom + k); p[k * 3 + 1] = P.getY(hairFrom + k) + 4; p[k * 3 + 2] = -P.getZ(hairFrom + k); } for (let t = 0; t < I.length; t += 3) if (I[t] >= hairFrom) i.push(I[t] - hairFrom, I[t + 1] - hairFrom, I[t + 2] - hairFrom); return tuckIn({ p, i }, n, cv); }
  function tuckIn(g, capN, cv) {
    const n = g.p.length / 3, out = new Float32Array(n * 3), S = skin.table.T, c = MARKS.c;
    // how far out the hair itself reaches in every direction, so its layers are squeezed together in order, never crossed
    const hp = new Float32Array(capN * 3), hi = []; for (let i = 0; i < capN; i++) { hp[i * 3] = g.p[i * 3] * STUD; hp[i * 3 + 1] = (g.p[i * 3 + 1] - 4) * STUD; hp[i * 3 + 2] = g.p[i * 3 + 2] * STUD; } for (let t = 0; t < g.i.length; t += 3) if (g.i[t] < capN) hi.push(g.i[t], g.i[t + 1], g.i[t + 2]);
    const M = new HeadShape(hp, hi, MARKS).T;
    for (let i = 0; i < n; i++) {
      let x = g.p[i * 3] * STUD - c[0], y = (g.p[i * 3 + 1] - 4) * STUD - c[1], z = g.p[i * 3 + 2] * STUD - c[2]; const L = Math.hypot(x, y, z) || 1, s = at(S, x, y, z, L), o = at(cv.off, x, y, z, L);
      const room = Math.max(0.12, o); let q = Math.min(L, s + room);
      if (i < capN) { const far = at(M, x, y, z, L) - s, k = far > 0.05 ? room / far : 1, mine = L - s; if (k < 1 && mine > 0) q = Math.min(q, s + mine * k - (1 - k) * 0.5 * (1 - cl(mine / far))); }
      if (!cv.open) { const dp = ss(1.2, 3.6, at(cv.deep, x, y, z, L)); q = mix(q, Math.min(q, s - 1.4), dp); }
      const k = q / L; out[i * 3] = x * k + c[0]; out[i * 3 + 1] = y * k + c[1]; out[i * 3 + 2] = z * k + c[2];
    }
    return { p: out, i: g.i, capN };
  }
  // the head's mesh with that hair in place of its own
  function headWith(hair, cv) {
    const P = orig.attributes.position, N = orig.attributes.normal, U = orig.attributes.uv, n = hair ? hair.p.length / 3 : 0, m = hairFrom + n, p = new Float32Array(m * 3), nn = new Float32Array(m * 3), u = new Float32Array(m * 2), I = orig.index.array, idx = [];
    p.set(P.array.subarray(0, hairFrom * 3)); if (cv && ctx.heads && ctx.heads() && ctx.heads().worn) { const S = skin.table.T, c = MARKS.c, f = hs / STUD; for (let i = 0; i < hairFrom; i++) { const x = -p[i * 3] / f - c[0], y = p[i * 3 + 1] / f - c[1], z = -p[i * 3 + 2] / f - c[2], L = Math.hypot(x, y, z) || 1; if (y < 2) continue; const q = at(S, x, y, z, L) + Math.max(0, at(cv.off, x, y, z, L) - 0.15); if (L > q) { const k = q / L; p[i * 3] = -(x * k + c[0]) * f; p[i * 3 + 1] = (y * k + c[1]) * f; p[i * 3 + 2] = -(z * k + c[2]) * f; } } }   // a pointed head stays inside its hat
    nn.set(N.array.subarray(0, hairFrom * 3)); u.set(U.array.subarray(0, hairFrom * 2));
    for (let t = 0; t < I.length; t += 3) if (I[t] < hairFrom && Math.min(P.getY(I[t]), P.getY(I[t + 1]), P.getY(I[t + 2])) / hs * STUD < MARKS.top - 0.05) idx.push(I[t], I[t + 1], I[t + 2]);
    if (hair) { const hu = U.getX(U.count - 1), hv = U.getY(U.count - 1); for (let i = 0; i < n; i++) { const k = hairFrom + i; p[k * 3] = -hair.p[i * 3] / STUD * hs; p[k * 3 + 1] = hair.p[i * 3 + 1] / STUD * hs; p[k * 3 + 2] = -hair.p[i * 3 + 2] / STUD * hs; u[k * 2] = hu; u[k * 2 + 1] = hv; } for (const i of hair.i) idx.push(i + hairFrom); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nn, 3)); g.setAttribute('uv', new THREE.BufferAttribute(u, 2)); g.setIndex(idx);
    if (hair) { const keep = nn.slice(0, hairFrom * 3); g.computeVertexNormals(); g.attributes.normal.array.set(keep); }
    // the black outline leaves out the squeezed inside of the hair and the long slivers where a fringe steps down to the
    // sides: they would show through as stray lines (hairGeo's columns are 40 points: 31 down the outside, 3 for the lip, the inside)
    const thin = (a, b, c) => { const e = (i, j) => [0, 1, 2].map(k => p[j * 3 + k] - p[i * 3 + k]), u = e(a, b), v = e(a, c), w = e(b, c), long = Math.max(Math.hypot(...u), Math.hypot(...v), Math.hypot(...w)), area = Math.hypot(u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]); return long * long > 7 * area; };
    const line = g.clone(), li = []; for (let t = 0; t < idx.length; t += 3) { const q = [0, 1, 2].map(e => idx[t + e] - hairFrom); if (q[0] >= 0 && q[0] < hair.capN) { const row = Math.min(...q.map(v => v % 40)); if (row > 33 || (row < 30 && row > 3 && thin(idx[t], idx[t + 1], idx[t + 2]))) continue; } li.push(idx[t], idx[t + 1], idx[t + 2]); } line.setIndex(li); g.userData.line = line;
    return g;
  }

  // ---------- on and off ----------
  let cur = null, worn = null;   // cur: her hat's data; worn: { h, mesh, geo } what hangs on the head now
  const setHeadGeo = g => { head.geometry = g; head.children.forEach(k => { if (k.userData.isOutline) k.geometry = g.userData.line || g; }); };
  function strip() { if (!worn) return; head.remove(worn.mesh); worn.mesh.material.dispose(); worn.mesh.children[0].material.dispose(); if (head.geometry !== orig) { const g = head.geometry; setHeadGeo(orig); if (g.userData.line) g.userData.line.dispose(); g.dispose(); } worn.away.forEach(o => { o.visible = true; }); if (worn.glasses) worn.glasses.position.y = 0; worn = null; }
  function put(d) {
    if (!head) return; strip(); if (!d) return;
    fitHead(); const h = build(d), mat = h.mat ? h.mat() : finish(new THREE.MeshToonMaterial({ map: h.tex, gradientMap: ramp, side: THREE.DoubleSide }), KIND[d.type][1]), mesh = new THREE.Mesh(h.geo, mat); mesh.name = 'Hat'; mesh.castShadow = true; mesh.scale.setScalar(hs);
    head.add(mesh); const s = new THREE.Vector3(); head.updateWorldMatrix(true, true); mesh.matrixWorld.decompose(new THREE.Vector3(), new THREE.Quaternion(), s);
    const lm = (h.lineMat || (w => outlineMat(w, null)))(OUTLINE / Math.max(1e-4, s.x)), lk = 'hat-line' + (OUTLINE / s.x).toFixed(4); if (!h.lineMat) lm.customProgramCacheKey = () => lk;   // its own program: the width is written into the shader
    const ol = new THREE.Mesh(h.line, lm); ol.userData.isOutline = true; mesh.add(ol); if (h.extra) h.extra(mesh);
    setHeadGeo(headWith(hatHair(h.cover), h.cover));
    // headphones, and goggles pushed up into the hair, are put away under a hat
    const away = []; let glasses = null; for (const k of head.children) { if (k === mesh || k.userData.isOutline || !k.geometry) continue; if (/Headphones/i.test(k.name) || (/Glasses/i.test(k.name) && raised(k, h.cover))) { if (k.visible) { k.visible = false; away.push(k); } } else if (/Glasses/i.test(k.name)) { glasses = k; k.position.y = h.cover.face ? 0 : -under(k, h.cover) * hs / STUD; } }
    worn = { h, mesh, d, away, glasses };
  }
  // the page's toon light and soft edges; cloth, straw and knit are matt, so the shine is left to metal
  function finish(m, make) {
    soft(m); if (make === 'metal') return m; const was = m.onBeforeCompile;
    m.onBeforeCompile = (sh, r) => { was.call(m, sh, r); sh.fragmentShader = sh.fragmentShader.replace('40.0) * 0.12)', '40.0) * 0.015)').replace('(0.2 + 0.6 * lit)', '(0.08 + 0.3 * lit)'); }; m.customProgramCacheKey = () => 'hat-matt'; return m;
  }
  function raised(m, cv) { m.geometry.computeBoundingBox(); const b = m.geometry.boundingBox; return cv.shut || (cv.hood && !cv.face) ? true : (b.min.y + b.max.y) / 2 / hs * STUD > cv.rim[0] - 0.8; }
  // glasses slide down her nose a little, until their arms are clear of the hat (at most a fifth of a stud)
  function under(m, cv) {
    const P = m.geometry.attributes.position, pts = [], c = MARKS.c; for (let i = 0; i < P.count; i += 3) pts.push([-P.getX(i) / hs * STUD, P.getY(i) / hs * STUD - c[1], -P.getZ(i) / hs * STUD]);
    for (let d = 0; d < 3; d += 0.3) { let n = 0; for (const [x, y, z] of pts) { const L = Math.hypot(x, y - d, z), e = Math.round(Math.asin((y - d) / L) / STEP + 45), a = ((Math.round(Math.atan2(x, z) / STEP) % NT) + NT) % NT; if (L > cv.first[e * NT + a] - 0.35) n++; } if (n < 4) return d; }
    return 3;
  }
  const refresh = () => { if (head) put(cur); };
  // the studio's new head (every time her head, face, hair or accessories change)
  function attach(m) { worn = null; head = m && m.isMesh ? m : null; if (!head) return; orig = head.geometry; readHead(); if (cur) try { put(cur); } catch (e) { console.warn('hat', e); strip(); } }
  async function wear(it) { await load(); cur = JSON.parse(JSON.stringify(it.design || it)); put(cur); }
  function takeOff() { cur = null; if (head) strip(); }
  const isOn = it => !!cur && cur.type === it.kind && cur.seed === it.design.seed;

  // ---------- pictures: her wearing it, put on and taken off again before a frame is drawn ----------
  function shootBatch(items, shoot) { return items.map(it => { const was = cur; try { if (!sheet || !head) return null; cur = it.design; put(it.design); const u = shoot(framing()); return u; } catch (e) { console.warn('hat picture', e); return null; } finally { cur = was; try { put(cur); } catch (e) {} } }); }   // while its picture is taken she wears it, so a closed one hides her ears

  function framing() {   // the hat and her face, whatever the hat's size
    head.updateWorldMatrix(true, true); const b = new THREE.Box3().setFromObject(worn.mesh), s = b.getSize(new THREE.Vector3()), hb = new THREE.Vector3(0, 0, 0).applyMatrix4(head.matrixWorld), top = b.max.y, low = Math.min(b.min.y, hb.y - 0.02);
    return { kind: 'hat', size: Math.max(0.5, (top - low) * 1.16, Math.max(s.x, s.z) * 1.04), up: (top + low) / 2 - hb.y };
  }

  // ---------- Fine-tune: four sliders ----------
  let timer = 0; const later = () => { clearTimeout(timer); timer = setTimeout(() => { if (cur) put(cur); }, 90); };
  function buildUI(host, slider) {
    const f = v => v > 0 ? '+' + v : v;
    slider(host, 'Size', 0, 25, 0, f, v => { fit.size = v; later(); }, 'hatSize'); slider(host, 'Up and down', -20, 40, 0, f, v => { fit.up = v; later(); }, 'hatUp');
    slider(host, 'Tilt', -25, 30, 0, f, v => { fit.tilt = v; later(); }, 'hatTilt'); slider(host, 'Height', -30, 50, 0, f, v => { fit.tall = v; later(); }, 'hatTall');
  }
  let lookWas = null; const tick = () => { helms.sync(); if (state.texLook !== lookWas) { lookWas = state.texLook; if (cur && head) put(cur); } };
  // helmets, worn as a hat is (helmets.js)
  const helms = makeHelmets({ ...ctx, H: { fit, spread, marks: () => MARKS, fitHead: () => fitHead(), headKey: () => (fitHead(), fitHead.key), skinT: () => skin.table.T, worn: () => worn && worn.h, ready: () => !!(head && sheet), design: () => cur, put: d => { cur = d; put(d); }, tileAt, icon: (x, id, cx, cy, s, col) => icon(x, { id, col }, cx, cy, s, s) } });
  load().catch(() => {});
  return { shape: { fit: () => fitHead(), cover: sh => coverOf(sh), wrap: cv => headWith(hatHair(cv)), set: g => setHeadGeo(g), get ready() { return !!head && !!skin; }, get orig() { return orig; } }, kinds, item, find, wear, takeOff, isOn, attach, refresh, tick, shootBatch, buildUI, load,
    helms, kinds: [...helms.kinds, ...kinds], find: helms.mixed(find),   // helmets among the hats
    random: async (col) => { const f = helms.mixed(find)(helms.from(), 1, { col }).items[0]; await wear(f); return f; },
    get design() { return cur; }, get info() { return worn && { tris: worn.h.tris, away: worn.away.map(o => o.name), rim: worn.h.cover.rim, cover: worn.h.cover, sh: worn.h.sh }; }, covers: k => !!worn && worn.away.some(o => o.name === ({ eyewear: 'Glasses', sound: 'Headphones' })[k]),
    exportHat: () => cur ? JSON.parse(JSON.stringify(cur)) : null, importHat: async d => { if (d && d.kind === 'grug-hat' && (helms.knows(d) || typeIndex(d.type) >= 0)) await wear(d); else takeOff(); } };
}
