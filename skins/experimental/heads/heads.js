/* Heads for converted skins: a head that goes with the shirt and pants, and the panel that changes it. The drawing is the Skin Maker's own
   (core.js, color.js, patterns.js, prints.js and head/); this file only decides what a player gets and shows it.

   match(base, seed, keep)  a head for a converted skin. base: the converter's 128 x 128 canvas with 4 pixel arms, so 8x and 16x, wide and
                            thin arms all get the same head. keep: settings that stay. Never a necklace by itself
   put(canvas, thin, H)     that head on a converted skin → { size, rgba }. Hats, glasses and hair are on the head's second (armor) layer. A necklace is on the body's, which the
                            converter leaves empty, and only where it is empty. Every other body, arm and leg pixel is the converter's
   png(skin)                the file, written here and not by the canvas, so every pixel is exact
   panel(el, o)             the bar: a reel for each part with an arrow above and below, a lock on each (press the picture), Random, and the catalog: everything as
                            a grid, with necklaces

   Skin tone starts locked: it is the player's own. */
import { drawHead, headMats, EYES, MOUTHS, HAIR, HATS, GLASSES, NECKS, SKINS, ODD_SKINS, HAIRS } from './head/index.js';
import { neck } from './head/neck.js';
import { matchHead, readClothes } from './head/match.js';
import { putHead } from './head/skinfile.js';
import { Skin } from './core.js';
import { render, body, head as head3d } from './render3d.js';
import { hex, light, far, rng } from './color.js';

/* what each lock holds */
export const PARTS = {
  skin: ['skin'], hair: ['hair', 'length', 'hseed'], color: ['hairC', 'hair2', 'fx'], eyes: ['eyes', 'iris', 'iris2', 'brows'], mouth: ['mouth', 'lip'],
  hat: ['hat', 'hatC', 'hatC2', 'hatC3', 'logo', 'tieC', 'camo', 'strapC', 'hatP', 'patC', 'patC2', 'hatN'], glasses: ['glasses', 'frameC', 'lensC'], neck: ['neck', 'neckC', 'neckG', 'clothC', 'clothC2'],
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
  if (keep.neck === undefined) H.neck = 'none';
  return H;
}
/* a necklace has to stand out from the chest it hangs on: metal, stone and cloth are the ones furthest from the colors there. Cloth takes a
   color of the clothes when one is far enough */
const METALS = ['#f0b23a', '#dfe5ee', '#4a4c55'], STONES = ['#d42f45', '#27b394', '#2f6fe0', '#f2609c', '#f8d12f', '#9a5be0'], CLOTH = ['#c22f35', '#f2f0ea', '#f5a623', '#26262c', '#2f6fe0', '#2fa04c', '#ee3f86', '#5a2be0'], shines = new WeakMap();
function shine(f) {
  let q = shines.get(f); if (q) return q; const S = f.size / 64, chest = []; for (let y = 20 * S; y < 26 * S; y += S / 2 | 0 || 1) for (let x = 21 * S; x < 27 * S; x += S / 2 | 0 || 1) { const i = (y * f.size + x) * 4; chest.push(hex([f.rgba[i], f.rgba[i + 1], f.rgba[i + 2]])); }
  const gap = c => { const d = chest.map(p => far(c, p)).sort((a, b) => a - b); return d[d.length * .2 | 0] + d[d.length >> 1] * .5; }, best = (l, not = [], ok = 9) => { const m = l.filter(c => not.every(n => far(n, c) > .22)); return m.find(c => gap(c) > ok) || m.reduce((a, b) => gap(b) > gap(a) ? b : a); };
  const neckC = best(METALS, [], .5), neckG = best(STONES, [neckC]), clothC = best([...readClothes(f, at(f, 48, 16)).accents, ...CLOTH], [], .55), clothC2 = best(CLOTH, [clothC]);
  shines.set(f, q = { neckC, neckG, clothC, clothC2 }); return q;
}
/* one thing changed by hand, everything else as it was. Hats, glasses and necklaces take their colours from the clothes */
export function change(base, H, part, value) {
  const o = { ...H };
  if (part === 'skin') o.skin = value;
  else if (part === 'color') Object.assign(o, { hairC: value, fx: 'plain' });
  else if (part === 'hair') Object.assign(o, { hair: value, length: 0 });
  else if (part === 'mouth') o.mouth = value;
  else if (part === 'eyes') { o.eyes = value; if (value === 'glow' && light(o.iris) < .55) o.iris = '#3b8fd0'; }
  else if (part === 'neck') Object.assign(o, shine(file(base)), { neck: value });
  else { const rest = only(H, Object.keys(H).filter(k => !PARTS[part].includes(k))); return match(base, 0, { ...rest, [part]: value }); }
  return o;
}
export function put(canvas, thin, H) {
  const f = file(canvas, thin), out = putHead(f, H, null, { size: canvas.width, body: false }), n = f.size, S = n / 64; if (!H.neck || H.neck === 'none') return out;
  const s = new Skin(S); headMats(s, H); s.mats({ neck: H.neckC, gem: H.neckG, cloth: H.clothC, cloth2: H.clothC2 }); neck(s, { neck: H.neck, pack: 'none' }); const t = s.rgba();
  for (let y = 32 * S; y < 48 * S; y++) for (let x = 16 * S; x < 40 * S; x++) { const i = (y * n + x) * 4; if (t[i + 3] && !f.rgba[i + 3]) for (let k = 0; k < 4; k++) out.rgba[i + k] = t[i + k]; }
  return out;
}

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
  skin: [H => ({ ...plain(H), ...FACE, mark: 'none' }), { yaw: -.62, pitch: .1, zoom: .84 }],
  hair: [plain, { yaw: -.5, pitch: .24, zoom: .82 }],
  color: [H => ({ hairC: H.hairC })],
  eyes: [H => ({ ...plain(H), ...FACE }), { yaw: -.2, pitch: .06, zoom: 1.6, at: [0, 3.9, 0] }],
  mouth: [H => ({ ...plain(H), ...FACE }), { yaw: -.2, pitch: .02, zoom: 2, at: [0, 2.3, 0] }],
  hat: [H => ({ ...H, glasses: 'none' }), { yaw: -.5, pitch: .3, zoom: .82 }],
  glasses: [H => ({ ...H, hat: 'none' }), { yaw: -.36, pitch: .12, zoom: .88 }],
};
/* a hair color: a ball of it, lit like the heads */
function ball(c, color, size) {
  c.width = c.height = size; const g = c.getContext('2d'), m = size / 2, r = size * .33, k = hex2(color), tone = f => 'rgb(' + k.map(v => Math.max(0, Math.min(255, Math.round(f > 1 ? v + (255 - v) * (f - 1) : v * f)))) + ')', q = g.createRadialGradient(m - r * .38, m - r * .45, r * .05, m - r * .1, m - r * .1, r * 1.12);
  q.addColorStop(0, tone(1.3)); q.addColorStop(.3, tone(1.06)); q.addColorStop(.62, tone(1)); q.addColorStop(1, tone(.58)); g.fillStyle = q; g.beginPath(); g.arc(m, m, r, 0, 7); g.fill(); return c;
}
const hex2 = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
export function picture(c, H, S, part, size = 100) { if (part === 'color') return ball(c, H.hairC, size); const s = new Skin(S), [as, view] = LOOKS[part]; drawHead(s, as(H)); return render(c, [head3d(s.rgba(), S)], { ...view, size }); }

/* a necklace is shown on the shirt it goes on */
export function onShirt(c, H, canvas, size = 100) { const S = canvas.width / 64, b = body(put(canvas, false, { ...H, hat: 'none', glasses: 'none' }).rgba, S).slice(0, 4); b[0].ghost = true; return render(c, b, { yaw: -.32, pitch: .08, zoom: 1.2, at: [0, -3.4, 0], size }); }
/* a whole skin in 3D, for a browser with no WebGL */
export function figure(c, { size, rgba }, thin, yaw, px = 460) { return render(c, body(rgba, size / 64, thin), { yaw, pitch: .14, at: [0, -8, 0], zoom: .37, dist: 90, size: px }); }

/* ---------- the panel: seven reels ---------- */
const SLOTS = [['skin', 'Skin'], ['hair', 'Hair'], ['color', 'Color'], ['eyes', 'Eyes'], ['mouth', 'Mouth'], ['hat', 'Hat'], ['glasses', 'Glasses']];
const first = o => ['none', ...Object.keys(o).filter(k => k !== 'none')];
const LISTS = { skin: [...SKINS, ...ODD_SKINS], color: [...HAIRS.natural, ...HAIRS.bold], hair: Object.keys(HAIR).filter(k => !HAIR[k].none), eyes: Object.keys(EYES), mouth: Object.keys(MOUTHS), hat: first(HATS), glasses: first(GLASSES), neck: first(NECKS).filter(k => k !== 'collar') };
const TABLE = { hair: HAIR, eyes: EYES, mouth: MOUTHS, hat: HATS, glasses: GLASSES, neck: NECKS };
/* the catalog */
const SHELVES = [['Accessories', [['hat', 'Head'], ['glasses', 'Eyes'], ['neck', 'Neck']]], ['Customize', [['skin', 'Skin'], ['hair', 'Hair'], ['color', 'Color'], ['eyes', 'Eyes'], ['mouth', 'Mouth']]]];
/* what hides what: a change you couldn't see takes the thing in front of it off, unless that is locked */
const HIDES = { hair: ['hat', H => HATS[H.hat]?.full], color: ['hat', H => HATS[H.hat]?.hides], eyes: ['glasses', H => ['shades', 'aviator', 'heart', 'star', 'three', 'visor', 'vr'].includes(H.glasses)], mouth: ['glasses', H => ['mask', 'bandit'].includes(H.glasses)] };
const valueOf = (H, k) => k === 'skin' ? H.skin : k === 'color' ? H.hairC : H[k];

/* el: where it goes. o.icon(name) gives an icon. o.wear(H, part) is called when the head changes; part: what was changed, or '' for Random */
export function panel(el, o) {
  let all = null, base = null, bid = 0, shirt = 0, shelf = '', own = '', H = null, S = 2, seed = 0, locks = {}, jobs = [], busy = 0, spin = 0;
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.innerHTML = '<div class="h-bar" role="group" aria-label="Head">' + SLOTS.map(([k, n]) => `<div class="slot3" data-part="${k}"><b id="h-${k}">${n}</b><button type="button" class="up" data-d="1" aria-label="${n}: up">${o.icon('arrow_left')}</button><button type="button" class="win" aria-pressed="false"><span class="reel"></span><i>${o.icon('lock')}</i></button><button type="button" class="down" data-d="-1" aria-label="${n}: down">${o.icon('arrow_left')}</button></div>`).join('') +
    '</div><div class="h-do"><button type="button" class="g-btn h-random">' + o.icon('rotate') + '<span>Random</span></button><button type="button" class="g-btn h-open">' + o.icon('book') + '<span>Browse catalog</span></button></div>' +
    '<div class="h-cat" role="group" aria-label="Catalog" hidden><div class="c-top">' + SHELVES.map(([n], i) => `<button type="button" data-shelf="${i}">${n}</button>`).join('') + '<button type="button" class="c-close" aria-label="Close the catalog">' + o.icon('cross') + '</button></div><div class="c-parts"></div><div class="c-grid"></div></div>';
  const $ = q => el.querySelector(q), cat = $('.h-cat'), grid = $('.c-grid');
  const slots = SLOTS.map(([k, n]) => { const e = el.querySelector(`[data-part=${k}]`); return { k, n, e, win: e.querySelector('.win'), reel: e.querySelector('.reel'), pics: new Map(), list: LISTS[k], at: 0 }; }), by = Object.fromEntries(slots.map(s => [s.k, s])); by.neck = { k: 'neck', pics: new Map(), list: LISTS.neck };

  /* drawing: what you see first, then what the next press brings. A few milliseconds a frame; a newer head replaces the jobs that wait */
  const sig = (s, v) => { if (s.k === 'neck') return v + '|' + S + '|' + shirt + '|' + JSON.stringify(only(H, Object.keys(H).filter(k => !PARTS.neck.includes(k) && !PARTS.hat.includes(k) && !PARTS.glasses.includes(k))));  const h = LOOKS[s.k][0](H); for (const k of PARTS[s.k]) delete h[k]; return v + '|' + S + '|' + (s.k === 'hat' || s.k === 'glasses' ? bid : '') + '|' + JSON.stringify(h); };
  function pic(s, v) { let p = s.pics.get(v); if (!p) { p = { c: document.createElement('canvas'), sig: '' }; s.pics.set(v, p); } return p; }
  function paint(s, v) { const p = pic(s, v), q = sig(s, v); if (p.sig === q) return false; p.sig = q; const h = v === valueOf(H, s.k) ? H : change(base, H, s.k, v); if (s.k === 'neck') onShirt(p.c, h, all[S * 64]['default']); else picture(p.c, h, S, s.k); return true; }
  function plan() { jobs = []; if (shelf) for (const v of by[shelf].list) jobs.push([by[shelf], v]); else for (const d of [0, 1, -1, 2, -2]) for (const s of slots) jobs.push([s, s.list[wrap(s, s.at + d)]]); if (!busy) { busy = 1; requestAnimationFrame(work); } }
  function work() { const t = performance.now(); while (jobs.length && performance.now() - t < 7) { paint(...jobs.shift()); } if (jobs.length) requestAnimationFrame(work); else busy = 0; }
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
  /* the catalog takes the bar's place, so the character stays in sight. It shows the reels' own pictures */
  function open(k) {
    shelf = k; const on = SHELVES.findIndex(([, l]) => l.some(q => q[0] === k)); $('.h-bar').hidden = $('.h-do').hidden = true; cat.hidden = false;
    cat.querySelectorAll('[data-shelf]').forEach((b, i) => b.setAttribute('aria-pressed', String(i === on)));
    $('.c-parts').innerHTML = SHELVES[on][1].map(([q, n]) => `<button type="button" data-open="${q}" aria-pressed="${q === k}">${n}</button>`).join('');
    const s = by[k]; if (k !== 'neck') find(s);
    grid.replaceChildren(...s.list.map((v, i) => { const b = document.createElement('button'); b.type = 'button'; b.dataset.v = v; b.setAttribute('aria-label', TABLE[k] ? TABLE[k][v].name : (v === own && k === 'skin' ? 'Your skin tone' : i + 1 + ' of ' + s.list.length)); b.append(pic(s, v).c); return b; }));
    grid.scrollTop = 0; mark(); plan(); if (o.opened) o.opened(true);
  }
  function mark() { const v = valueOf(H, shelf); for (const b of grid.children) b.setAttribute('aria-pressed', String(b.dataset.v === v)); }
  function shut() { if (!shelf) return; shelf = ''; cat.hidden = true; $('.h-bar').hidden = $('.h-do').hidden = false; grid.replaceChildren(); if (H) { slots.forEach(s => { find(s); lay(s); }); plan(); } if (o.opened) o.opened(false); }
  cat.onclick = e => {
    const b = e.target.closest('button'); if (!b || !H) return;
    if (b.classList.contains('c-close')) { shut(); $('.h-open').focus({ preventScroll: true }); } else if (b.dataset.shelf) open(SHELVES[b.dataset.shelf][1][0][0]); else if (b.dataset.open) open(b.dataset.open);
    else if (b.dataset.v !== undefined) { const hid = HIDES[shelf]; spin++; if (hid && !locks[hid[0]] && hid[1](H)) H = change(base, H, hid[0], 'none'); H = change(base, H, shelf, b.dataset.v); mark(); o.wear(H, shelf); }
  };
  cat.onkeydown = e => { if (e.key === 'Escape') { shut(); $('.h-open').focus({ preventScroll: true }); } };
  $('.h-open').onclick = () => { if (H) { spin++; open('hat'); } };
  const at = e => { const q = e.target.closest('[data-part]'); return q && by[q.dataset.part]; };
  el.querySelector('.h-bar').onclick = e => { const b = e.target.closest('button'), s = at(e); if (!b || !s) return; if (b.dataset.d) step(s, +b.dataset.d); else lock(s); };
  el.querySelector('.h-bar').onkeydown = e => { const d = { ArrowUp: 1, ArrowDown: -1 }[e.key], s = at(e); if (s && d) { e.preventDefault(); step(s, d); } };
  el.querySelector('.h-random').onclick = function () {
    if (!H) return; const i = this.querySelector('svg'); if (i.animate && !calm()) i.animate([{ transform: 'none' }, { transform: 'rotate(360deg)' }], { duration: 450, easing: 'cubic-bezier(.3,1.4,.5,1)' });
    const keep = only(H, PARTS.neck); for (const k in locks) Object.assign(keep, only(H, PARTS[k])); const r = rng('tone-' + ++seed); if (!locks.skin) keep.skin = r.pick(SKINS);
    const was = H, mine = ++spin; H = match(base, seed, keep); o.wear(H, '');
    slots.forEach(find); const go = slots.filter(s => !locks[s.k]); slots.filter(s => locks[s.k]).forEach(lay); jobs = [];
    const one = i => { if (mine !== spin && i < go.length) { go.slice(i).forEach(lay); return; } if (i >= go.length) { plan(); return; } const s = go[i]; paint(s, s.list[s.at]); lay(s); roll(s, -1, 2, 460); setTimeout(() => one(i + 1), calm() ? 0 : 70); };
    one(0);
  };
  return {
    /* a new skin on the stage: its own head, nothing locked but the skin tone */
    start(b, h) { H = null; if (shelf) shut(); all = b; base = b[128]['default']; shirt = ++bid; H = h; own = h.skin; seed = 0; locks = { skin: true }; spin++; for (const s of slots) { find(s); s.pics.clear(); lay(s); } by.neck.pics.clear(); plan(); },
    size(s) { const n = s / 64; if (n === S) return; S = n; if (H) plan(); },
    /* the same clothes with another skin tone */
    base(b) { all = b; base = b[128]['default']; shirt += .001; if (shelf === 'neck') plan(); },
    get head() { return H; },
  };
}
