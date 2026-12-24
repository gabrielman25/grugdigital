/* Her accessories, made new for this page (December 2026): glasses, shades, goggles, headphones, earrings and necklaces.

   - A piece is data ({ kind: 'grug-gear', dept, model, seed, cols… }). item(dept, n) is always the same piece, and what is saved
     in the character's JSON is the piece's data, so an old file never changes.
   - gear-kit.js is the workshop (solids with thickness, creases, outline normals), gear-fit.js measures the head it gets,
     gear-eyes.js, gear-ears.js, gear-lobes.js (earrings) and gear-neck.js hold the models, gear-charms.js the little things that
     hang from them. gear-body.js measures her neck and chest with her clothes on; a necklace is laid on her again whenever
     her shape or her clothes change. Nothing here changes the studio's own pieces: a character saved with one of
     those still wears it, and picking a new piece takes the old one of its kind off.
   - The meshes hang on the Head mesh under the names the studio uses ('Glasses', 'Headphones'), so hats.js keeps treating them
     the way it does: glasses slide under a brim, raised goggles and headphones make way for a hat.
   - Hair under a strap, a headband or a cushion is pressed in (a copy of the head's mesh; the studio's is never changed). */
import { TAU, PI, cl, mix, ss, add, sub, dot, norm, mirror, Kit } from './gear-kit.js';
import { HeadFit, eyesFromPicture } from './gear-fit.js';
import { EYE_MODELS, buildEyewear } from './gear-eyes.js';
import { EAR_MODELS, buildSound } from './gear-ears.js';
import { LOBE_MODELS, buildLobes } from './gear-lobes.js';
import { NECK_MODELS, buildNeck } from './gear-neck.js';
import { U, makeBody } from './gear-body.js';
import { NATURAL } from './gear-charms.js';
import * as lite from './gear-lite.js';   // light shapes, and what is drawn instead of built
const { charm } = lite;
import { BAG_MODELS, BAG_PARTS, BAG_OPT, BAG_HAS, BAG_CHARMS, FLAPS, bagNow, buildBag } from './gear-bags.js';
import { makeCustom } from './gear-custom.js';
import { BLADE_MODELS, buildBlade } from './gear-blades.js';
import { EYE_CUSTOM, SOUND_CUSTOM, LOBE_CUSTOM, NECK_CUSTOM, SWORD_CUSTOM } from './gear-parts.js';

// ---------- colours: the clean, full ones the hats come in ----------
const rgb = h => { const v = parseInt(h.slice(1), 16); return [v >> 16 & 255, v >> 8 & 255, v & 255]; };
const hex = c => '#' + c.map(v => Math.round(cl(v, 0, 255)).toString(16).padStart(2, '0')).join('');
const lum = h => { const [r, g, b] = rgb(h); return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255; };
const toward = (a, b, t) => hex(rgb(a).map((v, i) => v + (rgb(b)[i] - v) * t)), INK = '#1f1a17', WHITE = '#ffffff', shade = (a, t) => toward(a, INK, t), tint = (a, t) => toward(a, WHITE, t);
const seam = a => lum(a) < 0.14 ? tint(a, 0.2) : shade(a, 0.3);
export const VIVID = { red: ['#e8323c', '#d91e4a'], orange: ['#ff8a1f', '#ff7043'], yellow: ['#ffd23a', '#ffe27a'], green: ['#2fb866', '#8fdc4a', '#17a08a'], blue: ['#2f6bf0', '#38a7f5', '#1f3fae'], purple: ['#8a4be0', '#b78bff'], pink: ['#ff5fa8', '#ff9ecb'], black: ['#1b1b20', '#2a2a33'], white: ['#ffffff', '#f7f1e6'] };
const FAMS = Object.keys(VIVID), GOLD = '#ffc93c', SILVER = '#cfd8e3', ROSE = '#ffb3a0', BRONZE = '#e59a4e';
const PAIR = { red: ['white', 'yellow', 'black', 'blue', 'pink'], orange: ['white', 'blue', 'black', 'purple'], yellow: ['blue', 'pink', 'black', 'white', 'red'], green: ['white', 'yellow', 'pink', 'black'], blue: ['white', 'yellow', 'orange', 'pink'], purple: ['yellow', 'pink', 'white', 'green'], pink: ['white', 'red', 'purple', 'blue'], black: ['pink', 'yellow', 'white', 'red', 'green'], white: ['blue', 'red', 'pink', 'black', 'green'] };
const WORD = { '#d91e4a': 'Ruby', '#ff7043': 'Coral', '#ffe27a': 'Butter', '#8fdc4a': 'Lime', '#17a08a': 'Teal', '#38a7f5': 'Sky', '#1f3fae': 'Navy', '#b78bff': 'Lavender', '#ff9ecb': 'Blush', '#f7f1e6': 'Cream', '#2a2a33': 'Charcoal', [GOLD]: 'Gold', [SILVER]: 'Silver', [ROSE]: 'Rose gold', [BRONZE]: 'Bronze' };
const FAM_OF = Object.assign({ [GOLD]: 'yellow', [SILVER]: 'white', [ROSE]: 'pink', [BRONZE]: 'orange' }, ...FAMS.map(f => Object.fromEntries(VIVID[f].map(c => [c, f]))));
const famOf = c => { if (FAM_OF[c]) return FAM_OF[c]; const a = rgb(c); let b = 'red', e = 1e9; for (const [k, f] of Object.entries(FAM_OF)) { const q = rgb(k), v = (a[0] - q[0]) ** 2 + (a[1] - q[1]) ** 2 + (a[2] - q[2]) ** 2; if (v < e) { e = v; b = f; } } return b; };
const rngOf = seed => { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
// lenses: [top, middle, bottom] of a tint or a mirror
const LENSES = { smoke: ['#23242c', '#34363f', '#5a5d69'], rose: ['#ff4f8f', '#ff7fae', '#ffb3d0'], sun: ['#ff7a1a', '#ffa51f', '#ffd04a'], sea: ['#1f6fe8', '#39a2f7', '#8fe0ff'], leaf: ['#159a5c', '#3cc46a', '#a6ec7a'], grape: ['#6a35c9', '#9360ea', '#cdb0ff'], cherry: ['#c3143c', '#ea3350', '#ff8a8a'], honey: ['#a85a10', '#d98420', '#f7c04a'] };
const MIRRORS = { sunset: ['#7a2fd0', '#ff4f8f', '#ffb52e'], ocean: ['#1238a8', '#1f8cf0', '#7af0e0'], fire: ['#d3122f', '#ff6a1a', '#ffe04a'], lime: ['#0f7f5a', '#3fd06a', '#eaff6a'], candy: ['#ff4fa8', '#b06bff', '#5ad0ff'], gold: ['#c97a10', '#ffb52e', '#fff0a0'], chrome: ['#5a6a80', '#aab8c8', '#f2f7ff'] };
// tiles of the pattern sheet that read well on a strap or a cup, and how much of each is the pattern's colour
const TILES = [1, 2, 6, 7, 14, 15, 60, 61, 62, 68, 69, 74, 84, 85, 86, 88, 89, 90, 118, 139, 142, 143, 163, 164];
export const ICONS = ['star', 'heart', 'gem', 'paw_print', 'controller', 'joystick', 'rocketship', 'trophy', 'magic_wand', 'cube', 'coin', 'stars', 'castle', 'bone', 'play', 'gift', 'key'];

export function makeGear(ctx) {
  const { THREE, soft, ramp, el, state, getFrame, OUTLINE } = ctx, outlineOn = ctx.outlineOn || (() => true);
  const C = () => { const W = getFrame(); return W && W.__creator; };

  // ---------- the endless lists ----------
  const PLACE = { eyewear: 'head', sound: 'head', earrings: 'head', necklaces: 'body', purses: 'hip', back: 'sword' };
  const DEPTS = {
    eyewear: { label: 'Glasses', name: 'Glasses', kinds: [['clear', 'Glasses'], ['shades', 'Shades'], ['goggles', 'Goggles']], models: EYE_MODELS, build: buildEyewear, design: designEyes, custom: EYE_CUSTOM, small: q => { const o = buildEyewear(sized(q), headFor(q)); let z = 0; for (const e of o.kit.parts) for (const p of e.s.p) z = Math.max(z, p[2]); return { ...o, yaw: 0.3, aim: o.up ? null : [0.03, o.box ? o.box[1] : H.eye.y, z - 0.05], span: H.half * 2.35 }; },
      order: ['thick', 'heart', 'ski', 'round', 'catshade', 'pilot', 'browline', 'shutter', 'moto', 'cat', 'aviator', 'steam', 'big', 'star', 'visor', 'swim', 'hex', 'butterfly', 'shade', 'weld', 'flower', 'pixel', 'oval'] },
    sound: { label: 'Headphones', name: 'Headphones', kinds: null, models: EAR_MODELS, build: buildSound, design: designSound, custom: SOUND_CUSTOM, small: (q, part) => ({ ...buildSound(sized(q), headFor(q)), yaw: part ? 0.95 : 0.72, aim: part ? [Math.abs(H.ear.L[0]) + 0.1, H.ear.L[1] + 0.06, H.ear.L[2]] : null, span: 1.0 }), order: Object.keys(EAR_MODELS) },
    earrings: { label: 'Earrings', name: 'Earrings', kinds: [['hoops', 'Hoops'], ['drops', 'Drops'], ['studs', 'Studs']], models: LOBE_MODELS, build: buildLobes, design: designLobes, custom: LOBE_CUSTOM, small: q => { const o = buildLobes(sized(q), Object.assign(Object.create(H), { one: 1, fit: {}, lobe: null, lobes: { L: [0, 0, 0], R: [0, 0, 0] } })), kit = new Kit(); kit.parts = o.kit.parts.concat(o.swing ? o.swing.kit.parts : []); return { kit, yaw: 0.95 }; }, order: Object.keys(LOBE_MODELS) },
    necklaces: { label: 'Necklace', name: 'Necklace', kinds: [['pendant', 'Pendants'], ['chain', 'Chains'], ['beads', 'Beads'], ['choker', 'Chokers']], models: NECK_MODELS, build: buildNeck, design: designNeck, custom: NECK_CUSTOM, small: q => { const kit = buildNeck(q, BODY.measure()).kit; let y = 9; for (const e of kit.parts) for (const p of e.s.p) y = Math.min(y, p[1]); return { kit, yaw: 0.2, aim: y < 3.4 ? [0, y + 0.42, 0.7] : null, span: y < 3.4 ? 1.0 : 0 }; }, order: Object.keys(NECK_MODELS) },
    purses: { label: 'Bag', name: 'Bag', kinds: [['flap', 'Handbags'], ['zip', 'Zip bags'], ['box', 'Boxes'], ['fun', 'Fun shapes']], models: BAG_MODELS, build: buildBag, design: designBag, order: Object.keys(BAG_MODELS),
      custom: { opts: d => BAG_OPT[d.model], parts: BAG_PARTS, now: bagNow, pattern: d => BAG_HAS.pattern(d.model), patOn: d => ['flap', 'quilt', 'envelope', 'messenger', 'satchel', 'camera'].includes(d.model), badge: d => BAG_HAS.badge(d.model), charm: () => true, sliders: d => BAG_HAS.sliders(d.model), fit: [['size', 'Size', -30, 40], ['low', 'Lower', -30, 40]], strapPats: [['plain', 'Stitched'], ['stripes', 'Stripes'], ['check', 'Checks'], ['dots', 'Dots']], partPic: { strap: 'strap' },
        colors: { main: 'Bag', flap: 'Front', pat: 'Pattern', trim: 'Trim', strap: 'Strap', second: 'Details', third: 'Extras', metal: 'Metal', a: 'Charm', b: 'Charm 2', gemA: 'Lens', straw: 'Basket', leaf: 'Leaf', rind: 'Rind', cork: 'Dough', cheek: 'Cheeks', pearl: 'Pearls', glow: 'Light' }, follow: { main: ['flap', 'trim'], trim: ['strap'] },
        asModel: (d, m) => { const o = bagNow(d), q = JSON.parse(JSON.stringify(d)); for (const k of Object.keys(o)) { delete q[k]; if (o[k] !== null && BAG_OPT[m][k] && BAG_OPT[m][k].includes(o[k]) && BAG_OPT[d.model][k]) q[k] = o[k]; } q.strap = o.strap; if (o.badge && BAG_HAS.badge(m)) q.badge = o.badge; for (const k of ['handle', 'corner', 'long', 'patch', 'tassel', 'inner', 'shiny', 'lock']) delete q[k]; if (!BAG_HAS.pattern(m)) q.pat = null; if (m === 'quilt') q.pat = { k: 'quilt', col: q.pat && q.pat.col }; if (FLAPS.includes(m) && FLAPS.includes(d.model)) { delete q.base; delete q.flapS; delete q.close; delete q.pocket; } q.model = m; return q; } } },
    back: { label: 'Sword', name: 'Sword', kinds: [['swords', 'Swords'], ['curved', 'Curved'], ['magic', 'Magic'], ['fun', 'Fun']], models: BLADE_MODELS, build: buildBlade, design: designBlade, custom: SWORD_CUSTOM, small: (q, part) => { const o = buildBlade(q, null, { part: part || 'all' }), c = Math.SQRT1_2; for (const e of o.kit.parts) e.s = { ...e.s, p: e.s.p.map(p => [(p[0] + p[1]) * c, (p[1] - p[0]) * c, p[2]]) }; return { kit: o.kit, yaw: 0.3 }; }, order: Object.keys(BLADE_MODELS) },
  };
  /* More kinds from other files: ctx.moreGear is a list of functions, each given the workshop's tools and giving back { id: kind }.
     What a kind holds is written down in NOTES.md ("A new kind of accessory"). */
  const addKind = (id, D) => { PLACE[id] = D.place || 'head'; DEPTS[id] = { name: D.label, kinds: null, order: Object.keys(D.models), added: 1, ...D }; }, onHead = () => ['sound', 'eyewear', 'earrings', ...Object.keys(DEPTS).filter(k => DEPTS[k].added && PLACE[k] === 'head')];
  // a head piece's own size, and her head as it wants it
  const sized = q => ({ ...q, size: (q.size || 1) * (1 + ((q.fit || {}).size || 0) / 100) }), headFor = q => { const f = q.fit || {}; return Object.assign(Object.create(H), { eye: { ...H.eye, y: H.eye.y + (q.dept === 'eyewear' ? (f.up || 0) / 100 : 0) }, fit: f }); };
  const cache = new Map();
  function design(dept, n) {
    const D = DEPTS[dept], r = rngOf(n * 104729 + 911 + dept.length * 7919), model = D.order[n % D.order.length], M = D.models[model], pick = a => a[Math.floor(r() * a.length)];
    let fam = pick(FAMS); if ((fam === 'black' || fam === 'white') && r() < 0.45) fam = pick(FAMS); const f2 = pick(PAIR[fam]), cols = { main: pick(VIVID[fam]), second: pick(VIVID[f2]), third: pick(VIVID[pick(PAIR[f2].filter(x => x !== fam))]), metal: pick([GOLD, GOLD, SILVER, SILVER, ROSE]) };
    const d = { kind: 'grug-gear', version: 1, dept, model, seed: 1 + Math.floor(r() * 9000), cols }; const most = D.design(d, r, pick, M, fam) || cols.main; if (D.custom && D.custom.vary && n >= D.order.length * 2) { const q = rngOf(d.seed * 7919 + n); D.custom.vary(d, q, a => a[Math.floor(q() * a.length)], 0); }; fam = famOf(most);
    const word = WORD[most] || fam[0].toUpperCase() + fam.slice(1); d.name = (d.word || word) + ' ' + (d.what || M[0]); delete d.word; delete d.what; return { cat: 'gear', dept, n, design: d, kind: M[1], main: most, fam, name: d.name };
  }
  function item(dept, n) { const k = dept + n; let it = cache.get(k); if (!it) { it = design(dept, n); cache.set(k, it); if (cache.size > 4000) cache.delete(cache.keys().next().value); } return it; }
  // the next count pieces from number `from` that match { kind, col }: { items, next }
  function find(dept, from, count, f = {}) {
    const D = DEPTS[dept], N = D.order.length, items = []; let n = from;
    for (let tries = 0; items.length < count && tries < count * N * 40; tries++, n++) { if (f.kind && D.models[D.order[n % N]][1] !== f.kind) continue; const it = item(dept, n); if (!f.col || it.fam === f.col) items.push(it); }
    return { items, next: n };
  }
  // what a pair of glasses is made of
  function designEyes(d, r, pick, M, fam) {
    const c = d.cols, S = M[2], kind = M[1];
    d.gap = +(0.05 + r() * 0.04).toFixed(3); d.size = +(0.97 + r() * 0.1).toFixed(3);
    c.pad = '#ffe6cf'; c.tip = c.main; c.arm = c.main; c.dark = '#26242b';
    if (kind !== 'goggles') {
      if (S.metal) { d.metalFrame = 1; const m = r(); if (m < 0.3) c.metal = c.main; c.tip = r() < 0.6 ? c.second : c.dark; }
      if (S.brow) { d.metalFrame = 0; c.tip = c.main; }
      if (!S.metal) { d.inlay = r() < 0.55 ? 1 : 0; d.rivets = 1; d.gems = r() < 0.75 ? 1 : 0; d.half = !d.inlay && r() < 0.35 ? 1 : 0; c.arm = r() < 0.5 ? c.second : c.main; c.tip = c.arm === c.main ? (r() < 0.4 ? c.second : c.main) : c.main; d.stripe = r() < 0.22 ? 1 : 0; d.plaque = pick([0, 'bar', 'dot', 0]); }
      if (d.model === 'aviator') d.browpad = r() < 0.6 ? 1 : 0;
      if (kind === 'clear') d.lens = r() < 0.7 ? { t: 'clear' } : { t: 'tint', c: pick(Object.keys(LENSES)), a: 0.34 };
      else if (r() < 0.55) d.lens = { t: 'tint', c: r() < 0.3 ? 'smoke' : pick(Object.keys(LENSES)), a: 0.9 }; else d.lens = { t: 'mirror', c: pick(Object.keys(MIRRORS)) };
      if (d.model === 'pixel') { c.main = r() < 0.5 ? VIVID.black[0] : c.main; d.inlay = 0; d.half = 0; d.lens = { t: 'tint', c: 'smoke', a: 0.96 }; c.arm = c.tip = c.main; }
      c.gemA = pick(VIVID[pick(['red', 'pink', 'blue'])]); c.gemB = pick(VIVID[pick(['white', 'green', 'purple'])]);
      return S.metal ? c.metal : c.main;
    }
    c.strap = c.second; c.pad = lum(c.main) < 0.2 ? '#4a4652' : shade(c.main, 0.62); d.up = d.model !== 'swim' && r() < 0.3 ? 1 : 0;
    if (r() < 0.6) d.pat = r() < 0.4 ? { k: 'stripes', col: c.third === c.strap ? c.main : c.third } : { k: 'tile', i: pick(TILES), col: c.main === c.strap ? c.third : c.main };
    if (['ski', 'moto'].includes(d.model)) { d.half = r() < 0.3 ? 1 : 0; d.lens = { t: 'mirror', c: pick(Object.keys(MIRRORS)) }; return c.main; }
    if (d.model === 'swim') { c.pad = tint(c.main, 0.35); c.strapC = c.second; d.lens = r() < 0.6 ? { t: 'tint', c: pick(['sea', 'smoke', 'sun', 'leaf', 'rose', 'grape']), a: 0.72 } : { t: 'mirror', c: pick(Object.keys(MIRRORS)) }; return c.main; }
    const LEATHER = ['#a8622c', '#7c4524', '#c98544']; if (r() < 0.55) { c.pad = pick(LEATHER); c.strap = pick([c.pad, shade(c.pad, 0.15)]); d.pat = null; } else c.pad = c.second, c.strap = c.main;
    c.strapC = c.strap; d.cupMetal = r() < 0.6 ? 1 : 0; c.cup = d.cupMetal ? (d.model === 'steam' ? pick([BRONZE, GOLD, BRONZE]) : pick([SILVER, GOLD, BRONZE])) : c.main; if (c.cup === c.metal) c.metal = c.cup === SILVER ? GOLD : SILVER;
    if (d.model === 'weld') { c.cup = d.cupMetal ? '#3a3944' : c.main; d.lens = { t: 'tint', c: pick(['leaf', 'smoke', 'sun', 'sea']), a: 0.94 }; } else d.lens = r() < 0.6 ? { t: 'tint', c: pick(['honey', 'sun', 'sea', 'leaf', 'smoke', 'cherry']), a: 0.78 } : { t: 'mirror', c: pick(Object.keys(MIRRORS)) };
    d.side = r() < 0.5 ? 1 : -1; return d.model === 'weld' && d.cupMetal ? c.strap : c.cup;
  }
  function designSound(d, r, pick, M) {
    const c = d.cols, S = M[2]; c.pad = r() < 0.35 ? c.main : r() < 0.6 ? c.second : lum(c.main) > 0.4 ? '#2c2a33' : '#f4efe6'; c.band = r() < 0.55 ? c.main : c.second; c.bandIn = c.pad; c.cap = c.main === c.band ? c.second : c.main; c.dark = '#26242b'; c.glow = pick(['#7dffb0', '#7ae7ff', '#ff8ad8', '#ffe66b']); c.inner = c.second;
    if (S.design) S.design(d, r, pick, { VIVID, shade, tint, lum, GOLD, SILVER, BRONZE });
    if (!d.cap) { const k = r(); d.cap = S.cap || (k < 0.42 ? { k: 'icon', id: pick(ICONS) } : k < 0.62 ? { k: 'rings' } : k < 0.8 ? { k: 'tile', i: pick(TILES) } : { k: 'plain' }); }
    if (c.cap === c.main) c.cap = c.second; if (c.badge === undefined) c.badge = [c.main, c.third, WHITE, INK].map(x => [x, Math.abs(lum(x) - lum(c.cap))]).sort((a, b) => (b[1] > 0.22) - (a[1] > 0.22))[0][0];
    return c.main;
  }

  // jewelry: the metal, the charm's own colours, a row of colours for beads
  const SAY = { berry: 'strawberry', bolt: 'lightning', drop: 'teardrop', cone: 'ice cream', note: 'music note', lock: 'padlock', disco: 'disco ball', candy: 'candy cane' };
  function jewel(d, r, pick) {
    const c = d.cols, near = x => ['red', 'orange', 'yellow', 'green', 'blue', 'purple', 'pink'].filter(f => f !== x); Object.assign(c, { white: WHITE, pearl: '#fff4ea', leaf: '#2fb866', cork: '#e6ac68', dark: '#26242b', cord: pick(['#26242b', '#7c4524', '#a8622c', c.second]) });
    c.eye = c.main === VIVID.yellow[0] || c.main === VIVID.yellow[1] ? WHITE : VIVID.yellow[0]; c.a = c.main; c.b = c.second; c.gemA = lum(c.main) < 0.14 || c.main === WHITE ? pick([VIVID.red[0], VIVID.blue[1], VIVID.green[0], VIVID.pink[0]]) : c.main; c.gemB = pick([c.second, WHITE, c.third]); if (c.gemB === c.gemA) c.gemB = WHITE; if (c.gemB === WHITE && c.metal === SILVER) c.gemB = [VIVID.pink[0], VIVID.blue[1], VIVID.yellow[0]].find(x => x !== c.gemA);
    c.metal2 = c.metal === GOLD ? SILVER : GOLD;
    const f0 = FAM_OF[c.main], pal = near(f0).sort(() => 0); for (let i = 0; i < 5; i++) { const k = Math.floor(r() * pal.length); c['c' + i] = i === 0 && f0 !== 'black' ? c.main : pick(VIVID[pal.splice(k, 1)[0]]); }
  }
  const charmed = (d, r, pick, L) => { d.charm = pick(L); const N = NATURAL[d.charm]; if (N && r() < 0.6) { d.cols.a = N[0]; if (N[1]) d.cols.b = N[1]; } if (d.cols.b === d.cols.a) d.cols.b = lum(d.cols.a) > 0.75 ? VIVID.pink[0] : WHITE; if (d.charm === 'dice') { d.cols.b = lum(d.cols.a) > 0.6 ? '#26242b' : WHITE; } if (d.charm === 'bell' || d.charm === 'coin' || d.charm === 'disco') return d.cols.metal; if (d.charm === 'drop' || d.charm === 'gem') return d.cols.gemA; return d.charm === 'pearl' ? WHITE : d.cols.a; };
  function rowOf(d, r, pick, metalToo) { const k = r(); d.seq = k < 0.3 ? ['main'] : k < 0.6 ? ['main', 'second'] : k < 0.78 ? ['main', 'second', 'third'] : ['c0', 'c1', 'c2', 'c3', 'c4']; if (k >= 0.78) d.word = 'Rainbow'; if (metalToo && r() < 0.4 && k < 0.6) d.seq = ['main', 'metal']; }
  function designLobes(d, r, pick, M) {
    jewel(d, r, pick); const c = d.cols, m = d.model, S = M[2]; d.size = +(0.98 + r() * 0.14).toFixed(3); d.two = r() < 0.5 ? 1 : 0; d.enamel = r() < 0.45 ? 1 : 0; rowOf(d, r, pick, m === 'balls');
    if (!['balls', 'cubes'].includes(m)) delete d.word;
    if (S.charms) { const x = charmed(d, r, pick, S.charms); d.what = (SAY[d.charm] || d.charm) + (m === 'stud' ? ' studs' : m === 'charm' ? ' earrings' : ' hoops'); if (m === 'charm') d.drop = pick([0, 0, 2, 3]); return x; }
    if (M[1] === 'hoops') { d.big = pick([0.85, 1, 1.25]); if (m === 'hoop') d.studs = !d.enamel && r() < 0.4 ? 1 : 0; if (m.endsWith('hoop') && !S.R) { d.inner = r() < 0.4 ? 1 : 0; } if (m === 'beadhoop') return c.main; if (d.enamel && ['hoop', 'hearthoop', 'starhoop'].includes(m)) return c.main; return c.metal; }
    if (m === 'gem') { d.cut = pick(['tear', 'tear', 'square', 'round']); return c.gemA; } if (m === 'gemstud') { d.cut = pick(['round', 'heart', 'square']); d.drop = d.cut !== 'heart' && r() < 0.35 ? 1 : 0; return c.gemA; } if (m === 'chandelier') return c.gemA;
    if (m === 'links') { d.n = pick([3, 3, 4]); return c.metal; } if (m === 'balls') d.n = pick([2, 3]); if (m === 'cubes') d.n = pick([2, 2, 3]); if (m === 'tassel') d.bead = r() < 0.6 ? 1 : 0; if (m === 'pearl') { d.bow = r() < 0.5 ? 1 : 0; c.a = c.main; c.b = c.main; return d.bow ? c.main : WHITE; } if (m === 'petals') d.n = pick([1, 1, 2]); if (m === 'spiral') return d.enamel ? c.main : c.metal; return c.main;
  }
  function designNeck(d, r, pick, M) {
    jewel(d, r, pick); const c = d.cols, m = d.model, S = M[2]; d.size = +(0.98 + r() * 0.12).toFixed(3); d.two = r() < 0.45 ? 1 : 0; d.shine = r() < 0.35 ? 1 : 0; d.grow = r() < 0.6 ? 1 : 0; rowOf(d, r, pick, m === 'beads' || m === 'cubes');
    if (!['beads', 'cubes', 'candy', 'hearts', 'stars', 'flowers', 'tassel'].includes(m)) delete d.word;
    if (m === 'pendant' || m === 'layers' || m === 'lock') { const x = m === 'lock' ? c.main : charmed(d, r, pick, S.charms); if (m === 'pendant') { d.what = (SAY[d.charm] || d.charm) + ' pendant'; if (r() < 0.35) d.chain = pick(['curb', 'oval']); } return x; }
    if (m === 'cuban' || m === 'oval') { d.fat = pick([0.9, 1, 1.18]); const k = r(); if (k < 0.3) c.metal = c.main; else if (k < 0.4) c.metal = '#3a3944'; d.gems = m === 'cuban' && r() < 0.3 ? 1 : 0; if (m === 'oval' && r() < 0.35) charmed(d, r, pick, ['heart', 'star', 'lock', 'key', 'cherry', 'bolt', 'moon']); return c.metal; }
    if (m === 'pearls') { d.rings = r() < 0.5 ? 1 : 0; if (r() < 0.4) charmed(d, r, pick, ['heart', 'star', 'drop', 'gem', 'bow', 'cherry', 'butterfly']); if (r() < 0.25) c.pearl = pick([tint(c.main, 0.62), tint(VIVID.pink[0], 0.6), '#3a3944']); return c.pearl === '#fff4ea' ? WHITE : c.main; }
    if (m === 'candy') { const P = ['#ff9ecb', '#ffe27a', '#8fd8ff', '#b9f0a0', '#ffc08a', '#d4b8ff']; P.forEach((x, i) => { c['p' + i] = x; }); d.seq = r() < 0.7 ? ['p0', 'p1', 'p2', 'p3', 'p4', 'p5'] : ['p0', 'white']; d.word = r() < 0 ? '' : d.seq.length > 2 ? 'Rainbow' : 'Pink'; return d.seq.length > 2 ? c.main : VIVID.pink[0]; }
    if (m === 'beads' || m === 'tassel') { d.wood = r() < 0.25 ? 1 : 0; d.facet = !d.wood && r() < 0.3 ? 1 : 0; d.spacer = r() < 0.4 ? 1 : 0; if (d.wood) { c.second = '#b9763a'; c.metal = '#8a5226'; d.seq = ['main', 'second']; delete d.word; } if (d.seq.length < 2) d.seq = ['main', 'main']; return c.main; }
    if (m === 'gems') { d.cut = pick(['oval', 'round', 'square']); return c.gemA; } if (m === 'charms') { const L = ['heart', 'star', 'cherry', 'moon', 'bolt', 'flower', 'berry', 'key', 'mushroom', 'dice', 'butterfly', 'planet', 'donut', 'potion']; d.charms = []; while (d.charms.length < 5) { const q = pick(L); if (!d.charms.includes(q)) d.charms.push(q); } return c.main; }
    if (m === 'hearts' || m === 'stars') { if (r() < 0.3) { d.seq = ['metal']; d.shine = 1; delete d.word; return c.metal; } d.shine = 0; return c.main; } if (m === 'queen') { if (c.metal === ROSE) c.metal = GOLD; return c.main; } if (m === 'fangs') { d.mix = r() < 0.4 ? 1 : 0; return d.mix ? c.main : WHITE; } if (m === 'tags') return c.metal;
    if (m === 'medal' || m === 'pass') { d.rim = r() < 0.4 ? 1 : 0; d.sign = pick(['star', 'heart', 'crown']); d.icon = pick(ICONS); d.stripe = pick([0, 1, 2]); return m === 'medal' ? c.second : c.main; }
    if (m === 'choker') { d.edge = r() < 0.5 ? 1 : 0; if (r() < 0.75) charmed(d, r, pick, S.charms); if (d.charm === 'heart' || d.charm === 'star') c.a = r() < 0.5 ? c.second : c.metal; c.band = c.main; if (r() < 0.3) d.pat = { k: 'tile', i: pick(TILES), col: c.second }; return c.main; }
    if (m === 'spikes') { d.long = r() < 0.5 ? 1 : 0; d.ring = r() < 0.5 ? 1 : 0; } if (m === 'bell') d.studs = r() < 0.4 ? 1 : 0; if (m === 'bow') { c.a = r() < 0.5 ? c.second : c.main; c.b = c.a === c.main ? c.second : c.main; } return c.main;
  }

  function designBag(d, r, pick, M, fam) {
    jewel(d, r, pick); const c = d.cols, m = d.model, S = M[2]; d.size = +(0.96 + r() * 0.12).toFixed(3); c.trim = r() < 0.55 ? c.second : seam(c.main); if (c.trim === c.main) c.trim = seam(c.main); c.flap = r() < 0.4 ? c.second : c.main; c.straw = '#e2ad62'; c.cheek = VIVID.pink[1]; c.glow = '#7dffb0'; c.rind = '#2fb866';
    c.strap = c.trim; d.strap = S.chain ? 'chain' : r() < 0.14 ? 'chain' : r() < 0.12 ? 'beads' : 'band'; if (d.strap === 'band' && r() < 0.3) d.pat2 = pick(['stripes', 'plain']); d.lock = pick(['turn', 'heart', 'star']); for (const k of ['handle', 'corner', 'long', 'patch', 'tassel', 'inner', 'shiny', 'two']) d[k] = r() < 0.5 ? 1 : 0; d.icon = pick(ICONS);
    const plain = ['flap', 'messenger', 'satchel', 'camera', 'round', 'duffel', 'bucket', 'moon', 'basket', 'trunk', 'envelope', 'heart', 'star'].includes(m); if (m === 'quilt') d.pat = { k: 'quilt' }; else if (plain && r() < 0.42) d.pat = r() < 0.35 ? { k: 'stripes', col: c.second === c.main ? c.third : c.second } : { k: 'tile', i: pick(TILES), col: c.second };
    if (['flap', 'satchel', 'messenger', 'trunk', 'envelope'].includes(m) && r() < 0.3) { const L = pick(['#a8622c', '#7c4524', '#c98544', '#5a3420']); c.main = c.flap = L; c.trim = c.strap = shade(L, 0.3); d.pat = null; d.word = 'Leather'; }
    if (m === 'berry') { if (r() < 0.6) c.main = pick([...VIVID.red, VIVID.pink[0]]); c.second = VIVID.yellow[1]; c.trim = c.strap = c.leaf; } if (m === 'frog') { if (r() < 0.6) c.main = pick(VIVID.green); } if (m === 'melon') { c.main = r() < 0.7 ? '#ff4f5e' : pick([VIVID.yellow[0], VIVID.orange[0]]); c.trim = c.strap = c.rind; } if (m === 'donut') { c.trim = c.strap = c.main; } if (m === 'boombox') { if (lum(c.second) < 0.15) c.second = SILVER; if (c.second === c.main) c.second = c.third; } if (m === 'photo' && c.main === VIVID.black[0]) c.main = SILVER; if (m === 'photo') c.gemA = VIVID.blue[1]; if (m === 'cat') c.second = lum(c.main) > 0.8 || FAM_OF[c.main] !== 'pink' ? VIVID.pink[1] : WHITE; if (m === 'basket') { c.trim = '#b9763a'; c.strap = c.trim; }
    variety(d); if (r() < 0.35 && !['berry', 'melon', 'boombox', 'photo'].includes(m)) { d.charm = pick(['heart', 'star', 'cherry', 'flower', 'bolt', 'moon', 'dice', 'key', 'donut', 'paw', 'bell', 'disco']); c.a = pick([c.second, c.third]); c.b = c.a === c.second ? c.third : c.second; } return c.main;
  }
  // the rest of a bag: shape, flap, clasp, edge, handle, pocket, face or badge, proportions. A few loud things at most
  function variety(d) {
    const r = rngOf(d.seed * 7919 + d.model.length), pick = a => a[Math.floor(r() * a.length)], O = BAG_OPT[d.model], m = d.model, c = d.cols; for (const k of ['handle', 'corner', 'long', 'patch', 'inner', 'shiny', 'lock', 'two']) delete d[k];
    for (const [k, v] of Object.entries(O)) if (k !== 'strap') d[k] = pick(v); { const k = r(); if (k < 0.42) { if (d.strap === 'beads' || r() < 0.4) d.strap = pick(O.strap); } if (d.strap === 'band' && r() < 0.35) d.pat2 = pick(['stripes', 'check', 'dots']); }
    if (O.fin) d.fin = r() < 0.6 ? O.fin[0] : O.fin[1]; if (FLAPS.includes(m)) { d.flapL = Math.round(40 + r() * 45); if (d.pocket === 'two') d.flapL = Math.min(d.flapL, 52); } d.badge = BAG_HAS.badge(m) && r() < 0.5 ? d.icon : null;
    const loud = [['face', 'none'], ['badge', null], ['pocket', 'none'], ['edge', O.edge && O.edge[0]], ['grip', O.grip && O.grip[0]], ['hairbow', 'none']].filter(([k, q]) => d[k] !== undefined && d[k] !== q && !(k === 'edge' && d[k] === 'none')).sort(() => 0), keep = new Set(); for (let i = 0; i < 2 && loud.length; i++) keep.add(loud.splice(Math.floor(r() * loud.length), 1)[0][0]); for (const [k, q] of loud) d[k] = q; void keep; if (d.face && d.face !== 'none') d.badge = null; if (d.face !== undefined && d.face !== 'none' && r() < 0.62) d.face = 'none';
    if (r() < 0.7) { d.sw = Math.round((r() - 0.45) * 36); d.sh = Math.round((r() - 0.45) * 36); d.sd = Math.round((r() - 0.5) * 40); } if (['cat', 'frog', 'photo', 'boombox'].includes(m)) for (const k of ['sw', 'sh']) if (d[k]) d[k] = Math.round(d[k] / 2);
    if (BAG_HAS.pattern(m) && m !== 'quilt') { const k = r(); if (d.word === 'Leather') d.pat = null; else if (!d.pat && k < 0.3) d.pat = { k: pick(['across', 'check', 'dots', 'split', 'stripes', 'quilt']), col: c.second === c.main ? c.third : c.second }; } if (d.pat) { d.patOn = pick(['all', 'bag', 'bag', 'flap']); if (['cat', 'frog'].includes(m)) d.pat = null; if (d.pat && c.flap === d.pat.col && d.patOn === 'all') c.flap = c.main; }
    // a face keeps its place to itself
    if (d.face && d.face !== 'none') { const F = FLAPS.includes(m); if (F) { d.flapL = Math.max(d.flapL, 66); d.pocket = 'none'; d.close = pick(['none', 'none', d.close === 'tassel' ? 'none' : d.close]); if (d.close !== 'none' && (d.flapS === 'double' || d.flapS === 'slant')) d.close = 'none'; if (d.pat && d.patOn !== 'bag') d.patOn = 'bag'; if (m === 'quilt') d.patOn = 'bag'; } else if (d.pat && (d.model !== 'camera' || d.pocket === 'none')) d.pat = m === 'duffel' ? null : m === 'round' ? { ...d.pat } : null; if (m === 'round') d.patOn = 'bag'; if (m === 'camera' && d.pat) d.patOn = 'bag'; if (m === 'gift') d.wrap = pick(['none', 'one']); if (m === 'basket' && d.fill === 'bow') d.fill = 'flowers'; if (m === 'camera' && d.pocket === 'two') d.pocket = 'none'; if (['heart', 'star', 'round', 'melon', 'donut', 'shell', 'moon'].includes(m) || r() < 0.5) d.charm = null; } else if (d.badge && FLAPS.includes(m)) { d.flapL = Math.max(d.flapL, 60); if (d.close !== 'none') { d.flapL = Math.max(d.flapL, 74); if (d.flapS === 'double') d.flapS = 'round'; } if (d.pocket === 'two') d.pocket = 'none'; }
    if (m === 'cat' && d.ears !== 'cat') d.what = d.ears + ' bag'; if (m === 'cat') c.cheek = FAM_OF[c.main] === 'pink' ? '#ff5a7a' : VIVID.pink[1];
  }
  function designBlade(d, r, pick, M) {
    jewel(d, r, pick); const c = d.cols, m = d.model, S = M[2], sh = S.shape; d.size = +(0.95 + r() * 0.12).toFixed(3); c.grip = pick([c.main, c.main, '#26242b', '#7c4524']); c.trim = c.grip === c.main ? c.second : c.main; c.strap = c.trim; c.edge = WHITE; c.steel = '#b9c6d6'; c.wood = '#d99a55'; c.straw = '#8a5226'; c.bone = '#fff1d6'; c.pinkish = '#ff9ecb'; c.shine = tint(c.main, 0.35); d.lock = pick(['star', 'round']); d.gemSheath = r() < 0.5 ? 1 : 0;
    const k = r(); if (k < 0.34 && !S.wood) { c.steel = c.main; c.edge = tint(c.main, 0.62); if (c.gemA === c.main) c.gemA = c.gemB; } else if (k < 0.42 && !S.wood) { c.steel = '#3a3944'; c.edge = c.main; }
    if (S.gem || sh === 'ice') { c.steel = sh === 'ice' ? pick(['#8fe0ff', '#bfe6ff', '#cdb0ff']) : tint(c.main, 0.15); c.edge = tint(c.steel, 0.5); if (sh === 'ice') { c.main = c.steel; return VIVID.blue[1]; } return c.main; } if (m === 'leaf') { c.steel = pick(VIVID.green); c.edge = tint(c.steel, 0.5); c.grip = '#7c4524'; c.trim = c.leaf; return c.steel; } if (S.wood) { c.steel = c.wood; c.edge = tint(c.wood, 0.35); c.grip = c.straw; c.trim = c.wood; return VIVID.orange[0]; }
    if (sh === 'flame') { const F = pick([['#e8323c', '#ff8a1f', '#ffe27a'], ['#e8323c', '#ff8a1f', '#ffe27a'], ['#2f6bf0', '#38a7f5', '#dff6ff'], ['#8a4be0', '#ff5fa8', '#ffe27a'], ['#17a08a', '#8fdc4a', '#fbffb0']]); [c.main, c.second, c.third] = F; c.gemA = F[1]; return F[0]; } if (sh === 'bolt') { if (r() < 0.6) { c.main = VIVID.yellow[0]; c.second = WHITE; } else c.second = tint(c.main, 0.65); c.gemA = c.main; return c.main; } if (sh === 'bone') return WHITE; if (sh === 'bread') { c.main = '#e0a050'; c.second = '#f7d79a'; return VIVID.orange[0]; } if (sh === 'candy') { if (r() < 0.6) { c.main = VIVID.red[0]; c.second = VIVID.green[0]; c.third = VIVID.red[0]; } if (c.main === WHITE) c.main = VIVID.pink[0]; return c.main; } if (sh === 'pencil' && r() < 0.5) c.main = VIVID.yellow[0]; if (sh === 'pencil') { c.second = tint(c.main, 0.4); return c.main; }
    if (m === 'knight' && r() < 0.25) d.charm = null; return k < 0.42 && k >= 0.34 ? c.main : c.steel === c.main ? c.main : S.w && !['heart', 'star'].includes(m) ? c.grip === c.main ? c.main : (FAM_OF[c.grip] ? c.grip : c.main) : c.main;
  }

  // colours worked out when it is made, never saved: the ink of a face, its cheeks
  // colours a part needs that this piece never had: the same as what is next to it
  const dress = d => { const c = d.cols; if (!c || PLACE[d.dept] === undefined || d.dept === 'purses' || (DEPTS[d.dept] || {}).plain) return d; const F = { pad2: '#2c2a33', second: WHITE, third: c.main, metal: SILVER, dark: '#26242b', white: WHITE, eye: VIVID.yellow[0], strap: c.second, cup: c.main, arm: c.main, tip: c.main, pad: '#2c2a33', band: c.main, cap: c.second, inner: c.second, stone: c.second, dough: '#f0b469', sA: VIVID.yellow[0], sB: VIVID.blue[0], sC: WHITE, rind: c.main, flesh: tint(c.main, 0.45), glow: '#7dffb0', gemA: VIVID.pink[0], gemB: WHITE, a: c.main, b: c.second }; for (const [k, v] of Object.entries(F)) if (!c[k]) c[k] = v || c.main; if (!c.bandIn) c.bandIn = c.pad; if (!c.strapC) c.strapC = c.strap; if (!c.badge) c.badge = Math.abs(lum(c.main) - lum(c.cap)) > 0.22 ? c.main : lum(c.cap) > 0.5 ? INK : WHITE; return d; };
  const inked = d0 => { if (!d0.cols) return d0; const d = dress({ ...d0, cols: { ...d0.cols } }), c = d.cols, on = d.dept === 'purses' && (FLAPS.includes(d.model) || d.model === 'round' || (d.model === 'camera' && d.pocket !== 'none')) ? c.flap || c.main : d.model === 'basket' ? c.straw : c.main; c.ink = lum(on) < 0.2 ? '#f7f1e6' : '#26242b'; if (on === VIVID.pink[1] || on === VIVID.pink[0]) c.cheek = c.cheek === VIVID.pink[1] ? '#ff5a7a' : c.cheek; return { ...d, cols: c }; };

  // ---------- pictures: flat cells and a few painted places, one small canvas a piece ----------
  let sheet = null;
  async function load() {
    if (sheet) return; let W = getFrame(); for (let i = 0; i < 600 && !(W && W.GrugAcc); i++) { await new Promise(r => setTimeout(r, 100)); W = getFrame(); }
    await W.GrugAcc.engine(); const P = W.GRUG_PATTERNS, img = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = P.src; });
    const c = el('canvas', { width: img.width, height: img.height }), x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0); sheet = { T: P.tile, cols: P.cols, w: c.width, d: x.getImageData(0, 0, c.width, c.height).data };
  }
  const tileAt = (i, s, t) => { if (!sheet) return 0; const T = sheet.T, x = Math.floor((s - Math.floor(s)) * T), y = Math.floor((t - Math.floor(t)) * T); return sheet.d[((Math.floor(i / sheet.cols) * T + y) * sheet.w + (i % sheet.cols) * T + x) * 4] / 255; };
  function tiles(x, X, Y, w, h, i, col, px) { x.fillStyle = col; for (let b = 0; b < h; b++) for (let a = 0; a < w; a++) if (tileAt(i, a / px, b / px) > 0.5) x.fillRect(X + a, Y + b, 1, 1); }
  function icon(x, id, cx, cy, s, col) { const I = window.GRUG_DATA && GRUG_DATA.icons[id]; if (!I) return; x.save(); x.translate(cx - s / 2, cy - s / 2); x.scale(s / 16, s / 16); x.fillStyle = col; for (const m of I[0].matchAll(/<path[^>]*?\sd="([^"]+)"[^>]*>/g)) x.fill(new Path2D(m[1]), /evenodd/.test(m[0]) ? 'evenodd' : 'nonzero'); x.restore(); }
  const TW = 512, TH = 256;
  const RECT = { strap: [0, 0, 512, 56], cap: [0, 60, 144, 144], rim: [150, 60, 40, 100], arm: [196, 60, 60, 40], band: [196, 104, 312, 48], pat: [196, 156, 128, 72], ribbon: [330, 156, 176, 30], badge: [330, 190, 40, 40], cloth: [0, 60, 190, 150], flap: [194, 60, 134, 94], blade: [0, 60, 330, 64], sheath: [0, 126, 330, 64] };
  // a pattern of its own: [k] on a base colour, px: how big one repeat is
  function pattern(x, w, h, p, px) { x.fillStyle = p.col; const k = p.k; if (k === 'tile') tiles(x, 0, 0, w, h, p.i, p.col, px); else if (k === 'stripes') { const n = Math.max(3, Math.round(w / px / 0.86)); for (let i = 0; i < n; i++) x.fillRect((i * 2 + 0.5) * w / (n * 2), 0, w / (n * 2), h); } else if (k === 'across') { const n = Math.max(2, Math.round(h / px / 0.8)); for (let i = 0; i < n; i++) x.fillRect(0, (i * 2 + 0.5) * h / (n * 2), w, h / (n * 2)); }
    else if (k === 'check') { const s = px * 0.48; for (let i = 0; i * s < w; i++) for (let j = 0; j * s < h; j++) if ((i + j) % 2) x.fillRect(i * s, j * s, s, s); } else if (k === 'dots') { const s = px * 0.62; for (let j = -1; j * s * 0.6 < h + s; j++) for (let i = -1; i * s < w + s; i++) { x.beginPath(); x.arc((i + (j & 1 ? 0.5 : 0)) * s + s * 0.3, j * s * 0.6 + s * 0.3, s * 0.2, 0, TAU); x.fill(); } } else if (k === 'split') x.fillRect(w / 2, 0, w / 2, h); }
  // on a strap or a band: one stripe along it, or the pattern small
  const onBand = (x, w, h, p, px) => { if (p.k === 'stripes') { x.fillStyle = p.col; x.fillRect(0, h * 0.35, w, h * 0.3); } else if (p.k === 'split') { x.fillStyle = p.col; x.fillRect(0, h / 2, w, h / 2); } else if (p.k === 'across') { x.fillStyle = p.col; for (let i = 0; i < w; i += h * 0.9) x.fillRect(i, 0, h * 0.45, h); } else pattern(x, w, h, p, p.k === 'tile' ? px : h * 0.7); };
  // the glass of a pair of glasses: clear, a tint or a mirror, and how dark a tint is
  EYE_CUSTOM.drawLens = (row, choice, d, change) => { const L = d.lens || { t: 'clear' }, r = row(), say = k => k[0].toUpperCase() + k.slice(1), pic = lens => { const w = el('i', { class: 'wb-mini' }), cv = el('canvas', { width: 72, height: 72 }), x = cv.getContext('2d'); x.fillStyle = '#fff'; x.beginPath(); x.arc(36, 36, 35, 0, TAU); x.fill(); x.save(); x.clip(); x.drawImage(paintLens({ model: 'thick', lens }), 0, 0, 160, LH, 0, 0, 72, 72); x.restore(); x.lineWidth = 3; x.strokeStyle = INK; x.beginPath(); x.arc(36, 36, 34, 0, TAU); x.stroke(); w.append(cv); return w; };
    const a = L.t === 'tint' ? L.a : EYE_MODELS[d.model][1] === 'clear' ? 0.34 : 0.9; choice(r, L.t === 'clear', 'Clear', pic({ t: 'clear' }), () => change(x => { x.lens = { t: 'clear' }; })); for (const c of Object.keys(LENSES)) { const l = { t: 'tint', c, a }; choice(r, L.t === 'tint' && L.c === c, say(c), pic({ ...l, a: Math.max(0.6, a) }), () => change(x => { x.lens = l; })); } for (const c of Object.keys(MIRRORS)) { const l = { t: 'mirror', c }; choice(r, L.t === 'mirror' && L.c === c, say(c) + ' mirror', pic(l), () => change(x => { x.lens = l; })); }
    if (L.t === 'tint') { const r2 = row(); for (const [v, l] of [[0.34, 'Light'], [0.62, 'Medium'], [0.9, 'Dark']]) choice(r2, Math.abs(L.a - v) < 0.15, l, null, () => change(x => { x.lens = { ...x.lens, a: v }; })); } };
  const PAINT = {
    strap(x, w, h, d) { const c = d.cols, s = c.strap || c.second; if (d.pat2 === 'check' || d.pat2 === 'dots') { x.fillStyle = s; x.fillRect(0, 0, w, h); x.fillStyle = c.main === s ? c.third : c.main; const q = h / 2; if (d.pat2 === 'check') for (let i = 0; i < w / q; i++) x.fillRect(i * q, (i % 2) * q, q, q); else for (let i = 0; i < w / (h * 0.8); i++) { x.beginPath(); x.arc((i + 0.5) * h * 0.8, h / 2, h * 0.2, 0, TAU); x.fill(); } return; } if (d.pat2 === 'stripes') { x.fillStyle = s; x.fillRect(0, 0, w, h); x.fillStyle = c.main === s ? c.third : c.main; x.fillRect(0, h * 0.32, w, h * 0.36); return; } if (d.dept === 'purses' || d.dept === 'back') d = { cols: c }; x.fillStyle = s; x.fillRect(0, 0, w, h); if (d.pat) onBand(x, w, h, d.pat, 40);
      x.fillStyle = shade(s, lum(s) < 0.14 ? 0 : 0.28); if (lum(s) < 0.14) x.fillStyle = tint(s, 0.2); x.fillRect(0, 0, w, 5); x.fillRect(0, h - 5, w, 5); x.fillStyle = d.pat ? WHITE : tint(s, 0.55); if (!d.pat || d.pat.k === 'stripes') for (let i = 2; i < w; i += 12) { x.fillRect(i, 9, 7, 3); x.fillRect(i, h - 12, 7, 3); } },
    rim(x, w, h, d) { x.fillStyle = d.cols.main; x.fillRect(0, 0, w, h); x.fillStyle = d.cols.second; x.fillRect(0, h * 0.52, w, h); },
    arm(x, w, h, d) { x.fillStyle = d.cols.arm; x.fillRect(0, 0, w, h); x.fillStyle = d.cols.arm === d.cols.main ? d.cols.second : d.cols.main; for (let i = 0; i < 4; i++) x.fillRect(6 + i * 15, 0, 7, h); },
    band(x, w, h, d) { const c = d.cols; x.fillStyle = c.band; x.fillRect(0, 0, w, h); if (d.pat) onBand(x, w, h, d.pat, 34); else { x.fillStyle = seam(c.band); for (let i = 2; i < w; i += 11) { x.fillRect(i, 6, 6, 2.5); x.fillRect(i, h - 8.5, 6, 2.5); } } },
    ribbon(x, w, h, d) { const c = d.cols, s = d.stripe || 0; x.fillStyle = c.second; x.fillRect(0, 0, w, h); x.fillStyle = d.model === 'pass' ? c.main : c.third === c.second ? WHITE : c.third; if (s === 0) x.fillRect(0, h * 0.34, w, h * 0.32); else if (s === 1) { x.fillRect(0, 0, w, h * 0.28); x.fillRect(0, h * 0.72, w, h * 0.28); } else x.fillRect(0, 0, w, h * 0.5); },
    cloth(x, w, h, d) { const c = d.cols, k = d.pat && d.pat.k; x.fillStyle = c.main; x.fillRect(0, 0, w, h); if (k === 'quilt') { x.strokeStyle = shade(c.main, lum(c.main) < 0.14 ? 0 : 0.3); if (lum(c.main) < 0.14) x.strokeStyle = tint(c.main, 0.22); x.lineWidth = 3.4; const s = 27; for (let i = -10; i < 20; i++) for (const q of [1, -1]) { x.beginPath(); x.moveTo(i * s, 0); x.lineTo(i * s + q * h, h); x.stroke(); } x.fillStyle = tint(c.main, 0.45); for (let i = 0; i < 9; i++) for (let j = 0; j < 14; j++) x.fillRect((i + (j % 2) / 2) * s - 3, j * s / 2 - 5, 6, 3); }
      else if (k && d.patOn !== 'flap') pattern(x, w, h, d.pat, 44); if (k !== 'quilt') { x.strokeStyle = k ? WHITE : seam(c.main); x.lineWidth = 2.6; x.setLineDash([8, 6]); x.beginPath(); x.roundRect(13, 13, w - 26, h - 26, 16); x.stroke(); x.setLineDash([]); } },
    flap(x, w, h, d) { const c = d.cols, b = c.flap || c.main; x.fillStyle = b; x.fillRect(0, 0, w, h); if (d.pat && d.pat.k === 'quilt' && d.patOn !== 'bag') { x.strokeStyle = lum(b) < 0.14 ? tint(b, 0.22) : shade(b, 0.3); x.lineWidth = 2.6; for (let i = -10; i < 20; i++) for (const q of [1, -1]) { x.beginPath(); x.moveTo(i * 19, 0); x.lineTo(i * 19 + q * h, h); x.stroke(); } } else if (d.pat && (d.patOn === 'all' || d.patOn === 'flap')) pattern(x, w, h, d.pat.col === b ? { ...d.pat, col: c.main === b ? c.third : c.main } : d.pat, 32); x.strokeStyle = lum(b) > 0.86 ? shade(b, 0.35) : tint(b, 0.6); x.lineWidth = 2; if (d.pat && d.patOn && d.patOn !== 'bag') x.strokeStyle = b; x.setLineDash([7, 5]); x.beginPath(); x.moveTo(7, 0); x.lineTo(7, h - 8); x.lineTo(w - 7, h - 8); x.lineTo(w - 7, 0); x.stroke(); x.setLineDash([]); },
    blade(x, w, h, d) { const c = d.cols, M0 = BLADE_MODELS[d.model][2], k = d.mark || (M0.fuller ? 'groove' : M0.hamon ? 'wave' : M0.veins ? 'veins' : 'none'), M = { wood: M0.wood, fuller: k === 'groove', hamon: k === 'wave', veins: k === 'veins' }, dk = lum(c.steel) < 0.2 ? c.edge : shade(c.steel, 0.26); x.fillStyle = c.steel; x.fillRect(0, 0, w, h); if (M.wood) { x.fillStyle = shade(c.steel, 0.16); for (let i = 0; i < 5; i++) x.fillRect(10 + i * 7, h * (0.16 + i * 0.16), w - 40 - i * 12, 2.4); return; } x.fillStyle = c.edge; x.fillRect(0, 0, w, h * 0.19); x.fillRect(0, h * 0.81, w, h * 0.19); if (M.hamon) { x.fillStyle = c.steel; x.fillRect(0, 0, w, h * 0.3); x.fillStyle = c.edge; x.beginPath(); x.moveTo(0, h); for (let i = 0; i <= 44; i++) x.lineTo(i / 44 * w, h * (0.66 + 0.06 * Math.sin(i * 1.4))); x.lineTo(w, h); x.fill(); }
      if (k === 'dots') { x.fillStyle = dk; for (let i = 0; i < 9; i++) { x.beginPath(); x.ellipse((0.07 + i * 0.085) * w, h / 2, 9, h * 0.1, 0, 0, TAU); x.fill(); } } if (k === 'zigzag') { x.strokeStyle = dk; x.lineWidth = 5; x.lineJoin = 'miter'; x.beginPath(); for (let i = 0; i <= 16; i++) x.lineTo((0.03 + i * 0.05) * w, h * (i % 2 ? 0.34 : 0.66)); x.stroke(); }
      if (M.fuller) { x.fillStyle = shade(c.steel, lum(c.steel) < 0.2 ? 0 : 0.26); if (lum(c.steel) < 0.2) x.fillStyle = c.edge; x.fillRect(6, h * 0.44, w * 0.74, h * 0.12); } if (M.veins) { x.fillStyle = tint(c.steel, 0.6); x.fillRect(0, h * 0.47, w * 0.94, h * 0.06); x.strokeStyle = tint(c.steel, 0.6); x.lineWidth = 3; for (let i = 0; i < 7; i++) for (const q of [1, -1]) { x.beginPath(); x.moveTo((0.12 + i * 0.11) * w, h / 2); x.lineTo((0.2 + i * 0.11) * w, h * (0.5 + q * 0.32)); x.stroke(); } } },
    sheath(x, w, h, d) { const c = d.cols, b = c.grip; x.fillStyle = b; x.fillRect(0, 0, w, h); x.fillStyle = lum(b) < 0.14 ? tint(b, 0.24) : shade(b, 0.26); for (const y of [0.24, 0.76]) for (let i = 0; i < w; i += 12) x.fillRect(i, h * y - 1.5, 7, 3); if (d.lock === 'star') { x.fillStyle = c.trim; for (let i = 0; i < 9; i++) { x.beginPath(); const X = (0.14 + i * 0.09) * w, q = h * 0.13; x.moveTo(X - q, h / 2); x.lineTo(X, h / 2 - q); x.lineTo(X + q, h / 2); x.lineTo(X, h / 2 + q); x.fill(); } } if (d.lock === 'stripes') { x.fillStyle = c.trim; for (let i = 0; i < 7; i++) x.fillRect((0.14 + i * 0.115) * w, 0, w * 0.045, h); } },
    badge(x, w, h, d) { x.fillStyle = WHITE; x.fillRect(0, 0, w, h); icon(x, (typeof d.badge === 'string' && d.badge) || d.icon || 'star', w / 2, h / 2, w * 0.86, lum(d.cols.second) > 0.7 ? (lum(d.cols.main) > 0.7 ? INK : d.cols.main) : d.cols.second); },
    pat(x, w, h, d) { x.fillStyle = d.cols.main; x.fillRect(0, 0, w, h); if (d.pat && d.pat.k === 'tile') tiles(x, 0, 0, w, h, d.pat.i, d.pat.col, 40); },
    cap(x, w, h, d) { const c = d.cols, k = d.cap || { k: 'plain' }, m = w / 2, disc = (r, col) => { x.fillStyle = col; x.beginPath(); x.arc(m, m, r, 0, TAU); x.fill(); }; x.fillStyle = c.cap || c.second; x.fillRect(0, 0, w, h);
      if (k.k === 'icon') icon(x, k.id, m, m, w * 0.62, c.badge); else if (k.k === 'rings') { disc(w * 0.36, c.badge); disc(w * 0.28, c.cap); disc(w * 0.15, c.badge); } else if (k.k === 'tile') tiles(x, 0, 0, w, h, k.i, c.badge, 48);
      else if (k.k === 'vinyl') { disc(w, '#1b1b20'); for (let r = 0.46; r > 0.2; r -= 0.055) { disc(w * r, '#4a4955'); disc(w * r - 2.4, '#1b1b20'); } disc(w * 0.19, c.badge); disc(w * 0.035, WHITE); x.fillStyle = '#6b6977'; for (const a of [-0.7, 2.44]) { x.beginPath(); x.moveTo(m, m); x.arc(m, m, w * 0.44, a, a + 0.3); x.fill(); } disc(w * 0.19, c.badge); disc(w * 0.035, WHITE); }
      else if (k.k === 'fruit') { disc(w, c.rind); disc(w * 0.46, tint(c.rind, 0.75)); x.fillStyle = c.flesh; for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; x.beginPath(); x.moveTo(m + Math.cos(a + PI / 8) * w * 0.05, m + Math.sin(a + PI / 8) * w * 0.05); x.arc(m, m, w * 0.41, a + 0.07, a + PI / 4 - 0.07); x.fill(); } }
      else if (k.k === 'glow') { disc(w * 0.4, c.glow); disc(w * 0.32, c.cap); icon(x, k.id || 'play', m, m, w * 0.34, c.glow); } },
  };
  const LW = 256, LH = 128, LENSAT = { lens: [1 / LW, 1 / LH, 159 / LW, 1 - 1 / LH], lens2: [172 / LW, 1 / LH, 1 - 1 / LW, 1 - 1 / LH] };
  function paintLens(d) {
    const cv = el('canvas', { width: LW, height: LH }), x = cv.getContext('2d', { willReadFrequently: true }), L = d.lens || { t: 'clear' }, rgba = (h, a) => { const [r, g, b] = rgb(h); return `rgba(${r},${g},${b},${a})`; };
    const w = 160, h = LH; const wide = ['ski', 'moto', 'visor'].includes(d.model);
    if (L.t === 'clear') { x.fillStyle = 'rgba(205,236,255,0.11)'; x.fillRect(0, 0, w, h); }
    else if (L.t === 'tint') { const T = LENSES[L.c]; [[0, 0.4, 0, 1], [0.4, 0.72, 1, 0.94], [0.72, 1, 2, 0.84]].forEach(([a, b, i, k]) => { x.fillStyle = rgba(T[i], L.a * k); x.fillRect(0, Math.round(a * h), w, Math.round(b * h) - Math.round(a * h)); }); }
    else { const T = MIRRORS[L.c]; [[0, 0.34, T[0]], [0.34, 0.58, T[1]], [0.58, 0.66, T[2]], [0.66, 1, shade(T[0], 0.35)]].forEach(([a, b, c]) => { x.fillStyle = c; x.fillRect(0, Math.round(a * h), w, Math.round(b * h) - Math.round(a * h) + 1); });
      x.fillStyle = shade(T[0], 0.35); x.beginPath(); x.moveTo(0, h * 0.7); for (const [a, b] of [[0.12, 0.6], [0.24, 0.68], [0.42, 0.55], [0.6, 0.69], [0.78, 0.61], [1, 0.69], [1, 1], [0, 1]]) x.lineTo(a * w, b * h); x.fill(); }
    // two glints, the same slant on every glass
    const bar = (a, b, k) => { x.fillStyle = `rgba(255,255,255,${k})`; const s = wide ? 0.55 : 1; x.beginPath(); x.moveTo((a + 0.3 * s) * w, 0); x.lineTo((a + b + 0.3 * s) * w, 0); x.lineTo((a + b - 0.12 * s) * w, h); x.lineTo((a - 0.12 * s) * w, h); x.fill(); }, k = L.t === 'clear' ? 0.72 : L.t === 'tint' ? 0.5 : 0.62;
    if (wide) { bar(0.17, 0.05, k); bar(0.25, 0.02, k); bar(0.68, 0.025, k * 0.8); } else { bar(0.2, 0.11, k); bar(0.37, 0.045, k); }
    x.fillStyle = rgba('#ff5a4a', 0.5); x.fillRect(170, 0, 86, h); x.fillStyle = 'rgba(255,255,255,0.7)'; x.beginPath(); x.moveTo(205, 0); x.lineTo(222, 0); x.lineTo(196, h); x.lineTo(179, h); x.fill();
    return cv;
  }
  // PSX, N64 or Clean, the way the page draws clothes and hats
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  function texture(cv, alpha) {
    const lk = state.texLook; let out = cv;
    if (lk === 'psx' || lk === 'n64') { const k = 2, w = cv.width / k, h = cv.height / k, c = el('canvas', { width: w, height: h }), x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.drawImage(cv, 0, 0, w, h);
      const im = x.getImageData(0, 0, w, h), a = im.data, ST = 255 / (lk === 'psx' ? 23 : 31); for (let y = 0; y < h; y++) for (let i = 0; i < w; i++) { const p = (y * w + i) * 4, t = lk === 'psx' ? (BAYER[(y & 3) * 4 + (i & 3)] + 0.5) / 16 - 0.5 : 0; for (let e = 0; e < 3; e++) a[p + e] = cl(Math.round(a[p + e] / ST + t * 0.8) * ST, 0, 255); }
      x.putImageData(im, 0, 0); out = c; }
    const t = new THREE.CanvasTexture(out); t.userData.clear = cv.clear; t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; t.magFilter = lk === 'psx' ? THREE.NearestFilter : THREE.LinearFilter; return t;
  }
  function picture(d0, used, L = []) {
    const d = inked(d0);
    const cv = el('canvas', { width: TW, height: TH }), x = cv.getContext('2d', { willReadFrequently: true }), cells = {}, rects = {}, names = Object.keys(d.cols);
    names.forEach((k, i) => { x.fillStyle = d.cols[k]; const X = (i % 32) * 16, H = names.length > 32 ? 12 : 24, Y = TH - 24 + (i >> 5) * 12; x.fillRect(X, Y, 16, H); cells[k] = [(X + 8) / TW, (Y + H / 2) / TH]; });
    const own = (DEPTS[d.dept] && DEPTS[d.dept].paint) || {}, R = { ...RECT, ...Object.fromEntries(Object.entries(own).map(([k, v]) => [k, v.at])) }; for (const [k, [X, Y, w, h]] of Object.entries(R)) { if (!used.has(k)) continue; x.save(); x.translate(X, Y); x.beginPath(); x.rect(0, 0, w, h); x.clip(); (own[k] ? own[k].draw : PAINT[k])(x, w, h, d, TOOLS); x.restore(); if (own[k] && own[k].clear) cv.clear = true; rects[k] = [(X + 1) / TW, (Y + 1) / TH, (X + w - 1) / TW, (Y + h - 1) / TH]; }
    lite.paint(x, L, d, { ...TOOLS, PAINT: { ...PAINT, ...Object.fromEntries(Object.entries(own).map(([k, v]) => [k, v.draw])) } }, Object.entries(R).filter(([k]) => used.has(k)).map(([, r]) => r), TW, TH); lite.rectsOf(L, rects);
    return { cv, cells, rects };
  }

  // ---------- how it is drawn: the page's toon light, plus what makes metal look like metal ----------
  const HEADV = 'attribute float aG;\nvarying float vG;\n', GLOSS = `
    if (vG > 2.5) { float q = sin(normal.x * 11.0 + normal.y * 8.0); outgoingLight *= 0.82 + 0.5 * step(0.1, q); outgoingLight += vec3(0.8) * step(0.86, dot(normal, normalize(softSun + normalize(vViewPosition)))); }
    else if (vG > 1.5) { float h = normal.y * 0.85 + normal.x * 0.3 + normal.z * 0.12; outgoingLight *= h < -0.32 ? 0.66 : h < 0.12 ? 0.86 : 1.02; if (h > 0.34 && h < 0.62) outgoingLight = mix(outgoingLight, vec3(1.0), 0.62); if (h > -0.1 && h < 0.02) outgoingLight = mix(outgoingLight, vec3(1.0), 0.28); }
    else if (vG > 0.5) { outgoingLight += vec3(0.5) * smoothstep(0.962, 0.97, dot(normal, normalize(softSun + normalize(vViewPosition)))); }
`;
  function mat(map, lens) {
    const m = soft(new THREE.MeshToonMaterial({ map, gradientMap: ramp, side: lens ? THREE.DoubleSide : THREE.FrontSide, transparent: !!lens, depthWrite: !lens, alphaTest: map && map.userData.clear ? 0.5 : 0 })), was = m.onBeforeCompile;
    m.onBeforeCompile = (sh, r) => { was.call(m, sh, r); if (lens) return; sh.vertexShader = HEADV + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n  vG = aG;');
      sh.fragmentShader = 'varying float vG;\n' + sh.fragmentShader.replace('40.0) * 0.12)', '40.0) * 0.02)').replace('(0.2 + 0.6 * lit)', '(0.08 + 0.34 * lit)').replace('#include <opaque_fragment>', GLOSS + '#include <opaque_fragment>'); };
    m.customProgramCacheKey = () => lens ? 'gear-lens' : 'gear'; return m;
  }
  function lineMat(width) {
    const m = new THREE.MeshBasicMaterial({ color: '#1F1A17', side: THREE.BackSide }); m.onBeforeCompile = s => { s.vertexShader = 'attribute vec3 aN;\nattribute float aL;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>\n  transformed += aN * aL * ${width.toFixed(5)};`); };
    const k = 'gear-line' + width.toFixed(4); m.customProgramCacheKey = () => k; return m;
  }

  // ---------- the head it hangs on ----------
  let rev = 0, head = null, orig = null, hs = 1, H = null, hairFrom = 0;
  // a head that brings its own parts (children Hair, EarLeft, EarRight) and fitting points (empty nodes named Fit…): facing -Z too
  function readParts() {
    const kids = {}, points = {}; hs = 1; hairFrom = 1e9; head.children.forEach(k => { if (k.name) kids[k.name] = k; });
    const part = m => { if (!m || !m.geometry || !m.geometry.attributes.position) return null; const P = m.geometry.attributes.position, p = new Float32Array(P.count * 3), v = new THREE.Vector3(); if (m !== head) m.updateMatrix(); for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i); if (m !== head) v.applyMatrix4(m.matrix); p[i * 3] = -v.x; p[i * 3 + 1] = v.y; p[i * 3 + 2] = -v.z; } return { p, idx: m.geometry.index ? Array.from(m.geometry.index.array) : Array.from({ length: P.count }, (_, i) => i) }; };
    for (const [k, o] of Object.entries(kids)) if (/^Fit[A-Z]/.test(k)) points[k] = [-o.position.x, o.position.y, -o.position.z];
    const skin = part(head), L = part(kids.EarLeft), R = part(kids.EarRight), join = (a, b) => { if (!b) return a; const n = a.p.length / 3, p = new Float32Array(a.p.length + b.p.length); p.set(a.p); p.set(b.p, a.p.length); return { p, idx: a.idx.concat(b.idx.map(i => i + n)) }; };
    let eyes = null; const img = head.material && head.material.map && head.material.map.image, U = head.geometry.attributes.uv;
    if (img && U) try { const c = el('canvas', { width: 512, height: 256 }), x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0, 512, 256); eyes = eyesFromPicture(skin, U.array, x.getImageData(0, 0, 512, 256).data, 512, 256); } catch (e) { console.warn('eyes', e); }
    // ears sit on the side they are on, whatever they are called
    const sideOf = E => E && E.p[0] > 0 ? 'L' : 'R', ears = L || R ? {} : null; for (const E of [L, R]) if (E) ears[sideOf(E)] = E;
    H = new HeadFit({ skin: join(join(skin, L), R), hair: part(kids.Hair), ears, eyes, points });
  }
  // the named points on her head now, her left always the side it is on
  function fitPoints() { const o = {}; if (head) for (const k of head.children) if (/^Fit[A-Z]/.test(k.name)) { const x = -k.position.x / hs, n = /Left$|Right$/.test(k.name) ? k.name.replace(/Left$|Right$/, x > 0 ? 'Left' : 'Right') : k.name; o[n] = [x, k.position.y / hs, -k.position.z / hs]; } return o; }
  const pointsKey = () => { let s = ''; if (head) for (const k of head.children) if (/^(Fit[A-Z]|EarLeft|EarRight)/.test(k.name)) s += k.name + k.visible + k.position.toArray().map(v => v.toFixed(4)) + (k.isMesh ? k.geometry.id + '.' + k.geometry.attributes.position.version + k.scale.toArray().map(v => v.toFixed(3)) + k.quaternion.toArray().map(v => v.toFixed(3)) : ''); return s; };
  // her ears moved: the earrings go along at once, the rest is fitted again when they stand still
  let earsWas = '', earsStill = -1; function followEars(dt) { if (!head || !H) return; const k = pointsKey(); if (k !== earsWas) { const first = earsWas === null; earsWas = k; if (first) return; earsStill = 0; const P = fitPoints(); if (P.FitLobeLeft) H.lobe.L = P.FitLobeLeft; if (P.FitLobeRight) H.lobe.R = P.FitLobeRight; if (P.FitEarLeft) H.ear.L = P.FitEarLeft; if (P.FitEarRight) H.ear.R = P.FitEarRight; if (cur.earrings) put('earrings', cur.earrings); return; } if (earsStill >= 0 && (earsStill += dt || 0.016) > 0.25) { earsStill = -1; refit(); } }
  function refit() { if (!head) return; const h = hats(); if (h && h.design) loosen(); readAny(); for (const k of onHead()) if (cur[k]) put(k, cur[k]); press(); }
  const readAny = () => { if (head.children.some(k => k.name === 'Hair') || !(C() && C().CH)) readParts(); else readHead(); if (ctx.ears && ctx.ears()) ctx.ears().fit(head, H, hs); earsWas = null; };
  function readHead() {
    const c = C(), G = head.geometry, P = G.attributes.position, U = G.attributes.uv, I = G.index.array, n = P.count, CH = c && c.CH, own = head.userData.toon; hs = CH && !own ? CH.headSize || 1 : 1; hairFrom = own ? own.from : n;
    if (!own && CH && CH.hair && CH.hair.on) { const u = U.getX(n - 1), v = U.getY(n - 1); while (hairFrom > 0 && U.getX(hairFrom - 1) === u && U.getY(hairFrom - 1) === v) hairFrom--; }
    const p = new Float32Array(n * 3); for (let i = 0; i < n; i++) { p[i * 3] = -P.getX(i) / hs; p[i * 3 + 1] = P.getY(i) / hs; p[i * 3 + 2] = -P.getZ(i) / hs; }
    const A = [], B = []; for (let t = 0; t < I.length; t += 3) (I[t] < hairFrom ? A : B).push(I[t], I[t + 1], I[t + 2]);
    // the studio lays the face out on a sheet: her eyes sit 78 to the side of its middle, a stud is about 292 of its points
    let eyes = null; if (CH && c.FACE && c.FACE.eye) { const e = c.FACE.eye; eyes = { x: 0.267 * (e.x || 1), y: 0.665 - (e.y || 0) / 292, w: 0.42, h: 0.26 }; const own = ctx.heads && ctx.heads() && ctx.heads().eyes(e); if (own) eyes = own; }
    // ears of her own (ears.js: children EarLeft and EarRight) and fitting points, wherever their sliders have put them
    const part = q => ({ p, idx: q }), kids = {}, v = new THREE.Vector3(), ear = m => { if (!m || !m.geometry || !m.visible) return null; const Q = m.geometry.attributes.position, o = new Float32Array(Q.count * 3); m.updateMatrix(); for (let i = 0; i < Q.count; i++) { v.fromBufferAttribute(Q, i).applyMatrix4(m.matrix); o[i * 3] = -v.x / hs; o[i * 3 + 1] = v.y / hs; o[i * 3 + 2] = -v.z / hs; } return { p: o, idx: m.geometry.index ? Array.from(m.geometry.index.array) : Array.from({ length: Q.count }, (_, i) => i) }; };
    head.children.forEach(k => { if (k.name) kids[k.name] = k; }); const E = [ear(kids.EarLeft), ear(kids.EarRight)].filter(Boolean), ears = E.length ? {} : null; for (const e of E) ears[e.p[0] > 0 ? 'L' : 'R'] = e;
    const all = [part(A), ...E].reduce((a, b) => { const n = a.p.length / 3, o = new Float32Array(a.p.length + b.p.length); o.set(a.p); o.set(b.p, a.p.length); return { p: o, idx: a.idx.concat(b.idx.map(i => i + n)) }; });
    H = new HeadFit({ skin: all, hair: B.length ? part(B) : null, ears, eyes, points: fitPoints() });
  }

  // ---------- on and off ----------
  const cellsOf = L => new Set(L.map(q => typeof q.cell === 'string' ? q.cell : q.cell.at).concat([...lite.inks(L)]));   // the colours and painted places a piece was made with
  const cur = {}, on = {}, built = new Map();   // cur: what she wears by kind; on: what hangs on her now
  function make(d) {
    if (PLACE[d.dept] !== 'head') return makeOnBody(d);
    const lobes = d.dept === 'earrings' ? lobesNow(d) : DEPTS[d.dept].seat ? DEPTS[d.dept].seat(d) : null, key = JSON.stringify(d) + state.texLook + (H && H.key || (H && (H.key = Math.random()))) + JSON.stringify(lobes), old = built.get(key); if (old) { built.delete(key); built.set(key, old); return old; }
    const f = d.fit || {}, HH = Object.assign(Object.create(H), { eye: { ...H.eye, y: H.eye.y + (d.dept === 'eyewear' ? (f.up || 0) / 100 : 0) }, fit: f, lobes }), o = DEPTS[d.dept].build({ ...d, size: (d.size || 1) * (1 + (f.size || 0) / 100) }, HH), all = o.kit.parts.concat(o.swing ? o.swing.kit.parts : []), P = picture(d, new Set(all.map(q => q.cell.at).filter(Boolean)), all), fwd = (f.out || 0) / 100;
    const m = p => [-p[0] * hs, p[1] * hs, -(p[2] + fwd) * hs], mn = n => [-n[0], n[1], -n[2]], geo = o.kit.bake(P.cells, P.rects, m, mn), out = { key, geo, tex: texture(P.cv), used: cellsOf(all), press: o.press || [], box: o.box, up: o.up, low: o.low };
    if (o.swing && o.swing.kit.parts.length) { const R = new Kit(), q = p => [-p[0] * hs, p[1] * hs, -p[2] * hs]; R.parts = o.swing.kit.parts.map(e => ({ ...e, s: mirror(e.s) })); out.swing = [[o.swing.kit, o.swing.L], [R, o.swing.R]].map(([k, at]) => ({ geo: k.bake(P.cells, P.rects, q, mn), at: m(at), sg: Math.sign(at[0]) })); }
    if (o.lens && o.lens.parts.length) { out.lens = o.lens.bake({}, LENSAT, m, mn); out.lensTex = texture(paintLens(d), true); }
    if (DEPTS[d.dept].after) DEPTS[d.dept].after(out, o, hs, lobes);
    return remember(key, out);
  }
  function remember(key, out) {
    built.set(key, out); if (built.size > 14) for (const [k, b] of built) { if (Object.values(on).some(w => w.b === b)) continue; built.delete(k); b.geo.dispose(); b.tex.dispose(); if (b.strap) b.strap.dispose(); if (b.swing) b.swing.forEach(s => s.geo.dispose()); if (b.lens) { b.lens.dispose(); b.lensTex.dispose(); } break; }
    return out;
  }
  // where earrings hang: the lobes, on top of her hair if it covers them, below a headphone's cup
  function lobesNow(d) {
    const f = d.fit || {}, S = on.sound && on.sound.mesh.visible ? on.sound : null, out = {}; for (const [k, sg] of [['L', 1], ['R', -1]]) { const n = H.lobe[k], E = H.ear[k], z = n ? n[2] : E[2] + 0.1; let y = n ? n[1] : H.eye.y - 0.27; if (S && S.b.low !== undefined) y = Math.min(y, S.b.low + 0.03); y += (f.up || 0) / 100;
      const B = H.side(sg, false), A = H.side(sg, true), q = (M, r) => M.around(-sg * z, y - 0.05, r), b = q(B, 0.05), a = q(A, 0.12), skin = n && !(S && S.b.low !== undefined && y < n[1] - 0.04) ? Math.abs(n[0]) : b.length ? b[b.length >> 1] : H.half * 0.92, hair = a.length && !(H.lobeFree && !(S && S.b.low !== undefined)) ? a[Math.floor(a.length * 0.85)] : skin; out[k] = [sg * +(Math.max(skin, hair) + 0.02 + (f.out || 0) / 100).toFixed(3), +y.toFixed(3), +z.toFixed(3)]; }
    if (H.lobeSeat && !(S && S.b.low !== undefined) && Math.abs(Math.abs(out.L[0]) - Math.abs(H.lobe.L[0]) - 0.02 - (f.out || 0) / 100) < 0.002) out.seat = H.lobeSeat;   // on her own ears: how a stud lies there
    return out;
  }
  // a necklace: laid on her as she is now, carried by the bones under it
  const BODY = ctx.body && ctx.morphed ? makeBody(ctx) : null;
  const met = p => [p[0] * U, p[1] * U, p[2] * U];
  // each group of a kit is carried by the bones under its spot
  function rig(geo, at, S, ok, blend) { const G = geo.userData.group, n = G.length, si = new Uint16Array(n * 4), sw = new Float32Array(n * 4), W = at.map(() => null); for (let i = 0; i < n; i++) { const w = W[G[i]] || (W[G[i]] = blend ? blend(at[G[i]], S.weights(at[G[i]], ok)) : S.weights(at[G[i]], ok)); for (let k = 0; k < w.length && k < 4; k++) { si[i * 4 + k] = w[k][0]; sw[i * 4 + k] = w[k][1]; } }
    geo.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4)); geo.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4)); return geo; }
  const inHand = () => !(ctx.sword && ctx.sword()) || ctx.sword().inHand() || Object.keys(cur).some(k => PLACE[k] === 'back'),   // something else on her back: the sword stays in her hand
     boneAt = n => ctx.body.skeleton.bones.indexOf(ctx.B(n)), TORSO = n => !/arm|hand|leg|foot|toes|head|booty/i.test(n), LOWER = n => !/arm|hand|foot|toes|head|neck|chest/i.test(n);
  function makeOnBody(d) {
    const where = PLACE[d.dept], held = where === 'sword' && inHand(), S = held ? null : where === 'sword' && DEPTS.rear ? DEPTS.rear.under(BODY.measure(), on) : BODY.measure(), key = JSON.stringify(d) + state.texLook + (held ? (BODY.key(), 'hand' + U) : S.key), old = built.get(key); if (old) { built.delete(key); built.set(key, old); return old; }
    const o = DEPTS[d.dept].build(d, S, { back: !held }), all = o.kit.parts.concat(o.strap ? o.strap.parts : [], o.extra || []), P = picture(d, new Set(all.map(q => q.cell.at).filter(Boolean)), all), geo = o.kit.bake(P.cells, P.rects, met), out = { U, key, body: held ? null : S.bodyKey || S.key, geo, tex: texture(P.cv), used: cellsOf(all), press: [], held };
    if (o.after) o.after(out, { P, met, LENSAT, rig, boneAt, TORSO, head: () => head, hs: () => hs, lensTex: () => texture(paintLens(d), true) });   // back.js
    if (where === 'body') rig(geo, o.at, S); else if (where === 'waist') rig(geo, o.at, S, LOWER); else if (where === 'limb') rig(geo, o.at, { weights: S.limbWeights });
    if (o.strap) { const hip = boneAt('hips'), near = p => (o.A ? Math.min(Math.hypot(...sub(p, o.A)), Math.hypot(...sub(p, o.B))) : 9); out.strap = rig(o.strap.bake(P.cells, P.rects, met), o.at, S, TORSO, (p, w) => { const k = 1 - ss(0.05, 0.7, near(p)); if (k <= 0) return w; const m = new Map(w.map(([j, q]) => [j, q * (1 - k)])); m.set(hip, (m.get(hip) || 0) + k); const L = [...m].sort((a, b) => b[1] - a[1]).slice(0, 4), t = L.reduce((a, b) => a + b[1], 0); return L.map(([j, q]) => [j, q / t]); }); }
    if (o.A) Object.assign(out, { A: met(o.A), B: met(o.B), out: o.out, probes: o.probes.map(met), side: o.side || 'R' }); return remember(key, out);
  }
  const outlined = (geo, m, to) => { const mesh = new THREE.Mesh(geo, m), ol = new THREE.Mesh(geo, lineMat(OUTLINE)); mesh.castShadow = true; ol.userData.isOutline = true; ol.visible = outlineOn(); mesh.add(ol); to.add(mesh); return mesh; };
  const hang = m => { const B = ctx.body; m.bind(B.skeleton, B.bindMatrix); m.frustumCulled = false; m.position.copy(B.position); m.quaternion.copy(B.quaternion); m.scale.copy(B.scale); B.parent.add(m); return m; };
  const skinned = (geo, m, dept) => { const mesh = hang(new THREE.SkinnedMesh(geo, m)), ol = hang(new THREE.SkinnedMesh(geo, lineMat(OUTLINE))); mesh.castShadow = true; mesh.userData.gear = dept; ol.userData.isOutline = true; ol.visible = outlineOn(); return [mesh, ol]; };
  // a group that rides a bone, in her rest space
  const ride = bone => { const g = new THREE.Group(), i = boneAt(bone); g.applyMatrix4(ctx.body.skeleton.boneInverses[i].clone().multiply(ctx.body.bindMatrix)); ctx.B(bone).add(g); return g; };
  function putOnBody(dept, d) {
    strip(dept); if (!d) return; const b = make(d), where = PLACE[dept], m = mat(b.tex); let w;
    if (where === 'body' || where === 'waist' || where === 'limb') { const [mesh, ol] = skinned(b.geo, m, dept); w = { b, mesh, also: [ol], d }; }
    else { const also = b.strap ? skinned(b.strap, m, dept) : [];
      if (DEPTS[dept].mount) w = DEPTS[dept].mount(b, d, { ride, outlined, also, m, mat, bone: ctx.B });
      else if (where === 'hip') { const g = ride('hips'), pivot = new THREE.Group(); pivot.position.set(...b.A); g.add(pivot); const mesh = outlined(b.geo, m, pivot); mesh.position.set(...b.A).negate(); w = { b, mesh: g, also, d, bag: thigh(b, g, pivot) }; }
      else if (b.held) { const g = new THREE.Group(), h = 'hand.R', z = new THREE.Vector3(0, 0.28, 1).normalize(), x = new THREE.Vector3(0, 1, 0).addScaledVector(z, -z.y).normalize(), y = new THREE.Vector3().crossVectors(z, x); g.matrixAutoUpdate = false; const M4 = new THREE.Matrix4().makeBasis(x, y, z).setPosition(fist()); g.userData.base = ctx.body.skeleton.boneInverses[boneAt(h)].clone().multiply(ctx.body.bindMatrix).multiply(M4); g.matrix.copy(g.userData.base); ctx.B(h).add(g); outlined(b.geo, m, g); w = { b, mesh: g, also, d, hand: 0 }; }
      else { const g = ride('chest'); outlined(b.geo, m, g); w = { b, mesh: g, also, d }; } }
    w.mesh.name = where === 'sword' ? 'GearSword' : DEPTS[dept].name; w.mesh.userData.gear = dept; on[dept] = w;
  }
  // the middle of her right fist, in her rest space
  let fistAt = null, fistU = 0; function fist() { if (fistAt && fistU === U) return fistAt; const S = BODY.measure(), _u = fistU = U, c = [0, 0, 0]; let n = 0; const h = ctx.B('hand.R').name; for (let i = 0; i < S.P.length / 3; i++) if (S.dom(i) === h) { for (let k = 0; k < 3; k++) c[k] += S.P[i * 3 + k]; n++; } return fistAt = new THREE.Vector3(...c.map(v => v / n * U)); }
  // a bag hangs from its two rings: it swings a little by itself, and her thigh pushes it out of the way
  function thigh(b, g, pivot) {
    const S = BODY.measure(), V = a => new THREE.Vector3(...a), A = V(b.A), L = b.side, j0 = V(met(S.rest('upper_leg.' + L))), j1 = V(met(S.rest('lower_leg.' + L))), axis = V(b.B).sub(A).normalize(), probes = b.probes.map(V), sgn = new THREE.Vector3().crossVectors(axis, probes[0].clone().sub(A)).dot(V(b.out)) > 0 ? 1 : -1, seg = new THREE.Line3(j0, j1), q = new THREE.Vector3(), ds = [], leg = ctx.B('upper_leg.' + L).name;
    for (let i = 0; i < S.P.length / 3; i++) if (S.dom(i) === leg) { q.set(S.P[i * 3], S.P[i * 3 + 1], S.P[i * 3 + 2]).multiplyScalar(U); ds.push(q.distanceTo(seg.closestPointToPoint(q, true, new THREE.Vector3()))); } ds.sort((a, b) => a - b); const r = ds.length ? ds[Math.floor(ds.length * 0.8)] : 0.1, room = probes.map(p => Math.min(r, p.distanceTo(seg.closestPointToPoint(p, true, new THREE.Vector3())) - 0.004));
    return { g, pivot, A, axis, sgn, probes, room, ang: 0, v: 0, seg: new THREE.Line3(), a: new THREE.Vector3(), b: new THREE.Vector3(), p: new THREE.Vector3(), c: new THREE.Vector3(), q: new THREE.Quaternion(), y: null, hip: ctx.B('upper_leg.' + L), knee: ctx.B('lower_leg.' + L) };
  }
  function swingBag(dt) { for (const k of Object.keys(on)) if (on[k].bag) swingOne(on[k].bag, dt); }
  function swingOne(s, dt) {
    if (!s.g.parent) return; s.g.updateWorldMatrix(true, false); s.hip.getWorldPosition(s.a); s.knee.getWorldPosition(s.b); s.g.worldToLocal(s.a); s.g.worldToLocal(s.b); s.seg.set(s.a, s.b); let least = 0;
    for (let k = 0; k <= 18; k++) { const ang = s.sgn * k * 0.09; s.q.setFromAxisAngle(s.axis, ang); least = ang; if (s.probes.every((o, i) => { s.p.copy(o).sub(s.A).applyQuaternion(s.q).add(s.A); s.seg.closestPointToPoint(s.p, true, s.c); return s.p.distanceTo(s.c) >= s.room[i]; })) break; }
    // a soft spring back to hanging straight, pushed by her steps, never into her
    const h = Math.min(0.033, dt || 0); s.p.copy(s.A).applyMatrix4(s.g.matrixWorld); if (h && s.y !== null) { const vy = cl((s.p.y - s.y) / h, -3, 3); s.v += ((least - s.ang) * 160 - s.v * 11 + s.sgn * Math.max(0, (s.vy || 0) - vy) * 9) * h; s.vy = vy; s.ang += s.v * h; } s.y = s.p.y; if ((s.ang - least) * s.sgn < 0) { s.ang = least; s.v *= 0.3; } if (!h) s.ang = least; s.pivot.quaternion.setFromAxisAngle(s.axis, s.ang);
  }
  // the hand grows with her hand size; a sword keeps its own
  function holdSword() { const w = on.back; if (!w) return; if (ctx.body.userData.man && w.b.held) BODY.key(); if (w.b.held !== inHand() || (w.b.held && Math.abs(w.b.U - U) > 0.015)) { put('back', cur.back); return; } if (w.hand === undefined) return; const h = (ctx.pose && ctx.pose.hands) || 1; if (w.hand !== h) { w.hand = h; w.mesh.matrix.copy(w.mesh.userData.base).multiply(new THREE.Matrix4().makeScale(1 / h, 1 / h, 1 / h)); w.mesh.matrixWorldNeedsUpdate = true; } }
  function strip(dept) { const w = on[dept]; if (!w) return; for (const q of [w.mesh, ...(w.also || [])]) { q.parent && q.parent.remove(q); q.traverse(o => o.material && o.material.dispose()); } delete on[dept]; if (dept === 'sound' || w.b.press.length) loosen(); }
  function put(dept, d) {
    if (PLACE[dept] !== 'head') return BODY && putOnBody(dept, d);
    if (PLACE[dept] !== 'head' || !head) return; strip(dept); if (!d) return; const b = make(d), mesh = new THREE.Mesh(b.geo, mat(b.tex)); mesh.name = DEPTS[dept].name; mesh.castShadow = true; mesh.userData.gear = dept;
    head.add(mesh); const s = new THREE.Vector3(); head.updateWorldMatrix(true, true); mesh.matrixWorld.decompose(new THREE.Vector3(), new THREE.Quaternion(), s);
    const ol = new THREE.Mesh(b.geo, lineMat(OUTLINE / Math.max(1e-4, s.x))); ol.userData.isOutline = true; ol.visible = outlineOn(); mesh.add(ol);
    if (b.lens) { const g = new THREE.Mesh(b.lens, mat(b.lensTex, true)); g.renderOrder = 3; mesh.add(g); }
    let swing = null; if (b.swing) swing = b.swing.map(q => { const v = new THREE.Group(); v.position.set(...q.at); const e = new THREE.Mesh(q.geo, mesh.material); e.castShadow = true; e.name = 'Earring'; const l = new THREE.Mesh(q.geo, ol.material); l.userData.isOutline = true; l.visible = ol.visible; e.add(l); v.add(e); mesh.add(v); return { v, sg: q.sg, p: null, b: null }; });
    on[dept] = { b, mesh, d, swing }; if (DEPTS[dept].dress) DEPTS[dept].dress(on[dept]);
  }
  // ---------- her hair pressed under a strap, a headband, a cushion ----------
  let pressed = null; const SOFT = 0.05, give = (r, lim) => lim - SOFT * Math.exp(-(r - lim + SOFT) / SOFT);   // squeezed, never past the limit, its layers still in order
  // works on whatever head is up: the studio's, or the one hats.js remade under a hat
  function loosen() { if (!pressed) return; const { g, base } = pressed; pressed = null; if (head && head.geometry === g) setHead(base); if (g.userData.line) g.userData.line.dispose(); g.dispose(); }
  function setHead(g) { head.geometry = g; head.children.forEach(k => { if (k.userData.isOutline) k.geometry = g.userData.line || g; }); }
  function press() {
    loosen(); if (!head || !H || !H.hair) return; const L = [], base = head.geometry; for (const w of Object.values(on)) if (w.mesh.visible && w.b.press) for (const s of w.b.press) L.push([s, w.mesh.position.y / hs]); if (!L.length) return;
    const g = base.clone(), P = g.attributes.position, n = P.count; let moved = 0;
    for (let i = hairFrom; i < n; i++) { let v = [-P.getX(i) / hs, P.getY(i) / hs, -P.getZ(i) / hs], q = v;
      for (const [s, dy] of L) { if (dy) q = [q[0], q[1] - dy, q[2]];   // glasses slid down under a brim
        if (s.kind === 'loop') { const d = sub(q, s.c), a = dot(d, s.n), x = d[0], y = dot(d, s.e2), r = Math.hypot(x, y), t = (Math.atan2(x, y) + TAU) % TAU, from = (s.from + TAU) % TAU, to = (s.to + TAU) % TAU, inside = from < to ? t > from && t < to : t > from || t < to; if (!inside || Math.abs(a) > s.half + 0.35) { if (dy) q = [q[0], q[1] + dy, q[2]]; continue; }
          const N = s.R.length, f = t / TAU * N, k = Math.floor(f), R = mix(s.R[k % N], s.R[(k + 1) % N], f - k) - 0.012 + (s.S ? mix(s.S[k % N], s.S[(k + 1) % N], f - k) * a : 0), lim = R + Math.max(0, Math.abs(a) - s.half) * 1.1; if (r > lim - SOFT) { const e = give(r, lim) / r; q = add(add(add(s.c, [1, 0, 0], x * e), s.e2, y * e), s.n, a); moved++; } }
        else if (s.kind === 'under') { const d = sub(q, s.F.o), x = dot(d, s.F.x), y = dot(d, s.F.y), z = dot(d, s.F.z); if (z < 0 || Math.abs(x) > s.a || Math.abs(y) > s.b) continue; const lim = s.at(x, y); if (z > lim + 0.1) { q = add(q, s.F.z, lim - z); moved++; } }
        else if (s.kind === 'disc') { const d = sub(q, s.o), a = dot(d, s.n), r = Math.sqrt(Math.max(0, dot(d, d) - a * a)); if (a < -0.4 || r > s.r + 0.3) continue; const lim = Math.max(0, r - s.r) * 1.1 + 0.012; if (a > lim - SOFT) { q = add(q, s.n, give(a, lim) - a); moved++; } }
        if (dy) q = [q[0], q[1] + dy, q[2]]; }
      if (q !== v) P.setXYZ(i, -q[0] * hs, q[1] * hs, -q[2] * hs); }
    if (!moved) { g.dispose(); return; } const keep = g.attributes.normal.array.slice(0, hairFrom * 3); g.computeVertexNormals(); g.attributes.normal.array.set(keep);
    g.userData = {}; if (base.userData.line) { const l = g.clone(); l.setIndex(base.userData.line.index); g.userData.line = l; } pressed = { g, base }; setHead(g);
  }

  // the studio's new head (every time her head, face, hair or accessories change); hats come after this
  function attach(m) { for (const k of Object.keys(on)) if (PLACE[k] === 'head') { const w = on[k]; w.mesh.traverse(o => o.material && o.material.dispose()); delete on[k]; } if (pressed) { pressed.g.dispose(); pressed = null; } head = m && m.isMesh ? m : null; if (!head) return; orig = head.geometry; rev++; readAny(); for (const k of onHead()) if (cur[k]) try { put(k, cur[k]); } catch (e) { console.warn('gear', k, e); } }
  const hats = () => ctx.hats && ctx.hats();
  const redo = dept => { put(dept, cur[dept]); if (dept === 'sound' && cur.earrings) put('earrings', cur.earrings); const h = hats(); if (h && h.design) h.refresh(); press(); if (ctx.redone) ctx.redone(); };
  // the studio's own piece of that kind makes way
  async function oldOff(dept) { const D = DEPTS[dept], cl0 = D.old && ctx.clothes && ctx.clothes(); if (cl0) { const dz = cl0.design, A = D.old === 'anklets' && cl0.anklets.get(); if (A ? !(A.L.length + A.R.length) : !(dz && dz[D.old] && dz[D.old].on)) return; try { cl0.takeOff(D.old); } catch (e) { console.warn('old', dept, e); } return; } const W = getFrame(), S = W && W.GrugStudio && W.GrugStudio.accessories, w = W && W.GrugAcc && W.GrugAcc.worn(); if (S && w && w[dept]) { await S.remove(dept); if (ctx.rebuild) ctx.rebuild(); } }
  async function wear(it) { await load(); const d = JSON.parse(JSON.stringify(it.design || it)), h = hats(); if (d.dept === 'sound' && h && h.design) h.takeOff(); if (d.dept === 'eyewear' && d.up && h && h.design) h.takeOff(); if (DEPTS[d.dept].hat === 'off' && h && h.design) h.takeOff(); delete cur[d.dept]; cur[d.dept] = d; redo(d.dept); syncUI(); await oldOff(d.dept); }
  function takeOff(dept) { for (const k of dept ? [dept] : Object.keys(cur)) { delete cur[k]; strip(k); if (k === 'sound' && cur.earrings && dept) put('earrings', cur.earrings); } const h = hats(); if (h && h.design) h.refresh(); press(); syncUI(); }
  const same = (a, b) => !!a && !!b && a.model === b.model && a.seed === b.seed && a.name === b.name, isOn = it => same(cur[it.dept], it.design);

  // ---------- pictures: her wearing it, put on and taken off again before a frame is drawn ----------
  function shootBatch(items, shoot) {
    return items.map(it => { const h = hats(), hat = h && h.design && (it.dept === 'sound' || it.dept === 'eyewear' || DEPTS[it.dept].hat) ? JSON.parse(JSON.stringify(h.design)) : null, both = it.dept === 'sound' && cur.eyewear && cur.eyewear.up, ears = it.dept === 'earrings' && cur.sound;
      try { if (!sheet || !head) return null; if (hat) h.takeOff(); if (both) strip('eyewear'); if (ears) strip('sound'); put(it.dept, it.design); press(); return shoot(framing(it)); } catch (e) { console.warn('gear picture', it.name, e); return null; }
      finally { try { if (ears) put('sound', cur.sound); put(it.dept, cur[it.dept]); if (both) put('eyewear', cur.eyewear); if (hat) h.wear(hat); press(); } catch (e) { console.warn(e); } } });
  }
  function framing(it) {
    if (DEPTS[it.dept].framing) return DEPTS[it.dept].framing(on[it.dept]);
    if (PLACE[it.dept] === 'hip') { const g = on.purses.bag, c = g.pivot.getWorldPosition(new THREE.Vector3()), b = on.purses.b, m = new THREE.Vector3(...b.A).add(new THREE.Vector3(...b.B)).multiplyScalar(0.5), k = b.geo.boundingBox.getCenter(new THREE.Vector3()).sub(new THREE.Vector3(...b.A)); void m; swingBag(0); c.add(k); return { kind: 'gear', at: c, size: 0.52 * U / 0.333, yaw: -0.72, pitch: 0.08 }; }
    if (PLACE[it.dept] === 'sword') { const w = on.back, c = new THREE.Vector3(); w.mesh.updateWorldMatrix(true, true); const k = w.b.geo.boundingBox, a = k.getCenter(c).applyMatrix4(w.mesh.matrixWorld); if (w.b.held) return { kind: 'gear', at: a, size: 1.02 * U / 0.333, yaw: -1.25, pitch: 0.06 }; return { kind: 'gear', at: a, size: 1.15 * U / 0.333, yaw: 2.75, pitch: 0.06 }; }
    if (PLACE[it.dept] === 'body') { const c = ctx.B('chest').getWorldPosition(new THREE.Vector3()), long = ['medal', 'pass', 'tags', 'tassel', 'pendant'].includes(it.design.model); c.y += (long ? 0.16 : 0.19) * U / 0.333; c.z += 0.1 * U / 0.333; return { kind: 'gear', at: c, size: (long ? 0.56 : 0.48) * U / 0.333 * (1 + (U / 0.333 - 1) * 0.6), yaw: 0.3, pitch: 0.06 }; }
    if (DEPTS[it.dept].added && PLACE[it.dept] === 'head') { head.updateWorldMatrix(true, true); const w = on[it.dept], b = w.b.geo.boundingBox, V = (typeof DEPTS[it.dept].view === 'function' ? DEPTS[it.dept].view(w) : DEPTS[it.dept].view) || {}, k = new THREE.Vector3().setFromMatrixScale(head.matrixWorld).x, c = b.getCenter(new THREE.Vector3()), s = b.getSize(new THREE.Vector3()), at = c.lerp(new THREE.Vector3(0, H.eye.y * hs, 0), V.pull ?? 0.45).applyMatrix4(head.matrixWorld); return { kind: 'gear', at, size: Math.max(V.least || 1.15 * hs, Math.max(s.x, s.y) * 1.35) * k, yaw: V.yaw ?? 0.5, pitch: V.pitch ?? 0.1 }; }
    head.updateWorldMatrix(true, true); if (it.dept === 'earrings') { swingAll(0); const a = on.earrings.b.swing ? on.earrings.b.swing[0].at : null, L = lobesNow(it.design).L, p = new THREE.Vector3(a ? a[0] : -L[0] * hs, (L[1] - 0.12) * hs, -(L[2] + 0.1) * hs).applyMatrix4(head.matrixWorld), z = new THREE.Vector3().setFromMatrixScale(head.matrixWorld).x * hs; return { kind: 'gear', at: p, size: 1.05 * z, yaw: 0.85, pitch: 0.03 }; }
    const w = on[it.dept], up = w.b.up, V = (x, y, z) => new THREE.Vector3(-x * hs, y * hs, -z * hs).applyMatrix4(head.matrixWorld), s = new THREE.Vector3(); head.matrixWorld.decompose(new THREE.Vector3(), new THREE.Quaternion(), s); const k = s.x * hs;
    if (it.dept === 'eyewear') return { kind: 'gear', at: up ? V(0, H.eye.y + 0.32, 0.4) : V(-0.02, H.eye.y - 0.03, 0.4), size: (up ? 1.7 : 1.5) * k, yaw: 0.42, pitch: up ? 0.14 : 0.05 };
    return { kind: 'gear', at: V(0.05, (H.eye.y + H.crown[1]) / 2 + (w.b.geo.boundingBox.max.y / hs - 1.55) * 0.4, 0.1), size: (2.05 + Math.max(0, w.b.geo.boundingBox.max.y / hs - 1.55) * 0.8) * k, yaw: 0.72, pitch: 0.08 };
  }

  // ---------- Fine-tune: a few sliders for what she wears ----------
  let timer = 0, UI = null; const later = dept => { clearTimeout(timer); timer = setTimeout(() => { if (cur[dept]) redo(dept); }, 90); };
  function buildUI(host, slider, pills) {
    UI = {}; void pills;
    const own = Object.keys(DEPTS).filter(k => DEPTS[k].custom); custom = makeCustom({ THREE, el, depts: DEPTS, cur, redo, soon: later, slider, icon, seam, mini, SWATCH: FAMS.flatMap(k => VIVID[k]).concat(['#a8622c', '#7c4524', '#c98544', '#5a3420']), METALS: [GOLD, SILVER, ROSE, BRONZE, '#3a3944'], TILES, ICONS, CHARMS: BAG_CHARMS, WORD, tone: famOf,
      // a painted place shows more than one of the piece's colours
      used: (dept, d) => { const b = on[dept] && on[dept].b, U = new Set(b ? b.used : []), c = d.cols, P = { cloth: ['main'], strap: [d.dept === 'eyewear' || d.dept === 'purses' || d.dept === 'back' ? 'strap' : 'second'], flap: ['flap'], rim: ['main', 'second'], arm: ['arm', c.arm === c.main ? 'second' : 'main'], cap: ['cap', 'badge'], band: ['band'], blade: ['steel', 'edge'], sheath: ['grip', 'trim'], ribbon: ['second', d.model === 'pass' ? 'main' : 'third'], ...(DEPTS[dept].shows ? DEPTS[dept].shows(d) : {}) }; for (const [k, L] of Object.entries(P)) if (U.has(k)) { L.forEach(q => U.add(q)); if (k === 'cap') { const q = d.cap && d.cap.k; if (q === 'glow') { U.add('glow'); U.delete('badge'); } if (q === 'fruit') { U.add('rind'); U.add('flesh'); } if (q === 'fruit' || q === 'plain' || !q) U.delete('badge'); } if (['cloth', 'band', 'strap'].includes(k) && d.pat && d.pat.col && (d.dept !== 'purses' || k === 'cloth')) U.add('pat'); } return U; },
      ready: () => !!H && !!sheet, dress, sample: (dept, m) => JSON.parse(JSON.stringify(design(dept, DEPTS[dept].order.indexOf(m)).design)),
      random: roll });
    const cards = el('div', { class: 'wb-easy wb-owns' }); own.forEach((k, i) => cards.append(custom.card(k, ['blue', 'purple', 'yellow', 'teal', 'pink'][i % 5]))); host.prepend(cards); syncUI();
  }
  let custom = null;
  // one at random, everything on it mixed
  const roll = (dept, model) => { const O = DEPTS[dept].order, N = O.length, q = design(dept, Math.floor(Math.random() * 40000) * N + (model ? O.indexOf(model) : Math.floor(Math.random() * N))).design, C = DEPTS[dept].custom; if (C.vary) C.vary(q, Math.random, a => a[Math.floor(Math.random() * a.length)], 1); return q; };
  function syncUI() { if (UI && custom) custom.seen(); }

  // the hanging part of an earring: a weight on a string under its hook, in the world, kept outside her face
  const g1 = new THREE.Vector3(), g2 = new THREE.Vector3(), gq = new THREE.Quaternion(), gd = new THREE.Vector3(0, -1, 0);
  function swingAll(dt) {
    const w = on.earrings; if (!w) return; { const h = hats(), i = h && h.design && h.info; w.mesh.visible = !(i && i.cover && i.cover.hood); } if (!w.swing || !w.mesh.visible) return; const L = 0.16, h = Math.min(0.033, dt || 0);
    for (const s of w.swing) { s.v.parent.updateWorldMatrix(true, false); g1.copy(s.v.position).applyMatrix4(s.v.parent.matrixWorld); if (!s.b || !h || s.p.distanceTo(g1) > 0.5) { s.p = g1.clone(); s.b = g1.clone(); s.b.y -= L; s.o = s.b.clone(); }
      if (h) for (let k = 0; k < 2; k++) { const e = h / 2; g2.copy(s.b).sub(s.o).multiplyScalar(0.965); s.o.copy(s.b); s.b.add(g2); s.b.y -= 9.8 * e * e; g2.lerpVectors(s.p, g1, (k + 1) / 2); s.b.sub(g2).setLength(L).add(g2); } s.p.copy(g1);
      g2.copy(s.b).sub(g1).normalize(); s.v.parent.getWorldQuaternion(gq); g2.applyQuaternion(gq.invert());
      const out = -s.sg; if (g2.x * out < 0.02) g2.x = 0.02 * out; if (g2.y > -0.55) g2.y = -0.55; g2.normalize(); s.v.quaternion.setFromUnitVectors(gd, g2); }
  }
  // a small picture of a piece by itself, for the choices in its card; part: 'strap' shows a bit of strap, 'charm' one charm
  // where a piece carried by her bones is now: the middle of what lies on one side of her (1 her left, -1 her right)
  const midOf = (m, sg) => { m.updateWorldMatrix(true, false); m.updateMatrixWorld(true); m.skeleton.update(); const A = m.geometry.attributes.position, v = new THREE.Vector3(), lo = new THREE.Vector3(9, 9, 9), hi = new THREE.Vector3(-9, -9, -9); for (let i = 0; i < A.count; i += 7) { if (A.getX(i) * sg < 0) continue; m.getVertexPosition(i, v).applyMatrix4(m.matrixWorld); lo.min(v); hi.max(v); } return lo.add(hi).multiplyScalar(0.5); };
  // the added kinds on her body: seen from the bone they are at
  const viewOf = it => { const D = DEPTS[it.dept], V = typeof D.view === 'function' ? D.view(it.design) : D.view, c = V.mid ? midOf(on[it.dept].mesh, V.mid) : ctx.B(V.bone).getWorldPosition(new THREE.Vector3()), o = V.off || [0, 0, 0]; if (on[it.dept] && on[it.dept].bag) swingBag(0); c.x += o[0]; c.y += o[1]; c.z += o[2]; return { kind: 'gear', at: c, size: V.size, yaw: V.yaw, pitch: V.pitch || 0.05 }; };
  let shop = null;
  function mini(d, part) {
    if (!ctx.renderer) return null; const S = 120, R = ctx.renderer(); if (!shop) { const sc = new THREE.Scene(), sun = new THREE.DirectionalLight('#ffffff', 2); sun.position.set(-2, 4, 5); sc.add(new THREE.HemisphereLight('#ffffff', '#8a8a92', 1.7), sun); const rt = new THREE.WebGLRenderTarget(S, S, { samples: 4 }); rt.texture.colorSpace = THREE.SRGBColorSpace; shop = { sc, rt, cam: new THREE.PerspectiveCamera(20, 1, 0.05, 40), px: new Uint8Array(S * S * 4) }; }
    const q = d.dept === 'charm' ? { ...d, cols: { white: WHITE, pearl: '#fff4ea', leaf: '#2fb866', cork: '#e6ac68', dark: '#26242b', eye: VIVID.yellow[0], gemA: VIVID.pink[0], gemB: WHITE, metal: GOLD, metal2: SILVER, ...d.cols } } : d; if (d.dept === 'charm') { const N = NATURAL[d.charm]; q.cols.a = (N && N[0]) || q.cols.second || VIVID.pink[0]; q.cols.b = (N && N[1]) || q.cols.third || WHITE; if (q.cols.a === q.cols.b) q.cols.b = WHITE; if (d.charm === 'dice') q.cols.b = '#26242b'; for (let i = 0; i < 5; i++) q.cols['c' + i] = q.cols['c' + i] || VIVID.red[0]; }
    let kit, o = {}, glass = null; if (d.dept === 'charm') { kit = new Kit(); charm(kit, d.charm, v => v, 0.3, {}); } else { const e = dress({ ...q, cols: { ...q.cols } }); o = DEPTS[d.dept].small ? DEPTS[d.dept].small(e, part) : PLACE[d.dept] === 'head' ? { yaw: 0.45, ...DEPTS[d.dept].build(sized(e), headFor(e)) } : DEPTS[d.dept].build(q, null, { part }); kit = o.kit; }
    const P = picture(q, new Set(kit.parts.map(v => v.cell.at).filter(Boolean)), kit.parts), geo = kit.bake(P.cells, P.rects), tex = texture(P.cv), m = mat(tex), mesh = new THREE.Mesh(geo, m), b = geo.boundingBox, c = o.aim ? new THREE.Vector3(...o.aim) : b.getCenter(new THREE.Vector3()), s = b.getSize(new THREE.Vector3()), ol = lineMat(Math.max(s.x, s.y) * 0.013), line = new THREE.Mesh(geo, ol); mesh.add(line); shop.sc.add(mesh); if (o.lens && o.lens.parts.length) { const t = texture(paintLens(d), true); glass = new THREE.Mesh(o.lens.bake({}, LENSAT), mat(t, true)); glass.renderOrder = 3; mesh.add(glass); }
    const yaw = d.dept === 'charm' ? 0.15 : o.yaw || 0.4, z = (o.span && o.aim ? o.span : Math.max(s.x * 0.98 + s.z * 0.3, s.y * 1.02)) / 2 / Math.tan(10 * PI / 180) * 1.12 + (o.aim ? 0 : s.z / 2); shop.cam.position.set(c.x + Math.sin(yaw) * z, c.y + z * 0.12, c.z + Math.cos(yaw) * z); shop.cam.lookAt(c); const was = R.getRenderTarget(), cc = R.getClearColor(new THREE.Color()), a = R.getClearAlpha(), au = R.autoClear; R.setRenderTarget(shop.rt); R.setClearColor('#000000', 0); R.autoClear = true; R.render(shop.sc, shop.cam); R.readRenderTargetPixels(shop.rt, 0, 0, S, S, shop.px); R.setRenderTarget(was); R.setClearColor(cc, a); R.autoClear = au;
    shop.sc.remove(mesh); if (glass) { glass.geometry.dispose(); glass.material.map.dispose(); glass.material.dispose(); } geo.dispose(); tex.dispose(); m.dispose(); ol.dispose(); const cv = el('canvas', { width: S, height: S }), x = cv.getContext('2d'), im = x.createImageData(S, S); for (let r = 0; r < S; r++) im.data.set(shop.px.subarray((S - 1 - r) * S * 4, (S - r) * S * 4), r * S * 4); x.putImageData(im, 0, 0); return cv.toDataURL();
  }
  let bodyWas = '', still = 0;
  // her shape or her clothes changed: what lies on her is laid again, once they stand still
  function followBody(dt) { const L = Object.keys(on).filter(k => PLACE[k] !== 'head' && on[k].b.body); if (!L.length) return; const k = BODY.key(); if (k !== bodyWas) { bodyWas = k; still = 0; fistAt = null; return; } still += dt || 0.016; if (still < 0.2) return; for (const q of L) if (on[q].b.body !== k) try { put(q, cur[q]); } catch (e) { console.warn('gear', q, e); on[q] && (on[q].b.body = k); } }

  // under a hat a piece that has no room there is put away until the hat comes off
  const underHat = () => { const h = hats(), hat = !!(h && h.design); let ch = 0; for (const k of Object.keys(on)) if (DEPTS[k] && DEPTS[k].hat && on[k].mesh.visible === hat) { on[k].mesh.visible = !hat; ch = 1; } if (ch) press(); };
  let lookWas = null; const tick = dt => { for (const k in DEPTS) { const D = DEPTS[k]; if (D.tick && on[k]) D.tick(on[k], dt); if (D.always) D.always({ on, cur, put, press }); } underHat(); followEars(dt); swingAll(dt); swingBag(dt); holdSword(); followBody(dt);
    if (state.texLook !== lookWas) { lookWas = state.texLook; for (const k of Object.keys(cur)) if (on[k]) redo(k); }
    { const e = on.eyewear; if (e && e.mesh.position.y < -0.04 * hs && e.b.press.length) e.mesh.position.y = -0.04 * hs; }   // goggles stay on her eyes under a hat: their strap goes in under it
    if (head && head.geometry !== tick.seen) { if (!pressed || head.geometry !== pressed.g) { if (pressed) { pressed.g.dispose(); pressed = null; } press(); } tick.seen = head.geometry; }   // a hat went on or came off
  };
  const TOOLS = { TAU, PI, cl, mix, ss, Kit, charm, NATURAL, VIVID, PAIR, GOLD, SILVER, ROSE, BRONZE, WHITE, INK, TILES, ICONS, shade, tint, lum, seam, famOf, rngOf, tiles, icon, pattern, onBand, jewel, charmed, rowOf, SAY, head: () => H, headFor, sized, body: () => BODY.measure() };
  for (const f of ctx.moreGear || []) for (const [id, D] of Object.entries(f(TOOLS))) addKind(id, D);
  for (const k in DEPTS) if (DEPTS[k].added && PLACE[k] !== 'head' && DEPTS[k].view && !DEPTS[k].framing) DEPTS[k].framing = w => viewOf({ dept: k, design: (w && w.d) || cur[k] });   // also for a picture of one she hasn't got on
  load().catch(() => {});
  return { again: k => { if (cur[k]) put(k, cur[k]); }, raw: () => ({ geo: pressed ? pressed.base : head && head.geometry, from: hairFrom, hs, mesh: head, cur, put, strip, press }), depts: Object.keys(DEPTS), has: k => !!DEPTS[k], kinds: k => DEPTS[k].kinds, item, find, wear, takeOff, isOn, attach, press, lobes: () => { if (on.earrings) put('earrings', on.earrings.d); }, tick, shootBatch, buildUI, load, on, custom: () => custom, cust: k => DEPTS[k].custom, roll, mini, open: k => { const c = custom && custom.cards[k]; if (c) c.box.scrollIntoView({ block: 'start', behavior: 'smooth' }); return !!c; }, get rev() { return rev; }, get worn() { return cur; }, get fit() { return H; }, make,
    sub: it => (DEPTS[it.dept].added && ((DEPTS[it.dept].kinds || []).find(k => k[0] === it.kind) || [])[2]) || ({ clear: 'Glasses', shades: 'Shades', goggles: 'Goggles', hoops: 'Hoops', drops: 'Drops', studs: 'Studs', pendant: 'Pendant', chain: 'Chain', beads: 'Beads', choker: 'Choker' })[it.kind] || ((DEPTS[it.dept].kinds || []).find(k => k[0] === it.kind) || [])[2] || DEPTS[it.dept].label,
    framing, frame: k => (DEPTS[k] && DEPTS[k].frame) || 'crown',   // which part of her its small picture in "What she has on" shows: head, crown, top, waist, ankles, full
    // the added kinds for the catalogue: [id or id:kind, its button's word] for one of its groups, or for all
    added: cat => Object.entries(DEPTS).filter(([, D]) => D.added && (!cat || D.cat === cat)).flatMap(([id, D]) => cat && D.kinds ? D.kinds.map(([k, l]) => [id + ':' + k, l]) : [[id, D.label]]),
    random: async (dept, col) => { const it = find(dept, Math.floor(Math.random() * 20000), 1, { col }).items[0]; await wear(it); return it; },
    swordInHand: () => !!(on.back && on.back.b.held), exportGear: () => Object.keys(cur).length ? JSON.parse(JSON.stringify(cur)) : null, importGear: async g => { takeOff(); for (const [k, d] of Object.entries(g || {})) if (d && d.kind === 'grug-gear' && DEPTS[k] && DEPTS[k].models[d.model]) await wear(d); } };
}
// body accessories aa539dd7
