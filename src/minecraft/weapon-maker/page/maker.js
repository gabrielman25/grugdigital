// The gun, bow and crossbow maker inside Pack Shack. static/pack-shack/shack.js loads it into #bench and keeps the pack (window.PackShack); this file holds what is being made, the big view, its load and the choices.
// The settings, their names, Random and the view are the weapon chat's (gen/, theirs/); the page around them is the shield maker's, so whoever knows one knows the other.
import './ranged.js'; import { clean as settings, options, shown as same, states, useful } from '../gen/index.js'; import { readPng } from '../gen/readpng.js'; import { Viewer } from '../theirs/viewer.js'; import { TABS as THEIRS } from '../theirs/rules.js';
import { FAMILIES, FORMS, ITEMS, SPEC, STYLES, label, title } from './said.js'; import { KEYS, clean, draw, nameOf, put, ready, rolled, sig, suits } from './items.js'; import { link, read } from './links.js'; import { swatch } from './facts.js'; import { AT, LINES } from './sheet.js';
import { menu } from '../../tool-maker/page/menu.js'; import { skin } from '../../tool-maker/page/skin.js'; import { pager, more } from '../../shield-maker/page/screen.js';
import ash from '../theirs/people/ash.png'; import bea from '../theirs/people/bea.png'; import cy from '../theirs/people/cy.png'; import dee from '../theirs/people/dee.png'; import eli from '../theirs/people/eli.png'; import fay from '../theirs/people/fay.png'; import gus from '../theirs/people/gus.png'; import ida from '../theirs/people/ida.png';
const BASE = document.currentScript.src.replace(/[^/]*$/, ''), PACK = window.PackShack, bench = document.querySelector('#bench'), KEY = 'grug.packshack.weapons.v1', OF = Object.fromEntries(SPEC.map(c => [c.id, c])), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FACES = [ash, bea, cy, dee, eli, fay, gus, ida], people = FACES.map(() => null), person = i => people[i] ||= (({ S, px }) => ({ S, px }))(readPng(FACES[i]));
const el = (t, a = {}, ...c) => { const e = document.createElement(t); for (const [k, v] of Object.entries(a)) k === 'class' ? e.className = v : k.startsWith('on') ? e.addEventListener(k.slice(2), v) : v === true ? e.setAttribute(k, '') : v !== false && v !== undefined && v !== null && e.setAttribute(k, v); e.append(...c); return e; };
const svg = s => { const t = document.createElement('template'); t.innerHTML = s; return t.content.firstChild; }, icon = n => svg(window.GRUG.icon(n)), btn = (cls, act, a, ...c) => el('button', { type: 'button', class: cls, onclick: act, ...a }, ...c), on = v => ({ 'aria-pressed': String(!!v) });
const round = (n, name, act, a = {}) => btn('tm-ic', act, { title: name, 'aria-label': name, 'data-f': name, ...a }, icon(n)), wordy = () => Array.from(crypto.getRandomValues(new Uint8Array(5)), v => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[v % 32]).join(''), any = L => L[Math.floor(Math.random() * L.length)];
/* the small picture of a shape or a kind (../sheets.mjs), and the color a choice is shown in */
const bit = (id, v) => { const i = AT[id + ':' + v]; return i === undefined ? icon(v === 'none' || v === false ? 'cross' : 'checkmark') : el('i', { class: 'gw-bit', 'aria-hidden': 'true', style: `background-image:url(${BASE}sheet.webp);background-size:800% ${LINES}00%;background-position:${i % 8 / 7 * 100}% ${(i >> 3) / (LINES - 1) * 100}%` }); };
const tint = (id, v) => 'rgb(' + swatch(id, v).map(Math.round) + ')', TABS = Object.fromEntries(Object.entries(THEIRS).map(([t, L]) => [t, L.filter(id => id !== 'replaces')]));   // what it replaces is in the bar

/* ---- what is being made ----
   S.item: a weapon as My pack keeps it (items.js); its name is '' until somebody types one or it is a finished design. Its look.replaces says whose place it takes: the bow's or the crossbow's.
   S.mine: it is the one in the pack at that place. S.edit: opened from the pack, so Random still changes that one. S.was: { key, item }, the one it took the place of, to put back.
   S.who: which of our eight players holds it, S.skin: false when one of them does although the visitor has a skin. S.at: the step of the load on show while it stands still */
const VIEWS = [['weapon', 'Item', 'sword'], ['player', 'Player', 'person_body'], ['first', 'First person', 'eye'], ['slot', 'Slot', 'grid_fine']], KINDS = [['all', 'All kinds'], ...Object.entries(FAMILIES)];
const S = { item: null, mine: false, edit: false, was: null, family: 'all', locks: {}, tab: 'Shape', open: null, night: false, view: 'weapon', who: 0, skin: true, play: !calm, at: 0 }, past = [];
const look = () => S.item.params.look, density = () => S.item.params.density, at = () => look().replaces, held = k => clean(PACK.items()[k], k), named = () => ({ ...S.item, name: nameOf(S.item) });
/* where a new one goes: where the visitor said, or where its shape belongs, or the other place when only that one is still empty */
const home = (it, want) => { const [a, b] = FORMS[it.params.look.form].suits; return put(it, want && suits(it.params.look, want) ? want : b && held(a) && !held(b) ? b : a); };
/* the catalog leaves { start: a design } here (static/pack-shack/catalog.js), and what it was narrowed down to in the address */
try {
  const o = JSON.parse(localStorage.getItem(KEY)); if (o && typeof o === 'object') {
    const fresh = typeof o.start === 'string' && ready(o.start); S.item = fresh ? home(fresh, { 'for-bow': 'bow', 'for-crossbow': 'crossbow' }[new URLSearchParams(location.search).get('style')]) : clean(o.item); if (fresh && o.density === 16) S.item.params.density = 16; if (!fresh) { S.mine = !!o.mine; S.edit = !!o.edit; for (const k in o.locks || {}) if (OF[k] && k !== 'replaces') S.locks[k] = 1; if (Object.hasOwn(FAMILIES, o.family)) S.family = o.family; }
    S.night = !!o.night; S.skin = o.skin !== false; if (o.who >= 0 && o.who < FACES.length) S.who = o.who | 0; if (VIEWS.some(v => v[0] === o.view)) S.view = o.view;
  }
} catch { }
S.item ||= ready(Object.keys(STYLES)[0]);
const keep = () => { try { const { item, mine, edit, family, locks, night, view, who } = S; localStorage.setItem(KEY, JSON.stringify({ item, mine, edit, density: density(), family, locks, night, view, who, skin: S.skin })); } catch { } };
const step = () => { past.push(JSON.stringify([S.item, S.mine, S.edit])); if (past.length > 80) past.shift(); };
/* new settings. A finished design that becomes another shape is no longer called what it was. A shape that can't take the place it had goes to its own, and is a new one there */
const change = p => { const was = at(), form = look().form; S.item = clean({ ...S.item, params: { ...S.item.params, ...p } }); if (look().form !== form && S.item.name === STYLES[S.item.params.seed]?.name) S.item.name = ''; if (at() !== was) { S.mine = S.edit = false; S.was = null; } };

/* ---- My pack: one for the bow and one for the crossbow, because the game has one of each ---- */
const settle = () => { if (S.mine && !held(at())) S.mine = S.edit = false; }, isSame = () => S.mine && sig(held(at())) === sig(S.item) && nameOf(held(at())) === nameOf(S.item);
function open(k) { const it = held(k); if (!it) return false; step(); S.item = { ...it, name: it.name === title(it.params.look) ? '' : it.name }; S.mine = S.edit = true; S.was = null; S.open = null; all(); return true; }
function save() {
  const k = at(), o = KEYS.find(x => x !== k), old = held(k), other = PACK.items()[o], next = { [k]: named() }; S.was = old && !S.mine ? { key: k, item: PACK.items()[k] } : null; if (S.item.params.arrow && other?.params?.arrow) next[o] = { ...other, params: { ...other.params, arrow: false } };   // one picture for all arrows: the last one to ask gets it
  PACK.put(next, '' /* the bar says it */); S.mine = true; keep(); foot(); pics();
}
function back() { const w = S.was; if (!w) return; S.was = null; PACK.put({ [w.key]: w.item }, ''); S.mine = S.edit = false; keep(); foot(); pics(); }
/* a tap on a place: the one on the bench goes there. When it is safe in the pack already and something else is there, that one comes onto the bench */
function move(k) { if (k === at()) return; if (isSame() && held(k)) return open(k); if (!suits(look(), k)) return; step(); S.item = put(S.item, k); S.mine = S.edit = false; S.was = null; all(); }
const drawing = new Set();   // the small pictures for My pack and the finish page. One that was missed is made the next time
function pics() { for (const k of KEYS) { const it = PACK.items()[k], s = it && sig(it); if (!s || it.pic || drawing.has(s)) continue; drawing.add(s); ask({ pic: it, size: 96 }).then(d => { if (sig(PACK.items()[k]) === s) { PACK.picture(k, paint(el('canvas'), d).toDataURL('image/png')); foot(); } }, () => { }).finally(() => drawing.delete(s)); } }

/* ---- the workers: some for the weapon on show, whose steps are made side by side, and one for the small pictures ---- */
class Crew { constructor(n) { this.n = n; this.hands = []; this.next = []; this.id = 0; }
  hire() { const h = { w: new Worker(BASE + 'worker.js'), job: null }; h.w.onmessage = ({ data }) => { if (h.job && data.n === h.job.n) this.done(h, data.err, data); }; h.w.onerror = e => this.done(h, e.message || 'worker'); this.hands.push(h); return h; }
  done(h, err, d) { const j = h.job; h.job = null; err ? j?.no(new Error(err)) : j?.ok(d); this.pump(); }
  pump() { while (this.next.length) { const h = this.hands.find(h => !h.job) || (this.hands.length < this.n ? this.hire() : null); if (!h) return; const j = h.job = this.next.shift(); j.n = ++this.id; h.w.postMessage({ n: j.n, ...j.m }); } }
  ask(m) { return new Promise((ok, no) => { this.next.push({ m, ok, no }); this.pump(); }); } drop() { this.next.length = 0; } forget(is) { const old = this.next.filter(j => is(j.m)); this.next = this.next.filter(j => !is(j.m)); for (const j of old) j.no(new Error('not needed any more')); } get idle() { return !this.next.length && this.hands.every(h => !h.job); } }
const big = new Crew(Math.max(1, Math.min(4, (navigator.hardwareConcurrency || 2) - 1))), few = new Crew(1), ask = m => few.ask(m), paint = (c, d) => { c.width = d.w; c.height = d.h; c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(d.px.buffer, d.px.byteOffset, d.px.length), d.w, d.h), 0, 0); return c; };
const wearer = () => own && S.skin ? own : person(S.who), steps = () => states(at()), kept = new Map(); let shown = 0, bed = '', later = 0, bright = new Map();
/* the weapon at rest first, then the steps of its load. The last few are kept, so going back and forth costs nothing. live: a slider is being pulled, so only the one at rest is made */
function build(live) {
  keep(); const n = ++shown, now = () => n === shown, item = S.item; canvas.setAttribute('aria-label', nameOf(item)); stage.classList.add('is-busy'); clearTimeout(later); big.drop(); foot(); const calmDown = () => { if (now()) stage.classList.remove('is-busy'); };
  if (!V) { const L = steps(), k = L[Math.min(S.at, L.length - 1)].key; strip(); const b = stage.getBoundingClientRect(); return big.ask({ photo: item, key: k, view: S.view, skin: wearer(), yaw: S.view === 'player' ? flat + 52 : flat, w: Math.round(400 * Math.max(.5, Math.min(2.5, b.width / b.height || 1.2))), h: 400 }).then(d => { if (now()) paint(canvas, d); calmDown(); }, calmDown); }
  const id = sig({ ...item, params: { ...item.params, arrow: false } }), had = kept.get(id) || new Map(), get = key => had.has(key) ? Promise.resolve(had.get(key)) : big.ask({ item, key }).then(({ state }) => { state.lit = state.groups.some(({ data }) => { for (let i = 12; i < data.length; i += 16) if (data[i]) return true; }); had.set(key, state); return state; }); kept.delete(id); kept.set(id, had); while (kept.size > 4) kept.delete(kept.keys().next().value);
  bright = had; const mark = at() + look().form; get('').then(d => {
    if (!now()) return; V.begin(at(), window.Ranged.viewOf(look().form), bed === mark); bed = mark; V.show(d); strip(); lights();
    const rest = () => { if (now()) Promise.all(steps().filter(s => s.key).map(s => get(s.key).then(d => { if (now()) { V.show(d); lights(); } }))).then(calmDown, calmDown); }; if (live) later = setTimeout(rest, 250); else rest();
  }, calmDown);
}

/* the line about lights, only while there are some on show, in the dark (a picture's corner has 16 numbers, the 13th says how much it lights up by itself: theirs/viewer.js) */
const lights = () => { $('.gw-note').hidden = !V || !V.night || S.view === 'slot' || ![...bright.values()].some(d => d.lit); };

/* ---- the page ---- */
const stage = el('div', { class: 'tm-stage' }, el('canvas', { class: 'tm-gl', role: 'img' }), el('div', { class: 'tm-tl' }), el('div', { class: 'tm-tr' }), el('div', { class: 'gw-load' }), el('div', { class: 'tm-low' }), el('p', { class: 'gw-note', hidden: true }, 'Lights glow like this in 1.21.2 and newer'), el('div', { class: 'tm-busy' })), $ = s => root.querySelector(s);
const root = el('div', { class: 'tm sh am gw' }, stage, el('div', { class: 'tm-side g-card' }, el('div', { class: 'tm-head' }), el('div', { class: 'tm-tabs', role: 'tablist' }), el('div', { class: 'tm-body' }), el('div', { class: 'sh-dots' })), el('div', { class: 'tm-foot' }));
const turn = pager(el, $('.tm-body'), $('.sh-dots'), round);   // the choices, page by page
// everything is drawn anew after a change: whoever uses a keyboard stays where they were
function keepFocus(box, act) { const f = box.contains(document.activeElement) ? document.activeElement.dataset.f : null; act(); if (f) box.querySelector(`[data-f="${CSS.escape(f)}"]`)?.focus({ preventScroll: true }); }

/* ---- the big view. Without a graphics card, the worker's own picture. The load plays by itself at the game's speed, and stands still for people who asked for less motion. The camera moves only when somebody drags, pinches or uses the wheel ---- */
const canvas = $('.tm-gl'), hold = new Map(); let V = null, last = 0, visible = true, own = null, moved = 0, two = null, tapped = 0, flat = 0;
try { V = new Viewer(canvas, calm); V.night = S.night; V.play = S.play; V.onstep = i => { const s = $('.gw-load input'); if (s && document.activeElement !== s) { s.value = i; fill(s); } }; } catch { stage.classList.add('is-flat'); }
const fit = () => { if (!V) return; const b = stage.getBoundingClientRect(); if (b.width) V.resize(b.width, b.height, Math.min(3, devicePixelRatio || 1)); }, loop = t => { if (!root.isConnected) return; const dt = Math.min(100, t - last); last = t; if (visible) V.tick(dt, hold.size); requestAnimationFrame(loop); };
const see = v => { V.look(v); if (v === 'slot') V.near(small.matches ? .74 : .92); };   // the whole slot, clear of the buttons
const spread = () => { const [a, b] = [...hold.values()]; return { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; };
canvas.addEventListener('pointerdown', e => { try { canvas.setPointerCapture(e.pointerId); } catch { } hold.set(e.pointerId, { x: e.clientX, y: e.clientY, pan: e.button > 0 || e.shiftKey }); if (hold.size === 1) moved = 0; two = hold.size === 2 ? spread() : null; });
canvas.addEventListener('pointermove', e => { const p = hold.get(e.pointerId); if (!p) return; const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; moved += Math.abs(dx) + Math.abs(dy); if (!V) { flat += dx * .5; if (big.idle) build(); return; } if (hold.size === 2) { const s = spread(); if (two) { V.near(s.d / two.d); V.slide(s.x - two.x, s.y - two.y); } two = s; } else if (hold.size === 1) p.pan ? V.slide(dx, dy) : V.drag(dx, dy); });
for (const t of ['pointerup', 'pointercancel']) canvas.addEventListener(t, e => { const had = hold.delete(e.pointerId); two = null; if (!V || !had || e.type !== 'pointerup' || moved > 6 || hold.size) return; const now = performance.now(), twice = now - tapped < 320; if (twice) { V.home(); see(S.view); } tapped = twice ? 0 : now; });
if (V) { canvas.addEventListener('wheel', e => { if (S.view === 'first') return; e.preventDefault(); V.near(Math.exp(-e.deltaY * (e.deltaMode ? .05 : .0014))); }, { passive: false }); canvas.addEventListener('contextmenu', e => e.preventDefault()); }
// who holds it: the visitor's own skin from the converter, or one of ours
const dress = () => { const w = wearer(); if (V) V.dress(w, !!w.slim); else if (S.view === 'player') build(); }, lookFor = () => skin(BASE + 'player.png').then(k => { if (!k) return; own = k.mine ? { S: k.size, px: new Uint8Array(k.px), slim: k.slim } : null; dress(); bar(); }, () => { });
function other() { const L = [...(own ? ['own'] : []), ...FACES.keys()], n = L[(L.indexOf(own && S.skin ? 'own' : S.who) + 1) % L.length]; S.skin = n === 'own'; if (n !== 'own') S.who = n; keep(); dress(); bar(); }
/* the load: plays by itself, or stops at any step */
function strip() {
  const L = steps(), box = $('.gw-load'), i = el('input', { type: 'range', class: 'g-range', 'aria-label': 'How far it is loaded', 'data-f': 'load', min: 0, max: L.length - 1, step: 1, value: Math.min(S.at, L.length - 1) }); S.at = +i.value; if (V && S.play) V.still = null; else if (V) V.still = S.at;
  i.addEventListener('input', () => { S.at = +i.value; fill(i); if (!V) return build(); V.still = S.at; V.dirty = true; if (S.play) { S.play = V.play = false; keepFocus(box, () => box.firstChild.replaceWith(player())); } });
  const player = () => round(S.play ? 'pause' : 'play', S.play ? 'Stop the load' : 'Play the load', () => { S.play = V.play = !S.play; V.clock = 0; V.shown = null; V.dirty = true; strip(); }, { 'data-f': 'play' }); keepFocus(box, () => box.replaceChildren(...(V ? [player()] : []), i)); fill(i);
}
function bar() {
  keepFocus(stage, () => {
    $('.tm-tl').replaceChildren(el('div', { class: 'tm-pill sh-px', role: 'group', 'aria-label': 'Pixels' }, ...[8, 16].map(d => btn('', () => { if (density() === d) return; step(); change({ density: d }); head(); bar(); build(); }, { ...on(density() === d), 'data-f': 'x' + d }, 'x' + d))));
    const v = S.view, turns = v === 'weapon' || v === 'player'; stage.dataset.look = v;
    $('.tm-tr').replaceChildren(...(v === 'player' ? [round('people', 'Someone else', other)] : []), ...(V ? [...(turns ? [round('rotate', 'Spin', () => { V.spin = !V.spin; bar(); }, on(V.spin))] : []), ...(v === 'first' ? [] : [round('expand', 'Reset view', () => { V.home(); see(S.view); })]), ...(v === 'slot' ? [] : [round('moon', 'In the dark', () => { V.night = S.night = !V.night; V.dirty = true; keep(); bar(); }, { ...on(V.night), 'data-f': 'night' })])] : []));
    $('.tm-low').replaceChildren(...(v === 'player' && !own ? [el('a', { class: 'tm-fx tm-own', href: '/skins/', 'data-f': 'own' }, icon('shirt'), el('span', {}, 'Use my skin'))] : []),
      el('div', { class: 'tm-pill tm-views', role: 'group', 'aria-label': 'View' }, ...VIEWS.map(([m, name, i]) => btn('', () => { S.view = m; if (V) see(m); keep(); bar(); if (!V) build(); }, { ...on(v === m), 'data-f': 'view' + m, 'aria-label': name }, icon(i), el('span', {}, name)))));
    lights(); if (V) V.dirty = true;
  });
}

/* ---- the choices ---- */
const all = () => { head(); panel(); bar(); build(); }, segs = (name, list, v, pick) => el('div', { class: 'tm-seg', role: 'group', 'aria-label': name }, ...list.map(([k, n]) => btn('', () => pick(k), { ...on(v === k), 'data-f': name + k }, n))), kindred = k => S.family === 'all' || FORMS[k].family === S.family, SHAPES = Object.keys(FORMS);
// a whole new one. What is locked stays, and so does the kind. It keeps the place of the one before, unless that one is safe in the pack: then it goes where there is room
function chance(seed) {
  step(); const s = seed || wordy(), p = look(), h = Object.fromEntries(Object.keys(S.locks).map(id => [id, p[id]])), k = at(), d = density(), next = isSame() && !S.edit, can = h.form ? suits(p, k) : SHAPES.some(f => kindred(f) && FORMS[f].suits.includes(k)), hold = { ...(h.form || S.family === 'all' ? {} : { family: S.family }), ...h, ...(can && !next ? { replaces: k } : {}) };
  if (!S.edit) S.mine = false; S.was = null; let it = rolled(s, hold); if (!seed && !h.form) for (let i = 0; i < 9 && it.params.look.form === p.form; i++) it = rolled(wordy(), hold); if (next) it = home(it); it.params.density = d; if (it.params.look.replaces !== k) S.mine = S.edit = false; S.item = it; all();
}
function undo() { const p = past.pop(); if (!p) return; [S.item, S.mine, S.edit] = JSON.parse(p); S.was = null; settle(); all(); }
const small = matchMedia('(max-width:860px)');   // a phone: there the name and the seed are the first choice of the first tab. The same width is in the shield maker's screen.css
small.addEventListener('change', () => all());
let headed = false;
function head() {
  headed = S.edit; keepFocus($('.tm-side'), () => { const b = round('arrow_uturn_up_left', 'Undo', undo, { class: 'g-btn g-btn--icon' }); b.disabled = !past.length;
    $('.tm-head').replaceChildren(b, el('div', { class: 'am-kind' }, menu(el, 'Kind', KINDS.map(k => ({ label: k[1], pic: () => k[0] === 'all' ? icon('grid_fine') : bit('family', k[0]) })), KINDS.findIndex(k => k[0] === S.family), i => { S.family = KINDS[i][0]; keep(); head(); panel(); }, { key: 'kinds', cols: innerHeight < 560 ? 2 : 1 })), btn('g-btn g-btn--primary tm-random', () => chance(), { 'data-f': 'random' }, icon('dice'), 'Random'), ...(small.matches ? [] : [seedBox()])); });
}
const set = (id, v, live) => { if (!live) step(); change({ look: settings({ ...look(), [id]: v }) }); build(live); };
/* the values worth offering: those that look alike on this shape are one (options and shown in gen/spec.js) */
const values = c => c.id === 'form' ? c.list.filter(kindred) : options(c.id, look().form), value = id => same(id, look().form, look()[id]);
/* new values for some settings, the rest stay. What Random would pick beside the rest, and at last any value at all */
function shuffle(ids) {
  ids = ids.filter(id => !S.locks[id] || ids.length === 1); if (!ids.length) return; step(); const p = look(), was = JSON.stringify(ids.map(value));
  if (ids.includes('form')) { const L = values(OF.form).filter(f => f !== p.form); if (L.length) { const form = any(L), r = draw(wordy(), { form }), q = { ...p, form }; for (const id of FORMS[form].uses) if (!S.locks[id]) q[id] = r[id]; q.shot = r.shot; change({ look: settings(q) }); } return all(); }
  const rest = Object.fromEntries(Object.entries(p).filter(([k]) => !ids.includes(k))); let q = null; for (let i = 0; i < 24 && !q; i++) { const r = draw(wordy(), rest); if (JSON.stringify(ids.map(k => same(k, r.form, r[k]))) !== was && (ids.length > 1 || r[ids[0]] !== 'none')) q = r; }
  if (!q) { q = { ...p }; for (const id of ids) q[id] = any(values(OF[id]).filter(v => v !== value(id))); } change({ look: settings({ ...rest, ...Object.fromEntries(ids.map(k => [k, q[k]])) }) }); all();
}
const lock = (id, name) => round(S.locks[id] ? 'lock' : 'unlock', `Lock ${name.toLowerCase()}`, () => { S.locks[id] ? delete S.locks[id] : S.locks[id] = 1; keep(); panel(); }, { ...on(S.locks[id]), 'data-f': 'lock' + id });
const row = (c, val, ctl, plain) => el('div', { class: 'tm-row' }, el('div', { class: 'tm-name' }, el('span', {}, c.name), el('b', { class: 'g-num' }, val ?? ''), ...(plain ? [] : [round('dice', `Shuffle ${c.name.toLowerCase()}`, () => shuffle([c.id]), { 'data-f': 'mix' + c.id }), lock(c.id, c.name)])), ctl);
/* the shape and the colors: what is chosen on one button, and for a color a few others beside it. The button opens all of them, in place of the tab */
const cell = (c, k) => { const v = look()[c.id], name = label(c.id, k), a = { title: name, 'aria-label': `${c.name}: ${name}`, 'data-f': c.id + k, ...on(v === k) }, pick = () => { set(c.id, k); panel(); }; return c.id === 'form' ? btn('gw-pick', pick, a, bit('form', k), el('span', {}, name)) : btn('tm-color', pick, { ...a, style: `background:${tint(c.id, k)}` }); };
const tray = c => { const v = look()[c.id]; return el('div', { class: 'sh-tray' }, btn('sh-chosen', () => { S.open = c.id; turn.first('open' + c.id); panel(); $('.sh-pick button').focus({ preventScroll: true }); }, { 'aria-label': `${c.name}: ${label(c.id, v)}`, 'data-f': 'tray' + c.id }, c.id === 'form' ? bit('form', v) : el('i', { class: 'sh-dot', style: `background:${tint(c.id, v)}` }), el('span', {}, label(c.id, v)), el('b', { class: 'tm-m-arrow' })), ...(c.id === 'form' ? [] : c.list.filter(k => k !== v).slice(0, 3).map(k => cell(c, k)))); };
/* a few choices side by side, each with its picture */
const tiles = (c, list, v, pick) => el('div', { class: 'gw-tiles', role: 'group', 'aria-label': c.name }, ...list.map(([k, name, pic]) => btn('', () => pick(k), { ...on(v === k), 'data-f': c.id + k, title: name }, pic(), el('span', {}, name))));
/* each choice of a part on this very shape in its colors, made once for both of them in the worker: on the shape's first finished design, so the pictures stay while other settings change */
const strips = new Map(), part = (id, list, i) => () => {
  const p = look(), base = Object.keys(STYLES).find(s => STYLES[s].params.form === p.form), item = { ...S.item, params: { seed: base, density: 8, arrow: false, look: settings({ ...STYLES[base].params, ...Object.fromEntries(SPEC.filter(c => c.kind === 'color').map(c => [c.id, p[c.id]])), form: p.form, replaces: p.replaces }) } }, on = sig(item), key = on + id, c = el('canvas', { width: 1, height: 1, class: 'gw-part', 'aria-hidden': 'true' });
  let s = strips.get(key); if (!s) { few.forget(m => m.bits && sig(m.bits) !== on); s = ask({ bits: item, id, list }); strips.set(key, s); s.catch(() => strips.delete(key)); while (strips.size > 80) strips.delete(strips.keys().next().value); }
  s.then(d => { const n = d.w * d.h * 4; paint(c, { w: d.w, h: d.h, px: d.px.subarray(i * n, i * n + n) }); }, () => { }); return c;
};
/* what flies, as the game will show it in the air */
const shots = new Map(); function flies(v) { const p = { ...look(), shot: v }, key = JSON.stringify([v, p.paint, p.body, p.gem, density()]), c = el('canvas', { width: 1, height: 1, class: 'gw-shot', 'aria-hidden': 'true' }), d = shots.get(key); if (v === 'none') return icon('cross'); if (d) paint(c, d); else ask({ shot: { ...S.item, params: { ...S.item.params, look: p } } }).then(d => { shots.set(key, d); paint(c, d); }, () => { }); return c; }
const fill = i => i.style.setProperty('--at', (i.value - i.min) / ((i.max - i.min) || 1));
function slider(c, v) { const i = el('input', { type: 'range', class: 'g-range', 'data-f': c.id, min: c.min, max: c.max, step: c.step, value: v, 'aria-label': c.name }); let live = false; i.addEventListener('input', () => { fill(i); i.closest('.tm-row').querySelector('b').textContent = i.value; set(c.id, +i.value, live); live = true; }); fill(i); i.addEventListener('change', () => { live = false; panel(); head(); build(); }); return i; }
function control(id) {
  const put2 = x => { set(id, x); panel(); head(); };
  if (id === 'arrow') { const c = { id, name: 'Arrows in flight' }; return look().shot === 'none' ? '' : row(c, 'skeletons\u2019 too', tiles(c, [[false, 'The game\u2019s', () => icon('arrow_right')], [true, 'Like this one', () => flies(look().shot)]], S.item.params.arrow, v => { step(); change({ arrow: v }); panel(); head(); build(); }), true); }
  const c = OF[id], v = value(id), L = values(c); if (id === 'form' || c.kind === 'color') return row(c, '', tray(c));
  if (id === 'shot') return row(c, '', el('div', { class: 'tm-steps gw-shots' }, menu(el, c.name, c.list.map(k => ({ label: label(id, k), pic: () => flies(k) })), c.list.indexOf(v), i => put2(c.list[i]), { key: id })));
  if (c.kind === 'flag') return row(c, '', tiles(c, [[false, 'Off', part(id, L, 0)], [true, 'On', part(id, L, 1)]], v, put2));
  if (c.kind === 'number') { return L.length < 6 ? row(c, '', segs(c.name, L.map(k => [k, String(k)]), v, put2)) : row(c, String(v), slider(c, v)); }
  return row(c, '', tiles(c, L.map((k, i) => [k, label(id, k), part(id, L, i)]), v, put2));
}
const shut = () => { const id = S.open; S.open = null; panel(); $(`[data-f="tray${id}"]`)?.focus({ preventScroll: true }); }, has = t => TABS[t].filter(id => id === 'arrow' || useful(id, look()));
function panel() {
  keepFocus($('.tm-side'), () => {
    const p = look(), tabs = $('.tm-tabs'), T = Object.keys(TABS).filter(t => has(t).length); if (S.open && !useful(S.open, p)) S.open = null; if (!T.includes(S.tab)) S.tab = T[0]; const c = S.open && OF[S.open], was = root.classList.contains('is-picking'); root.classList.toggle('is-picking', !!c); if (was !== !!c) bar();
    if (c) {
      tabs.removeAttribute('role'); tabs.replaceChildren(el('div', { class: 'sh-pick' }, round('arrow_left', 'Back', shut), el('b', {}, c.name), el('span', {}, label(c.id, p[c.id])), round('dice', `Shuffle ${c.name.toLowerCase()}`, () => { turn.first('open' + c.id); shuffle([c.id]); }, { 'data-f': 'mix' + c.id }), lock(c.id, c.name)));
      return turn.deal('open' + c.id, c.id === 'form' ? { cls: 'gw-shapes', size: small.matches ? 72 : 84, grid: c.list.filter(k => kindred(k) || k === p.form).map(k => cell(c, k)) } : { cls: 'sh-colors', size: 46, grid: c.list.map(k => cell(c, k)) }, btn('g-btn tm-mix', shut, { 'data-f': 'done' }, icon('checkmark'), 'Done'));
    }
    const ids = has(S.tab); tabs.setAttribute('role', 'tablist'); tabs.replaceChildren(...T.map(t => btn('', () => { S.tab = t; S.open = null; turn.first(t); panel(); }, { role: 'tab', 'aria-selected': String(S.tab === t), 'data-f': 'tab' + t }, t)));
    turn.deal(S.tab, [...(small.matches && S.tab === 'Shape' ? [el('div', { class: 'tm-row' }, el('div', { class: 'tm-name' }, el('span', {}, 'Name')), el('div', { class: 'sh-two' }, nameBox(), seedBox()))] : []), ...ids.map(control).filter(Boolean)], btn('g-btn tm-mix', () => shuffle(S.tab === 'Shape' && ids.length > 1 ? ids.slice(1) : ids.filter(id => id !== 'arrow')), { 'data-f': 'mix' }, icon('dice'), el('span', {}, 'Shuffle', el('span', { class: 'sh-long' }, ' ' + S.tab.toLowerCase()))));
  });
}
const nameBox = () => el('input', { class: 'g-input sh-name', 'aria-label': 'Name', title: 'Name', 'data-f': 'name', maxlength: 40, autocomplete: 'off', spellcheck: 'false', value: nameOf(S.item), onkeydown: e => { if (e.key === 'Enter') e.target.blur(); }, onchange: e => { step(); S.item = { ...S.item, name: e.target.value.trim() }; keep(); head(); foot(); } });
/* the seed: the same one makes the same weapon again. A finished design has none to type */
const seedBox = () => el('input', { class: 'g-input sh-seed', 'aria-label': 'Seed', title: 'Seed', placeholder: 'Seed', 'data-f': 'seed', value: Object.hasOwn(STYLES, S.item.params.seed) ? '' : S.item.params.seed, maxlength: 24, autocomplete: 'off', spellcheck: 'false', onkeydown: e => { if (e.key === 'Enter') e.target.blur(); }, onchange: e => chance(e.target.value.trim()) });
/* the two places, always in the bar: what the pack has for the bow and for the crossbow, and which of the two this one takes */
function spot(k) {
  const it = held(k), here = at() === k, can = suits(look(), k), pic = PACK.items()[k]?.pic, undoing = S.was && S.was.key === k && isSame();
  return el('div', { class: 'gw-spot' + (here ? ' is-here' : '') }, btn('gw-to', () => move(k), { ...on(here), disabled: !can && !(it && isSame()), 'data-f': 'spot' + k, title: it && (can || isSame()) ? nameOf(it) : can ? `Replace the ${k}` : `Bows can\u2019t replace the ${k}`, 'aria-label': `Replaces the ${k}. ${it ? 'In your pack: ' + nameOf(it) : 'Nothing in your pack yet'}` },
    /^data:image\/png;base64,/.test(pic || '') ? el('img', { src: pic, alt: '', width: 96, height: 96 }) : icon(it ? 'checkmark' : 'plus'), el('span', {}, el('small', {}, 'Replaces ', el('i', {}, 'the '), k), el('b', {}, it ? nameOf(it) : can ? 'Empty' : 'Not for bows'))), ...(undoing ? [round('arrow_uturn_up_left', `Put ${nameOf(S.was.item)} back`, back, { 'data-f': 'back' })] : []));
}
/* the bar: the name, the two places, and into the pack */
function foot() {
  settle(); const same = isSame(), another = held(at()) && !S.mine, main = same ? ['checkmark', 'In my pack', () => PACK.open()] : S.mine ? ['checkmark', 'Save changes', save] : another ? ['arrows_clockwise', 'Replace it', save] : ['backpack', 'Add to my pack', save];
  keepFocus(root, () => {
    $('.tm-foot').replaceChildren(btn('g-btn', () => document.querySelector('[data-again-pick]')?.click(), { 'data-f': 'again', 'aria-label': 'Pick another', title: 'Pick another' }, icon('arrow_left'), el('span', { class: 'sh-long' }, 'Pick another')), ...(small.matches ? [] : [nameBox()]), el('div', { class: 'gw-spots', role: 'group', 'aria-label': 'What it replaces' }, ...KEYS.map(spot)),
      btn('g-btn', e => more(el, e.currentTarget), { 'data-f': 'more', 'aria-haspopup': 'dialog', 'aria-expanded': 'false' }, icon('plus'), el('span', {}, 'Add more')), btn('g-btn g-btn--ink', main[2], { 'data-f': 'go' }, icon(main[0]), el('span', {}, main[1])));
  }); if (S.edit !== headed) head();
}

/* ---- start ---- */
/* #bow and #crossbow: the ones in the pack. #corsair-weapon and the like: a link to one exact weapon (links.js) */
function hash() { const h = location.hash.slice(1); if (!h) return false; history.replaceState(null, '', location.pathname + location.search); if (KEYS.includes(h)) return open(h); const i = read(h); if (!i) return false; step(); S.item = home(i.item, i.key); S.mine = S.edit = false; S.was = null; S.open = null; all(); return true; }
bench.replaceChildren(root); if (new URLSearchParams(location.search).get('skin') === '1') S.view = 'player';   // from the skin converter
if (V) { see(S.view); dress(); new ResizeObserver(fit).observe(stage); fit(); requestAnimationFrame(loop); new IntersectionObserver(L => { visible = L[L.length - 1].isIntersecting; V.dirty = true; }).observe(stage); }
settle(); if (!hash()) all(); lookFor(); addEventListener('storage', lookFor); addEventListener('pageshow', e => { if (e.persisted) lookFor(); });
addEventListener('hashchange', () => { if (hash()) PACK.close(); }); PACK.change = () => { if (S.was && !held(S.was.key)) S.was = null; settle(); foot(); }; pics();
window.PackShackMaker = { S, get V() { return V; }, get idle() { return big.idle && few.idle; }, chance, shuffle, move, link: () => link(S.item) };   // for tests
