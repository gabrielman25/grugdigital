/* A skin that comes back from the Chrome extension: open(text) → a player for make() on /skins/, already wearing its head, so it stands in the catalog
   at once. text: what followed #made= in the address (skins/ext/to-site.js writes it and says what is in it; index.html takes it out of the address before
   anything runs, and loads this file only then).

   Anyone can write an address, so all of it is checked: two PNG files of 64 and 128, colors that are colors, words that are short and plain. What isn't one
   makes open() fail, and the page is the plain converter. A piece this page doesn't have (heads change, the extension's panel may be older) becomes the
   nearest one it has; a head that can't be read, a new one that goes with the clothes. */
import * as D from '../experimental/heads/head/index.js';
import { Skin } from '../experimental/heads/core.js';

const HEX = /^#[0-9a-f]{6}$/i, B64 = /^[A-Za-z0-9_-]{60,540000}$/;
const plain64 = s => s.replace(/-/g, '+').replace(/_/g, '/');
const canvas = (w, h = w) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };

/* ---------- the head ---------- */
const TABLES = { hair: D.HAIR, fx: D.HAIR_FX, eyes: D.EYES, brows: D.BROWS, nose: D.NOSES, mouth: D.MOUTHS, mark: D.MARKS, beard: D.BEARDS, makeup: D.MAKEUP, ears: D.EARS, ring: D.RINGS, hat: D.HATS, glasses: D.GLASSES, neck: D.NECKS, pack: D.BACKS };
const ELSE = { hair: 'short', fx: 'plain', eyes: 'tall', brows: 'flat', nose: 'soft', mouth: 'calm', ears: 'round' };   // the rest: nothing there
const SIZES = { length: [-2, 4], hseed: [0, 1e6], hatN: [0, 1e6], flow: [0, 1] };
const letters = s => String(s).toLowerCase().replace(/[^a-z]/g, '');
/* the piece called most like this one: the same beginning, or one name inside the other */
export function nearest(part, id) {
  const T = TABLES[part], has = k => Object.prototype.hasOwnProperty.call(T, k); if (has(id)) return id;
  const w = letters(id); let best = '', most = 2;
  for (const k of Object.keys(T)) if (k !== 'none' && k !== 'bald' && k !== 'collar') for (const n of [letters(k), letters(T[k] && T[k].name || T[k])]) { let i = 0; while (i < n.length && i < w.length && n[i] === w[i]) i++; const s = n.length > 2 && (w.includes(n) || w.length > 2 && n.includes(w)) ? 3 + Math.min(n.length, w.length) : i; if (s > most) { most = s; best = k; } }
  return best || (has(ELSE[part]) ? ELSE[part] : 'none');
}
const draws = H => { try { for (const s of [1, 2]) D.drawHead(new Skin(s), H); return true; } catch (e) { return false; } };
export function headOf(h) {   // → a head this page can draw, or null
  if (!h || typeof h !== 'object' || Array.isArray(h) || !HEX.test(h.skin) || !HEX.test(h.hairC)) return null;
  const H = {};
  for (const k of Object.keys(h).slice(0, 60)) {
    const v = h[k]; if (!/^[a-zA-Z0-9]{1,16}$/.test(k)) continue;
    if (TABLES[k]) { if (typeof v === 'string' && v.length <= 24) H[k] = nearest(k, v); }
    else if (SIZES[k]) { if (typeof v === 'number' && isFinite(v)) H[k] = Math.max(SIZES[k][0], Math.min(SIZES[k][1], Math.round(v))); }
    else if (Array.isArray(v)) { if (v.length < 9 && v.every(x => HEX.test(x))) H[k] = v.slice(); }
    else if (typeof v === 'string' && (HEX.test(v) || /^[A-Za-z0-9 _-]{0,24}$/.test(v))) H[k] = v;   // a color, or a small word: a logo, a pattern
  }
  if (draws(H)) return H;
  for (const k of ['logo', 'hatP', 'camo', 'hat', 'glasses']) { if (TABLES[k]) H[k] = 'none'; else delete H[k]; if (draws(H)) return H; }
  return null;
}

/* ---------- the clothes: what the panel's page does with a saved skin ---------- */
const ARM = [[40, 16], [40, 32], [32, 48], [48, 48]], NARROW = [[4, 0, 4, 4, 4, 3], [8, 0, 4, 4, 7, 3], [0, 4, 4, 12, 0, 4], [4, 4, 4, 12, 4, 3], [8, 4, 4, 12, 7, 4], [12, 4, 4, 12, 11, 3]];
const copy = src => { const c = canvas(src.width), g = c.getContext('2d', { willReadFrequently: true }); g.imageSmoothingEnabled = false; g.drawImage(src, 0, 0); return [c, g]; };
/* 4 pixel arms → 3, as in index.html */
function slim(src) {
  const s = src.width / 64, [c, g] = copy(src);
  for (const [u, v] of ARM) { g.clearRect(u * s, v * s, 16 * s, 16 * s); for (const f of NARROW) g.drawImage(src, (u + f[0]) * s, (v + f[1]) * s, f[2] * s, f[3] * s, (u + f[4]) * s, (v + f[1]) * s, f[5] * s, f[3] * s); }
  return c;
}
/* and back: the second of every three columns twice, which slim() takes out again exactly */
function wide(src) {
  const s = src.width / 64, [c, g] = copy(src);
  for (const p of ARM) { const u = p[0] * s, v = p[1] * s; g.clearRect(u, v, 16 * s, 16 * s); for (const f of NARROW) for (let x = 0; x < f[2] * s; x++) { const from = f[5] === 4 ? x : (x >> 2) * 3 + [0, 1, 1, 2][x & 3]; g.drawImage(src, u + f[4] * s + from, v + f[1] * s, 1, f[3] * s, u + f[0] * s + x, v + f[1] * s, 1, f[3] * s); } }
  return c;
}
const both = c => ({ 64: { default: c[0], slim: slim(c[0]) }, 128: { default: c[1], slim: slim(c[1]) } });
const pixel = (c, x, y) => { const s = c.width / 64, a = c.getContext('2d').getImageData(x * s, y * s, 1, 1).data; return a[3] ? '#' + [a[0], a[1], a[2]].map(v => v.toString(16).padStart(2, '0')).join('') : ''; };
/* another skin tone: the bare skin is one flat color, so those exact pixels change, from the end of the head down */
function recolor(src, from, to) {
  const w = src.width, [c, g] = copy(src), im = g.getImageData(0, 0, w, w), a = im.data, n = h => parseInt(h.slice(1), 16), was = from.map(n), t = n(to);
  for (let i = w * w; i < a.length; i += 4) if (a[i + 3] === 255 && was.includes(a[i] << 16 | a[i + 1] << 8 | a[i + 2])) { a[i] = t >> 16; a[i + 1] = t >> 8 & 255; a[i + 2] = t & 255; }
  g.putImageData(im, 0, 0); return c;
}
async function picture(b64, size) {
  if (!B64.test(b64)) throw new Error('no skin'); const s = atob(plain64(b64)), at = i => s.charCodeAt(i) * 16777216 + (s.charCodeAt(i + 1) << 16 | s.charCodeAt(i + 2) << 8 | s.charCodeAt(i + 3));
  if (s.slice(0, 8) !== '\x89PNG\r\n\x1a\n' || at(16) !== size || at(20) !== size || s.slice(-8, -4) !== 'IEND') throw new Error('no skin');   // its size is known before it is opened, and that all of it came
  const i = new Image(); i.src = 'data:image/png;base64,' + plain64(b64); await i.decode(); return copy(i)[0];
}

export async function open(text) {
  const [v, say, x8, x16, more] = String(text).split('.'); if (v !== '1' || more !== undefined || !/^[A-Za-z0-9_-]{2,20000}$/.test(say || '')) throw new Error('no skin');
  const how = JSON.parse(atob(plain64(say))) || {}; let c = await Promise.all([picture(x8, 64), picture(x16, 128)]);
  const thin = !pixel(c[0], 50, 16) && !pixel(c[0], 54, 24); if (thin) c = c.map(wide);   // two places only wide arms have
  const head = headOf(how.head);
  if (how.head) for (const o of c) { const s = o.width / 64; o.getContext('2d').clearRect(16 * s, 32 * s, 24 * s, 16 * s); }   // the converter leaves the body's raised layer empty, so what is there is a necklace: it goes back on with the head
  const bare = Array.isArray(how.bare) && how.bare.length && how.bare.length < 9 && how.bare.every(x => HEX.test(x)) ? how.bare : [pixel(c[1], 8, 8), pixel(c[1], 48, 16)].filter(Boolean), base = both(c);
  return { from: 'extension', name: '', face: '', slim: thin, res: how.res === 64 ? 64 : 128, pic: Promise.resolve(null), out: Promise.resolve({ base, head, clothes: true, tone: color => Promise.resolve(color ? both(c.map(o => recolor(o, bare, color))) : base) }) };
}
