/* Heads for converted skins: a head that goes with the shirt and pants, and the panel that changes it. The drawing is the Skin Maker's own
   (core.js, color.js, patterns.js, prints.js and head/); this file only decides what a player gets and shows it.

   match(base, seed, keep)  a head for a converted skin. base: the converter's 128 x 128 canvas with 4 pixel arms, so 8x and 16x, wide and
                            thin arms all get the same head. keep: settings that stay
   put(canvas, thin, H)     that head on a converted skin → { size, rgba }. Only the head's own part of the picture is written: every body, arm
                            and leg pixel is the converter's
   png(skin)                the file, written here and not by the canvas, so every pixel is exact
   panel(el, o)             the tabs, the pictures, Lock and Random

   Skin tone starts locked: it is the player's own. Picking something locks it, so Random never takes a pick away. */
import { drawHead, EYES, MOUTHS, HAIR, HATS, GLASSES, SKINS, ODD_SKINS, HAIRS } from './head/index.js';
import { matchHead } from './head/match.js';
import { putHead } from './head/skinfile.js';
import { Skin, faces } from './core.js';
import { hex, light, rng } from './color.js';

/* what each lock holds */
export const PARTS = {
  skin: ['skin'], hair: ['hair', 'length', 'hseed'], color: ['hairC', 'hair2', 'fx'], eyes: ['eyes', 'iris', 'iris2', 'brows'], mouth: ['mouth', 'lip'],
  hat: ['hat', 'hatC', 'hatC2', 'hatC3', 'logo', 'tieC', 'camo', 'strapC'], glasses: ['glasses', 'frameC', 'lensC'],
};
/* what a head never gets by itself: things the panel can't take off again, and faces that look cross or scary */
const PLAIN = { beard: 'none', makeup: 'none', ring: 'none', ears: 'round' };
const MARKS = ['none', 'freckles', 'blush', 'both'], NOT_ALONE = ['frown', 'teeth', 'fangs', 'lips', 'pout', 'flat', 'oh'], CROSS = ['sleepy', 'happy', 'laugh', 'closed', 'glow', 'fierce'], RED = '#c2412f';
/* the others are a busy bar across the eyes at 8x, so they are only ever picked by hand */
const GLASSES_ALONE = ['none', 'shades', 'visor', 'three'];

const files = new WeakMap();
function file(canvas, thin) {
  let f = files.get(canvas);
  if (!f) { const w = canvas.width; f = { size: w, slim: !!thin, rgba: canvas.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, w, w).data }; files.set(canvas, f); }
  return f;
}
const at = (f, x, y) => { const s = f.size / 64, i = (y * s * f.size + x * s) * 4; return hex([f.rgba[i], f.rgba[i + 1], f.rgba[i + 2]]); };
const only = (H, keys) => Object.fromEntries(keys.filter(k => H[k] !== undefined).map(k => [k, H[k]]));

export function match(base, seed = 0, keep = {}) {
  const f = file(base), lock = { ...PLAIN, skin: at(f, 8, 8), ...keep }, H = matchHead(f, seed, { lock, known: at(f, 48, 16) }).head, r = rng('page-' + seed);   // the head's own colour, and the hand's
  if (keep.mark === undefined && !MARKS.includes(H.mark)) H.mark = 'none';
  if (keep.mouth === undefined && NOT_ALONE.includes(H.mouth)) H.mouth = r.pick(['smile', 'smile', 'calm', 'small', 'smirk', 'wide', 'grin']);
  if (keep.eyes === undefined && CROSS.includes(H.eyes)) H.eyes = r.pick(['tall', 'big', 'round', 'classic', 'almond']);
  if (keep.brows === undefined && ['angry', 'one', 'slit'].includes(H.brows)) H.brows = 'flat';
  if (keep.iris === undefined && H.iris === RED) H.iris = '#6b4022';
  if (keep.glasses === undefined && !GLASSES_ALONE.includes(H.glasses)) H.glasses = 'none';
  return H;
}
/* one thing changed by hand, everything else as it was. Hats and glasses take their colours from the clothes */
export function change(base, H, part, value) {
  const o = { ...H };
  if (part === 'skin') o.skin = value;
  else if (part === 'color') Object.assign(o, { hairC: value, fx: 'plain' });
  else if (part === 'hair') Object.assign(o, { hair: value, length: 0 });
  else if (part === 'mouth') o.mouth = value;
  else if (part === 'eyes') { o.eyes = value; if (value === 'glow' && light(o.iris) < .55) o.iris = '#3b8fd0'; }
  else { const rest = only(H, Object.keys(H).filter(k => !PARTS[part].includes(k))); return match(base, 0, { ...rest, [part]: value }); }
  return o;
}
export function put(canvas, thin, H) { return putHead(file(canvas, thin), H, null, { size: canvas.width, body: false }); }

/* ---------- the file ---------- */
const CRC = new Uint32Array(256).map((_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ n >>> 1 : n >>> 1; return n; });
const crc = b => { let c = -1; for (const v of b) c = CRC[(c ^ v) & 255] ^ c >>> 8; return (c ^ -1) >>> 0; };
/* zlib, by the browser; one that can't: the same bytes, stored as they are */
async function zlib(raw) {
  if (typeof CompressionStream === 'function') try { return new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream('deflate'))).arrayBuffer()); } catch (e) {}
  const out = [0x78, 1]; let a = 1, b = 0; for (const v of raw) { a = (a + v) % 65521; b = (b + a) % 65521; }
  for (let i = 0; i < raw.length; i += 65535) { const d = raw.subarray(i, i + 65535), n = d.length; out.push(i + 65535 >= raw.length ? 1 : 0, n & 255, n >> 8, ~n & 255, ~n >> 8 & 255); for (const v of d) out.push(v); }
  return new Uint8Array([...out, b >> 8, b & 255, a >> 8, a & 255]);
}
export async function png({ size: n, rgba }) {
  const raw = new Uint8Array((n * 4 + 1) * n); for (let y = 0; y < n; y++) raw.set(rgba.subarray(y * n * 4, (y + 1) * n * 4), y * (n * 4 + 1) + 1);
  const chunk = (t, d) => { const b = new Uint8Array(12 + d.length), v = new DataView(b.buffer); v.setUint32(0, d.length); for (let i = 0; i < 4; i++) b[4 + i] = t.charCodeAt(i); b.set(d, 8); v.setUint32(8 + d.length, crc(b.subarray(4, 8 + d.length))); return b; };
  const head = new Uint8Array(13), v = new DataView(head.buffer); v.setUint32(0, n); v.setUint32(4, n); head[8] = 8; head[9] = 6;
  return new Blob([new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', head), chunk('IDAT', await zlib(raw)), chunk('IEND', new Uint8Array(0))], { type: 'image/png' });
}

/* ---------- the little pictures, pixel for pixel ---------- */
function draw(H, S) {   // the head's faces with the raised layer on them
  const s = new Skin(S); drawHead(s, H); const p = s.rgba(), W = 64 * S, a = faces('head', 0), b = faces('head', 1), n = 8 * S, o = {};
  for (const f of 'FLT') { const [ax, ay] = a[f].map(v => v * S), [bx, by] = b[f].map(v => v * S); o[f] = (x, y) => { let i = ((by + y) * W + bx + x) * 4; if (!p[i + 3]) i = ((ay + y) * W + ax + x) * 4; return i; }; }
  return { p, n, ...o };
}
function paint(c, w, h, at, p) {
  c.width = w; c.height = h; const g = c.getContext('2d'), im = g.createImageData(w, h), d = im.data;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const q = at(x, y); if (!q) continue; const [i, k] = q, j = (y * w + x) * 4; d[j] = p[i] * k; d[j + 1] = p[i + 1] * k; d[j + 2] = p[i + 2] * k; d[j + 3] = 255; }
  g.putImageData(im, 0, 0); return c;
}
/* the whole head, a little from its left and from above: 64 x 56, the front 48 of it */
export function cube(c, H, S) {
  const q = draw(H, S), n = q.n, z = 48 / n;
  return paint(c, 64, 56, (x, y) => {
    if (x < 48 && y >= 8) return [q.F(x / z | 0, (y - 8) / z | 0), 1];
    if (x >= 48) { const v = y - 8 + ((x - 48) >> 1) + 1; if (v >= 0 && v < 48) return [q.L(Math.min(n - 1, (x - 48) * n / 16 | 0), v / z | 0), .8]; }
    if (y < 8) { const u = x - (8 - y) * 2; if (u >= 0 && u < 48) return [q.T(u / z | 0, n - 1 - Math.min(n - 1, (7.5 - y) * n / 8 | 0)), 1]; }
  }, q.p);
}
/* a band of the face, rows a to b of 8 */
function band(c, H, S, a, b) { const q = draw(H, S), z = 64 / q.n, h = (b - a) * 8; return paint(c, 64, h, (x, y) => [q.F(x / z | 0, (y / z | 0) + a * S), 1], q.p); }
const bare = H => ({ ...H, hat: 'none', glasses: 'none', hair: 'short', length: 0, fx: 'plain' });
const PIC = {
  hair: (c, H, S) => cube(c, { ...H, hat: 'none' }, S), hat: (c, H, S) => cube(c, H, S), glasses: (c, H, S) => band(c, { ...H, hat: 'none' }, S, 1, 8),
  eyes: (c, H, S) => band(c, bare(H), S, 2, 6), mouth: (c, H, S) => band(c, bare(H), S, 5, 8),
};

/* ---------- the panel ---------- */
const TABS = [['skin', 'Skin'], ['hair', 'Hair'], ['color', 'Color'], ['eyes', 'Eyes'], ['mouth', 'Mouth'], ['hat', 'Hat'], ['glasses', 'Glasses']];
const first = o => ['none', ...Object.keys(o).filter(k => k !== 'none')];
const PICKS = {
  skin: () => [...SKINS, ...ODD_SKINS], color: () => [...HAIRS.natural, ...HAIRS.bold], hair: () => [...Object.keys(HAIR).filter(k => !HAIR[k].none), 'bald'],
  eyes: () => Object.keys(EYES), mouth: () => Object.keys(MOUTHS), hat: () => first(HATS), glasses: () => first(GLASSES),
};
const TABLE = { hair: HAIR, eyes: EYES, mouth: MOUTHS, hat: HATS, glasses: GLASSES };
/* what hides what: a pick you can't see takes the thing in front of it off, unless that is locked */
const HIDES = { hair: ['hat', H => HATS[H.hat]?.full], color: ['hat', H => HATS[H.hat]?.hides], eyes: ['glasses', H => ['shades', 'aviator', 'heart', 'star', 'three', 'visor', 'vr'].includes(H.glasses)], mouth: ['glasses', H => ['mask', 'bandit'].includes(H.glasses)] };

/* el: where it goes. o.icon(name) gives an icon. o.wear(H, part) is called when the head changes; part: what was picked, or '' for Random */
export function panel(el, o) {
  let base = null, own = '', H = null, S = 2, tab = 'hair', seed = 0, locks = {}, job = 0;
  el.innerHTML = '<div class="h-tabs" role="tablist" aria-label="Head">' + TABS.map(([k, n]) => `<button type="button" role="tab" data-tab="${k}" id="h-${k}" aria-controls="h-picks"><span class="pic"></span><i class="held">${o.icon('lock')}</i><b>${n}</b></button>`).join('') +
    '</div><div class="h-picks" id="h-picks" role="tabpanel"></div><div class="h-do"><button type="button" class="g-btn h-lock">' + o.icon('lock') + '<span></span></button><button type="button" class="g-btn h-random">' + o.icon('rotate') + '<span>Random</span></button></div>';
  const $ = s => el.querySelector(s), picks = $('.h-picks'), lock = $('.h-lock');
  const canvas = () => document.createElement('canvas');
  const swatch = v => { const s = document.createElement('span'); s.className = 'sw'; s.style.background = v; return s; };
  const pic = (part, h) => part === 'skin' ? swatch(h.skin) : part === 'color' ? swatch(h.hairC) : PIC[part](canvas(), h, S);
  function tabs() {
    for (const b of el.querySelectorAll('[data-tab]')) { const k = b.dataset.tab, on = k === tab; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; b.classList.toggle('locked', !!locks[k]);
      b.setAttribute('aria-label', TABS.find(t => t[0] === k)[1] + (locks[k] ? ', locked' : '')); b.querySelector('.pic').replaceChildren(pic(k, H)); }
    lock.setAttribute('aria-pressed', String(!!locks[tab])); lock.querySelector('span').textContent = locks[tab] ? 'Locked' : 'Lock'; picks.setAttribute('aria-labelledby', 'h-' + tab);
  }
  const value = k => k === 'skin' ? H.skin : k === 'color' ? H.hairC : H[k];
  function mark() { for (const b of picks.children) b.setAttribute('aria-pressed', String(b.dataset.v === value(tab))); }
  /* the pictures come a few at a time, the ones in sight first, so a slow phone never stops */
  function list(keep) {
    const mine = ++job, part = tab, h = H, sw = part === 'skin' || part === 'color', from = keep ? [picks.scrollLeft, picks.scrollTop] : [0, 0], vs = PICKS[part]();
    if (part === 'skin' && own && !vs.includes(own)) vs.unshift(own); if (part === 'color' && !vs.includes(H.hairC)) vs.unshift(H.hairC);
    picks.className = 'h-picks is-' + part;
    const bs = vs.map(v => { const b = document.createElement('button'); b.type = 'button'; b.dataset.v = v; const n = sw ? (v === own && part === 'skin' ? 'Your skin tone' : (part === 'skin' ? 'Skin tone ' : 'Hair color ') + v) : TABLE[part][v].name; b.setAttribute('aria-label', n); if (!sw) b.title = n; if (sw) b.append(swatch(v)); return b; });
    picks.replaceChildren(...bs); [picks.scrollLeft, picks.scrollTop] = from; mark();
    if (sw) return; let i = 0;
    (function some() { if (mine !== job) return; const t = performance.now(); while (i < bs.length && performance.now() - t < 9) { const v = vs[i], b = bs[i++]; b.append(PIC[part](canvas(), change(base, h, part, v), S)); } if (i < bs.length) requestAnimationFrame(some); })();
  }
  function show(keep) { tabs(); list(keep); }
  function open(k, focus) { tab = k; show(); if (focus) $('#h-' + k).focus(); }
  $('.h-tabs').onclick = e => { const b = e.target.closest('[data-tab]'); if (b && H && b.dataset.tab !== tab) open(b.dataset.tab); };
  $('.h-tabs').onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d || !H) return; e.preventDefault(); const i = TABS.findIndex(t => t[0] === tab); open(TABS[(i + d + TABS.length) % TABS.length][0], true); };
  picks.onclick = e => {
    const b = e.target.closest('button'); if (!b || !H) return; const v = b.dataset.v, hid = HIDES[tab];
    if (hid && !locks[hid[0]] && hid[1](H)) H = change(base, H, hid[0], 'none');
    H = change(base, H, tab, v); locks[tab] = true; tabs(); mark(); o.wear(H, tab);
  };
  lock.onclick = () => { if (!H) return; if (locks[tab]) delete locks[tab]; else locks[tab] = true; tabs(); };
  $('.h-random').onclick = function () {
    if (!H) return; const i = this.querySelector('svg'); if (i.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) i.animate([{ transform: 'none' }, { transform: 'rotate(360deg)' }], { duration: 450, easing: 'cubic-bezier(.3,1.4,.5,1)' });
    const keep = {}; for (const k in locks) Object.assign(keep, only(H, PARTS[k]));
    const r = rng('tone-' + ++seed); if (!locks.skin) keep.skin = r.pick(SKINS);
    H = match(base, seed, keep); show(true); o.wear(H, '');
  };
  return {
    /* a new skin on the stage: its own head, nothing locked but the skin tone */
    start(b, h) { base = b; H = h; own = h.skin; seed = 0; locks = { skin: true }; tab = 'hair'; show(); },
    size(s) { const n = s / 64; if (n === S) return; S = n; if (H) show(true); },
    /* the same clothes with another skin tone */
    base(b) { base = b; },
    get head() { return H; },
  };
}
