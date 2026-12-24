/* Helmets, made to order: military and (helm-medieval.js) medieval, worn in the hat's place.

   - hats.js owns what is on her head: one hat or helmet, her hair made again under it, headphones and glasses making way, the
     catalogue pictures, the character file. A helmet is a hat whose data says `helm`; hats.js hands its build() over to here.
   - A helmet is data: { kind: 'grug-hat', helm, type: 'helm:' + model, model, seed, rnd, cols, pat, lens (its wear), parts… }. Helmet n of a
     list is always the same one; the file keeps the data, so an old file never changes.
   - helm-shell.js: the mould, measured on whatever head is there. helm-paint.js: camouflage, paint, wear. helm-parts.js: what
     goes on any of them. helm-military.js, helm-medieval.js: the families.
   - The card with the parts, the locks and Randomize is gear-custom.js, the one the other accessories have. */
import { Kit, TAU, PI, cl, mix, ss } from './gear-kit.js';
import { makeCustom } from './gear-custom.js';
import { HeadShape } from './hats-shapes.js';
import { Mould, HU } from './helm-shell.js';
import { makePainter, PALETTES, CAMOS, rgb, hex, lum, toward, shade, tint, seam, rngOf } from './helm-paint.js';
import { Bench } from './helm-parts.js';
import { MIL, MIL_OPT, MIL_PARTS, MIL_ICONS, milBadge, buildMilitary } from './helm-military.js';
import { MED, medievalSide } from './helm-medieval.js';

export const VIVID = { red: ['#e8323c', '#d91e4a'], orange: ['#ff8a1f', '#ff7043'], yellow: ['#ffd23a', '#ffe27a'], green: ['#2fb866', '#8fdc4a', '#17a08a'], blue: ['#2f6bf0', '#38a7f5', '#1f3fae'], purple: ['#8a4be0', '#b78bff'], pink: ['#ff5fa8', '#ff9ecb'], black: ['#1b1b20', '#2a2a33'], white: ['#ffffff', '#f7f1e6'] };
const GOLD = '#ffc93c', SILVER = '#cfd8e3', BRONZE = '#e59a4e', IRON = '#8f9bab', DARK = '#3a3944', WHITE = '#ffffff', FAMS = Object.keys(VIVID);
const LEATHERS = ['#a8622c', '#7c4524', '#c98544', '#5a3420'], KIT = ['#2b2d33', '#4a4f45', '#b99b68', '#565b66', '#e8e6df'];
const LENS = { smoke: ['#23242c', '#34363f', '#5a5d69'], amber: ['#ff7a1a', '#ffa51f', '#ffd04a'], sea: ['#1238a8', '#1f8cf0', '#7af0e0'], fire: ['#d3122f', '#ff6a1a', '#ffe04a'], lime: ['#0f7f5a', '#3fd06a', '#eaff6a'], candy: ['#ff4fa8', '#b06bff', '#5ad0ff'], gold: ['#c97a10', '#ffb52e', '#fff0a0'], chrome: ['#5a6a80', '#aab8c8', '#f2f7ff'], clear: ['#cfe9f7', '#e2f3fb', '#f4fbff'] };
const FAM_OF = Object.assign({ [GOLD]: 'yellow', [SILVER]: 'white', [BRONZE]: 'orange' }, ...FAMS.map(f => Object.fromEntries(VIVID[f].map(c => [c, f]))));
// the swatch a colour belongs to; muted ones by their hue
export function famOf(c) { if (FAM_OF[c]) return FAM_OF[c]; const [r, g, b] = rgb(c), M = Math.max(r, g, b), m = Math.min(r, g, b), s = M ? (M - m) / M : 0, l = lum(c); if (s < 0.16) return l < 0.42 ? 'black' : 'white'; if (l < 0.13) return 'black'; let h = M === r ? (g - b) / (M - m) : M === g ? 2 + (b - r) / (M - m) : 4 + (r - g) / (M - m); h = ((h * 60) + 360) % 360; return h < 12 || h > 345 ? (l > 0.55 ? 'pink' : 'red') : h < 42 ? 'orange' : h < 62 ? 'yellow' : h < 170 ? 'green' : h < 250 ? 'blue' : h < 295 ? 'purple' : 'pink'; }
const clone = o => JSON.parse(JSON.stringify(o));

export function makeHelmets(ctx) {
  const { THREE, soft, ramp, el, state, OUTLINE, H } = ctx;   // H: what hats.js lends (its head, its hair, its sliders)
  const painter = makePainter({ el, icon: H.icon, tileAt: H.tileAt });

  // ---------- the lists ----------
  const WEAR = ['scratch', 'chip', 'dent', 'dirt', 'fade', 'patch'];
  const SIDES = {
    military: { label: 'Military helmet', kind: 'Military', models: Object.fromEntries(Object.entries(MIL).map(([k, v]) => [k, [v, 'Military']])), order: Object.keys(MIL), design: designMil, build: buildMilitary, wear: [['scratch', 'Scratches'], ['chip', 'Chips'], ['dent', 'Dents'], ['dirt', 'Dirt'], ['fade', 'Faded'], ['patch', 'Mended']],
      custom: { opts: d => MIL_OPT[d.model], parts: { pal: ['Camo colors', Object.entries(PALETTES).map(([k, v]) => [k, v[0]])], ...MIL_PARTS }, badge: d => milBadge(d.model) && d.mark !== 'number' && d.mark !== 'dots', pats: [null, ...CAMOS.map(k => ({ k })), ...['middle', 'halves', 'quarters', 'bands', 'checks', 'flames'].map(k => ({ k }))],
        colors: { main: 'Color 1', k2: 'Color 2', k3: 'Color 3', k4: 'Color 4', strap: 'Straps', trim: 'Trim', gear: 'Gear', gear2: 'Gear 2', second2: 'Extra', roll: 'Rolls', cup: 'Cups', mark: 'Mark', metal: 'Metal', frame: 'Goggles', gstrap: 'Goggle strap', comb: 'Comb', fur: 'Fur', net: 'Net', leaf: 'Leaves', under: 'Under it', scarf: 'Scarf', plateC: 'Plates', featherA: 'Feather', glow: 'Lights' }, follow: { main: ['comb', 'cup', 'plateC', 'roll'], strap: ['gstrap'], gear: ['frame'] } } },
    medieval: medievalSide({ VIVID, FAMS, GOLD, SILVER, BRONZE, IRON, DARK, WHITE, LEATHERS, shade, tint, lum, seam, toward }),
  };
  for (const k of Object.keys(SIDES)) if (!SIDES[k]) delete SIDES[k];
  for (const [id, S] of Object.entries(SIDES)) { const C = S.custom, own = C.opts; S.opts = m => own({ model: m });
    C.opts = d => ({ ...(d.pat && (CAMOS.includes(d.pat.k)) && C.parts.pal ? { pal: Object.keys(PALETTES) } : {}), ...S.opts(d.model) }); C.pattern = C.pattern || (() => true); C.now = d => { const o = { pal: d.pal || 'forest', badge: d.badge || null }, O = S.opts(d.model); for (const k of Object.keys(O)) o[k] = O[k].includes(d[k]) ? d[k] : O[k][0]; return o; };
    C.set = C.set || ((d, k, v) => { d[k] = v; if (k === 'pal') { const P = PALETTES[v]; ['main', 'k2', 'k3', 'k4'].forEach((q, i) => { d.cols[q] = P[i + 1]; }); } });
    C.sliders = C.sliders || (() => [['hgt', 'Height', -20, 45], ['wid', 'Width', 0, 25], ['brim', 'Brim', -50, 90], ['low', 'Lower', -30, 60], ['psc', 'Pattern size', 40, 220, 100]]); C.fit = []; C.asModel = (d, m) => { const n = clone(d), O = S.opts(m), P = S.opts(d.model), r = rngOf(d.rnd * 97 + m.length); n.model = m; n.type = 'helm:' + m; for (const k of Object.keys(P)) if (!O[k]) delete n[k]; for (const [k, v] of Object.entries(O)) if (!v.includes(n[k])) n[k] = v.includes('none') ? 'none' : k === 'eyes' || k === 'shape' ? v[Math.floor(r() * v.length)] : v[0]; return n; };
    // what happened to it: a slider each, on a tab of their own
    C.lensWord = 'Wear'; C.lens = () => true; C.drawLens = (row, choice, d, change) => { const r = row(), host = r.parentNode, L = [['New', {}], ['Used', Object.fromEntries(S.wear.map(([k]) => [k, k === 'dent' || k === 'patch' ? 0.1 : 0.35]))], ['Battered', Object.fromEntries(S.wear.map(([k]) => [k, k === 'patch' ? 0.4 : 0.85]))]]; for (const [w, v] of L) choice(r, JSON.stringify(d.lens || {}) === JSON.stringify(v), w, null, () => change(x => { x.lens = { ...v }; })); for (const [k, w] of S.wear) UI.slider(host, w, 0, 100, Math.round(((d.lens || {})[k] || 0) * 100), v => v, v => { const x = cur[id]; if (!x || Math.round(((x.lens || {})[k] || 0) * 100) === v) return; x.lens = { ...(x.lens || {}), [k]: v / 100 }; x.name = 'My ' + S.models[x.model][0]; soon(id); }); };
  }
  const cache = new Map();
  function item(side, n) { const key = side + n; let it = cache.get(key); if (it) return it; const S = SIDES[side], model = S.order[n % S.order.length], r = rngOf(n * 104729 + 911 + side.length * 7919), pick = a => a[Math.floor(r() * a.length)], d = { kind: 'grug-hat', version: 1, helm: side, dept: side, type: 'helm:' + model, model, seed: 1 + Math.floor(r() * 90000), rnd: 1 + Math.floor(r() * 9000), cols: {} }; const w = S.design(d, r, pick, n); d.name = (w.word ? w.word + ' ' : '') + low(S.models[model][0], !!w.word); it = { cat: 'hats', helm: side, n: side + ':' + n, design: d, kind: d.type, main: w.main, fam: famOf(w.main), name: d.name }; cache.set(key, it); if (cache.size > 3000) cache.delete(cache.keys().next().value); return it; }
  const low = (s, on) => on ? s[0].toLowerCase() + s.slice(1) : s;
  function find(side, from, count, f = {}) { const items = []; let n = from; for (let t = 0; items.length < count && t < count * 1200; t++, n++) { const it = item(side, n); if (!f.col || it.fam === f.col) items.push(it); } return { items, next: n }; }

  // ---------- a military one ----------
  function designMil(d, r, pick, n) {
    const m = d.model, O = MIL_OPT[m], c = d.cols, odds = (k, v, p) => { if (O[k]) d[k] = O[k].includes(v) && r() < p ? v : d[k]; };
    // a few loud things at most, the rest at rest
    for (const k of Object.keys(O)) d[k] = O[k].includes('none') ? 'none' : pick(O[k]); d.shape = pick(O.shape); if (O.dome) d.dome = r() < 0.35 ? 'round' : pick(O.dome);
    const loud = ['eyes', 'front', 'side', 'back', 'top', 'mask', 'under', 'band'].filter(k => O[k] && O[k].length > 1).sort(() => 0); let left = 2 + Math.floor(r() * 3); if (O.eyes && O.eyes.length > 1 && r() < 0.66) { d.eyes = pick(O.eyes.filter(x => x !== 'none')); if (/down$/.test(d.eyes) && r() < 0.35 && O.eyes.includes(d.eyes.replace('down', 'up'))) d.eyes = d.eyes.replace('down', 'up'); left--; }
    for (const k of loud.filter(k => k !== 'eyes').map(k => [k, r()]).sort((a, b) => a[1] - b[1]).map(a => a[0])) { if (left-- <= 0) break; if (k === 'under' && r() < 0.5) continue; d[k] = pick(O[k].filter(x => x !== 'none')); }
    if (O.cover) d.cover = pick(O.cover); if (O.chin) d.chin = r() < 0.72 ? pick(O.chin.filter(x => x !== 'none')) : O.chin.includes('none') ? 'none' : O.chin[0]; if (O.mark) d.mark = r() < 0.5 ? pick(O.mark) : 'none'; if (O.brimS) d.brimS = pick(O.brimS); if (O.flaps) d.flaps = pick(O.flaps);
    const pk = pick(Object.keys(PALETTES)), P = PALETTES[pk], k = r(); d.pal = pk; ['main', 'k2', 'k3', 'k4'].forEach((q, i) => { c[q] = P[i + 1]; }); let word = P[0];
    if (['beret', 'pilot', 'visor', 'flyer', 'tanker', 'sun', 'winter'].includes(m) ? k < 0.72 : k < 0.3) { d.pat = null; const F = r() < 0.55 ? pick(['green', 'blue', 'black', 'white', 'orange']) : pick(FAMS); c.main = r() < 0.6 ? pick([P[1], P[2], P[3]]) : pick(VIVID[F]); word = null; if (m === 'pilot' && r() < 0.5) d.pat = { k: pick(['middle', 'halves', 'flames', 'bands', 'checks']) }; } else d.pat = { k: pick(CAMOS) }; if (m === 'flyer' || (m === 'tanker' && r() < 0.7)) { c.main = pick(LEATHERS.concat(['#2b2622', '#4a4038'])); d.pat = null; word = 'Leather'; } if (m === 'sun' && r() < 0.5) { c.main = pick(['#f0dcb0', '#e6c88d', '#f7f1e6', '#a4a765']); d.pat = null; }
    d.psc = Math.round(75 + r() * 80); const g = pick(KIT); c.gear = g; c.gear2 = lum(g) > 0.5 ? shade(g, 0.45) : tint(g, 0.28); c.strap = pick([c.k4, c.k2, '#4a4f45', '#b99b68', '#2b2d33'].filter(x => Math.abs(lum(x) - lum(c.main)) > 0.08).concat(['#2b2d33'])); c.trim = pick([c.k3, c.k2, pick(VIVID[pick(FAMS)])]); if (Math.abs(lum(c.trim) - lum(c.main)) < 0.12) c.trim = lum(c.main) > 0.5 ? c.k4 : tint(c.main, 0.55); c.metal = pick([SILVER, SILVER, GOLD, BRONZE, IRON]); c.second2 = lum(c.main) > 0.5 ? shade(c.main, 0.3) : tint(c.main, 0.3); if (r() < 0.4) c.second2 = c.trim;
    c.comb = c.main; c.roll = m === 'tanker' ? shade(c.main, 0.22) : c.main; c.cup = r() < 0.6 ? c.gear : c.main; c.frame = r() < 0.65 ? c.gear : pick(LEATHERS); c.gstrap = r() < 0.6 ? c.strap : c.frame; c.net = pick(['#5b6b3a', '#8a7a4a', '#2f3a2a', '#e8e6df']); c.leaf = pick(['#4f9a4a', '#6fae3f', '#2f8a58', '#c98a3a', '#d9b04a']); c.under = pick(['#26262c', c.k4, c.k2, '#f1efe8']); c.scarf = pick([c.k3, c.k2, '#e6c88d', '#2b2d33', pick(VIVID[pick(FAMS)])]); c.fur = pick(['#8a6a4a', '#5a4a40', '#b9aa98', '#f1efe8', '#3a3a42', '#a8623c']); c.plateC = c.main; c.featherA = pick([c.trim, pick(VIVID[pick(FAMS)])]); c.glow = pick(['#7dffb0', '#7ae7ff', '#ff5a4a', '#ffe66b', '#ff8ad8']); c.mark = lum(c.main) > 0.55 ? pick([c.k4, '#26262c', '#1f3fae']) : pick(['#ffffff', '#f7f1e6', '#ffd23a']); if (d.pat) c.mark = lum(c.main) * 0.5 + lum(c.k2) * 0.5 > 0.5 ? '#26262c' : '#ffffff';
    d.glass = pick(Object.keys(LENS).filter(x => x !== 'clear')); d.badge = milBadge(m) && ['none', 'stripe', 'twin'].includes(d.mark || 'none') && r() < 0.2 ? pick(MIL_ICONS) : null; if (d.badge && d.mark !== 'none') d.mark = 'none';
    const q = r(); d.lens = {}; if (q > 0.22) for (const w of WEAR) if (r() < (w === 'patch' ? 0.22 : w === 'dent' ? 0.35 : 0.6)) d.lens[w] = +(0.15 + r() * (q > 0.8 ? 0.8 : 0.4)).toFixed(2); if (O.cover === undefined || d.cover === 'cloth') { delete d.lens.chip; if (d.cover === 'cloth') delete d.lens.dent; }
    d.hgt = Math.round((r() - 0.3) * 26); d.wid = Math.round(r() * r() * 14); d.brim = Math.round((r() - 0.35) * 75); d.low = Math.round((r() - 0.4) * 50);
    if (d.under === 'scarf' && d.chin === 'cup') d.chin = 'strap'; if (d.mask === 'air' || d.mask === 'guard') d.under = 'none'; if (m === 'visor' && d.mask === 'guard' && d.shape === 'b') d.mask = 'none'; if (d.side === 'mic' && /^balaclava|eyes$/.test(d.under || '')) d.side = O.side.includes('headset') ? 'headset' : d.side; if (d.chin === 'up' && (/up$/.test(d.eyes || '') || d.front !== 'none')) d.chin = 'strap'; if (d.back === 'cloth' && ['boonie', 'brodie'].includes(m)) d.brimS = d.brimS === 'pinned' ? 'wavy' : d.brimS; void odds; void n;
    return { main: c.main, word: word || words(c.main) };
  }
  const NAMES = { red: 'Red', orange: 'Orange', yellow: 'Yellow', green: 'Green', blue: 'Blue', purple: 'Purple', pink: 'Pink', black: 'Dark', white: 'White' }, words = c => NAMES[famOf(c)];

  // ---------- its colours, all of them: its own and what goes with them ----------
  function colours(d) {
    const c = { main: '#6d9b4c', k2: '#3f6b39', k3: '#8a5a34', k4: '#26261f', strap: '#4a4f45', trim: '#e6c88d', gear: '#2b2d33', gear2: '#565b66', metal: SILVER, second2: '#e6c88d', roll: '#7c4524', cup: '#2b2d33', frame: '#2b2d33', gstrap: '#4a4f45', comb: d.cols.main, fur: '#8a6a4a', net: '#5b6b3a', leaf: '#4f9a4a', under: '#26262c', scarf: '#e6c88d', plateC: d.cols.main, featherA: '#e8323c', glow: '#7dffb0', mark: '#ffffff', horn: '#fff0cf', plume: '#e8323c', plume2: '#ffffff', wrapA: '#e8323c', gem: '#e8323c', brass: GOLD, mail: '#aeb9c8', ...d.cols };
    if (d.under === 'eyes' && lum(c.under) > 0.5) c.under = '#8a8f7a';   // a pale mask with two holes would look like something it isn't
    c.k5 = tint(c.k2, 0.6); c.edge = d.helm === 'medieval' ? tint(c.main, 0.3) : lum(c.main) < 0.12 ? tint(c.main, 0.22) : shade(c.main, 0.22); c.rimc = lum(c.main) < 0.14 ? tint(c.main, 0.25) : shade(c.main, 0.35); c.mainD = c.rimc; c.lining = lum(c.main) < 0.2 ? '#4a4652' : shade(c.main, 0.62); c.pad = '#2c2a33'; c.dark = '#1f1a17'; c.white = WHITE; c.leaf2 = shade(c.leaf, 0.28); c.leather = '#8a5226'; c.underD = lum(c.under) < 0.14 ? tint(c.under, 0.16) : shade(c.under, 0.3); c.scarfB = lum(c.scarf) < 0.3 ? tint(c.scarf, 0.6) : shade(c.scarf, 0.45); c.scarfD = shade(c.scarf, 0.4); c.markR = '#e8323c'; c.bandage = '#f7f1e6'; c.light = '#fff3b0'; c.lens = '#38a7f5'; c.featherB = lum(c.featherA) > 0.6 ? shade(c.featherA, 0.3) : tint(c.featherA, 0.55); c.bareSteel = '#c3ccd6'; c.hornD = shade(c.horn, 0.45); c.plumeD = shade(c.plume, 0.35); c.wrapD = shade(c.wrapA, 0.35); c.brassD = shade(c.brass, 0.3); c.patchM = tint(c.main, 0.22); c.mailD = shade(c.mail, 0.5); c.trimD = seam(c.trim); c.engrave = lum(c.main) < 0.2 ? tint(c.main, 0.35) : shade(c.main, 0.42); c.engraveL = tint(c.main, 0.35); c.wrapB = d.cols.wrapB || tint(c.wrapA, 0.6); c.gemL = tint(c.gem, 0.6); return c;
  }

  // ---------- how it is drawn: the page's toon light, and what makes metal look like metal ----------
  const HEADV = 'attribute float aG;\nvarying float vG;\n', GLOSS = `
    if (vG > 2.5) { float q = sin(normal.x * 11.0 + normal.y * 8.0); outgoingLight *= 0.86 + 0.4 * step(0.1, q); outgoingLight += vec3(0.8) * step(0.86, dot(normal, normalize(softSun + normalize(vViewPosition)))); }
    else if (vG > 1.5) { float h = normal.y * 0.85 + normal.x * 0.3 + normal.z * 0.12; outgoingLight *= h < -0.32 ? 0.66 : h < 0.12 ? 0.86 : 1.02; float hole = smoothstep(0.012, 0.05, max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b))); if (h > 0.34 && h < 0.62) outgoingLight = mix(outgoingLight, vec3(1.0), 0.42 * hole); if (h > -0.1 && h < 0.02) outgoingLight = mix(outgoingLight, vec3(1.0), 0.2 * hole); }
    else if (vG > 0.5) { outgoingLight += vec3(0.34) * smoothstep(0.972, 0.98, dot(normal, normalize(softSun + normalize(vViewPosition)))); }
`;
  function mat(map, glass) {
    const m = soft(new THREE.MeshToonMaterial({ map, gradientMap: ramp, side: glass ? THREE.DoubleSide : THREE.FrontSide, transparent: !!glass, depthWrite: !glass })), was = m.onBeforeCompile;
    m.onBeforeCompile = (sh, r) => { was.call(m, sh, r); if (glass) return; sh.vertexShader = HEADV + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n  vG = aG;'); sh.fragmentShader = 'varying float vG;\n' + sh.fragmentShader.replace('40.0) * 0.12)', '40.0) * 0.02)').replace('(0.2 + 0.6 * lit)', '(0.08 + 0.34 * lit)').replace('#include <opaque_fragment>', GLOSS + '#include <opaque_fragment>'); };
    m.customProgramCacheKey = () => glass ? 'helm-glass' : 'helm'; return m;
  }
  function lineMat(w) { const m = new THREE.MeshBasicMaterial({ color: '#1F1A17', side: THREE.BackSide }); m.onBeforeCompile = s => { s.vertexShader = 'attribute vec3 aN;\nattribute float aL;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>\n  transformed += aN * aL * ${w.toFixed(5)};`); }; const k = 'helm-line' + w.toFixed(4); m.customProgramCacheKey = () => k; return m; }
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  function texture(cv, glass) {
    const lk = state.texLook; if (!glass && (lk === 'psx' || lk === 'n64')) { const x = cv.getContext('2d', { willReadFrequently: true }), w = cv.width, h = cv.height, im = x.getImageData(0, 0, w, h), a = im.data, ST = 255 / (lk === 'psx' ? 23 : 31); for (let y = 0; y < h; y++) for (let i = 0; i < w; i++) { const p = (y * w + i) * 4, t = lk === 'psx' ? (BAYER[(y & 3) * 4 + (i & 3)] + 0.5) / 16 - 0.5 : 0; for (let e = 0; e < 3; e++) a[p + e] = cl(Math.round(a[p + e] / ST + t * 0.7) * ST, 0, 255); } x.putImageData(im, 0, 0); }
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; if (lk === 'psx' || glass) { t.magFilter = lk === 'psx' ? THREE.NearestFilter : THREE.LinearFilter; t.minFilter = THREE.LinearFilter; t.generateMipmaps = false; } else { t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 4; } return t;
  }
  const GR = { lens: [0, 0, 1, 1 / 3], shield: [0, 1 / 3, 1, 2 / 3], dark: [0, 2 / 3, 1, 1] };
  function glassPic(d) {
    const cv = el('canvas', { width: 192, height: 192 }), x = cv.getContext('2d'), T = LENS[d.glass] || LENS.smoke, rgba = (h, a) => { const [r, g, b] = rgb(h); return `rgba(${r},${g},${b},${a})`; };
    [[T, 0.88], [LENS.clear, 0.3], [T, 1]].forEach(([C, a], i) => { const y = i * 64, w = 96; [[0, 0.36, C[0]], [0.36, 0.62, C[1]], [0.62, 0.72, C[2]], [0.72, 1, i === 1 ? C[1] : shade(C[0], 0.3)]].forEach(([p, q, c]) => { x.fillStyle = rgba(c, a); x.fillRect(0, y + Math.round(p * 64), w, Math.round(q * 64) - Math.round(p * 64)); }); x.save(); x.beginPath(); x.rect(0, y, w, 64); x.clip(); for (const [p, q, k] of [[0.2, 0.08, 0.6], [0.32, 0.03, 0.6], [0.7, 0.04, 0.45]]) { x.fillStyle = `rgba(255,255,255,${k * (i === 1 ? 0.75 : 1)})`; x.beginPath(); x.moveTo((p + 0.12) * w, y); x.lineTo((p + q + 0.12) * w, y); x.lineTo((p + q - 0.06) * w, y + 64); x.lineTo((p - 0.06) * w, y + 64); x.fill(); } x.restore(); x.fillStyle = i === 1 ? 'rgba(235,248,255,0.85)' : rgba(shade(T[0], 0.35), 1); x.fillRect(w, y, 96, 64); }); return cv;
  }

  // ---------- one helmet ----------
  const built = new Map(); let mould = null, mouldKey = '';
  function bench(d) { const key = H.headKey(); if (key !== mouldKey) { mouldKey = key; mould = new Mould(H.fitHead(), H.marks()); } mould.S = null; mould.table = null; const C = colours(d), B = new Bench(mould, d, C, n => painter.cellUV(C, n)); B.icon = H.icon; B.tint = tint; B.shade = shade; B.lum = lum; SIDES[d.helm].build(B); return B; }
  // the hat sliders under Fine-tune: size, up and down, tilt, height
  function slid() { const f = H.fit, s = 1 + f.size / 100, a = -f.tilt / 100, c = Math.cos(a), q = Math.sin(a), y0 = mould.ear, up = f.up / 150, k = 1 + f.tall / 200; return (f.size || f.up || f.tilt || f.tall) ? [p => { let x = p[0] * s, y = (p[1] - y0) * s, z = p[2] * s; if (y > 0.2) y = 0.2 + (y - 0.2) * k; return [x, y0 + up + y * c - z * q, z * c + y * q]; }, n => [n[0], n[1] * c - n[2] * q, n[2] * c + n[1] * q]] : [p => p, n => n]; }
  function build(d) {
    const key = JSON.stringify([d, H.fit, state.texLook]) + H.headKey(), old = built.get(key); if (old) { built.delete(key); built.set(key, old); return old; }
    const K = state.texLook === 'psx' || state.texLook === 'n64' ? 0.5 : 1, B = bench(d), [mp, mn] = slid(), pic = paint(B, K), all = [0, 0, 1, 1], cells = cellsOf(B), P = p => { p = mp(p); return [-p[0], p[1], -p[2]]; }, N = n => { n = mn(n); return [-n[0], n[1], -n[2]]; }, geo = B.kit.bake(cells, { all }, P, N), tex = texture(pic), h = { key, geo, line: geo, tex, tris: geo.userData.tris, used: usedBy(B), mat: () => mat(tex), lineMat, cover: coverOf(B, mp) };
    if (B.glass.parts.length) { h.glass = B.glass.bake({}, GR, P, N); h.gtex = texture(glassPic(d), true); h.gmat = mat(h.gtex, true); h.tris += h.glass.userData.tris; h.extra = mesh => { const g = new THREE.Mesh(h.glass, h.gmat); g.renderOrder = 3; g.name = 'HelmGlass'; mesh.add(g); }; }
    built.set(key, h); if (built.size > 6) for (const [k, o] of built) { if (H.worn() === o || o === h) continue; built.delete(k); drop(o); break; } return h;
  }
  const drop = o => { o.geo.dispose(); o.tex.dispose(); if (o.glass) { o.glass.dispose(); o.gtex.dispose(); o.gmat.dispose(); } };
  function paint(B, K) { const { cv, x } = painter.picture(B.sheets, B.C, K, B.M.c, B.d.rnd || 1); painter.CELLS(B.C, x, K); return cv; }
  const cellsOf = B => Object.fromEntries(Object.keys(B.C).map(k => [k, B.uvOf(k)]));
  function usedBy(B) { const U = new Set(B.kit.parts.map(q => q.cell).filter(q => typeof q === 'string')); const rec = new Proxy(B.C, { get: (t, k) => { U.add(k); return t[k]; } }), nil = new Proxy({}, { get: (t, k) => k in t ? t[k] : () => ({}), set: (t, k, v) => { t[k] = v; return true; } }), at = () => ({ x: 1, y: 1, sx: 1, sy: 1 });   // what is painted counts as well
    for (const S of B.sheets) { if (S.draw) { S.draw(nil, rec); continue; } for (const fn of S.over || []) fn(nil, at, rec, 1); for (const q of (S.fin.trim || []).concat(S.fin.bands || [])) U.add(q.cell); U.add(S.fin.base); if (S.fin.net) U.add('net'); if (S.fin.marks) U.add('mark'); const p = S.fin.pat; if (p) { if (p.cols) p.cols.forEach(q => U.add(q)); else if (CAMOS.includes(p.k)) for (const q of ['main', 'k2', 'k3', 'k4']) U.add(q); else { U.add('k2'); if (p.k === 'flames') U.add('k3'); } } } return U; }

  // how far out it is in every direction, for her hair, her ears and her glasses (the way hats.js does it for a hat)
  const NT = 180, NE = 91;
  function coverOf(B, mp) {
    const M = B.M, S = M.S, T = H.skinT(), join = want => { const p = [], I = []; for (const [q, idx, crown] of B.cov) { if (!!crown !== want) continue; const o = p.length / 3; for (let i = 0; i < q.length; i += 3) { const e = mp([q[i] / HU, q[i + 1] / HU, q[i + 2] / HU]); p.push(e[0] * HU, e[1] * HU, e[2] * HU); } for (const i of idx) I.push(i + o); } return I.length ? new HeadShape(p, I, M.m).L : new Float32Array(NT * NE); };
    const crown = join(true), brim = join(false), off = new Float32Array(NT * NE), deep = new Float32Array(NT * NE), first = new Float32Array(NT * NE); for (let k = 0; k < off.length; k++) { const a = Math.min(crown[k] || 1e3, brim[k] || 1e3); first[k] = a; off[k] = a > 900 ? 1e3 : a - T[k] - (crown[k] ? 0.2 : 0.45); deep[k] = crown[k] ? 1e3 : 0; }
    const near = off.slice(); for (let e = 1; e < NE - 1; e++) for (let a = 0; a < NT; a++) for (let u = -1; u < 2; u++) for (let v = -1; v < 2; v++) off[e * NT + a] = Math.min(off[e * NT + a], near[(e + u) * NT + (a + v + NT) % NT]); H.spread(off, T, 1.05); H.spread(deep, T, 1);
    const rim = new Float32Array(72), rad = new Float32Array(72); for (let i = 0; i < 72; i++) { const p = mp(M.edge(i / 72 * TAU, S.nb).o); rim[i] = p[1] * HU; rad[i] = Math.hypot(p[0], p[2]) * HU; }
    return { off, deep, first, rim, rad, open: false, hood: B.hood, face: B.hood && !B.shut, shut: B.shut };
  }

  // ---------- small pictures for the card ----------
  let shop = null;
  function mini(d) {
    const R = ctx.renderer && ctx.renderer(); if (!R || !H.ready()) return null; const S = 120; if (!shop) { const sc = new THREE.Scene(), sun = new THREE.DirectionalLight('#ffffff', 2); sun.position.set(-2, 4, 5); sc.add(new THREE.HemisphereLight('#ffffff', '#8a8a92', 1.7), sun); const rt = new THREE.WebGLRenderTarget(S, S, { samples: 4 }); rt.texture.colorSpace = THREE.SRGBColorSpace; shop = { sc, rt, cam: new THREE.PerspectiveCamera(20, 1, 0.05, 40), px: new Uint8Array(S * S * 4) }; }
    const B = bench(d), geo = B.kit.bake(cellsOf(B), { all: [0, 0, 1, 1] }), tex = texture(paint(B, 0.25)), m = mat(tex), mesh = new THREE.Mesh(geo, m), b = geo.boundingBox, c = b.getCenter(new THREE.Vector3()), s = b.getSize(new THREE.Vector3()), ol = lineMat(0.016), group = new THREE.Group(), bin = [geo, tex, m, ol]; group.add(mesh, new THREE.Mesh(geo, ol)); if (B.glass.parts.length) { const g = B.glass.bake({}, GR), t = texture(glassPic(d), true), gm = mat(t, true); group.add(new THREE.Mesh(g, gm)); bin.push(g, t, gm); } shop.sc.add(group);
    const yaw = 0.6, w = Math.max(s.x * 0.86 + s.z * 0.5, s.y * 1.05) / 2, z = w / Math.tan(10 * PI / 180) * 1.1 + 0.5; shop.cam.position.set(c.x + Math.sin(yaw) * z, c.y + z * 0.1, c.z + Math.cos(yaw) * z); shop.cam.lookAt(c); const was = R.getRenderTarget(), cc = R.getClearColor(new THREE.Color()), a = R.getClearAlpha(), au = R.autoClear; R.setRenderTarget(shop.rt); R.setClearColor('#000000', 0); R.autoClear = true; R.render(shop.sc, shop.cam); R.readRenderTargetPixels(shop.rt, 0, 0, S, S, shop.px); R.setRenderTarget(was); R.setClearColor(cc, a); R.autoClear = au; shop.sc.remove(group); bin.forEach(q => q.dispose());
    const cv = el('canvas', { width: S, height: S }), x = cv.getContext('2d'), im = x.createImageData(S, S); for (let r = 0; r < S; r++) im.data.set(shop.px.subarray((S - 1 - r) * S * 4, (S - r) * S * 4), r * S * 4); x.putImageData(im, 0, 0); return cv.toDataURL();
  }

  // ---------- the card: hers to change ----------
  const cur = {}; let UI = null, custom = null, timer = 0; const tag = d => { d.seed = -1 - Math.floor(Math.random() * 1e6); return d; };
  const put = side => { const d = cur[side]; if (!d) return; tag(d); d.type = 'helm:' + d.model; H.put(d); }, soon = side => { clearTimeout(timer); timer = setTimeout(() => put(side), 90); };
  function sync() { const d = H.design(), side = d && d.helm; for (const k of Object.keys(SIDES)) if (k === side) { if (cur[k] !== d) cur[k] = d; } else delete cur[k]; if (custom) custom.seen(); }
  function buildUI(before, slider) {
    UI = { slider }; custom = makeCustom({ THREE, el, depts: SIDES, cur, redo: put, soon, slider, icon: H.icon, seam, mini, SWATCH: FAMS.flatMap(k => VIVID[k]).concat(LEATHERS, ['#6d9b4c', '#4b5a33', '#a4a765', '#e6c88d', '#737a86']), METALS: [GOLD, SILVER, BRONZE, IRON, DARK], TILES: [], ICONS: MIL_ICONS, CHARMS: [], WORD: {}, tone: famOf, dress: d => d, ready: () => H.ready(), sample: (dept, m) => item(dept, SIDES[dept].order.indexOf(m) + SIDES[dept].order.length * 3).design,
      used: (dept, d) => { try { return new Set([...usedBy(bench(d)), 'main']); } catch (e) { return new Set(['main']); } }, random: (dept, model) => { const O = SIDES[dept].order, N = O.length; return clone(item(dept, Math.floor(Math.random() * 40000) * N + (model ? O.indexOf(model) : Math.floor(Math.random() * N))).design); } });
    const box = el('div', { class: 'wb-easy wb-owns' }); Object.keys(SIDES).forEach((k, i) => box.append(custom.card(k, ['teal', 'purple'][i]))); before.before(box); sync();
  }
  // ---------- hats and helmets in one list: after every few hats a helmet of each side ----------
  function mixed(hatsFind) {
    return (from, count, f = {}) => { const a = typeof from === 'object' ? { ...from } : { h: from, i: 0, military: from, medieval: from }, side = { Military: 'military', Medieval: 'medieval' }[f.kind]; if (side) { const r = find(side, a[side], count, f); a[side] = r.next; return { items: r.items, next: a }; } if (f.kind) { const r = hatsFind(a.h, count, f); a.h = r.next; return { items: r.items, next: a }; }
      const items = []; while (items.length < count) { const q = [null, 'military', null, null, 'medieval', null][a.i++ % 6]; if (q && SIDES[q]) { const r = find(q, a[q], 1, f); a[q] = r.next; items.push(...r.items); } else { const r = hatsFind(a.h, 1, f); a.h = r.next; items.push(...r.items); } if (a.i > 1e6) break; } return { items, next: a }; };
  }
  const from = () => { const n = () => Math.floor(Math.random() * 20000); return { h: n(), i: n(), military: n(), medieval: n() }; };
  return { from, knows: d => !!(d && d.helm && SIDES[d.helm] && SIDES[d.helm].models[d.model]), sides: SIDES, kinds: Object.values(SIDES).map(S => [S.kind, S.kind]), item, find, mixed, build, buildUI, sync, bench, mini, custom: () => custom, open: () => { const d = H.design(), c = custom && d && d.helm && custom.cards[d.helm]; if (c) c.box.scrollIntoView({ block: 'start', behavior: 'smooth' }); return !!c; } };
}
void mix; void ss; void hex; void Kit;
