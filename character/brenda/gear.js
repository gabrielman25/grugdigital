/* Her accessories, made new for this page (December 2026): glasses, shades, goggles and headphones; earrings, necklaces,
   bags and swords follow the same way.

   - A piece is data ({ kind: 'grug-gear', dept, model, seed, cols… }). item(dept, n) is always the same piece, and what is saved
     in the character's JSON is the piece's data, so an old file never changes.
   - gear-kit.js is the workshop (solids with thickness, creases, outline normals), gear-fit.js measures the head it gets,
     gear-eyes.js and gear-ears.js hold the models. Nothing here changes the studio's own pieces: a character saved with one of
     those still wears it, and picking a new piece takes the old one of its kind off.
   - The meshes hang on the Head mesh under the names the studio uses ('Glasses', 'Headphones'), so hats.js keeps treating them
     the way it does: glasses slide under a brim, raised goggles and headphones make way for a hat.
   - Hair under a strap, a headband or a cushion is pressed in (a copy of the head's mesh; the studio's is never changed). */
import { TAU, PI, cl, mix, ss, add, sub, dot, norm } from './gear-kit.js';
import { HeadFit, eyesFromPicture } from './gear-fit.js';
import { EYE_MODELS, buildEyewear } from './gear-eyes.js';
import { EAR_MODELS, buildSound } from './gear-ears.js';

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
  const PLACE = { eyewear: 'head', sound: 'head' };
  const DEPTS = {
    eyewear: { label: 'Glasses', name: 'Glasses', kinds: [['clear', 'Glasses'], ['shades', 'Shades'], ['goggles', 'Goggles']], models: EYE_MODELS, build: buildEyewear, design: designEyes,
      order: ['thick', 'heart', 'ski', 'round', 'catshade', 'pilot', 'browline', 'shutter', 'moto', 'cat', 'aviator', 'steam', 'big', 'star', 'visor', 'swim', 'hex', 'butterfly', 'shade', 'weld', 'flower', 'pixel', 'oval'] },
    sound: { label: 'Headphones', name: 'Headphones', kinds: null, models: EAR_MODELS, build: buildSound, design: designSound, order: Object.keys(EAR_MODELS) },
  };
  const cache = new Map();
  function design(dept, n) {
    const D = DEPTS[dept], r = rngOf(n * 104729 + 911 + dept.length * 7919), model = D.order[n % D.order.length], M = D.models[model], pick = a => a[Math.floor(r() * a.length)];
    let fam = pick(FAMS); if ((fam === 'black' || fam === 'white') && r() < 0.45) fam = pick(FAMS); const f2 = pick(PAIR[fam]), cols = { main: pick(VIVID[fam]), second: pick(VIVID[f2]), third: pick(VIVID[pick(PAIR[f2].filter(x => x !== fam))]), metal: pick([GOLD, GOLD, SILVER, SILVER, ROSE]) };
    const d = { kind: 'grug-gear', version: 1, dept, model, seed: 1 + Math.floor(r() * 9000), cols }; const most = D.design(d, r, pick, M, fam) || cols.main; fam = FAM_OF[most] || fam;
    const word = WORD[most] || fam[0].toUpperCase() + fam.slice(1); d.name = word + ' ' + M[0]; return { cat: 'gear', dept, n, design: d, kind: M[1], main: most, fam, name: d.name };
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
  const RECT = { strap: [0, 0, 512, 56], cap: [0, 60, 144, 144], rim: [150, 60, 40, 100], arm: [196, 60, 60, 40], band: [196, 104, 312, 48], pat: [196, 156, 128, 72] };
  const PAINT = {
    strap(x, w, h, d) { const c = d.cols, s = c.strap || c.second; x.fillStyle = s; x.fillRect(0, 0, w, h); if (d.pat && d.pat.k === 'stripes') { x.fillStyle = d.pat.col; x.fillRect(0, h * 0.36, w, h * 0.28); } else if (d.pat) tiles(x, 0, 0, w, h, d.pat.i, d.pat.col, 40);
      x.fillStyle = shade(s, lum(s) < 0.14 ? 0 : 0.28); if (lum(s) < 0.14) x.fillStyle = tint(s, 0.2); x.fillRect(0, 0, w, 5); x.fillRect(0, h - 5, w, 5); x.fillStyle = d.pat ? WHITE : tint(s, 0.55); if (!d.pat || d.pat.k === 'stripes') for (let i = 2; i < w; i += 12) { x.fillRect(i, 9, 7, 3); x.fillRect(i, h - 12, 7, 3); } },
    rim(x, w, h, d) { x.fillStyle = d.cols.main; x.fillRect(0, 0, w, h); x.fillStyle = d.cols.second; x.fillRect(0, h * 0.52, w, h); },
    arm(x, w, h, d) { x.fillStyle = d.cols.arm; x.fillRect(0, 0, w, h); x.fillStyle = d.cols.arm === d.cols.main ? d.cols.second : d.cols.main; for (let i = 0; i < 4; i++) x.fillRect(6 + i * 15, 0, 7, h); },
    band(x, w, h, d) { const c = d.cols; x.fillStyle = c.band; x.fillRect(0, 0, w, h); if (d.pat && d.pat.k === 'stripes') { x.fillStyle = d.pat.col; x.fillRect(0, h * 0.34, w, h * 0.32); } else if (d.pat) tiles(x, 0, 0, w, h, d.pat.i, d.pat.col, 34); else { x.fillStyle = seam(c.band); for (let i = 2; i < w; i += 11) { x.fillRect(i, 6, 6, 2.5); x.fillRect(i, h - 8.5, 6, 2.5); } } },
    pat(x, w, h, d) { x.fillStyle = d.cols.main; x.fillRect(0, 0, w, h); if (d.pat && d.pat.k === 'tile') tiles(x, 0, 0, w, h, d.pat.i, d.pat.col, 40); },
    cap(x, w, h, d) { const c = d.cols, k = d.cap || { k: 'plain' }, m = w / 2, disc = (r, col) => { x.fillStyle = col; x.beginPath(); x.arc(m, m, r, 0, TAU); x.fill(); }; x.fillStyle = c.cap || c.second; x.fillRect(0, 0, w, h);
      if (k.k === 'icon') icon(x, k.id, m, m, w * 0.62, c.badge); else if (k.k === 'rings') { disc(w * 0.36, c.badge); disc(w * 0.28, c.cap); disc(w * 0.15, c.badge); } else if (k.k === 'tile') tiles(x, 0, 0, w, h, k.i, c.badge, 48);
      else if (k.k === 'vinyl') { disc(w, '#1b1b20'); for (let r = 0.46; r > 0.2; r -= 0.055) { disc(w * r, '#4a4955'); disc(w * r - 2.4, '#1b1b20'); } disc(w * 0.19, c.badge); disc(w * 0.035, WHITE); x.fillStyle = '#6b6977'; for (const a of [-0.7, 2.44]) { x.beginPath(); x.moveTo(m, m); x.arc(m, m, w * 0.44, a, a + 0.3); x.fill(); } disc(w * 0.19, c.badge); disc(w * 0.035, WHITE); }
      else if (k.k === 'fruit') { disc(w, c.rind); disc(w * 0.46, tint(c.rind, 0.75)); x.fillStyle = c.flesh; for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; x.beginPath(); x.moveTo(m + Math.cos(a + PI / 8) * w * 0.05, m + Math.sin(a + PI / 8) * w * 0.05); x.arc(m, m, w * 0.41, a + 0.07, a + PI / 4 - 0.07); x.fill(); } }
      else if (k.k === 'glow') { disc(w * 0.4, c.glow); disc(w * 0.32, c.cap); icon(x, k.id || 'play', m, m, w * 0.34, c.glow); } },
  };
  const LW = 256, LH = 128;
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
    const t = new THREE.CanvasTexture(out); t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; t.magFilter = lk === 'psx' ? THREE.NearestFilter : THREE.LinearFilter; return t;
  }
  function picture(d, used) {
    const cv = el('canvas', { width: TW, height: TH }), x = cv.getContext('2d', { willReadFrequently: true }), cells = {}, rects = {}, names = Object.keys(d.cols);
    names.forEach((k, i) => { x.fillStyle = d.cols[k]; const X = (i % 32) * 16, Y = TH - 24; x.fillRect(X, Y, 16, 24); cells[k] = [(X + 8) / TW, (Y + 12) / TH]; });
    for (const [k, [X, Y, w, h]] of Object.entries(RECT)) { if (!used.has(k)) continue; x.save(); x.translate(X, Y); x.beginPath(); x.rect(0, 0, w, h); x.clip(); PAINT[k](x, w, h, d); x.restore(); rects[k] = [(X + 1) / TW, (Y + 1) / TH, (X + w - 1) / TW, (Y + h - 1) / TH]; }
    return { cv, cells, rects };
  }

  // ---------- how it is drawn: the page's toon light, plus what makes metal look like metal ----------
  const HEADV = 'attribute float aG;\nvarying float vG;\n', GLOSS = `
    if (vG > 2.5) { float q = sin(normal.x * 11.0 + normal.y * 8.0); outgoingLight *= 0.82 + 0.5 * step(0.1, q); outgoingLight += vec3(0.8) * step(0.86, dot(normal, normalize(softSun + normalize(vViewPosition)))); }
    else if (vG > 1.5) { float h = normal.y * 0.85 + normal.x * 0.3 + normal.z * 0.12; outgoingLight *= h < -0.32 ? 0.66 : h < 0.12 ? 0.86 : 1.02; if (h > 0.34 && h < 0.62) outgoingLight = mix(outgoingLight, vec3(1.0), 0.62); if (h > -0.1 && h < 0.02) outgoingLight = mix(outgoingLight, vec3(1.0), 0.28); }
    else if (vG > 0.5) { outgoingLight += vec3(0.5) * smoothstep(0.962, 0.97, dot(normal, normalize(softSun + normalize(vViewPosition)))); }
`;
  function mat(map, lens) {
    const m = soft(new THREE.MeshToonMaterial({ map, gradientMap: ramp, side: lens ? THREE.DoubleSide : THREE.FrontSide, transparent: !!lens, depthWrite: !lens })), was = m.onBeforeCompile;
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
  function readHead() {
    const c = C(), G = head.geometry, P = G.attributes.position, U = G.attributes.uv, I = G.index.array, n = P.count, CH = c && c.CH; hs = CH ? CH.headSize || 1 : 1; hairFrom = n;
    if (CH && CH.hair && CH.hair.on) { const u = U.getX(n - 1), v = U.getY(n - 1); while (hairFrom > 0 && U.getX(hairFrom - 1) === u && U.getY(hairFrom - 1) === v) hairFrom--; }
    const p = new Float32Array(n * 3); for (let i = 0; i < n; i++) { p[i * 3] = -P.getX(i) / hs; p[i * 3 + 1] = P.getY(i) / hs; p[i * 3 + 2] = -P.getZ(i) / hs; }
    const A = [], B = []; for (let t = 0; t < I.length; t += 3) (I[t] < hairFrom ? A : B).push(I[t], I[t + 1], I[t + 2]);
    // the studio lays the face out on a sheet: her eyes sit 78 to the side of its middle, a stud is about 292 of its points
    let eyes = null; if (CH && c.FACE && c.FACE.eye) { const e = c.FACE.eye; eyes = { x: 0.267 * (e.x || 1), y: 0.665 - (e.y || 0) / 292, w: 0.42, h: 0.26 }; }
    const part = q => ({ p, idx: q }); H = new HeadFit({ skin: part(A), hair: B.length ? part(B) : null, eyes });
  }

  // ---------- on and off ----------
  const cur = {}, on = {}, built = new Map();   // cur: what she wears by kind; on: what hangs on her now
  function make(d) {
    const key = JSON.stringify(d) + state.texLook + (H && H.key || (H && (H.key = Math.random()))), old = built.get(key); if (old) { built.delete(key); built.set(key, old); return old; }
    const f = d.fit || {}, HH = Object.assign(Object.create(H), { eye: { ...H.eye, y: H.eye.y + (d.dept === 'eyewear' ? (f.up || 0) / 100 : 0) }, fit: f }), o = DEPTS[d.dept].build({ ...d, size: (d.size || 1) * (1 + (f.size || 0) / 100) }, HH), P = picture(d, new Set(o.kit.parts.map(q => q.cell.at).filter(Boolean))), fwd = (f.out || 0) / 100;
    const m = p => [-p[0] * hs, p[1] * hs, -(p[2] + fwd) * hs], mn = n => [-n[0], n[1], -n[2]], geo = o.kit.bake(P.cells, P.rects, m, mn), out = { key, geo, tex: texture(P.cv), press: o.press, box: o.box, up: o.up };
    if (o.lens && o.lens.parts.length) { out.lens = o.lens.bake({}, { lens: [1 / LW, 1 / LH, 159 / LW, 1 - 1 / LH], lens2: [172 / LW, 1 / LH, 1 - 1 / LW, 1 - 1 / LH] }, m, mn); out.lensTex = texture(paintLens(d), true); }
    built.set(key, out); if (built.size > 10) for (const [k, b] of built) { if (Object.values(on).some(w => w.b === b)) continue; built.delete(k); b.geo.dispose(); b.tex.dispose(); if (b.lens) { b.lens.dispose(); b.lensTex.dispose(); } break; }
    return out;
  }
  function strip(dept) { const w = on[dept]; if (!w) return; w.mesh.parent && w.mesh.parent.remove(w.mesh); w.mesh.traverse(o => o.material && o.material.dispose()); delete on[dept]; if (dept === 'sound' || w.b.press.length) loosen(); }
  function put(dept, d) {
    if (PLACE[dept] !== 'head' || !head) return; strip(dept); if (!d) return; const b = make(d), mesh = new THREE.Mesh(b.geo, mat(b.tex)); mesh.name = DEPTS[dept].name; mesh.castShadow = true; mesh.userData.gear = dept;
    head.add(mesh); const s = new THREE.Vector3(); head.updateWorldMatrix(true, true); mesh.matrixWorld.decompose(new THREE.Vector3(), new THREE.Quaternion(), s);
    const ol = new THREE.Mesh(b.geo, lineMat(OUTLINE / Math.max(1e-4, s.x))); ol.userData.isOutline = true; ol.visible = outlineOn(); mesh.add(ol);
    if (b.lens) { const g = new THREE.Mesh(b.lens, mat(b.lensTex, true)); g.renderOrder = 3; mesh.add(g); }
    on[dept] = { b, mesh, d };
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
  function attach(m) { for (const k of Object.keys(on)) if (PLACE[k] === 'head') { const w = on[k]; w.mesh.traverse(o => o.material && o.material.dispose()); delete on[k]; } if (pressed) { pressed.g.dispose(); pressed = null; } head = m && m.isMesh ? m : null; if (!head) return; orig = head.geometry; rev++; if (head.children.some(k => /^(Hair|EarLeft|EarRight|Fit[A-Z]\w*)$/.test(k.name))) readParts(); else readHead(); for (const k of Object.keys(cur)) try { put(k, cur[k]); } catch (e) { console.warn('gear', k, e); } }
  const hats = () => ctx.hats && ctx.hats();
  const redo = dept => { put(dept, cur[dept]); const h = hats(); if (h && h.design) h.refresh(); press(); };
  // the studio's own piece of that kind makes way
  async function oldOff(dept) { const W = getFrame(), S = W && W.GrugStudio && W.GrugStudio.accessories, w = W && W.GrugAcc && W.GrugAcc.worn(); if (S && w && w[dept]) { await S.remove(dept); if (ctx.rebuild) ctx.rebuild(); } }
  async function wear(it) { await load(); const d = JSON.parse(JSON.stringify(it.design || it)), h = hats(); if (d.dept === 'sound' && h && h.design) h.takeOff(); if (d.dept === 'eyewear' && d.up && h && h.design) h.takeOff(); cur[d.dept] = d; syncUI(); redo(d.dept); await oldOff(d.dept); }
  function takeOff(dept) { for (const k of dept ? [dept] : Object.keys(cur)) { delete cur[k]; strip(k); } const h = hats(); if (h && h.design) h.refresh(); press(); syncUI(); }
  const same = (a, b) => !!a && !!b && a.model === b.model && a.seed === b.seed && a.name === b.name, isOn = it => same(cur[it.dept], it.design);

  // ---------- pictures: her wearing it, put on and taken off again before a frame is drawn ----------
  function shootBatch(items, shoot) {
    return items.map(it => { const h = hats(), hat = h && h.design && (it.dept === 'sound' || it.dept === 'eyewear') ? JSON.parse(JSON.stringify(h.design)) : null, both = it.dept === 'sound' && cur.eyewear && cur.eyewear.up;
      try { if (!sheet || !head) return null; if (hat) h.takeOff(); if (both) strip('eyewear'); put(it.dept, it.design); press(); return shoot(framing(it)); } catch (e) { console.warn('gear picture', it.name, e); return null; }
      finally { try { put(it.dept, cur[it.dept]); if (both) put('eyewear', cur.eyewear); if (hat) h.wear(hat); press(); } catch (e) { console.warn(e); } } });
  }
  function framing(it) {
    head.updateWorldMatrix(true, true); const w = on[it.dept], up = w.b.up, V = (x, y, z) => new THREE.Vector3(-x * hs, y * hs, -z * hs).applyMatrix4(head.matrixWorld), s = new THREE.Vector3(); head.matrixWorld.decompose(new THREE.Vector3(), new THREE.Quaternion(), s); const k = s.x * hs;
    if (it.dept === 'eyewear') return { kind: 'gear', at: up ? V(0, H.eye.y + 0.32, 0.4) : V(-0.02, H.eye.y - 0.03, 0.4), size: (up ? 1.7 : 1.5) * k, yaw: 0.42, pitch: up ? 0.14 : 0.05 };
    return { kind: 'gear', at: V(0.05, (H.eye.y + H.crown[1]) / 2 + (w.b.geo.boundingBox.max.y / hs - 1.55) * 0.4, 0.1), size: (2.05 + Math.max(0, w.b.geo.boundingBox.max.y / hs - 1.55) * 0.8) * k, yaw: 0.72, pitch: 0.08 };
  }

  // ---------- Fine-tune: a few sliders for what she wears ----------
  let timer = 0, UI = null; const later = dept => { clearTimeout(timer); timer = setTimeout(() => { if (cur[dept]) redo(dept); }, 90); };
  function buildUI(host, slider, pills) {
    UI = {}; const f = v => v > 0 ? '+' + v : v, S = { eyewear: [['size', 'Size', -20, 25], ['up', 'Up and down', -20, 25], ['out', 'Forward', -4, 12]], sound: [['size', 'Size', -20, 25], ['up', 'Up and down', -20, 25]] };
    for (const [dept, L] of Object.entries(S)) { const box = el('div', { class: 'wb-group' }, el('span', { class: 'g-field-label', textContent: DEPTS[dept].label })), rows = el('div'); box.append(rows); host.append(box); UI[dept] = { box, r: {} };
      if (dept === 'eyewear' && pills) { const h = el('div'); rows.append(h); UI.up = { host: h, b: pills(h, [['eyes', 'On her eyes'], ['up', 'On her head']], 'eyes', v => { const d = cur.eyewear; if (!d) return; d.up = v === 'up' ? 1 : 0; redo('eyewear'); }) }; }
      for (const [k, label, a, b] of L) UI[dept].r[k] = slider(rows, label, a, b, 0, f, v => { const d = cur[dept]; if (!d || ((d.fit || {})[k] || 0) === v) return; d.fit = Object.assign({}, d.fit, { [k]: v }); later(dept); }); }
    syncUI();
  }
  function syncUI() { if (!UI) return; for (const dept of ['eyewear', 'sound']) { const u = UI[dept], d = cur[dept]; if (!u) continue; u.box.hidden = !d; if (!d) continue; for (const [k, s] of Object.entries(u.r)) { const i = s && (s.input || s); if (i && 'value' in i) { const v = (d.fit || {})[k] || 0; if (+i.value !== v) { i.value = v; i.dispatchEvent(new Event('input')); } } } } if (UI.up) { UI.up.host.hidden = !(cur.eyewear && EYE_MODELS[cur.eyewear.model][1] === 'goggles'); (UI.up.b || []).forEach && UI.up.b.forEach((b, i) => b.classList.toggle('is-on', i === (cur.eyewear && cur.eyewear.up ? 1 : 0))); } }

  let lookWas = null; const tick = () => {
    if (state.texLook !== lookWas) { lookWas = state.texLook; for (const k of Object.keys(cur)) if (on[k]) redo(k); }
    { const e = on.eyewear; if (e && e.mesh.position.y < -0.04 * hs && e.b.press.length) e.mesh.position.y = -0.04 * hs; }   // goggles stay on her eyes under a hat: their strap goes in under it
    if (head && head.geometry !== tick.seen) { if (!pressed || head.geometry !== pressed.g) { if (pressed) { pressed.g.dispose(); pressed = null; } press(); } tick.seen = head.geometry; }   // a hat went on or came off
  };
  load().catch(() => {});
  return { depts: Object.keys(DEPTS), has: k => !!DEPTS[k], kinds: k => DEPTS[k].kinds, item, find, wear, takeOff, isOn, attach, press, tick, shootBatch, buildUI, load, on, get rev() { return rev; }, get worn() { return cur; }, get fit() { return H; }, make,
    sub: it => ({ clear: 'Glasses', shades: 'Shades', goggles: 'Goggles' })[it.kind] || DEPTS[it.dept].label,
    random: async (dept, col) => { const it = find(dept, Math.floor(Math.random() * 20000), 1, { col }).items[0]; await wear(it); return it; },
    exportGear: () => Object.keys(cur).length ? JSON.parse(JSON.stringify(cur)) : null, importGear: async g => { takeOff(); for (const [k, d] of Object.entries(g || {})) if (d && d.kind === 'grug-gear' && DEPTS[k] && DEPTS[k].models[d.model]) await wear(d); } };
}
