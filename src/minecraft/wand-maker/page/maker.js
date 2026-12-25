// The fire wand maker inside Pack Shack. static/pack-shack/shack.js loads it into #bench and keeps the pack (window.PackShack); this file holds what is being made, the big view and the choices.
// The settings, their names, Random and the view are the wand chat's (gen/, viewer.js); the page around them is the shield maker's, so whoever knows one knows the other.
import { SPEC, STYLES, FAMILIES, FIRES, clean as settings, useful, title, label } from '../gen/index.js'; import { HEADS_OF } from './said.js'; import { fireRamp } from '../gen/fires.js'; import { mat } from '../gen/palette.js'; import { readPng } from '../gen/readpng.js';
import { Viewer } from './viewer.js'; import { TABS } from './rules.js'; import { KEY as WAND, clean, sig, ready, rolled, draw, nameOf } from './items.js'; import { read, link } from './links.js';
import { across, looks } from '../../armor-maker/page/looks.js'; import { menu } from '../../tool-maker/page/menu.js'; import { skin } from '../../tool-maker/page/skin.js'; import { pager, more } from '../../shield-maker/page/screen.js';
import ash from '../people/ash.png'; import bea from '../people/bea.png'; import cy from '../people/cy.png'; import dee from '../people/dee.png'; import eli from '../people/eli.png'; import fay from '../people/fay.png'; import gus from '../people/gus.png'; import ida from '../people/ida.png';
const BASE = document.currentScript.src.replace(/[^/]*$/, ''), PACK = window.PackShack, bench = document.querySelector('#bench'), KEY = 'grug.packshack.wands.v1', OF = Object.fromEntries(SPEC.map(c => [c.id, c])), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FACES = [ash, bea, cy, dee, eli, fay, gus, ida], people = FACES.map(() => null), person = i => people[i] ||= (({ S, px }) => ({ S, px }))(readPng(FACES[i]));
const el = (t, a = {}, ...c) => { const e = document.createElement(t); for (const [k, v] of Object.entries(a)) k === 'class' ? e.className = v : k.startsWith('on') ? e.addEventListener(k.slice(2), v) : v === true ? e.setAttribute(k, '') : v !== false && v !== undefined && v !== null && e.setAttribute(k, v); e.append(...c); return e; };
const svg = s => { const t = document.createElement('template'); t.innerHTML = s; return t.content.firstChild; }, icon = n => svg(window.GRUG.icon(n)), btn = (cls, act, a, ...c) => el('button', { type: 'button', class: cls, onclick: act, ...a }, ...c), on = v => ({ 'aria-pressed': String(!!v) });
const round = (n, name, act, a = {}) => btn('tm-ic', act, { title: name, 'aria-label': name, 'data-f': name, ...a }, icon(n)), wordy = () => Array.from(crypto.getRandomValues(new Uint8Array(5)), v => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[v % 32]).join(''), any = L => L[Math.floor(Math.random() * L.length)];
/* the color a choice is shown in */
const css = c => 'rgb(' + c.map(Math.round) + ')', MADE = { metal: 'metal', blade: 'blade', wood: 'wood', stone: 'stone', leather: 'leather', cloth: 'cloth', paint: 'paint', skin: 'skin', skin2: 'skin', gem: 'gem' }, tint = (id, v) => id === 'fire' ? css(fireRamp(v).five[1]) : v === 'none' ? 'var(--g-surface-3)' : css(mat(MADE[id], v).C[5]);

/* ---- what is being made ----
   S.item: a wand as My pack keeps it (items.js); its name is '' until somebody types one or it is a finished design. S.mine: it is the one in the pack.
   S.edit: opened from the pack, so Random still changes that one. S.was: the one it took the place of, to put back. S.who: which of our eight players holds it, S.skin: false when one of them does although the visitor has a skin */
const VIEWS = [['wand', 'Item', 'magic_wand'], ['player', 'Player', 'person_body'], ['first', 'First person', 'eye'], ['slot', 'Slot', 'grid_fine']], KINDS = [['all', 'All kinds'], ...Object.entries(FAMILIES)];
const S = { item: null, mine: false, edit: false, was: null, family: 'all', locks: {}, tab: 'Head', open: null, night: false, view: 'wand', who: 0, skin: true }, past = [];
/* the catalog leaves { start: a design } here (static/pack-shack/catalog.js) */
try {
  const o = JSON.parse(localStorage.getItem(KEY)); if (o && typeof o === 'object') {
    const fresh = typeof o.start === 'string' && ready(o.start); S.item = fresh || clean(o.item); if (fresh && o.density === 16) S.item.params.density = 16; if (!fresh) { S.mine = !!o.mine; S.edit = !!o.edit; for (const k in o.locks || {}) if (OF[k]) S.locks[k] = 1; if (Object.hasOwn(FAMILIES, o.family)) S.family = o.family; }
    S.night = !!o.night; S.skin = o.skin !== false; if (o.who >= 0 && o.who < FACES.length) S.who = o.who | 0; if (VIEWS.some(v => v[0] === o.view)) S.view = o.view;
  }
} catch { }
S.item ||= ready(Object.keys(STYLES)[0]);
const look = () => S.item.params.look, density = () => S.item.params.density, named = () => ({ ...S.item, name: nameOf(S.item) });
const keep = () => { try { const { item, mine, edit, family, locks, night, view, who } = S; localStorage.setItem(KEY, JSON.stringify({ item, mine, edit, density: density(), family, locks, night, view, who, skin: S.skin })); } catch { } };
const step = () => { past.push(JSON.stringify([S.item, S.mine, S.edit])); if (past.length > 80) past.shift(); }, change = p => { S.item = { ...S.item, params: { ...S.item.params, ...p } }; };

/* ---- My pack: one wand, because the game has one flint and steel ---- */
const held = () => clean(PACK.items()[WAND]), settle = () => { if (!held()) S.mine = S.edit = false; };
function open() { const it = held(); if (!it) return false; step(); S.item = { ...it, name: it.name === title(it.params.look) ? '' : it.name }; S.mine = S.edit = true; S.was = null; S.open = null; all(); return true; }
function save() { const old = held(); S.was = old && !S.mine ? PACK.items()[WAND] : null; PACK.put({ [WAND]: named() }, '' /* the bar says it */); S.mine = true; keep(); foot(); pics(); }
function back() { const old = S.was; if (!old) return; S.was = null; PACK.put({ [WAND]: old }, ''); S.mine = S.edit = false; keep(); foot(); pics(); }
const drawing = new Set();   // the small picture for My pack and the finish page. One that was missed is made the next time
function pics() { const it = PACK.items()[WAND], s = it && sig(it); if (!s || it.pic || drawing.has(s)) return; drawing.add(s); ask({ pic: it, size: 96 }).then(d => { if (sig(PACK.items()[WAND]) === s) PACK.picture(WAND, paint(el('canvas'), d).toDataURL('image/png')); }, () => { }).finally(() => drawing.delete(s)); }

/* ---- two workers: one for the wand on show, always the newest, and one for the small pictures ---- */
class Hand { constructor() { this.w = new Worker(BASE + 'worker.js'); this.job = null; this.next = []; this.n = 0; this.w.onmessage = ({ data }) => { if (this.job && data.n === this.job.n) this.done(data.err, data); }; this.w.onerror = e => this.done(e.message || 'worker'); }
  done(err, d) { const j = this.job; this.job = null; err ? j?.no(new Error(err)) : j?.ok(d); this.pump(); } pump() { if (this.job || !this.next.length) return; const j = this.job = this.next.shift(); j.n = ++this.n; this.w.postMessage({ n: j.n, ...j.m }); } ask(m, only) { return new Promise((ok, no) => { if (only) this.next.length = 0; this.next.push({ m, ok, no }); this.pump(); }); } get idle() { return !this.job && !this.next.length; } }
const big = new Hand(), small2 = new Hand(), ask = m => small2.ask(m), paint = (c, d) => { c.width = d.w; c.height = d.h; c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(d.px.buffer, d.px.byteOffset, d.px.length), d.w, d.h), 0, 0); return c; };
const wearer = () => own && S.skin ? own : person(S.who); let shown = 0;
function build() { keep(); canvas.setAttribute('aria-label', nameOf(S.item)); stage.classList.add('is-busy'); const n = ++shown; big.ask(V ? { item: S.item } : { photo: S.item, view: S.view, skin: wearer(), yaw: flat, w: 480, h: 480 }, true).then(d => { if (n === shown) stage.classList.remove('is-busy'); if (V) V.show(d.wand); else paint(canvas, d); }, () => stage.classList.remove('is-busy')); foot(); }
/* the heads in the list: few, and they stay */
const faces = new Map(); function face(head) { const c = el('canvas', { width: 1, height: 1, class: 'wm-face', 'aria-hidden': 'true' }), p = faces.get(head); if (p) paint(c, p); else ask({ face: head }).then(d => { faces.set(head, d); paint(c, d); }, () => { }); return c; }

/* the picture beside a choice: that part of this one, with that choice in it. Below the head a plain one is enough, in the same colors. And a head for each kind */
const beside = looks(el, paint, BASE + 'worker.js'), HUES = ['metal', 'blade', 'wood', 'stone', 'leather', 'cloth', 'paint', 'skin', 'skin2', 'gem', 'fire', 'thick'], PLAIN = { pommel: { grip: 'leather', shaft: 'straight' }, grip: { shaft: 'straight', pommel: 'cap', wrap: 8 }, shaft: { length: 26, wrap: 6, grip: 'leather', pommel: 'cap' }, neck: { length: 20, wrap: 6, shaft: 'straight' }, fabric: { length: 20, wrap: 8, shaft: 'straight', pommel: 'cap', grip: 'leather' }, thick: { length: 20, wrap: 6, shaft: 'straight' } };
function picOf(id, v) { if (v === 'none') return icon('cross'); const p = look(), some = L => Object.fromEntries(L.map(k => [k, p[k]])), q = PLAIN[id] ? { ...some(HUES), head: 'sparkler', sparks: false, rays: 7, neck: 'none', fabric: 'none', length: 18, ...PLAIN[id], [id]: v } : { ...some([...HUES, 'head', ...HEADS_OF[p.head].uses]), sparks: false, length: 18, wrap: 6, shaft: 'straight', pommel: 'cap', neck: 'none', fabric: 'none', size: 1, [id]: v }; return beside.still(id + ' ' + v, { bit: id, look: q }); }
const LIKE = { wood: 'twig', beast: 'dragon', stone: 'crystal', light: 'lantern', odd: 'pumpkin' }, kindPic = k => k === 'all' ? icon('grid_fine') : beside.still('kind ' + k, { face: LIKE[k] });

/* ---- the page ---- */
const stage = el('div', { class: 'tm-stage' }, el('canvas', { class: 'tm-gl', role: 'img' }), el('div', { class: 'tm-tl' }), el('div', { class: 'tm-tr' }), el('div', { class: 'tm-low' }), el('p', { class: 'wm-note', hidden: true }, 'Fire glows like this in 1.21.2 and newer'), el('div', { class: 'tm-busy' })), $ = s => root.querySelector(s);
const root = el('div', { class: 'tm sh am wm am-pics' }, stage, el('div', { class: 'tm-side g-card' }, el('div', { class: 'tm-head' }), el('div', { class: 'tm-tabs', role: 'tablist' }), el('div', { class: 'tm-body' }), el('div', { class: 'sh-dots' })), el('div', { class: 'tm-foot' }));
const turn = pager(el, $('.tm-body'), $('.sh-dots'), round);   // the choices, page by page
// everything is drawn anew after a change: whoever uses a keyboard stays where they were
function keepFocus(box, act) { const f = box.contains(document.activeElement) ? document.activeElement.dataset.f : null; act(); if (f) box.querySelector(`[data-f="${CSS.escape(f)}"]`)?.focus({ preventScroll: true }); }

/* ---- the big view. Without a graphics card, the worker's own picture. The fire moves by itself, softly (gen/fires.js), and stands still for people who asked for less motion. The camera moves only when somebody drags, pinches or uses the wheel ---- */
const canvas = $('.tm-gl'), hold = new Map(); let V = null, last = 0, visible = true, own = null, moved = 0, two = null, tapped = 0, flat = -24;
try { V = new Viewer(canvas, calm); V.night = S.night; } catch { stage.classList.add('is-flat'); S.view = 'wand'; }
const fit = () => { if (!V) return; const b = stage.getBoundingClientRect(); if (b.width) V.resize(b.width, b.height, Math.min(3, devicePixelRatio || 1)); }, loop = t => { if (!root.isConnected) return; const dt = Math.min(100, t - last); last = t; if (visible) V.tick(dt, hold.size); requestAnimationFrame(loop); };
const spread = () => { const [a, b] = [...hold.values()]; return { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; };
canvas.addEventListener('pointerdown', e => { try { canvas.setPointerCapture(e.pointerId); } catch { } hold.set(e.pointerId, { x: e.clientX, y: e.clientY, pan: e.button > 0 || e.shiftKey }); if (hold.size === 1) moved = 0; two = hold.size === 2 ? spread() : null; });
canvas.addEventListener('pointermove', e => { const p = hold.get(e.pointerId); if (!p) return; const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; moved += Math.abs(dx) + Math.abs(dy); if (!V) { flat += dx * .5; if (big.idle) build(); return; } if (hold.size === 2) { const s = spread(); if (two) { V.near(s.d / two.d); V.slide(s.x - two.x, s.y - two.y); } two = s; } else if (hold.size === 1) p.pan ? V.slide(dx, dy) : V.drag(dx, dy); });
for (const t of ['pointerup', 'pointercancel']) canvas.addEventListener(t, e => { const had = hold.delete(e.pointerId); two = null; if (!V || !had || e.type !== 'pointerup' || moved > 6 || hold.size) return; if (S.view === 'first') return V.strike(); const now = performance.now(), twice = now - tapped < 320; if (twice) V.home(); tapped = twice ? 0 : now; });
if (V) { canvas.addEventListener('wheel', e => { if (S.view === 'first') return; e.preventDefault(); V.near(Math.exp(-e.deltaY * (e.deltaMode ? .05 : .0014))); }, { passive: false }); canvas.addEventListener('contextmenu', e => e.preventDefault()); }
// who holds it: the visitor's own skin from the converter, or one of ours
const dress = () => { const w = wearer(); if (V) V.dress(w, !!w.slim); else if (S.view === 'player') build(); }, lookFor = () => skin(BASE + 'player.png').then(k => { if (!k) return; own = k.mine ? { S: k.size, px: new Uint8Array(k.px), slim: k.slim } : null; dress(); bar(); }, () => { });
function other() { const L = [...(own ? ['own'] : []), ...FACES.keys()], n = L[(L.indexOf(own && S.skin ? 'own' : S.who) + 1) % L.length]; S.skin = n === 'own'; if (n !== 'own') S.who = n; keep(); dress(); bar(); }
function bar() {
  keepFocus(stage, () => {
    $('.tm-tl').replaceChildren(el('div', { class: 'tm-pill sh-px', role: 'group', 'aria-label': 'Pixels' }, ...[8, 16].map(d => btn('', () => { if (density() === d) return; step(); change({ density: d }); head(); bar(); build(); }, { ...on(density() === d), 'data-f': 'x' + d }, 'x' + d))));
    if (!V) return; const v = S.view, turns = v === 'wand' || v === 'player', out = v === 'player' || v === 'first'; stage.dataset.look = v;
    $('.tm-tr').replaceChildren(...(v === 'player' ? [round('people', 'Someone else', other)] : []), ...(turns ? [round('rotate', 'Spin', () => { V.spin = !V.spin; bar(); }, on(V.spin))] : []), ...(v === 'first' ? [] : [round('expand', 'Reset view', () => V.home())]), ...(v === 'slot' ? [] : [round('moon', 'In the dark', () => { V.night = S.night = !V.night; V.dirty = true; keep(); bar(); }, { ...on(V.night), 'data-f': 'night' })]));
    $('.tm-low').replaceChildren(...(v === 'player' && !own ? [el('a', { class: 'tm-fx tm-own', href: '/skins/', 'data-f': 'own' }, icon('shirt'), el('span', {}, 'Use my skin'))] : []), ...(out ? [btn('g-btn g-btn--primary tm-swing', () => V.strike(), { 'data-f': 'use' }, icon('hand'), 'Use it')] : []),
      el('div', { class: 'tm-pill tm-views', role: 'group', 'aria-label': 'View' }, ...VIEWS.map(([m, name, i]) => btn('', () => { S.view = m; V.look(m); keep(); bar(); }, { ...on(v === m), 'data-f': 'view' + m, 'aria-label': name }, icon(i), el('span', {}, name)))));
    const note = $('.wm-note'); note.hidden = !V.night || v === 'slot'; const phone = small.matches; V.pad = ($('.tm-low').offsetHeight || -8) + 16 + (note.hidden || phone ? 0 : 20); V.top = phone ? 6 : 14; V.dirty = true;
  });
}

/* ---- the choices ---- */
const all = () => { head(); panel(); bar(); build(); }, segs = (name, list, at, pick) => el('div', { class: 'tm-seg' + (list[0][2] ? ' has-looks' : ''), role: 'group', 'aria-label': name }, ...list.map(([k, n, pic]) => btn('', () => pick(k), { ...on(at === k), 'data-f': name + k }, ...(pic ? [el('i', {}, pic())] : []), el('span', {}, n)))), family = () => S.family === 'all' ? {} : { family: S.family };
// a whole new wand. What is locked stays, and so does the kind
function chance(seed) { step(); const s = seed || wordy(), p = look(), locked = Object.fromEntries(Object.keys(S.locks).map(id => [id, p[id]])), hold = { ...family(), ...locked }, d = density(); if (!S.edit) S.mine = false; let it = rolled(s, hold); if (!seed && !locked.head) for (let i = 0; i < 9 && it.params.look.head === p.head; i++) it = rolled(wordy(), hold); it.params.density = d; S.item = it; all(); }
function undo() { const p = past.pop(); if (!p) return; [S.item, S.mine, S.edit] = JSON.parse(p); settle(); all(); }
const small = matchMedia('(max-width:860px)');   // a phone: there the name and the seed are the first choice of the first tab. The same width is in the shield maker's screen.css
small.addEventListener('change', () => all());
let headed = false;
function head() {
  headed = S.edit; keepFocus($('.tm-side'), () => { const b = round('arrow_uturn_up_left', 'Undo', undo, { class: 'g-btn g-btn--icon' }); b.disabled = !past.length;
    $('.tm-head').replaceChildren(b, el('div', { class: 'am-kind' }, menu(el, 'Kind', KINDS.map(k => ({ label: k[1], pic: () => kindPic(k[0]) })), KINDS.findIndex(k => k[0] === S.family), i => { S.family = KINDS[i][0]; keep(); head(); }, { key: 'kinds', cols: across(KINDS.length) })), btn('g-btn g-btn--primary tm-random', () => chance(), { 'data-f': 'random' }, icon('dice'), 'Random'), ...(small.matches ? [] : [seedBox()])); });
}
const set = (id, v, live) => { if (!live) step(); change({ look: settings({ ...look(), [id]: v }) }); build(); };
const values = c => c.kind === 'number' ? Array.from({ length: Math.round((c.max - c.min) / c.step) + 1 }, (_, i) => +(c.min + i * c.step).toFixed(2)) : c.kind === 'flag' ? [false, true] : c.list;
/* new values for some settings, the rest stay. What Random would pick beside the rest, and at last any value at all */
function shuffle(ids) {
  ids = ids.filter(id => !S.locks[id] || ids.length === 1); if (!ids.length) return; step(); const p = look(), was = JSON.stringify(ids.map(i => p[i])), rest = Object.fromEntries(Object.entries(p).filter(([k]) => !ids.includes(k))); let q = null;
  for (let i = 0; i < 24 && !q; i++) { const r = draw(wordy(), { ...rest, ...(ids.includes('head') ? family() : {}) }); if (JSON.stringify(ids.map(k => r[k])) !== was && (ids.length > 1 || r[ids[0]] !== 'none')) q = r; }
  if (!q) { q = { ...p }; for (const id of ids) q[id] = any(values(OF[id]).filter(v => v !== p[id])); } change({ look: settings({ ...rest, ...Object.fromEntries(ids.map(k => [k, q[k]])) }) }); all();
}
const lock = (id, name) => round(S.locks[id] ? 'lock' : 'unlock', `Lock ${name.toLowerCase()}`, () => { S.locks[id] ? delete S.locks[id] : S.locks[id] = 1; keep(); panel(); }, { ...on(S.locks[id]), 'data-f': 'lock' + id });
const row = (c, val, ctl, plain) => el('div', { class: 'tm-row' }, el('div', { class: 'tm-name' }, el('span', {}, c.name), el('b', { class: 'g-num' }, val ?? ''), ...(plain ? [] : [round('dice', `Shuffle ${c.name.toLowerCase()}`, () => shuffle([c.id]), { 'data-f': 'mix' + c.id }), lock(c.id, c.name)])), ctl);
const steps = (c, v, pick) => { const at = c.list.indexOf(v), to = d => pick(c.list[(at + d + c.list.length) % c.list.length]); return el('div', { class: 'tm-steps' }, round('arrow_left', `Previous ${c.name.toLowerCase()}`, () => to(-1), { 'data-f': 'prev' + c.id }), menu(el, c.name, c.list.map(k => ({ label: label(c.id, k), pic: () => picOf(c.id, k) })), at, i => pick(c.list[i]), { cols: across(c.list.length), key: c.id }), round('arrow_right', `Next ${c.name.toLowerCase()}`, () => to(1), { 'data-f': 'next' + c.id })); };
/* heads and colors: what is chosen on one button, and for a color a few others beside it. The button opens all of them, in place of the tab */
const said = (c, k) => c.id === 'head' ? HEADS_OF[k].name : c.id === 'fire' ? k === 'fire' ? 'Orange' : FIRES[k]?.name || 'Your own' : k === 'none' ? 'None' : label(c.id, k);
const cell = (c, k) => { const v = look()[c.id], a = { title: said(c, k), 'aria-label': `${c.name}: ${said(c, k)}`, 'data-f': c.id + k, ...on(v === k) }, pick = () => { set(c.id, k); panel(); }; return c.id === 'head' ? btn('wm-head', pick, a, face(k), el('span', {}, said(c, k))) : btn('tm-color', pick, { ...a, style: `background:${tint(c.id, k)}` }, ...(k === 'none' ? [icon('cross')] : [])); };
const tray = c => { const v = look()[c.id]; return el('div', { class: 'sh-tray' }, btn('sh-chosen', () => { S.open = c.id; turn.first('open' + c.id); panel(); $('.sh-pick button').focus({ preventScroll: true }); }, { 'aria-label': `${c.name}: ${said(c, v)}`, 'data-f': 'tray' + c.id }, c.id === 'head' ? face(v) : el('i', { class: 'sh-dot', style: `background:${tint(c.id, v)}` }), el('span', {}, said(c, v)), el('b', { class: 'tm-m-arrow' })), ...(c.id === 'head' ? [] : c.list.filter(k => k !== v && k !== 'none').slice(0, 3).map(k => cell(c, k)))); };
/* a slider for a number, and one for the color of the fire */
const fill = i => i.style.setProperty('--at', (i.value - i.min) / (i.max - i.min));
function slider(id, a, show, make) { const i = el('input', { type: 'range', class: 'g-range', 'data-f': id, ...a }); let live = false; i.addEventListener('input', () => { fill(i); i.closest('.tm-row').querySelector('b').textContent = show(+i.value); set(id, make(+i.value), live); live = true; }); fill(i); i.addEventListener('change', () => { live = false; panel(); head(); }); return i; }
const hue = v => { const [r, g, b] = fireRamp(v).five[1].map(x => x / 255), hi = Math.max(r, g, b), d = hi - Math.min(r, g, b) || 1; return Math.round(((hi === r ? (g - b) / d : hi === g ? (b - r) / d + 2 : (r - g) / d + 4) * 60 + 360) % 360); }, dye = h => '#' + [0, 8, 4].map(n => { const k = (n + h / 30) % 12, v = .54 - .4 * Math.max(-1, Math.min(k - 3, 9 - k, 1)); return Math.round(v * 255).toString(16).padStart(2, '0'); }).join('');
function control(id) {
  const c = OF[id], v = look()[id], put = x => { set(id, x); panel(); head(); };
  if (id === 'head') return row(c, '', tray(c));
  if (id === 'fire') return row(c, said(c, v), el('div', { class: 'wm-fires' }, ...c.list.map(k => cell(c, k))));
  if (c.kind === 'flag') return row(c, '', segs(c.name, [[false, 'Off'], [true, 'On']], v, put));
  if (c.kind === 'number') { const L = values(c), show = x => id === 'size' || id === 'wild' ? Math.round(x * 100) + '%' : String(x); return L.length < 5 ? row(c, '', segs(c.name, L.map(k => [k, String(k)]), v, put)) : row(c, show(v), slider(id, { min: c.min, max: c.max, step: c.step, value: v, 'aria-label': c.name }, show, x => x)); }
  if (c.kind === 'color') return row(c, '', tray(c));
  return row(c, '', c.list.length > 4 ? steps(c, v, put) : segs(c.name, c.list.map(k => [k, label(id, k), () => picOf(id, k)]), v, put));
}
const own2 = () => { const v = look().fire; return row({ id: 'fire', name: 'Any color' }, FIRES[v] ? '' : 'Your own', slider('fire', { class: 'g-range wm-hue', min: 0, max: 359, step: 1, value: hue(v), 'aria-label': 'Any color', 'data-f': 'hue' }, () => 'Your own', dye), true); };   // the fire in any color, under the nine
const shut = () => { const id = S.open; S.open = null; panel(); $(`[data-f="tray${id}"]`)?.focus({ preventScroll: true }); };
function panel() {
  keepFocus($('.tm-side'), () => {
    const p = look(), tabs = $('.tm-tabs'); if (S.open && !useful(S.open, p)) S.open = null; const c = S.open && OF[S.open], was = root.classList.contains('is-picking'); root.classList.toggle('is-picking', !!c); if (was !== !!c) bar();
    if (c) {
      tabs.removeAttribute('role'); tabs.replaceChildren(el('div', { class: 'sh-pick' }, round('arrow_left', 'Back', shut), el('b', {}, c.name), el('span', {}, said(c, p[c.id])), round('dice', `Shuffle ${c.name.toLowerCase()}`, () => { turn.first('open' + c.id); shuffle([c.id]); }, { 'data-f': 'mix' + c.id }), lock(c.id, c.name)));
      return turn.deal('open' + c.id, c.id === 'head' ? { cls: 'wm-heads', size: small.matches ? 66 : 80, grid: c.list.map(k => cell(c, k)) } : { cls: 'sh-colors', size: 46, grid: c.list.map(k => cell(c, k)) }, btn('g-btn tm-mix', shut, { 'data-f': 'done' }, icon('checkmark'), 'Done'));
    }
    const ids = TABS[S.tab].filter(id => useful(id, p)); tabs.setAttribute('role', 'tablist'); tabs.replaceChildren(...Object.keys(TABS).map(t => btn('', () => { S.tab = t; S.open = null; turn.first(t); panel(); }, { role: 'tab', 'aria-selected': String(S.tab === t), 'data-f': 'tab' + t }, t)));
    turn.deal(S.tab, [...(small.matches && S.tab === 'Head' ? [el('div', { class: 'tm-row' }, el('div', { class: 'tm-name' }, el('span', {}, 'Name')), el('div', { class: 'sh-two' }, nameBox(), seedBox()))] : []), ...ids.flatMap(id => id === 'fire' ? [control(id), own2()] : [control(id)])], btn('g-btn tm-mix', () => shuffle(ids), { 'data-f': 'mix' }, icon('dice'), el('span', {}, 'Shuffle', el('span', { class: 'sh-long' }, ' ' + S.tab.toLowerCase()))));
  });
}
const nameBox = () => el('input', { class: 'g-input sh-name', 'aria-label': 'Name', title: 'Name', 'data-f': 'name', maxlength: 40, autocomplete: 'off', spellcheck: 'false', value: nameOf(S.item), onkeydown: e => { if (e.key === 'Enter') e.target.blur(); }, onchange: e => { step(); S.item = { ...S.item, name: e.target.value.trim() }; keep(); head(); foot(); } });
/* the seed: the same one makes the same wand again. A finished design has none to type */
const seedBox = () => el('input', { class: 'g-input sh-seed', 'aria-label': 'Seed', title: 'Seed', placeholder: 'Seed', 'data-f': 'seed', value: Object.hasOwn(STYLES, S.item.params.seed) ? '' : S.item.params.seed, maxlength: 24, autocomplete: 'off', spellcheck: 'false', onkeydown: e => { if (e.key === 'Enter') e.target.blur(); }, onchange: e => chance(e.target.value.trim()) });
/* the bar: the name, and into the pack. A pack holds one wand: said here, before and after another one takes its place */
function foot() {
  settle(); const old = held(), same = S.mine && sig(old) === sig(S.item) && nameOf(old) === nameOf(S.item), another = old && !S.mine;
  const main = same ? ['checkmark', 'In my pack', () => PACK.open()] : S.mine ? ['checkmark', 'Save changes', save] : another ? ['arrows_clockwise', 'Replace it', save] : ['backpack', 'Add to my pack', save];
  const note = another ? el('p', { class: 'sh-one' }, el('span', {}, 'A pack holds one flint and steel. Yours has ', el('b', {}, nameOf(old)), '.')) : S.was && same ? el('div', { class: 'sh-one' }, el('span', {}, 'It took the place of ', el('b', {}, nameOf(S.was)), '.'), btn('sh-back', back, { 'data-f': 'back' }, 'Put it back')) : el('i', { class: 'sh-gap' });
  keepFocus(root, () => {
    $('.tm-foot').replaceChildren(btn('g-btn', () => document.querySelector('[data-again-pick]')?.click(), { 'data-f': 'again', 'aria-label': 'Pick another', title: 'Pick another' }, icon('arrow_left'), el('span', { class: 'sh-long' }, 'Pick another')), ...(small.matches ? [] : [nameBox()]), note,
      btn('g-btn', e => more(el, e.currentTarget), { 'data-f': 'more', 'aria-haspopup': 'dialog', 'aria-expanded': 'false' }, icon('plus'), el('span', {}, 'Add more', el('span', { class: 'sh-long' }, ' to your pack'))), btn('g-btn g-btn--ink', main[2], { 'data-f': 'go' }, icon(main[0]), el('span', {}, main[1])));
  }); if (S.edit !== headed) head();
}

/* ---- start ---- */
/* #flint_and_steel: the one in the pack. #embertwig-wand and the like: a link to one exact wand (links.js) */
function hash() { const h = location.hash.slice(1); if (!h) return false; history.replaceState(null, '', location.pathname + location.search); if (h === WAND) return open(); const i = read(h); if (!i) return false; step(); S.item = i; S.mine = S.edit = false; S.was = null; S.open = null; all(); return true; }
bench.replaceChildren(root); if (new URLSearchParams(location.search).get('skin') === '1') S.view = 'player';   // from the skin converter
if (V) { V.look(S.view); dress(); new ResizeObserver(fit).observe(stage); fit(); requestAnimationFrame(loop); new IntersectionObserver(L => { visible = L[L.length - 1].isIntersecting; V.dirty = true; }).observe(stage); }
settle(); if (!hash()) all(); lookFor(); addEventListener('storage', lookFor); addEventListener('pageshow', e => { if (e.persisted) lookFor(); });
addEventListener('hashchange', () => { if (hash()) PACK.close(); }); PACK.change = () => { if (!held()) S.was = null; settle(); foot(); }; pics();
window.PackShackMaker = { S, get V() { return V; }, get idle() { return big.idle && small2.idle; }, get drawn() { return beside.idle; }, chance, shuffle, link: () => link(S.item) };   // for tests
