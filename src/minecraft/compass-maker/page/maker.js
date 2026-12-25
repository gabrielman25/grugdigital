// The compass and clock maker inside Pack Shack. static/pack-shack/shack.js loads it into #bench and keeps the pack (window.PackShack); this file holds what is being made, the big view, the turning by hand and the choices.
// The settings, their names, Random and the view are the compass and clock chat's (gen/, viewer.js); the page around them is the wand maker's, so whoever knows one knows the other.
import { KINDS, SCHEMES, SPEC, STEPS, clean as settings, title } from '../gen/index.js'; import { mat } from '../gen/palette.js'; import '../gen/skins.js';
import { Viewer } from './viewer.js'; import { FAMILIES, familyOf } from './families.js'; import { SIDES, STYLES, clean, nameOf, ready, rolled, sideOf, sig } from './items.js'; import { link, read } from './links.js';
import { menu } from '../../tool-maker/page/menu.js'; import { skin } from '../../tool-maker/page/skin.js'; import { pager, more } from '../../shield-maker/page/screen.js';
const BASE = document.currentScript.src.replace(/[^/]*$/, ''), PACK = window.PackShack, bench = document.querySelector('#bench'), KEY = 'grug.packshack.compasses.v1', calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const el = (t, a = {}, ...c) => { const e = document.createElement(t); for (const [k, v] of Object.entries(a)) k === 'class' ? e.className = v : k.startsWith('on') ? e.addEventListener(k.slice(2), v) : v === true ? e.setAttribute(k, '') : v !== false && v !== undefined && v !== null && e.setAttribute(k, v); e.append(...c); return e; };
const svg = s => { const t = document.createElement('template'); t.innerHTML = s; return t.content.firstChild; }, icon = n => svg(window.GRUG.icon(n)), btn = (cls, act, a, ...c) => el('button', { type: 'button', class: cls, onclick: act, ...a }, ...c), on = v => ({ 'aria-pressed': String(!!v) });
const round = (n, name, act, a = {}) => btn('tm-ic', act, { title: name, 'aria-label': name, 'data-f': name, ...a }, icon(n)), wordy = () => Array.from(crypto.getRandomValues(new Uint8Array(5)), v => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[v % 32]).join(''), any = L => L[Math.floor(Math.random() * L.length)];
/* words for the settings, and the color a color is shown in */
const COLOR = { metal: 'Metal', wood: 'Wood', stone: 'Stone', paint: 'First paint', paint2: 'Second paint', leather: 'Leather', gem: 'Gem', skin: 'Scales' }, NAMES = { nav: 'Arrow', worlds: 'Worlds', small: 'Small wheels', motes: 'Sparks', find: 'Treasure', caps: 'Top stones', mount: 'Frame', core: 'Middle', land: 'Land', count: 'Hours' }, words = s => { s = String(s).replace(/_/g, ' '); return s[0].toUpperCase() + s.slice(1); }, called = id => COLOR[id] || NAMES[id] || words(id);
const css = c => 'rgb(' + c.map(Math.round) + ')', tint = (id, v) => css(mat(id === 'paint2' ? 'paint' : id, v).C[5]), NAME = { compass: 'compass', clock: 'clock' }, of = t => Object.keys(KINDS).filter(k => KINDS[k].item === t), first = {}; for (const [id, d] of Object.entries(STYLES)) first[d.kind] ||= id;

/* ---- what is being made ----
   S.item: a compass or a clock as My pack keeps it (items.js); its name is '' until somebody types one or it is a finished design. S.other: the same for the other side, waiting. S.mine: it is the one in the pack.
   S.edit: opened from the pack, so Random still changes that one. S.was: the one it took the place of, to put back. S.deg: where the needle or the hand points, for each side. S.skin: false when our gray player holds it although the visitor has a skin */
const VIEWS = [['item', 'Item', null], ['player', 'Player', 'person_body'], ['first', 'First person', 'eye'], ['slot', 'Slot', 'grid_fine']], TABS = ['Kind', 'Style', 'Colors'];
const S = { item: null, mine: false, edit: false, was: null, other: null, family: 'all', locks: {}, tab: 'Kind', open: null, night: false, play: !calm, view: 'item', skin: true, deg: { compass: 34, clock: 0 } }, past = [];
const half = o => { const item = o && clean(o.item); return item ? { item, mine: !!o.mine, edit: !!o.edit, was: null } : null; };
/* the catalog leaves { start: a design } here (static/pack-shack/catalog.js) */
try {
  const o = JSON.parse(localStorage.getItem(KEY)); if (o && typeof o === 'object') {
    const fresh = typeof o.start === 'string' && ready(o.start), had = half(o), other = half(o.other); if (fresh) { S.item = fresh; if (o.density === 16) fresh.params.density = 16; } else if (had) Object.assign(S, had);
    if (S.item) S.other = [other, had].find(x => x && x.item.t !== S.item.t) || null; if (!fresh) for (const k in o.locks || {}) if (k === 'kind' || Object.hasOwn(SPEC, k) || Object.values(KINDS).some(K => Object.hasOwn(K.opts, k))) S.locks[k] = 1;
    if (!fresh && Object.hasOwn(FAMILIES, o.family)) S.family = o.family; S.night = !!o.night; S.skin = o.skin !== false; if (o.play === false) S.play = false; if (VIEWS.some(v => v[0] === o.view)) S.view = o.view;
  }
} catch { }
S.item ||= ready(first[of('compass')[0]]);
const side = () => S.item.t, look = () => S.item.params.look, density = () => S.item.params.density, named = () => ({ ...S.item, name: nameOf(S.item) });
const keep = () => { try { const { item, mine, edit, other, family, locks, night, play, view } = S; localStorage.setItem(KEY, JSON.stringify({ t: item.t, item, mine, edit, other: other && { item: other.item, mine: other.mine, edit: other.edit }, density: density(), family, locks, night, play, view, skin: S.skin })); } catch { } };
const now = () => JSON.stringify([S.item, S.mine, S.edit, S.other]), step = () => { past.push(now()); if (past.length > 80) past.shift(); }, change = p => { S.item = { ...S.item, params: { ...S.item.params, ...p } }; };

/* ---- My pack: one compass and one clock, because the game has one of each ---- */
const held = (t = side()) => clean(PACK.items()[t]), settle = () => { if (!held()) S.mine = S.edit = false; if (S.other && !held(S.other.item.t)) S.other.mine = S.other.edit = false; };
const unnamed = it => ({ ...it, name: it.name === title(it.params.look, it.params.seed) ? '' : it.name }), away = () => { S.other = { item: S.item, mine: S.mine, edit: S.edit, was: S.was }; };
/* to the other side: what was being made there, else what the pack has, else a finished one */
function turnTo(t) { if (t === side()) return; const old = S.other, it = held(t); away(); Object.assign(S, old || (it ? { item: unnamed(it), mine: true, edit: true, was: null } : { item: ready(first[any(of(t))]), mine: false, edit: false, was: null })); if (!old && !it && density() !== S.other.item.params.density) change({ density: S.other.item.params.density }); if (S.family !== 'all' && !FAMILIES[S.family][1].some(k => KINDS[k].item === t)) S.family = 'all'; S.open = null; all(); }
function open(t) { const it = held(t); if (!it) return false; step(); if (t !== side()) away(); S.item = unnamed(it); S.mine = S.edit = true; S.was = null; S.open = null; all(); return true; }
function save() { const t = side(), old = held(); S.was = old && !S.mine ? PACK.items()[t] : null; PACK.put({ [t]: named() }, '' /* the bar says it */); S.mine = true; keep(); foot(); pics(); }
function back() { const old = S.was; if (!old) return; S.was = null; PACK.put({ [side()]: old }, ''); S.mine = S.edit = false; keep(); foot(); pics(); }
const drawing = new Set();   // the small pictures for My pack and the finish page. One that was missed is made the next time
function pics() { for (const t of SIDES) { const it = PACK.items()[t], s = it && sig(it); if (!s || it.pic || drawing.has(s)) continue; drawing.add(s); ask({ pic: it, size: 96 }).then(d => { if (sig(PACK.items()[t]) === s) PACK.picture(t, paint(el('canvas'), d).toDataURL('image/png')); }, () => { }).finally(() => drawing.delete(s)); } }

/* ---- the workers: one or two for the steps of the big view, the rest for the small pictures ---- */
let made = 0; const crew = [], queue = [], many = Math.max(2, Math.min(6, (navigator.hardwareConcurrency || 2) - 1)), bigs = many > 3 ? 2 : 1;
function hire(big) { const h = { w: new Worker(BASE + 'worker.js'), job: null, big }, end = (err, d) => { const j = h.job; h.job = null; err ? j?.no(new Error(err)) : j?.ok(d); pump(); }; h.w.onmessage = ({ data }) => { if (h.job && data.n === h.job.n) end(data.err, data.d); }; h.w.onerror = e => end(e.message || 'worker'); crew.push(h); return h; }
function pump() { for (const big of [true, false]) for (;;) { const i = queue.findIndex(j => j.big === big); if (i < 0) break; const h = crew.find(h => h.big === big && !h.job) || (crew.filter(h => h.big === big).length < (big ? bigs : many - bigs) ? hire(big) : null); if (!h) break; const j = h.job = queue.splice(i, 1)[0]; j.n = ++made; h.w.postMessage({ n: j.n, ...j.m }); } }
const ask = (m, big = false) => new Promise((ok, no) => { queue.push({ m, ok, no, big }); pump(); }), idle = () => !queue.length && crew.every(h => !h.job), paint = (c, d) => { c.width = d.w; c.height = d.h; c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(d.px.buffer, d.px.byteOffset, d.px.length), d.w, d.h), 0, 0); return c; };
/* small pictures of the thing with another choice. Those of an older state are not drawn any more once there is a newer one */
const seen = new Map(), asked = new Set(), drop = m => { const i = queue.findIndex(j => j.m === m); if (i >= 0) queue.splice(i, 1)[0].no(new Error('gone')); }, stale = () => { for (const m of asked) drop(m); };
function thumb(it) { const c = el('canvas', { width: 1, height: 1, class: 'cc-pic', 'aria-hidden': 'true' }), o = { ...it, name: '', params: { ...it.params, density: 8, recovery: true } }, m = { thumb: o, w: 88 }, key = sig(o), p = seen.get(key); if (p) { paint(c, p); return c; } asked.add(m); ask(m).then(d => { seen.set(key, d); if (seen.size > 500) seen.delete(seen.keys().next().value); paint(c, d); }, () => { }).finally(() => asked.delete(m)); return c; }

/* ---- the page ---- */
const dial = el('div', { class: 'cc-dial', role: 'slider', tabindex: '0', 'data-f': 'dial', 'aria-valuemin': '0' }), stage = el('div', { class: 'tm-stage' }, el('canvas', { class: 'tm-gl', role: 'img' }), el('div', { class: 'tm-tl' }), el('div', { class: 'tm-tr' }), el('div', { class: 'tm-low' }), dial, el('div', { class: 'tm-busy' })), $ = s => root.querySelector(s);
const root = el('div', { class: 'tm sh am wm cc' }, stage, el('div', { class: 'tm-side g-card' }, el('div', { class: 'tm-head' }), el('div', { class: 'tm-tabs', role: 'tablist' }), el('div', { class: 'tm-body' }), el('div', { class: 'sh-dots' })), el('div', { class: 'tm-foot' }));
const turn = pager(el, $('.tm-body'), $('.sh-dots'), round);   // the choices, page by page
// everything is drawn anew after a change: whoever uses a keyboard stays where they were
function keepFocus(box, act) { const f = box.contains(document.activeElement) ? document.activeElement.dataset.f : null; act(); if (f) box.querySelector(`[data-f="${CSS.escape(f)}"]`)?.focus({ preventScroll: true }); }

/* ---- the big view. Its steps come one after the other, the one in sight first and then those that will be next. Without a graphics card, the worker's own picture. The camera moves only when somebody drags, pinches or uses the wheel ---- */
const canvas = $('.tm-gl'), hold = new Map(); let V = null, last = 0, visible = true, own = null, moved = 0, two = null, tapped = 0, flat = -24, live = null, dragging = false;
try { V = new Viewer(canvas, calm); V.night = S.night; } catch { stage.classList.add('is-flat'); S.view = 'item'; }
const stepNow = () => { const N = STEPS[side()]; return Math.round(S.deg[side()] / 360 * N) % N; };
function build() { keep(); canvas.setAttribute('aria-label', nameOf(S.item)); foot(); const key = sig({ ...S.item, params: { ...S.item.params, recovery: true } }); if (live?.key === key) return V ? V.set(stepNow()) : photo(); for (let i = queue.length; i--;) if (queue[i].big && !queue[i].m.uses) queue.splice(i, 1)[0].no(new Error('gone')); const L = live = { key, item: S.item, N: STEPS[side()], got: new Set(), out: new Set() }; stage.classList.add('is-busy'); if (!V) return photo(); ask({ open: L.item }, true).then(d => { if (L !== live) return; V.show(d); L.open = true; feed(); }, () => { if (L === live) stage.classList.remove('is-busy'); }); }
function feed() { const L = live; if (!V || !L?.open) return; V.set(stepNow()); while (L.out.size < bigs * 2 && L.got.size + L.out.size < L.N) { const at = stepNow(); let i = null; for (let k = 0; k < L.N && i === null; k++) for (const q of [at + k, at - (k >> 2)]) { const s = (q % L.N + L.N) % L.N; if (!L.got.has(s) && !L.out.has(s)) { i = s; break; } } if (i === null) return; L.out.add(i); ask({ frame: L.item, step: i }, true).then(d => { L.out.delete(i); if (L !== live) return; L.got.add(i); V.frame(d); stage.classList.remove('is-busy'); feed(); }, () => { L.out.delete(i); }); } }
let shooting = false; function photo() { if (V || shooting || !live) return; shooting = true; const L = live, s = stepNow(), y = flat; ask({ photo: L.item, step: s, view: S.view, w: 440, h: 440, yaw: y, skin: own && S.skin ? own : null }, true).then(d => { stage.classList.remove('is-busy'); paint(canvas, d); }, () => { }).finally(() => { shooting = false; if (live && (L !== live || s !== stepNow() || y !== flat)) photo(); }); }
const fit = () => { if (!V) return; const b = stage.getBoundingClientRect(); if (b.width) { V.resize(b.width, b.height, Math.min(3, devicePixelRatio || 1)); room(); } }, loop = t => { if (!root.isConnected) return; const dt = Math.min(100, t - last); last = t; if (visible) { if (S.play && !dragging && !document.hidden) point(S.deg[side()] + dt * (side() === 'clock' ? .015 : .026)); V?.tick(dt); } requestAnimationFrame(loop); };
const spread = () => { const [a, b] = [...hold.values()]; return { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; };
canvas.addEventListener('pointerdown', e => { try { canvas.setPointerCapture(e.pointerId); } catch { } hold.set(e.pointerId, { x: e.clientX, y: e.clientY, pan: e.button > 0 || e.shiftKey }); if (hold.size === 1) moved = 0; two = hold.size === 2 ? spread() : null; });
canvas.addEventListener('pointermove', e => { const p = hold.get(e.pointerId); if (!p) return; const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; moved += Math.abs(dx) + Math.abs(dy); if (!V) { flat += dx * .5; photo(); return; } if (hold.size === 2) { const s = spread(); if (two) { V.near(s.d / two.d); V.slide(s.x - two.x, s.y - two.y); } two = s; } else if (hold.size === 1) p.pan ? V.slide(dx, dy) : V.drag(dx, dy); });
for (const t of ['pointerup', 'pointercancel']) canvas.addEventListener(t, e => { const had = hold.delete(e.pointerId); two = null; if (!V || !had || e.type !== 'pointerup' || moved > 6 || hold.size) return; const now = performance.now(), twice = now - tapped < 320; if (twice) V.home(); tapped = twice ? 0 : now; });
if (V) { canvas.addEventListener('wheel', e => { if (S.view === 'first') return; e.preventDefault(); V.near(Math.exp(-e.deltaY * (e.deltaMode ? .05 : .0014))); }, { passive: false }); canvas.addEventListener('contextmenu', e => e.preventDefault()); }
// who holds it: the visitor's own skin from the converter, or our light gray player
const dress = () => { const w = own && S.skin ? own : null; if (V) V.dress(w, !!w?.slim); else photo(); }, lookFor = () => skin(BASE + 'player.png').then(k => { if (!k) return; own = k.mine ? { S: k.size, px: new Uint8Array(k.px), slim: k.slim } : null; dress(); bar(); }, () => { });
function bar() {
  keepFocus(stage, () => {
    const pill = (name, list, cls = '') => el('div', { class: 'tm-pill ' + cls, role: 'group', 'aria-label': name }, ...list.map(([k, n, act, is]) => btn('', act, { ...on(is), 'data-f': k }, n)));
    $('.tm-tl').replaceChildren(pill('What to make', [['compass', 'Compass', () => turnTo('compass'), side() === 'compass'], ['clock', 'Clock', () => turnTo('clock'), side() === 'clock']], 'cc-side'), pill('Pixels', [8, 16].map(d => ['x' + d, 'x' + d, () => { if (density() === d) return; step(); change({ density: d }); head(); bar(); build(); }, density() === d]), 'sh-px'));
    knob(); if (!V) return; const v = S.view; stage.dataset.look = v;
    $('.tm-tr').replaceChildren(...(v === 'player' && own ? [round('people', 'Someone else', () => { S.skin = !S.skin; keep(); dress(); })] : []), ...(v === 'first' ? [] : [round('expand', 'Reset view', () => V.home())]), ...(v === 'slot' ? [] : [round('moon', 'In the dark', () => { V.night = S.night = !V.night; V.dirty = true; keep(); bar(); }, { ...on(V.night), 'data-f': 'night' })]));
    $('.tm-low').replaceChildren(...(v === 'player' && !own ? [el('a', { class: 'tm-fx tm-own', href: '/skins/', 'data-f': 'own' }, icon('shirt'), el('span', {}, 'Use my skin'))] : []),
      el('div', { class: 'tm-pill tm-views', role: 'group', 'aria-label': 'View' }, ...VIEWS.map(([m, name, i]) => btn('', () => { S.view = m; V.look(m); keep(); bar(); }, { ...on(v === m), 'data-f': 'view' + m, 'aria-label': name }, icon(i || (side() === 'clock' ? 'clock' : 'globe')), el('span', {}, name)))));
    room();
  });
}
/* what the buttons cover: on a phone they stand on both sides, on a computer above and below */
const room = () => { if (!V) return; const phone = small.matches, up = phone && innerHeight > innerWidth; V.pad = phone ? 10 : ($('.tm-low').offsetHeight || 0) + 26; V.top = phone ? 10 : 22; V.left = phone && S.view !== 'first' ? $('.tm-tl').offsetWidth * (up ? .55 : 1) : 12; V.right = phone && S.view !== 'first' ? 44 : 12; V.dirty = true; };

/* ---- turning it by hand: a ring round which the target or the sun is pulled. The middle starts and stops it ---- */
const DAY = 'conic-gradient(#6cc0f0,#8fd0f4 18%,#f4a259 24%,#7a4b9e 28%,#1d2656 34%,#141b40 50%,#1d2656 66%,#7a4b9e 72%,#f4a259 76%,#8fd0f4 82%,#6cc0f0)';
/* the hour that the game shows at a place of the clock, noon at the top */
const hourAt = deg => { const t = deg / 360; let a = 0, b = 1; for (let i = 0; i < 24; i++) { const m = (a + b) / 2; if ((m * 2 + .5 - Math.cos(m * Math.PI) / 2) / 3 < t) a = m; else b = m; } return (12 + (a + b) * 12) % 24; };
let ring = null, told = 0; const playing = v => { S.play = v; keep(); knob(); };
function knob() { const clock = side() === 'clock'; if (ring?.side !== side()) { ring = { side: side(), hand: el('i', { class: 'cc-hand' }), mid: btn('cc-play', () => playing(!S.play), { 'data-f': 'play' }) }; dial.className = 'cc-dial is-' + side(); dial.style.background = clock ? DAY : ''; dial.replaceChildren(ring.hand, ring.mid); }
  dial.setAttribute('aria-label', clock ? 'Time of day' : 'Which way to go'); dial.setAttribute('aria-valuemax', String(clock ? 24 : 360)); ring.mid.replaceChildren(icon(S.play ? 'pause' : 'play')); ring.mid.title = S.play ? 'Stop' : 'Play'; ring.mid.setAttribute('aria-label', ring.mid.title); spin(); }
function spin() { if (!ring) return; const d = S.deg[side()]; ring.hand.style.transform = `rotate(${d.toFixed(1)}deg)`; if (side() === 'clock') ring.hand.classList.toggle('is-moon', d > 90 && d < 270); const t = performance.now(); if (S.play && t - told < 900) return; told = t; const h = hourAt(d); dial.setAttribute('aria-valuenow', String(side() === 'clock' ? +h.toFixed(1) : Math.round(d))); dial.setAttribute('aria-valuetext', side() === 'clock' ? `${String(Math.floor(h)).padStart(2, '0')}:${String(Math.floor(h % 1 * 60)).padStart(2, '0')}` : `${Math.round(d)} degrees to the right`); }
function point(deg) { S.deg[side()] = (deg % 360 + 360) % 360; spin(); V ? V.set(stepNow()) : photo(); }
const pull = e => { const b = dial.getBoundingClientRect(); point(Math.atan2(e.clientX - b.left - b.width / 2, b.top + b.height / 2 - e.clientY) / Math.PI * 180); };
dial.addEventListener('pointerdown', e => { if (e.target.closest?.('.cc-play')) return; dragging = true; if (S.play) playing(false); try { dial.setPointerCapture(e.pointerId); } catch { } pull(e); }); dial.addEventListener('pointermove', e => { if (dragging) pull(e); }); for (const t of ['pointerup', 'pointercancel']) dial.addEventListener(t, () => { if (dragging) { dragging = false; feed(); } });
dial.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (!d || e.target !== dial) return; e.preventDefault(); if (S.play) playing(false); point(S.deg[side()] + d * 360 / STEPS[side()]); feed(); });

/* ---- the choices ---- */
const all = () => { stale(); head(); panel(); bar(); build(); }, segs = (name, list, at, pick) => el('div', { class: 'tm-seg', role: 'group', 'aria-label': name }, ...list.map(([k, n]) => btn('', () => pick(k), { ...on(at === k), 'data-f': name + k }, n)));
const groups = () => [['all', 'All kinds'], ...Object.entries(FAMILIES).filter(([, f]) => f[1].some(k => KINDS[k].item === side())).map(([k, f]) => [k, f[0]])], kinds = () => of(side()).filter(k => S.family === 'all' || familyOf[k] === S.family), locked = () => Object.fromEntries(Object.keys(S.locks).filter(id => id in look()).map(id => [id, look()[id]]));
// a whole new one. What is locked stays, and so does the group of kinds
function chance(seed) { step(); const s = seed || wordy(), h = locked(), was = look().kind, d = density(), r = S.item.params.recovery; if (!S.edit) S.mine = false; const L = kinds(), free = L.filter(k => k !== was), kind = h.kind || (seed ? null : any(free.length ? free : L)), it = rolled(s, kind ? { ...h, kind } : { ...h, item: side() }); it.params.density = d; if (r === false) it.params.recovery = false; S.item = it; all(); }
function undo() { const p = past.pop(); if (!p) return; [S.item, S.mine, S.edit, S.other] = JSON.parse(p); settle(); all(); }
const small = matchMedia('(max-width:860px)');   // a phone: there the name and the seed are the first choice of the Style tab. The same width is in the shield maker's screen.css
small.addEventListener('change', () => all());
let headed = false;
function head() {
  headed = S.edit; keepFocus($('.tm-side'), () => { const b = round('arrow_uturn_up_left', 'Undo', undo, { class: 'g-btn g-btn--icon' }), G = groups(); b.disabled = !past.length;
    $('.tm-head').replaceChildren(b, el('div', { class: 'am-kind' }, menu(el, 'Group', G.map(k => ({ label: k[1] })), Math.max(0, G.findIndex(k => k[0] === S.family)), i => { S.family = G[i][0]; S.tab = 'Kind'; S.open = null; keep(); turn.first('Kind'); head(); panel(); }, { key: 'groups' })), btn('g-btn g-btn--primary tm-random', () => chance(), { 'data-f': 'random' }, icon('dice'), 'Random'), ...(small.matches ? [] : [seedBox()])); });
}
const set = (id, v) => { step(); change({ look: settings({ ...look(), [id]: v }) }); all(); }, options = () => Object.keys(KINDS[look().kind].opts);
/* another kind: the finished one that its picture shows, with whatever is locked */
function kindTo(k) { if (k === look().kind) return; step(); const o = ready(first[k]), { kind, ...h } = locked(), d = density(), r = S.item.params.recovery; void kind; if (!S.edit) S.mine = false; o.params.density = d; if (r === false) o.params.recovery = false; if (Object.keys(h).length) { o.name = ''; o.params.look = settings({ ...o.params.look, ...h, kind: k }); } S.item = o; all(); }
/* new values for some settings, the rest stay. Colors come as a set that goes together */
function shuffle(ids) {
  ids = ids.filter(id => !S.locks[id] || ids.length === 1); if (!ids.length) return; const P = look(), p = { ...P }, list = id => SPEC[id] || KINDS[P.kind].opts[id], fresh = id => { p[id] = any(list(id).filter(v => v !== P[id])); }; step();
  if (ids.length > 1 && ids.every(id => SPEC[id])) { const s = SCHEMES[any(Object.keys(SCHEMES).filter(k => ids.some(id => SCHEMES[k][id] !== P[id])))]; for (const id of ids) p[id] = s[id]; } else if (ids.length === 1) fresh(ids[0]); else { for (const id of ids) p[id] = any(list(id)); if (JSON.stringify(p) === JSON.stringify(P)) fresh(any(ids)); }
  change({ look: settings(p) }); all();
}
const lock = (id, name) => round(S.locks[id] ? 'lock' : 'unlock', `Lock ${name.toLowerCase()}`, () => { S.locks[id] ? delete S.locks[id] : S.locks[id] = 1; keep(); panel(); }, { ...on(S.locks[id]), 'data-f': 'lock' + id });
const row = (id, name, val, ctl, plain) => el('div', { class: 'tm-row' }, el('div', { class: 'tm-name' }, el('span', {}, name), el('b', { class: 'g-num' }, val ?? ''), ...(plain ? [] : [round('dice', `Shuffle ${name.toLowerCase()}`, () => shuffle([id]), { 'data-f': 'mix' + id }), lock(id, name)])), ctl);
/* a choice as a picture of the thing as it would be */
const option = id => { const v = look()[id], n = called(id), L = KINDS[look().kind].opts[id]; return row(id, n, words(v), el('div', { class: 'cc-tiles', style: `--n:${L.length}` }, ...L.map(k => btn('cc-tile', () => set(id, k), { title: words(k), 'aria-label': `${n}: ${words(k)}`, 'data-f': id + k, ...on(k === v) }, thumb({ ...S.item, params: { ...S.item.params, look: settings({ ...look(), [id]: k }) } }))))); };
const swatch = (id, k) => btn('tm-color', () => { set(id, k); }, { title: words(k), 'aria-label': `${called(id)}: ${words(k)}`, 'data-f': id + k, ...on(look()[id] === k), style: `background:${tint(id, k)}` }), color = id => row(id, called(id), words(look()[id]), el('div', { class: 'cc-colors' }, ...SPEC[id].map(k => swatch(id, k))));
/* sets of colors that go together, each as a pie of its own four */
const scheme = ids => Object.keys(SCHEMES).find(k => ids.every(id => SCHEMES[k][id] === look()[id])), pie = (s, ids) => { const l = ids.filter(id => id !== 'leather' || ids.length < 4).slice(0, 4); return `background:conic-gradient(${l.map((id, i) => `${tint(id, s[id])} ${i / l.length * 100}% ${(i + 1) / l.length * 100}%`).join(',')})`; };
const wear = s => { step(); change({ look: settings({ ...look(), ...Object.fromEntries(Object.entries(s).filter(([id]) => !S.locks[id])) }) }); all(); }, setOf = (k, ids) => btn('tm-color', () => wear(SCHEMES[k]), { title: words(k), 'aria-label': 'Set: ' + words(k), 'data-f': 'set' + k, ...on(scheme(ids) === k), style: pie(SCHEMES[k], ids) });
const sets = ids => { const at = scheme(ids), others = Object.keys(SCHEMES).filter(k => k !== at); return row('sets', 'Set', at ? words(at) : 'Your own', el('div', { class: 'sh-tray' }, btn('sh-chosen', () => { S.open = 'sets'; turn.first('opensets'); panel(); $('.sh-pick button').focus({ preventScroll: true }); }, { 'aria-label': 'All sets of colors', 'data-f': 'traysets' }, el('i', { class: 'sh-dot', style: pie(look(), ids) }), el('span', {}, at ? words(at) : 'Your own'), el('b', { class: 'tm-m-arrow' })), ...others.slice(0, 3).map(k => setOf(k, ids))), true); };
/* which colors do something on this one: the worker looks. Until it has, those that were found on this kind before */
const does = new Map(); function useful() { const it = S.item, P = look(), key = P.kind + JSON.stringify(options().map(k => P[k])), got = does.get(key); if (got) return got; const guess = [...does].filter(([k]) => k.startsWith(P.kind + '[')).map(x => x[1])[0] || []; if (!useful.busy) { useful.busy = key; ask({ uses: { ...it, params: { ...it.params, density: 8 } } }, true).then(d => { does.set(key, Object.keys(SPEC).filter(id => d.uses.includes(id))); }, () => { does.set(key, guess); }).finally(() => { useful.busy = null; if (S.tab === 'Colors') panel(); }); } return guess; }
const shut = () => { S.open = null; panel(); $('[data-f=traysets]')?.focus({ preventScroll: true }); };
function panel() {
  keepFocus($('.tm-side'), () => {
    const tabs = $('.tm-tabs'), ids = S.tab === 'Colors' ? useful() : [], c = S.open === 'sets' && S.tab === 'Colors' && ids.length, was = root.classList.contains('is-picking'); if (!c) S.open = null; root.classList.toggle('is-picking', !!c); if (was !== !!c) bar();
    if (c) { tabs.removeAttribute('role'); tabs.replaceChildren(el('div', { class: 'sh-pick' }, round('arrow_left', 'Back', shut), el('b', {}, 'Set'), el('span', {}, scheme(ids) ? words(scheme(ids)) : 'Your own'), round('dice', 'Shuffle set', () => shuffle(ids), { 'data-f': 'mixsets' }))); return turn.deal('opensets', { cls: 'sh-colors', size: 46, grid: Object.keys(SCHEMES).map(k => setOf(k, ids)) }, btn('g-btn tm-mix', shut, { 'data-f': 'done' }, icon('checkmark'), 'Done')); }
    tabs.setAttribute('role', 'tablist'); tabs.replaceChildren(...TABS.map(t => btn('', () => { S.tab = t; S.open = null; turn.first(t); stale(); panel(); }, { role: 'tab', 'aria-selected': String(S.tab === t), 'data-f': 'tab' + t }, t)), lock('kind', 'Kind')); tabs.lastChild.hidden = S.tab !== 'Kind';
    const mix = (list, name) => list.length ? btn('g-btn tm-mix', () => shuffle(list), { 'data-f': 'mix' }, icon('dice'), el('span', {}, 'Shuffle', el('span', { class: 'sh-long' }, ' ' + name))) : el('i');
    if (S.tab === 'Kind') return turn.deal('Kind', { cls: 'wm-heads', size: small.matches ? 66 : 80, grid: kinds().map(k => btn('wm-head cc-kind', () => kindTo(k), { title: KINDS[k].label, 'aria-label': 'Kind: ' + KINDS[k].label, 'data-f': 'kind' + k, ...on(look().kind === k) }, thumb(ready(first[k])), el('span', {}, KINDS[k].label))) }, el('i'));
    if (S.tab === 'Style') return turn.deal('Style', [...(small.matches ? [el('div', { class: 'tm-row' }, el('div', { class: 'tm-name' }, el('span', {}, 'Name')), el('div', { class: 'sh-two' }, nameBox(), seedBox()))] : []), ...options().map(option), ...(side() === 'compass' ? [row('recovery', 'Recovery compass', '', segs('Recovery compass', [[true, 'This one too'], [false, 'Leave it']], S.item.params.recovery, v => { if (v === S.item.params.recovery) return; step(); change({ recovery: v }); head(); panel(); foot(); keep(); }), true)] : [])], mix(options(), 'style'));
    turn.deal('Colors', ids.length ? [...(ids.length > 1 ? [sets(ids)] : []), ...ids.map(color)] : [el('div', { class: 'tm-row' })], mix(ids, 'colors'));
  });
}
const nameBox = () => el('input', { class: 'g-input sh-name', 'aria-label': 'Name', title: 'Name', 'data-f': 'name', maxlength: 40, autocomplete: 'off', spellcheck: 'false', value: nameOf(S.item), onkeydown: e => { if (e.key === 'Enter') e.target.blur(); }, onchange: e => { step(); S.item = { ...S.item, name: e.target.value.trim() }; keep(); head(); foot(); } });
/* the seed: the same one makes the same thing again. A finished design has none to type */
const seedBox = () => el('input', { class: 'g-input sh-seed', 'aria-label': 'Seed', title: 'Seed', placeholder: 'Seed', 'data-f': 'seed', value: STYLES[S.item.params.seed] ? '' : S.item.params.seed, maxlength: 24, autocomplete: 'off', spellcheck: 'false', onkeydown: e => { if (e.key === 'Enter') e.target.blur(); }, onchange: e => chance(e.target.value.trim()) });
/* the bar: the name, and into the pack. A pack holds one compass and one clock: said here, before and after another one takes its place */
function foot() {
  settle(); const old = held(), what = NAME[side()], same = S.mine && sig(old) === sig(S.item) && nameOf(old) === nameOf(S.item), another = old && !S.mine;
  const main = same ? ['checkmark', 'In my pack', () => PACK.open()] : S.mine ? ['checkmark', 'Save changes', save] : another ? ['arrows_clockwise', 'Replace it', save] : ['backpack', 'Add to my pack', save];
  const note = another ? el('p', { class: 'sh-one' }, el('span', {}, `A pack holds one ${what}. Yours has `, el('b', {}, nameOf(old)), '.')) : S.was && same ? el('div', { class: 'sh-one' }, el('span', {}, 'It took the place of ', el('b', {}, nameOf(S.was)), '.'), btn('sh-back', back, { 'data-f': 'back' }, 'Put it back')) : el('i', { class: 'sh-gap' });
  keepFocus(root, () => {
    $('.tm-foot').replaceChildren(btn('g-btn', () => document.querySelector('[data-again-pick]')?.click(), { 'data-f': 'again', 'aria-label': 'Pick another', title: 'Pick another' }, icon('arrow_left'), el('span', { class: 'sh-long' }, 'Pick another')), ...(small.matches ? [] : [nameBox()]), note,
      btn('g-btn', e => more(el, e.currentTarget), { 'data-f': 'more', 'aria-haspopup': 'dialog', 'aria-expanded': 'false' }, icon('plus'), el('span', {}, 'Add more', el('span', { class: 'sh-long' }, ' to your pack'))), btn('g-btn g-btn--ink', main[2], { 'data-f': 'go' }, icon(main[0]), el('span', {}, main[1])));
  }); if (S.edit !== headed) head();
}

/* ---- start ---- */
/* #compass and #clock: the one in the pack. #trail-phone-compass and the like: a link to one exact compass or clock (links.js) */
function hash() { const h = location.hash.slice(1); if (!h) return false; history.replaceState(null, '', location.pathname + location.search); if (SIDES.includes(h)) return open(h); const i = read(h); if (!i) return false; step(); if (i.t !== side()) away(); S.item = i; S.mine = S.edit = false; S.was = null; S.open = null; all(); return true; }
bench.replaceChildren(root); if (new URLSearchParams(location.search).get('skin') === '1') S.view = 'player';   // from the skin converter
if (V) { V.look(S.view); dress(); new ResizeObserver(fit).observe(stage); fit(); new IntersectionObserver(L => { visible = L[L.length - 1].isIntersecting; V.dirty = true; }).observe(stage); }
requestAnimationFrame(loop); settle(); if (!hash()) all(); lookFor(); addEventListener('storage', lookFor); addEventListener('pageshow', e => { if (e.persisted) lookFor(); });
addEventListener('hashchange', () => { if (hash()) PACK.close(); }); PACK.change = () => { if (!held()) S.was = null; settle(); foot(); }; pics();
window.PackShackMaker = { S, get V() { return V; }, get idle() { return idle(); }, get steps() { return live?.got.size || 0; }, chance, shuffle, turnTo, point, link: () => link(S.item) };   // for tests
