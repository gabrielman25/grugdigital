/* Heads for converted skins: a head that goes with the shirt and pants, and the panel that changes it. The drawing is the Skin Maker's own
   (core.js, color.js, patterns.js, prints.js and head/); this file only decides what a player gets and shows it.

   match(base, seed, keep)  a head for a converted skin. base: the converter's 128 x 128 canvas with 4 pixel arms, so 8x and 16x, wide and
                            thin arms all get the same head. keep: settings that stay
   put(canvas, thin, H)     that head on a converted skin → { size, rgba }. Only the head's own part of the picture is written: every body, arm
                            and leg pixel is the converter's
   png(skin)                the file, written here and not by the canvas, so every pixel is exact
   panel(el, o)             the bar: a reel for each part with an arrow above and below, a lock on each (press the picture), and Random

   Skin tone starts locked: it is the player's own. */
import { drawHead, EYES, MOUTHS, HAIR, HATS, GLASSES, SKINS, ODD_SKINS, HAIRS } from './head/index.js';
import { matchHead } from './head/match.js';
import { putHead } from './head/skinfile.js';
import { Skin } from './core.js';
import { render, body, head as head3d } from './render3d.js';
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

/* ---------- the pictures: 3D renders of the head, each part from its best side ---------- */
const plain = H => ({ ...H, hat: 'none', glasses: 'none' }), FACE = { hair: 'slick', length: 0, fx: 'plain' };
const LOOKS = {
  skin: [H => ({ ...plain(H), ...FACE, mark: 'none' }), { yaw: -.62, pitch: .1, zoom: 1.02 }],
  hair: [plain, { yaw: -.5, pitch: .24, zoom: 1.02 }],
  color: [plain, { yaw: -2.5, pitch: .5, zoom: 1.02 }],
  eyes: [H => ({ ...plain(H), ...FACE }), { yaw: -.2, pitch: .06, zoom: 1.6, at: [0, 3.9, 0] }],
  mouth: [H => ({ ...plain(H), ...FACE }), { yaw: -.2, pitch: .02, zoom: 2, at: [0, 2.3, 0] }],
  hat: [H => ({ ...H, glasses: 'none' }), { yaw: -.5, pitch: .34, zoom: 1.02, at: [0, 4.2, 0] }],
  glasses: [H => ({ ...H, hat: 'none' }), { yaw: -.36, pitch: .1, zoom: 1.3, at: [0, 4, 0] }],
};
export function picture(c, H, S, part, size = 100) { const s = new Skin(S), [as, view] = LOOKS[part]; drawHead(s, as(H)); return render(c, [head3d(s.rgba(), S)], { ...view, size }); }

/* a whole skin in 3D, for a browser with no WebGL */
export function figure(c, { size, rgba }, thin, yaw, px = 460) { return render(c, body(rgba, size / 64, thin), { yaw, pitch: .14, at: [0, -8, 0], zoom: .37, dist: 90, size: px }); }

/* ---------- the panel: seven reels ---------- */
const SLOTS = [['skin', 'Skin'], ['hair', 'Hair'], ['color', 'Color'], ['eyes', 'Eyes'], ['mouth', 'Mouth'], ['hat', 'Hat'], ['glasses', 'Glasses']];
const first = o => ['none', ...Object.keys(o).filter(k => k !== 'none')];
const LISTS = { skin: [...SKINS, ...ODD_SKINS], color: [...HAIRS.natural, ...HAIRS.bold], hair: Object.keys(HAIR).filter(k => !HAIR[k].none), eyes: Object.keys(EYES), mouth: Object.keys(MOUTHS), hat: first(HATS), glasses: first(GLASSES) };
const TABLE = { hair: HAIR, eyes: EYES, mouth: MOUTHS, hat: HATS, glasses: GLASSES };
/* what hides what: a change you couldn't see takes the thing in front of it off, unless that is locked */
const HIDES = { hair: ['hat', H => HATS[H.hat]?.full], color: ['hat', H => HATS[H.hat]?.hides], eyes: ['glasses', H => ['shades', 'aviator', 'heart', 'star', 'three', 'visor', 'vr'].includes(H.glasses)], mouth: ['glasses', H => ['mask', 'bandit'].includes(H.glasses)] };
const valueOf = (H, k) => k === 'skin' ? H.skin : k === 'color' ? H.hairC : H[k];

/* el: where it goes. o.icon(name) gives an icon. o.wear(H, part) is called when the head changes; part: what was changed, or '' for Random */
export function panel(el, o) {
  let base = null, bid = 0, own = '', H = null, S = 2, seed = 0, locks = {}, jobs = [], busy = 0, spin = 0;
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.innerHTML = '<div class="h-bar" role="group" aria-label="Head">' + SLOTS.map(([k, n]) => `<div class="slot3" data-part="${k}"><b id="h-${k}">${n}</b><button type="button" class="up" data-d="1" aria-label="${n}: up">${o.icon('arrow_left')}</button><button type="button" class="win" aria-pressed="false"><span class="reel"></span><i>${o.icon('lock')}</i></button><button type="button" class="down" data-d="-1" aria-label="${n}: down">${o.icon('arrow_left')}</button></div>`).join('') +
    '</div><button type="button" class="g-btn h-random">' + o.icon('rotate') + '<span>Random</span></button>';
  const slots = SLOTS.map(([k, n]) => { const e = el.querySelector(`[data-part=${k}]`); return { k, n, e, win: e.querySelector('.win'), reel: e.querySelector('.reel'), pics: new Map(), list: LISTS[k], at: 0 }; }), by = Object.fromEntries(slots.map(s => [s.k, s]));

  /* drawing: what you see first, then what the next press brings. A few milliseconds a frame; a newer head replaces the jobs that wait */
  const sig = (s, v) => { const h = LOOKS[s.k][0](H); for (const k of PARTS[s.k]) delete h[k]; return v + '|' + S + '|' + (s.k === 'hat' || s.k === 'glasses' ? bid : '') + '|' + JSON.stringify(h); };
  function pic(s, v) { let p = s.pics.get(v); if (!p) { p = { c: document.createElement('canvas'), sig: '' }; s.pics.set(v, p); } return p; }
  function paint(s, v) { const p = pic(s, v), q = sig(s, v); if (p.sig === q) return false; p.sig = q; picture(p.c, v === valueOf(H, s.k) ? H : change(base, H, s.k, v), S, s.k); return true; }
  function plan() { jobs = []; for (const d of [0, 1, -1, 2, -2]) for (const s of slots) jobs.push([s, d]); if (!busy) { busy = 1; requestAnimationFrame(work); } }
  function work() { const t = performance.now(); while (jobs.length && performance.now() - t < 7) { const [s, d] = jobs.shift(); paint(s, s.list[wrap(s, s.at + d)]); } if (jobs.length) requestAnimationFrame(work); else busy = 0; }
  const wrap = (s, i) => (i % s.list.length + s.list.length) % s.list.length;

  function lay(s) {   // the five pictures of a reel: the one you wear, and two each way
    s.reel.replaceChildren(...[-2, -1, 0, 1, 2].map(d => { const c = pic(s, s.list[wrap(s, s.at + d)]).c; c.style.setProperty('--o', d); return c; }));
    const v = s.list[s.at], name = TABLE[s.k] ? TABLE[s.k][v].name : v === own && s.k === 'skin' ? 'yours' : (s.at + 1) + ' of ' + s.list.length;
    s.win.setAttribute('aria-pressed', String(!!locks[s.k])); s.win.setAttribute('aria-label', `${s.n}: ${name}. ${locks[s.k] ? 'Locked' : 'Lock'}`);
  }
  function find(s) {   // the reel to what is worn. A color that isn't on the reel (the player's own, or one from the clothes) gets a place on it
    const v = valueOf(H, s.k), l = LISTS[s.k], extra = s.k === 'skin' ? own : v; s.list = extra && !l.includes(extra) ? [extra, ...l] : l; s.at = Math.max(0, s.list.indexOf(v));
  }
  /* the roll: the pictures go the way of the arrow, run a little past and settle. A new press starts from there, nothing waits in line */
  function roll(s, d, n = 1, ms = 340) {
    if (calm() || !s.reel.animate) return; const c = s.reel.clientWidth * d, f = (y, o, e) => ({ transform: `translateY(${y * c}px)`, offset: o, easing: e || 'ease-in-out' });
    s.reel.getAnimations().concat(s.win.getAnimations()).forEach(a => a.cancel());
    s.reel.animate([f(n, 0, 'cubic-bezier(.25,.6,.4,1)'), f(-.17, .58), f(.06, .8), f(0, 1)], ms);
    s.win.animate([{ transform: 'none' }, { transform: `translateY(${-d * 7}px)`, offset: .45 }, { transform: `translateY(${d * 2}px)`, offset: .75 }, { transform: 'none' }], { duration: ms, easing: 'ease-out' });
  }
  function step(s, d) {
    if (!H) return; spin++; const hid = HIDES[s.k];
    if (hid && !locks[hid[0]] && hid[1](H)) { H = change(base, H, hid[0], 'none'); const q = by[hid[0]]; find(q); lay(q); roll(q, 1); }
    s.at = wrap(s, s.at + d); H = change(base, H, s.k, s.list[s.at]); paint(s, s.list[s.at]); lay(s); roll(s, d); o.wear(H, s.k); plan();
  }
  function lock(s) { if (!H) return; if (locks[s.k]) delete locks[s.k]; else locks[s.k] = true; lay(s); }
  const at = e => { const q = e.target.closest('[data-part]'); return q && by[q.dataset.part]; };
  el.querySelector('.h-bar').onclick = e => { const b = e.target.closest('button'), s = at(e); if (!b || !s) return; if (b.dataset.d) step(s, +b.dataset.d); else lock(s); };
  el.querySelector('.h-bar').onkeydown = e => { const d = { ArrowUp: 1, ArrowDown: -1 }[e.key], s = at(e); if (s && d) { e.preventDefault(); step(s, d); } };
  el.querySelector('.h-random').onclick = function () {
    if (!H) return; const i = this.querySelector('svg'); if (i.animate && !calm()) i.animate([{ transform: 'none' }, { transform: 'rotate(360deg)' }], { duration: 450, easing: 'cubic-bezier(.3,1.4,.5,1)' });
    const keep = {}; for (const k in locks) Object.assign(keep, only(H, PARTS[k])); const r = rng('tone-' + ++seed); if (!locks.skin) keep.skin = r.pick(SKINS);
    const was = H, mine = ++spin; H = match(base, seed, keep); o.wear(H, '');
    slots.forEach(find); const go = slots.filter(s => !locks[s.k]); slots.filter(s => locks[s.k]).forEach(lay); jobs = [];
    const one = i => { if (mine !== spin && i < go.length) { go.slice(i).forEach(lay); return; } if (i >= go.length) { plan(); return; } const s = go[i]; paint(s, s.list[s.at]); lay(s); roll(s, -1, 2, 460); setTimeout(() => one(i + 1), calm() ? 0 : 70); };
    one(0);
  };
  return {
    /* a new skin on the stage: its own head, nothing locked but the skin tone */
    start(b, h) { base = b; bid++; H = h; own = h.skin; seed = 0; locks = { skin: true }; spin++; for (const s of slots) { find(s); s.pics.clear(); lay(s); } plan(); },
    size(s) { const n = s / 64; if (n === S) return; S = n; if (H) plan(); },
    /* the same clothes with another skin tone */
    base(b) { base = b; },
    get head() { return H; },
  };
}
