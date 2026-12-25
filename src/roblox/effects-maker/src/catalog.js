// Entry point. make({ family, theme, seed, colors, settings, tempo, scale, amount }) -> finished recipe.
// colors: another theme's name or '#rrggbb', to dress an element in other colors.
// entry(i, tag, kind) -> the i-th effect of the endless catalog. Same number, same effect, every time.
'use strict';
const { rnd, DEF, normalize } = require('./core.js'), { THEMES, element, hex } = require('./elements.js'), { FAMILIES } = require('./families.js'), { calm } = require('./calm.js');
const IDS = Object.keys(FAMILIES), KINDS = [...new Set(THEMES.map(t => t[1]))];
const fits = (f, th) => !f.kinds || f.kinds.includes(th[1]);
const themesFor = id => THEMES.filter(t => fits(FAMILIES[id], t)).map(t => t[0]), kindOf = name => (THEMES.find(t => t[0] === name) || THEMES[0])[1];
const RANGE = { tempo: [0.5, 1.5], scale: [0.5, 2], amount: [0.6, 1.4] }; // speed, size and number of pieces; no family has a setting by these names
const hold = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

// colors made from one color: bright to deep for the glow, then three quiet ones for solid pieces
function ramp(color) {
  const [r, g, b] = hex(color.slice(1))[0], hi = Math.max(r, g, b), lo = Math.min(r, g, b), d = hi - lo, l0 = (hi + lo) / 2, s = d ? d / (1 - Math.abs(2 * l0 - 1)) : 0;
  const h = d ? ((hi === r ? (g - b) / d : hi === g ? (b - r) / d + 2 : (r - g) / d + 4) * 60 + 360) % 360 : 0;
  const hsl = (H, S, L) => [0, 8, 4].map(n => { const k = (n + H / 30) % 12; return +(L - S * Math.min(L, 1 - L) * Math.max(-1, Math.min(k - 3, 9 - k, 1))).toFixed(4); });
  return [hsl(h, s, 0.9), hsl(h, s, 0.73), hsl(h, s * 0.95, 0.56), hsl(h, s * 0.9, 0.37), hsl(h, s * 0.3, 0.6), hsl(h, s * 0.32, 0.47), hsl(h, s * 0.35, 0.72)];
}
const isColor = c => typeof c === 'string' && /^#[0-9a-f]{6}$/i.test(c), themeOf = n => THEMES.find(t => t[0] === n);
const paletteOf = o => (isColor(o.colors) ? ramp(o.colors) : hex((themeOf(o.colors) || themeOf(o.theme) || THEMES[0])[2]));

// Only what make() can use: a hand-written link or an old saved effect can hold anything.
function clean(o) {
  const family = FAMILIES[o && o.family] && IDS.includes(o.family) ? o.family : IDS[0], can = themesFor(family), theme = can.includes(o && o.theme) ? o.theme : can[0], r = { family, theme, seed: Math.abs(Math.floor(+(o && o.seed) || 1)) % 1e7 || 1 };
  if (o && o.colors !== theme && (isColor(o.colors) || themeOf(o.colors))) r.colors = isColor(o.colors) ? o.colors.toLowerCase() : o.colors;
  const st = {}; for (const [k, [, lo, hi, whole]] of Object.entries(FAMILIES[family].settings)) { const v = o && o.settings && o.settings[k]; if (typeof v === 'number' && isFinite(v)) st[k] = whole ? Math.round(hold(v, lo, hi)) : +hold(v, lo, hi).toFixed(3); }
  if (Object.keys(st).length) r.settings = st;
  for (const [k, [lo, hi]] of Object.entries(RANGE)) if (o && typeof o[k] === 'number' && isFinite(o[k])) r[k] = +hold(o[k], lo, hi).toFixed(2);
  return r;
}
// every setting comes from the seed unless it was set by hand
function settle(o, r) {
  if (!r) { let k = 0; r = () => rnd(o.seed, 733, 5, ++k); }
  const settings = {};
  for (const [key, [, lo, hi, whole]] of Object.entries(FAMILIES[o.family].settings)) { const v = lo + (hi - lo + (whole ? 1 : 0)) * r(); settings[key] = o.settings && o.settings[key] !== undefined ? o.settings[key] : whole ? Math.min(hi, Math.floor(v)) : +v.toFixed(3); }
  return { settings, tempo: o.tempo || +(0.92 + 0.16 * rnd(o.seed, 1, 2, 3)).toFixed(2), scale: o.scale || 1, amount: o.amount || 1 };
}
const nameOf = o => `${o.colors && !isColor(o.colors) ? o.colors : o.theme} ${FAMILIES[o.family].name.toLowerCase()}`;

function make(o) {
  const f = FAMILIES[o.family], seed = o.seed, th = themeOf(o.theme) || THEMES[0];
  let k = 0; const r = () => rnd(seed, 733, 5, ++k), { settings, tempo, scale, amount } = settle(o, r);
  const c = { r, rr: (a, b) => a + (b - a) * r(), ri: (a, b) => Math.floor(a + (b - a + 1) * r()), pick: a => a[Math.floor(r() * a.length)], maybe: p => r() < p, sgn: () => (r() < 0.5 ? 1 : -1), n: n => Math.max(1, Math.round(n * amount)) };
  const E = element(th); if (o.colors) E.pal = paletteOf(o);
  const b = f.build(settings, E, c), loop = !!b.loop;
  const layers = b.layers.filter(l => l && l.n > 0), end = Math.max(...layers.map(l => (l.t0 || 0) + (l.spread || 0) * (l.path === 'bolt' ? 1.6 : 1) + (l.life ? l.life[1] : 1)));
  const rec = { id: `${o.family}-${o.theme.toLowerCase().replace(/ /g, '')}-${seed}`, name: nameOf(o), family: o.family, theme: o.theme, tags: f.tags, seed, settings, dur: loop ? 4 : Math.ceil(end * 10 + 2) / 10, loop, speed: tempo, scale,
    pal: E.pal.concat(hex(f.extra || '15101f')), layers, cam: b.cam, fig: b.fig };
  return o.raw ? rec : calm(rec);
}

// Catalog order: every family once per round, shuffled, never the same element twice in a row.
const pools = {};
const pool = (tag, kind) => { const key = (tag || '') + '|' + (kind || ''); return (pools[key] = pools[key] || IDS.filter(id => (!tag || FAMILIES[id].tags.includes(tag)) && (!kind || !FAMILIES[id].kinds || FAMILIES[id].kinds.includes(kind)))); };
function entry(i, tag, kind) {
  const ids = pool(tag, kind), n = ids.length, round = Math.floor(i / n), salt = (tag ? 97 : 0) + (kind ? 13 * (KINDS.indexOf(kind) + 1) : 0);
  if (!n) return null;
  const order = q => ids.map((id, j) => [rnd(q, 41, j, salt), id]).sort((a, b) => a[0] - b[0]).map(x => x[1]), o = order(round);
  if (round && n > 2 && order(round - 1)[n - 1] === o[0]) o.push(o.shift());
  const family = o[i % n], t = themesFor(family).filter(x => !kind || kindOf(x) === kind);
  return { family, theme: t[Math.floor(rnd(i, 59, 7, salt) * t.length)], seed: 1000 + i + (tag ? 500000 : 0) + (kind ? 1000000 * (KINDS.indexOf(kind) + 1) : 0) };
}
module.exports = { make, clean, settle, entry, pool, nameOf, paletteOf, isColor, kindOf, FAMILIES, THEMES, IDS, KINDS, RANGE, themesFor, TAGS: [...new Set(IDS.flatMap(id => FAMILIES[id].tags))] };
