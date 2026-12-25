// The papercraft page: the choices, and what they do. The paper itself comes from sheets.js, the big view from view.js.
import { POSES, RANGE, SkinError, BASES, KINDS as GROUNDS, anyBase } from '../src/papercraft.js'; import { side } from '../src/skin.js';
import { model, file, sheet, sheets } from './sheets.js'; import { View } from './view.js'; import { figure2d } from './figure2d.js'; import { pixels, unpack, kept } from './skins.js'; import { save } from './save.js'; import * as T from './things.js';
import ICONS from 'icons'; import SAMPLES from 'samples';
const $ = s => document.querySelector(s), el = (t, a = {}, ...c) => { const e = document.createElement(t); for (const [k, v] of Object.entries(a)) k === 'class' ? e.className = v : k.startsWith('on') ? e.addEventListener(k.slice(2), v) : v !== false && v != null && e.setAttribute(k, v); e.append(...c); return e; };
const icon = n => { const t = document.createElement('template'); t.innerHTML = `<svg class="g-icon" viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">${ICONS[n]}</svg>`; return t.content.firstChild; }, canvas = (w = 1, h = 1) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, KEY = 'grug.papercraft.v1', DPR = () => Math.min(3, window.devicePixelRatio || 1), LETTER = /-(US|CA|MX|PH|CL|CO|VE|GT|CR|PA|DO|PR|SV|HN|NI)\b/i, on = v => ({ 'aria-pressed': String(!!v) });

/* S: what is chosen. skins: { id: { name, input, thin } }: the visitor's own first, then ours */
const S = { id: '', skins: {}, tab: 'skin', pose: 'stand', arms: POSES.stand, thin: false, paper: LETTER.test(navigator.language || '') ? 'letter' : 'a4', page: -1, bad: '', hold: { R: null, L: null }, hand: 'R', own: false, kind: '', base: { id: 'grass', seed: '1' }, last: null, leaf: 0 };
try { const o = JSON.parse(localStorage.getItem(KEY)); if (o?.paper === 'letter' || o?.paper === 'a4') S.paper = o.paper; } catch { }
let M = null, low = [], V = null, ready = null, turned = false, building = 0;   // M: the pieces and sheets. low: the sheets as small canvases, for all the pictures. ready: the PDF, made ahead so that the button answers at once
const input = () => ({ ...S.skins[S.id].input, slim: S.thin, paper: S.paper, pose: S.arms, base: S.base, hold: { R: S.hold.R?.flat, L: S.hold.L?.flat } });
const UP = 2;   // degrees it has to be able to lean without a base

/* ---- making it ---- */
const soon = f => new Promise(ok => setTimeout(() => ok(f()), 0));
function build({ fold = false } = {}) {   // fold: show it folding up, the first time
  const n = ++building; let i = input(); $('.pc-busy').hidden = i.width < 512;
  return soon(() => {
    if (n !== building) return; M = model(i); if (!S.base && M.steady < UP) { S.base = S.last || { id: 'grass', seed: '1' }; say('This one needs a base to stand on.'); i = input(); M = model(i); } low = sheets(M, canvas, 2); $('.pc-busy').hidden = true;
    if (V) { V.show(M, (p, w, h) => sheet(M, p, canvas(), w, h), M.pose); if (fold && !calm) { at(0); play(1, 500); } } else flat();
    if (S.page >= M.pages.length) S.page = -1; big(); panel(); button(); clearTimeout(ready?.timer); const make = () => file(i), job = { p: null, timer: setTimeout(() => job.go(), 350), go: () => { clearTimeout(job.timer); return job.p ||= make(); } }; ready = job;
  });
}
async function wear(id) { const k = S.skins[id]; if (!k) return; S.id = id; S.bad = ''; say(''); S.thin = k.thin ?? false; await build({ fold: !M }); }
// a new skin: it has to be one, or the button it came through says so
async function add(id, name, get) {
  try { const input = await get(), m = model({ ...input, paper: 'a4' }); S.skins[id] = { name, input: { pixels: input.pixels, width: input.width, height: input.height }, thin: m.skin.slim, old: m.skin.old }; return true; } catch (e) { if (!(e instanceof SkinError)) console.error(e); return false; }
}
async function open(blob) {
  if (!blob) return; const name = String(blob.name || '').replace(/\.[^.]*$/, '').replace(/[^\p{L}\p{N} _-]+/gu, '').trim().slice(0, 24);
  if (await add('mine', name || 'Your skin', () => pixels(blob))) { S.tab = 'skin'; S.page = -1; await wear('mine'); } else { S.tab = 'skin'; S.bad = 'Not a skin'; tabs(); panel(); say('That file is not a Minecraft skin. Try the PNG file of your skin.'); }
}
const say = words => { $('#say').textContent = words; };

/* ---- the big view ---- */
const gl = $('.pc-gl'), stage = $('.pc-stage'), fold = $('#fold'), hold = new Map(); let run = null, last = 0, spin = !calm, grab = null, tapped = 0, moved = 0, two = null, flatYaw = .5;
const fill = r => r.style.setProperty('--at', (r.value - r.min) / (r.max - r.min)), at = t => { V?.set('t', t); fold.value = Math.round(t * 1000); fill(fold); mark(); };
const mark = () => { const b = $('#play'), up = +fold.value > 500, w = up ? 'Unfold' : 'Fold'; if (b.dataset.w === w) return; b.dataset.w = w; b.setAttribute('aria-label', w); b.replaceChildren(icon(up ? 'box_wireframe' : 'box')); };
function play(to, wait = 0) { if (!V) return; if (calm) return at(to); run = { from: V.t, to, start: performance.now() + wait, ms: Math.max(500, Math.abs(to - V.t) * 4200) }; }
function fit() { const b = stage.getBoundingClientRect(); if (!b.width || !b.height) return; const d = DPR(); if (V) { V.pad = [10 * d, 60 * d]; V.size(Math.round(b.width * d), Math.round(b.height * d)); } else flat(); }
function flat() { if (V || !M) return; const b = stage.getBoundingClientRect(), d = DPR(); gl.width = Math.max(1, b.width * d); gl.height = Math.max(1, b.height * d); const c = gl.getContext('2d'); c?.clearRect(0, 0, gl.width, gl.height); if (c) figure2d(c, gl.width, gl.height, M, low, { pose: S.arms, yaw: flatYaw, fill: .8 }); }   // no graphics card
function tick(now) {
  const dt = Math.min(60, now - last); last = now;
  if (V) { V.pass(dt); if (run && now >= run.start) { const k = Math.min(1, (now - run.start) / run.ms); at(run.from + (run.to - run.from) * k); if (k === 1) run = null; } if (spin && !run && !hold.size && V.t === 1 && S.page < 0) V.set('yaw', Math.sin((V.sway = (V.sway || 0) + dt / 2600)) * .55); if (S.page < 0) V.draw(); }
  requestAnimationFrame(tick);
}
const spread = () => { const [a, b] = [...hold.values()]; return Math.hypot(a.x - b.x, a.y - b.y) || 1; };
gl.addEventListener('pointerdown', e => { try { gl.setPointerCapture(e.pointerId); } catch { } hold.set(e.pointerId, { x: e.clientX, y: e.clientY }); spin = false; moved = 0; two = hold.size === 2 ? spread() : null; if (hold.size > 1) { grab = null; return; } const b = gl.getBoundingClientRect(), id = V && V.t > .99 ? V.at((e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height) : null; grab = /^(arm|hold)[RL]$/.test(id || '') ? id.at(-1) : null; });
gl.addEventListener('pointermove', e => {
  const p = hold.get(e.pointerId); if (!p) return; const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; moved += Math.abs(dx) + Math.abs(dy); if (!V) { flatYaw += dx * .01; flat(); return; }
  if (hold.size === 2) { const s = spread(); V.set('zoom', Math.max(.6, Math.min(5, V.zoom * s / two))); two = s; } else if (grab) swingArm(grab, -dy * .75); else { V.set('yaw', V.yaw - dx * .009); V.set('pitch', Math.max(-1.3, Math.min(1.35, V.pitch + dy * .007))); }
});
for (const t of ['pointerup', 'pointercancel']) gl.addEventListener(t, e => { if (!hold.delete(e.pointerId)) return; two = null; if (grab && moved > 4) settle(); grab = null; if (t === 'pointerup' && moved < 5) { const now = performance.now(); if (now - tapped < 320) home(); tapped = now; } });
gl.addEventListener('wheel', e => { if (!V) return; e.preventDefault(); V.set('zoom', Math.max(.6, Math.min(5, V.zoom * Math.exp(-e.deltaY * (e.deltaMode ? .05 : .0014))))); }, { passive: false });
function home() { if (!V) { flatYaw = .5; return flat(); } V.set('zoom', 1); V.set('pitch', 0); V.set('yaw', 0); V.sway = 0; }
fold.addEventListener('input', () => { run = null; spin = false; at(fold.value / 1000); });

/* ---- arms ---- */
const deg = v => v === 'out' ? 90 : v;
function pose(arms, name = '') { S.pose = name; S.arms = { R: arms.R, L: arms.L }; if (V) V.set('pose', S.arms); else flat(); }
let later = 0; const settle = (ms = 0) => { clearTimeout(later); later = setTimeout(() => build(), ms); };   // the marks on the sheets follow once a hand lets go
function swingArm(s, by) { const v = Math.max(RANGE[0], Math.min(RANGE[1], deg(S.arms[s]) + by)); pose({ ...S.arms, [s]: v }); for (const r of document.querySelectorAll(`[data-arm=${s}]`)) { r.value = Math.round(v); fill(r); } }
function chance() { const any = () => Math.random() < .15 ? 'out' : Math.round(-60 + Math.random() * 240), far = (a, b) => Math.abs(deg(a) - deg(b)) > 25; let p; do p = { R: any(), L: any() }; while (!far(p.R, S.arms.R) || !far(p.L, S.arms.L)); pose(p, 'random'); up(); settle(); }
const up = () => { if (V && V.t < 1 && !run) play(1); if (S.page >= 0) { S.page = -1; big(); } };

/* ---- the choices ---- */
const TABS = [['skin', 'Character', 'person'], ['pose', 'Pose', 'hand'], ['hold', 'Hold', 'sword'], ['base', 'Base', 'ground'], ['paper', 'Paper', 'file']], thumbs = new Map();
function tabs() { $('.pc-tabs').replaceChildren(...TABS.map(([id, name, i]) => el('button', { type: 'button', role: 'tab', 'aria-selected': String(S.tab === id), onclick: () => { S.tab = id; S.leaf = 0; S.kind = ''; if (id !== 'paper' && S.page >= 0) { S.page = -1; big(); } tabs(); panel(); } }, icon(i), el('span', {}, name)))); if (S.tab === 'hold') T.makers().then(() => { if (!S.loaded) say(''); S.loaded = true; if (S.tab === 'hold' && !$('.pc-tile')) panel(); }, e => { console.error(e); if (S.tab === 'hold') say('That didn\'t load. Press Hold again.'); }); }
// one small figure, sharp on any screen
const small = (m, pics, o) => { const { w = 180, h = 216 } = o, c = canvas(w, h); figure2d(c.getContext('2d'), w, h, m, pics, o); return c; }, copy = c => { const d = canvas(c.width, c.height); d.getContext('2d').drawImage(c, 0, 0); return d; };
function thumb(id) { const k = S.skins[id]; if (!thumbs.has(k)) { const m = model({ ...k.input, slim: k.thin }), c = small(m, sheets(m, canvas, 1.5), { pose: POSES.stand }); thumbs.set(k, c); } return copy(thumbs.get(k)); }
const tile = (cls, pressed, act, name, pic) => el('button', { type: 'button', class: 'pc-tile ' + cls, 'aria-label': name, onclick: act, ...(pressed == null ? {} : on(pressed)) }, pic, el('span', {}, name));
// pictures that take a moment are drawn one after the other, while the page stays quick
const later1 = []; let busy = false; function slowly(c, draw) { later1.push([c, draw]); if (!busy) { busy = true; const next = () => { let j; while ((j = later1.shift()) && !j[0].isConnected); if (!j) { busy = false; return; } try { j[1](j[0]); } catch (e) { console.error(e); } setTimeout(next, 0); }; setTimeout(next, 0); } return c; }
const drawn = new Map(), once = (key, w, h, make) => { const c = canvas(w, h), was = drawn.get(key); if (was) { c.getContext('2d').drawImage(was, 0, 0); return c; } return slowly(c, () => { const p = drawn.get(key) || make(); if (drawn.size > 500) drawn.clear(); drawn.set(key, p); c.getContext('2d').drawImage(p, 0, 0); }); };
const thingPic = t => once('t ' + t.key, 160, 160, () => T.picture(t, canvas)), basePic = b => { const i = input(), h = matchMedia(ROW).matches ? 320 : 216, key = ['b', h, b?.id, b && b.id === S.base?.id ? S.base.seed : '', S.id, S.skins[S.id].name, S.thin, S.arms.R, S.arms.L, S.hold.R?.key, S.hold.L?.key].join('|'); return once(key, 180, h, () => { const m = model({ ...i, base: b && b.id === S.base?.id ? S.base : b, paper: 'a4' }); return small(m, sheets(m, canvas, 2), { pose: S.arms, foot: h > 216 ? 1.2 : 1.6, pitch: .5, h }); }); };
// into a hand, or out of it when it was there already. A shield goes to the left hand and a tool to the right one, until the visitor picks a hand
function take(t) { const h = S.own || !t ? S.hand : t.shield ? 'L' : 'R'; S.hand = h; S.hold[h] = !t || S.hold[h]?.key === t.key ? null : t; up(); say(''); build(); }
const roll = () => { const h = S.own ? S.hand : '', kinds = T.KINDS.map(k => k[0]), k = S.kind || (h === 'L' && Math.random() < .5 ? 'shield' : kinds[Math.floor(Math.random() * 6)]); take(T.random(k)); };
const stand1 = b => { if (!b && S.base) S.last = S.base; S.base = b; up(); say(''); build(); };
const glyph = n => el('i', {}, icon(n)), makeOne = () => el('a', { class: 'pc-tile is-open', href: '/skins/', 'aria-label': 'Make skin' }, glyph('person_plus'), el('span', {}, 'Make skin'));
// the body with its two arms from the front, the arms 3 or 4 pixels wide
function armPicture(thin) { const s = { ...M.skin, slim: thin }, k = s.k, w = thin ? 3 : 4, c = canvas(16 * k, 12 * k), g = c.getContext('2d'); for (const [part, x, a] of [['armR', 4 - w, 1], ['body', 4, .3], ['armL', 12, 1]]) { const p = side(s, part, 'F'); g.globalAlpha = a; p.flat.forEach((q, i) => { g.fillStyle = `rgb(${q.join()})`; g.fillRect(x * k + i % p.cols, Math.floor(i / p.cols), 1, 1); }); } c.style.imageRendering = 'pixelated'; return c; }
function paperPicture(kind) { const [w, h] = kind === 'letter' ? [215.9, 279.4] : [210, 297], c = canvas(Math.round(w * .55), Math.round(297 * .55)), g = c.getContext('2d'), H = h * .55; g.fillStyle = '#fff'; g.fillRect(0, c.height - H, c.width, H); const s = low[0], W = s.width / 2 * .55, Q = s.height / 2 * .55; g.imageSmoothingQuality = 'high'; g.drawImage(s, (c.width - W) / 2, c.height - H + (H - Q) / 2, W, Q); return c; }
const slider = (s, name) => { const r = el('input', { type: 'range', class: 'pc-range', min: RANGE[0], max: RANGE[1], step: 1, value: Math.round(deg(S.arms[s])), 'aria-label': name, 'data-arm': s }); r.addEventListener('input', () => { up(); pose({ ...S.arms, [s]: +r.value }); fill(r); }); r.addEventListener('change', () => settle()); fill(r); return r; };
const ROW = '(max-width:860px) and (orientation:portrait), (max-height:480px) and (orientation:landscape)', room = more => { const h = $('.pc-body').clientHeight || 420, low = matchMedia('(max-height:620px)').matches; return (low ? 4 : 3) * Math.max(2, Math.floor((h - (more ? (low ? 60 : 88) : 0) - 8) / (low ? 74 : 96))); }; let was0 = '';
function panel() {
  if (!M) return; later1.length = 0; const body = $('.pc-body'), had = body.contains(document.activeElement) ? document.activeElement.getAttribute('aria-label') : null, was = body.dataset.tab === S.tab ? $('.pc-tiles')?.scrollLeft : 0; body.dataset.tab = S.tab; let list, more;
  if (S.tab === 'skin') {
    const own = ['mine', 'kept'].filter(i => S.skins[i]); list = [tile('is-open' + (S.bad ? ' is-bad' : ''), null, () => $('#file').click(), S.bad || 'Open skin', glyph('file_arrow_up')), ...(S.skins.kept ? [] : [makeOne()]), ...[...own, ...Object.keys(SAMPLES)].filter(i => S.skins[i]).map(i => tile('', S.id === i, () => { S.page = -1; wear(i); }, S.skins[i].name, thumb(i)))];
    if (!S.skins[S.id].old) more = el('div', { class: 'pc-pick', role: 'group', 'aria-label': 'Arms' }, ...[[false, 'Classic arms'], [true, 'Thin arms']].map(([v, n]) => el('button', { type: 'button', ...on(S.thin === v), 'aria-label': n, onclick: () => { if (S.thin === v) return; S.thin = S.skins[S.id].thin = v; thumbs.delete(S.skins[S.id]); build(); } }, armPicture(v), n)));
  } else if (S.tab === 'pose') {
    list = [...Object.entries(POSES).map(([id, p]) => tile('', S.pose === id, () => { up(); pose(p, id); settle(); }, p.name, small(M, low, { pose: p }))), tile('is-open', null, chance, 'Random', glyph('dice'))];
    more = el('div', { class: 'pc-arms' }, el('span', {}, 'Right arm'), slider('R', 'Right arm'), el('span', {}, 'Left arm'), slider('L', 'Left arm'));
  } else if (S.tab === 'hold') {
    const h = S.hand, has = S.hold[h], press = t => tile('is-thing', has?.key === t.key, () => take(t), t.name, thingPic(t));
    if (!S.loaded) list = []; else if (S.kind) list = [tile('is-open', null, () => { S.kind = ''; S.leaf = 0; panel(); }, 'Back', glyph('arrow_left')), tile('is-open', null, roll, 'Random', glyph('dice')), ...T.designs(S.kind).map(press)];
    else { const mine = T.own(), odd = ['R', 'L'].map(s => S.hold[s]).filter((t, i, a) => t && / \? /.test(t.key) && a.findIndex(q => q?.key === t.key) === i); list = [...mine.map(press), ...odd.map(press), tile('is-open', null, roll, 'Random', glyph('dice')), ...(has ? [tile('', null, () => take(null), 'Empty hand', glyph('cross'))] : []), ...T.KINDS.map(([id, name]) => tile('is-thing', null, () => { S.kind = id; S.leaf = 0; panel(); }, name, thingPic(T.designs(id)[0])))]; }
    more = el('div', { class: 'pc-pick', role: 'group', 'aria-label': 'Hands' }, ...[['R', 'Right hand'], ['L', 'Left hand']].map(([s, n]) => el('button', { type: 'button', ...on(h === s), 'aria-label': n, onclick: () => { S.hand = s; S.own = true; panel(); } }, S.hold[s] ? thingPic(S.hold[s]) : icon('hand'), n)));
  } else if (S.tab === 'base') {
    list = [tile('is-open', null, () => stand1(anyBase(Math.random, S.base?.id)), 'Random', glyph('dice')), ...GROUNDS.map(id => tile('is-ground', S.base?.id === id, () => stand1(S.base?.id === id ? { id, seed: anyBase().seed } : { id, seed: '1' }), BASES[id].name, basePic({ id, seed: '1' }))), tile('is-ground', !S.base, () => stand1(null), 'No base', basePic(null))];
  } else {
    list = low.map((c, i) => { const p = canvas(Math.round(c.width / 2), Math.round(c.height / 2)), g = p.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(c, 0, 0, p.width, p.height); return tile('', S.page === i, () => { S.page = S.page === i ? -1 : i; big(); panel(); }, `Page ${i + 1}`, p); });
    more = el('div', { class: 'pc-pick', role: 'group', 'aria-label': 'Paper size' }, ...[['letter', 'Letter'], ['a4', 'A4']].map(([v, n]) => el('button', { type: 'button', ...on(S.paper === v), 'aria-label': n, onclick: () => { if (S.paper === v) return; S.paper = v; try { localStorage.setItem(KEY, JSON.stringify({ ...JSON.parse(localStorage.getItem(KEY) || '{}'), paper: v })); } catch { } build(); } }, paperPicture(v), n)));
  }
    // more pictures than there is room for: a last one turns the page. On a phone they are one row that slides
  if (!matchMedia(ROW).matches) { const n = room(!!more); if (list.length > n) { const all = Math.ceil(list.length / (n - 1)); S.leaf %= all; list = [...list.slice(S.leaf * (n - 1), (S.leaf + 1) * (n - 1)), tile('is-open is-next', null, () => { S.leaf++; panel(); }, 'More', glyph('arrow_right'))]; } }
  body.replaceChildren(el('div', { class: 'pc-tiles' }, ...list), ...(more ? [more] : []), ...(S.tab === 'paper' ? [el('p', { class: 'pc-law' }, 'Not an official Minecraft product. Not approved by or associated with Mojang or Microsoft.')] : [])); if (was) $('.pc-tiles').scrollLeft = was; if (had) [...body.querySelectorAll('button,input')].find(b => b.getAttribute('aria-label') === had)?.focus({ preventScroll: true });
}
// one page of the sheets, large, in place of the figure
function big() { const img = $('.pc-sheet'), show = S.page >= 0; img.hidden = $('#close').hidden = !show; $('.pc-fold').hidden = show || !V; if (show) { img.src = sheet(M, S.page, canvas(), Math.round(M.size[0] * 6), Math.round(M.size[1] * 6)).toDataURL('image/png'); img.alt = `Page ${S.page + 1} of your sheets`; } else if (V) V.dirty = true; }
let told = 0; function button(words) { const b = $('#get'); clearTimeout(told); if (words) { b.replaceChildren(icon('checkmark'), words); told = setTimeout(() => button(), 2200); } else if (M) b.replaceChildren(icon('printer'), 'Get my PDF', el('small', {}, `${M.pages.length} pages`)); }
$('#get').addEventListener('click', async () => {
  if (!M) return; if (later) { clearTimeout(later); later = 0; } const n = S.skins[S.id].name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''), bytes = await ready.go(), r = await save(`${n || 'my'}-papercraft.pdf`, bytes);
  if (r === 'saved') { button('Ready to print'); say(''); } else if (r === 'cannot') say('Your PDF can\'t be saved here. Open this page in Chrome or Safari.');
});

/* ---- start ---- */
$('#home').append(icon('expand')); $('#close').append(icon('cross')); $('#home').addEventListener('click', home); $('#close').addEventListener('click', () => { S.page = -1; big(); panel(); }); $('#play').addEventListener('click', () => { spin = false; play(+fold.value > 500 ? 0 : 1); }); mark();
$('#file').addEventListener('change', e => { open(e.target.files[0]); e.target.value = ''; });
const drop = e => { e.preventDefault(); document.body.classList.toggle('is-drop', e.type === 'dragover' || e.type === 'dragenter'); if (e.type === 'drop') open(e.dataTransfer?.files?.[0]); }; for (const t of ['dragenter', 'dragover', 'dragleave', 'drop']) addEventListener(t, drop);
addEventListener('paste', e => { const f = [...e.clipboardData?.files || []][0]; if (f) open(f); });
addEventListener('keydown', e => { if (e.key === 'Escape' && S.page >= 0) { S.page = -1; big(); panel(); } });
(async () => {
  try { const c = getComputedStyle(document.body).getPropertyValue('--mat').trim() || '#2C7D46'; V = new View(gl, canvas, [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16))); V.calm = calm; } catch (e) { V = null; $('.pc-fold').hidden = true; }
  tabs(); for (const [id, [name, data, thin]] of Object.entries(SAMPLES)) { await add(id, name, () => pixels(unpack(data))); if (S.skins[id]) S.skins[id].thin = thin; }
  const k = await kept(); if (k && await add('kept', 'My skin', async () => k)) S.skins.kept.thin = k.slim;
  fit(); await wear(S.skins.kept ? 'kept' : Object.keys(S.skins)[0]); new ResizeObserver(() => { fit(); const k = matchMedia(ROW).matches + ' ' + room(true); if (k !== was0) { was0 = k; panel(); } }).observe(stage); requestAnimationFrame(tick); document.body.dataset.ready = '1';
})();
