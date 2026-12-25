// The headpiece maker inside Pack Shack. static/pack-shack/shack.js loads it into #bench and keeps the pack (window.PackShack); this file holds what is being made, the big view and the choices.
// The settings, their names, Random and the drawing are the headpiece chat's (gen/), and so is how the choices work; the page around them is the shield maker's, so whoever knows one knows the other.
import { SPEC, STYLES, FORMS, FAMILIES, clean as settings } from './spec.js'; import { OURS, COLORS, PLACES, BLANK, trace } from '../gen/marks.js'; import { ICONS } from '../gen/emblems.js'; import { readPng } from '../gen/readpng.js';
import { Viewer } from './viewer.js'; import { TABS, has, onTab, shows, tabs as tabsOf } from './rules.js'; import { KEY as HEAD, clean, sig, ready, rolled, draw, nameOf, reshape } from './items.js'; import { read, link } from './links.js'; import { say, title, words } from './names.js'; import { swatch } from './facts.js';
import { across, looks } from '../../armor-maker/page/looks.js'; import { menu } from '../../tool-maker/page/menu.js'; import { skin } from '../../tool-maker/page/skin.js'; import { pager, more } from '../../shield-maker/page/screen.js'; import { drawing as pad } from '../../shield-maker/page/draw.js';
import ash from '../people/ash.png'; import bea from '../people/bea.png'; import cy from '../people/cy.png'; import dee from '../people/dee.png'; import eli from '../people/eli.png'; import fay from '../people/fay.png'; import gus from '../people/gus.png'; import ida from '../people/ida.png';
const BASE = document.currentScript.src.replace(/[^/]*$/, ''), PACK = window.PackShack, bench = document.querySelector('#bench'), KEY = 'grug.packshack.headpieces.v1', OF = Object.fromEntries(SPEC.map(c => [c.id, c])), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FACES = [ash, bea, cy, dee, eli, fay, gus, ida], people = FACES.map(() => null), person = i => people[i] ||= (({ S, px }) => ({ S, px }))(readPng(FACES[i]));
const el = (t, a = {}, ...c) => { const e = document.createElement(t); for (const [k, v] of Object.entries(a)) k === 'class' ? e.className = v : k.startsWith('on') ? e.addEventListener(k.slice(2), v) : v === true ? e.setAttribute(k, '') : v !== false && v !== undefined && v !== null && e.setAttribute(k, v); e.append(...c); return e; };
const svg = s => { const t = document.createElement('template'); t.innerHTML = s; return t.content.firstChild; }, icon = n => svg(window.GRUG.icon(n)), btn = (cls, act, a, ...c) => el('button', { type: 'button', class: cls, onclick: act, ...a }, ...c), on = v => ({ 'aria-pressed': String(!!v) });
const round = (n, name, act, a = {}) => btn('tm-ic', act, { title: name, 'aria-label': name, 'data-f': name, ...a }, icon(n)), wordy = () => Array.from(crypto.getRandomValues(new Uint8Array(5)), v => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[v % 32]).join(''), any = L => L[Math.floor(Math.random() * L.length)];
/* the color a choice is shown in, and the picture of an emblem or a shape */
const css = c => 'rgb(' + c.map(Math.round) + ')', tint = (id, v) => v === 'none' ? 'var(--g-surface-3)' : id === 'emblemColor' ? COLORS[v] : css(swatch(id, v)), art = new Map(), bit = (v, i) => parseInt(v[i >> 2], 16) >> 3 - i % 4 & 1;
const squares = h => Array.from({ length: 256 }, (_, i) => bit(h, i) ? `M${i % 16} ${i >> 4}h1.02v1.02h-1.02Z` : '').join(''), sign = (d, e) => `<svg class="g-icon" viewBox="0 0 16 16" aria-hidden="true"><path ${e ? 'fill-rule="evenodd" ' : ''}d="${d}"/></svg>`;
const emblem = id => { if (id === 'none') return icon('cross'); if (id === 'own') return icon('pencil'); let s = art.get(id); if (!s) { const I = ICONS[id]; art.set(id, s = I ? sign(I.p.map(L => { let d = ''; for (let i = 0; i < L.length; i += 2) d += (i ? 'L' : 'M') + L[i] + ' ' + L[i + 1]; return d + 'Z'; }).join(''), I.e) : sign(squares(OURS[id].bits))); } return svg(s); };
/* one picture with all the shapes on it, eight in a row (shapes.mjs) */
const SHAPES = Object.keys(FORMS), LINES = Math.ceil(SHAPES.length / 8), shape = f => { const i = SHAPES.indexOf(f); return el('i', { class: 'hm-shape', 'aria-hidden': 'true', style: `background-image:url(${BASE}shapes.webp);background-size:800% ${LINES}00%;background-position:${i % 8 / 7 * 100}% ${(i >> 3) / (LINES - 1) * 100}%` }); };

/* ---- what is being made ----
   S.item: a headpiece as My pack keeps it (items.js); its name is '' until somebody types one or it is a finished design. S.mine: it is the one in the pack.
   S.edit: opened from the pack, so Random still changes that one. S.was: the one it took the place of, to put back. S.who: which of our eight players wears it, S.skin: false when one of them does although the visitor has a skin
   S.drawn: the last drawing of one's own, so that Random never loses it */
const VIEWS = [['player', 'Player', 'person_body'], ['slot', 'Slot', 'grid_fine']], KINDS = [['all', 'All kinds'], ...Object.entries(FAMILIES)];
const S = { item: null, mine: false, edit: false, was: null, family: 'all', locks: {}, tab: 'Shape', open: null, night: false, view: 'player', who: 0, skin: true, drawn: BLANK, mirror: true }, past = [];
/* the catalog leaves { start: a design } here (static/pack-shack/catalog.js) */
try {
  const o = JSON.parse(localStorage.getItem(KEY)); if (o && typeof o === 'object') {
    const fresh = typeof o.start === 'string' && ready(o.start); S.item = fresh || clean(o.item); if (fresh && o.density === 16) S.item.params.density = 16; if (!fresh) { S.mine = !!o.mine; S.edit = !!o.edit; for (const k in o.locks || {}) if (OF[k]) S.locks[k] = 1; if (Object.hasOwn(FAMILIES, o.family)) S.family = o.family; }
    S.night = !!o.night; S.skin = o.skin !== false; if (o.who >= 0 && o.who < FACES.length) S.who = o.who | 0; if (VIEWS.some(v => v[0] === o.view)) S.view = o.view; if (/^[0-9a-f]{64}$/.test(o.drawn)) S.drawn = o.drawn;
  }
} catch { }
S.item ||= ready(Object.keys(STYLES)[0]);
const look = () => S.item.params.look, density = () => S.item.params.density, named = () => ({ ...S.item, name: nameOf(S.item) });
const keep = () => { try { const { item, mine, edit, family, locks, night, view, who, drawn } = S; localStorage.setItem(KEY, JSON.stringify({ item, mine, edit, density: density(), family, locks, night, view, who, drawn, skin: S.skin })); } catch { } };
const step = () => { past.push(JSON.stringify([S.item, S.mine, S.edit])); if (past.length > 80) past.shift(); }, change = p => { if (p.look && p.look.emblem === 'own' && p.look.drawing !== BLANK) S.drawn = p.look.drawing; S.item = { ...S.item, params: { ...S.item.params, ...p } }; };

/* ---- My pack: one headpiece, because the game has one carved pumpkin. It takes the helmet's place on the head, so with a painted helmet in the same pack a player wears one or the other ---- */
const held = () => clean(PACK.items()[HEAD]), settle = () => { if (!held()) S.mine = S.edit = false; }, helmet = () => { try { const h = Object.entries(JSON.parse(localStorage.getItem('grug.packshack.v1')).items).find(([k]) => /^armor\/[a-z]+_helmet$/.test(k))?.[1]; return h && { name: typeof h.name === 'string' ? h.name.slice(0, 40) : '' }; } catch { return null; } };   // PACK.items() has only what this maker made, so this looks at the whole pack
function open() { const it = held(); if (!it) return false; step(); S.item = { ...it, name: it.name === title(it.params.look) ? '' : it.name }; S.mine = S.edit = true; S.was = null; S.open = null; all(); return true; }
function save() { const old = held(); S.was = old && !S.mine ? PACK.items()[HEAD] : null; PACK.put({ [HEAD]: named() }, '' /* the bar says it */); S.mine = true; keep(); foot(); pics(); }
function back() { const old = S.was; if (!old) return; S.was = null; PACK.put({ [HEAD]: old }, ''); S.mine = S.edit = false; keep(); foot(); pics(); }
const drawing = new Set();   // the small picture for My pack and the finish page. One that was missed is made the next time
function pics() { const it = PACK.items()[HEAD], s = it && sig(it); if (!s || it.pic || drawing.has(s)) return; drawing.add(s); ask({ pic: it, size: 96 }).then(d => { if (sig(PACK.items()[HEAD]) === s) PACK.picture(HEAD, paint(el('canvas'), d).toDataURL('image/png')); }, () => { }).finally(() => drawing.delete(s)); }

/* ---- two workers: one for the headpiece on show, always the newest, and one for the small pictures ---- */
class Hand { constructor() { this.w = new Worker(BASE + 'worker.js'); this.job = null; this.next = []; this.n = 0; this.w.onmessage = ({ data }) => { if (this.job && data.n === this.job.n) this.done(data.err, data); }; this.w.onerror = e => this.done(e.message || 'worker'); }
  done(err, d) { const j = this.job; this.job = null; err ? j?.no(new Error(err)) : j?.ok(d); this.pump(); } pump() { if (this.job || !this.next.length) return; const j = this.job = this.next.shift(); j.n = ++this.n; this.w.postMessage({ n: j.n, ...j.m }); } ask(m, only) { return new Promise((ok, no) => { if (only) this.next.length = 0; this.next.push({ m, ok, no }); this.pump(); }); } get idle() { return !this.job && !this.next.length; } }
const big = new Hand(), small2 = new Hand(), ask = m => small2.ask(m), paint = (c, d) => { c.width = d.w; c.height = d.h; c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(d.px.buffer, d.px.byteOffset, d.px.length), d.w, d.h), 0, 0); return c; };
/* the picture beside a choice: this very headpiece with that one choice in it. And a finished one for each kind */
const beside = looks(el, paint, BASE + 'worker.js', 90), picsOf = (c, L) => { const { seed, look } = S.item.params, m = { options: { t: 'headpiece', params: { seed, look: { ...look, [c.id]: L[0] } } }, id: c.id, list: L }; return k => beside.still(look.form + c.id + k, m, d => d.list.find(o => o.v === k)); };
const LIKE = { helm: 'hornedjarl', soldier: 'desertpatrol', marine: 'grimmarine', beast: 'emeralddragon', hat: 'king', mask: 'oni', machine: 'tinbot', fun: 'berrycake' }, kindPic = k => { if (k === 'all') return icon('grid_fine'); const o = ready(LIKE[k]); return beside.still('kind ' + k, { options: o, id: 'form', list: [o.params.look.form] }, d => d.list[0]); };
const wearer = () => own && S.skin ? own : person(S.who); let shown = 0, slow = 0;
/* a large one at x16 takes a moment: its shape and colors come first, the shadows follow */
function build() {
  keep(); canvas.setAttribute('aria-label', nameOf(S.item)); stage.classList.add('is-busy'); const n = ++shown, ok = d => { if (n !== shown) return; if (V) V.show(d.headpiece); else paint(canvas, d); }, t = performance.now(), m = V ? { item: S.item } : { photo: S.item, view: S.view, skin: wearer(), yaw: flat, w: 480, h: 480 };
  if (V && (slow > 600 || density() === 16)) big.ask({ ...m, rough: true }, true).then(ok, () => { }); big.ask(m, !(V && (slow > 600 || density() === 16))).then(d => { slow = performance.now() - t; ok(d); if (n === shown) stage.classList.remove('is-busy'); }, () => { if (n === shown) stage.classList.remove('is-busy'); }); foot(); }

/* ---- the page ---- */
const stage = el('div', { class: 'tm-stage' }, el('canvas', { class: 'tm-gl', role: 'img' }), el('div', { class: 'tm-tl' }), el('div', { class: 'tm-tr' }), el('div', { class: 'tm-low' }), el('div', { class: 'tm-busy' })), $ = s => root.querySelector(s);
const root = el('div', { class: 'tm sh am hm am-pics' }, stage, el('div', { class: 'tm-side g-card' }, el('div', { class: 'tm-head' }), el('div', { class: 'tm-tabs', role: 'tablist' }), el('div', { class: 'tm-body' }), el('div', { class: 'sh-dots' })), el('div', { class: 'tm-foot' }));
const turn = pager(el, $('.tm-body'), $('.sh-dots'), round);   // the choices, page by page
// everything is drawn anew after a change: whoever uses a keyboard stays where they were
function keepFocus(box, act) { const f = box.contains(document.activeElement) ? document.activeElement.dataset.f : null; act(); if (f) box.querySelector(`[data-f="${CSS.escape(f)}"]`)?.focus({ preventScroll: true }); }

/* ---- the big view. Without a graphics card, the worker's own picture. The player breathes a little, and stands still for people who asked for less motion. The camera moves only when somebody drags, pinches or uses the wheel ---- */
const canvas = $('.tm-gl'), hold = new Map(); let V = null, last = 0, visible = true, own = null, moved = 0, two = null, tapped = 0, flat = -28;
try { V = new Viewer(canvas, calm); V.night = S.night; } catch { stage.classList.add('is-flat'); S.view = 'player'; }
const fit = () => { if (!V) return; const b = stage.getBoundingClientRect(); if (b.width) V.resize(b.width, b.height, Math.min(3, devicePixelRatio || 1)); }, loop = t => { if (!root.isConnected) return; const dt = Math.min(100, t - last); last = t; if (visible) V.tick(dt, hold.size); requestAnimationFrame(loop); };
const spread = () => { const [a, b] = [...hold.values()]; return { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; };
canvas.addEventListener('pointerdown', e => { try { canvas.setPointerCapture(e.pointerId); } catch { } hold.set(e.pointerId, { x: e.clientX, y: e.clientY, pan: e.button > 0 || e.shiftKey }); if (hold.size === 1) moved = 0; two = hold.size === 2 ? spread() : null; });
canvas.addEventListener('pointermove', e => { const p = hold.get(e.pointerId); if (!p) return; const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; moved += Math.abs(dx) + Math.abs(dy); if (!V) { flat += dx * .5; if (big.idle) build(); return; } if (hold.size === 2) { const s = spread(); if (two) { V.near(s.d / two.d); V.slide(s.x - two.x, s.y - two.y); } two = s; } else if (hold.size === 1) p.pan ? V.slide(dx, dy) : V.drag(dx, dy); });
for (const t of ['pointerup', 'pointercancel']) canvas.addEventListener(t, e => { const had = hold.delete(e.pointerId); two = null; if (!V || !had || e.type !== 'pointerup' || moved > 6 || hold.size) return; const now = performance.now(), twice = now - tapped < 320; if (twice) V.home(); tapped = twice ? 0 : now; });
if (V) { canvas.addEventListener('wheel', e => { e.preventDefault(); V.near(Math.exp(-e.deltaY * (e.deltaMode ? .05 : .0014))); }, { passive: false }); canvas.addEventListener('contextmenu', e => e.preventDefault()); }
// who wears it: the visitor's own skin from the converter, or one of ours
const dress = () => { const w = wearer(); if (V) V.dress(w, !!w.slim); else if (S.view === 'player') build(); }, lookFor = () => skin(BASE + 'player.png').then(k => { if (!k) return; own = k.mine ? { S: k.size, px: new Uint8Array(k.px), slim: k.slim } : null; dress(); bar(); }, () => { });
function other() { const L = [...(own ? ['own'] : []), ...FACES.keys()], n = L[(L.indexOf(own && S.skin ? 'own' : S.who) + 1) % L.length]; S.skin = n === 'own'; if (n !== 'own') S.who = n; keep(); dress(); bar(); }
function bar() {
  keepFocus(stage, () => {
    $('.tm-tl').replaceChildren(el('div', { class: 'tm-pill sh-px', role: 'group', 'aria-label': 'Pixels' }, ...[8, 16].map(d => btn('', () => { if (density() === d) return; step(); change({ density: d }); head(); bar(); build(); }, { ...on(density() === d), 'data-f': 'x' + d }, 'x' + d))));
    const v = S.view, out = v === 'player'; stage.dataset.look = v; $('.tm-tr').replaceChildren(...(out ? [round('people', 'Someone else', other)] : []), ...(V && out ? [round('footsteps', 'Walk', () => { V.walk = !V.walk; bar(); }, on(V.walk)), round('rotate', 'Spin', () => { V.spin = !V.spin; bar(); }, on(V.spin)), round('expand', 'Reset view', () => V.home()), round('moon', 'Dark background', () => { V.night = S.night = !V.night; V.dirty = true; keep(); bar(); }, { ...on(V.night), 'data-f': 'night' })] : []));
    $('.tm-low').replaceChildren(...(out && !own ? [el('a', { class: 'tm-fx tm-own', href: '/skins/', 'data-f': 'own' }, icon('shirt'), el('span', {}, 'Use my skin'))] : []),
      el('div', { class: 'tm-pill tm-views', role: 'group', 'aria-label': 'View' }, ...VIEWS.map(([m, name, i]) => btn('', () => { S.view = m; V ? V.look(m) : build(); keep(); bar(); }, { ...on(v === m), 'data-f': 'view' + m, 'aria-label': name }, icon(i), el('span', {}, name)))));
    if (V) { const phone = small.matches; V.side = phone && stage.offsetWidth < 500 ? 46 : 0; V.pad = phone ? 0 : ($('.tm-low').offsetHeight || -8) + 16; V.top = phone ? 4 : 10; /* on a phone the buttons stand beside the player */ V.dirty = true; }
  });
}

/* ---- the choices ---- */
const all = () => { head(); panel(); bar(); build(); }, segs = (name, list, at, pick) => el('div', { class: 'tm-seg' + (list[0][2] ? ' has-looks' : ''), role: 'group', 'aria-label': name }, ...list.map(([k, n, pic]) => btn('', () => pick(k), { ...on(at === k), 'data-f': name + k }, ...(pic ? [el('i', {}, pic())] : []), el('span', {}, n)))), family = () => S.family === 'all' ? {} : { family: S.family };
/* what Random leaves alone: what is locked, and a drawing of one's own: a clan keeps its emblem */
const clan = p => p.emblem === 'own' && p.drawing !== BLANK, locked = () => { const p = look(), L = Object.keys(S.locks); if (clan(p)) L.push('emblem', 'drawing', 'emblemColor', 'emblemWorn'); return Object.fromEntries(L.map(id => [id, p[id]])); };
// a whole new headpiece. What is locked stays, and so does the kind
function chance(seed) {
  step(); const p = look(), h = locked(), hold = { ...(h.form ? {} : family()), ...h }, d = density(); if (!S.edit) S.mine = false; let it = rolled(seed || wordy(), hold);
  if (!seed && !h.form) for (let i = 0; i < 40 && (it.params.look.form === p.form || clan(it.params.look) && !PLACES[it.params.look.form]); i++) it = rolled(wordy(), hold); it.params.density = d; it.params.look = settings(reshape(it.params.look, it.params.look.form)); S.item = it; all(); }
function undo() { const p = past.pop(); if (!p) return; [S.item, S.mine, S.edit] = JSON.parse(p); settle(); all(); }
const small = matchMedia('(max-width:860px)');   // a phone: there the name and the seed are the first choice of the first tab. The same width is in the shield maker's screen.css
small.addEventListener('change', () => all());
let headed = false;
function head() {
  headed = S.edit; keepFocus($('.tm-side'), () => { const b = round('arrow_uturn_up_left', 'Undo', undo, { class: 'g-btn g-btn--icon' }); b.disabled = !past.length;
    $('.tm-head').replaceChildren(b, el('div', { class: 'am-kind' }, menu(el, 'Kind', KINDS.map(k => ({ label: k[1], pic: () => kindPic(k[0]) })), KINDS.findIndex(k => k[0] === S.family), i => { S.family = KINDS[i][0]; keep(); head(); }, { key: 'kinds', cols: across(KINDS.length) })), btn('g-btn g-btn--primary tm-random', () => chance(), { 'data-f': 'random' }, icon('dice'), 'Random'), ...(small.matches ? [] : [seedBox()])); });
}
const set = (id, v, live) => {
  if (!live) step(); let p = id === 'form' ? reshape(look(), v) : { ...look(), [id]: v }; p.drawing = p.emblem === 'own' ? id === 'drawing' ? v : S.drawn : BLANK; if (id === 'emblem' && v !== 'none' && v !== 'own' && !p.emblemWorn && p.emblemSize < 60) p.emblemSize = 100; change({ look: settings(p) }); build(); };
const values = c => c.kind === 'number' ? Array.from({ length: Math.round((c.max - c.min) / c.step) + 1 }, (_, i) => +(c.min + i * c.step).toFixed(2)) : c.kind === 'flag' ? [false, true] : has(c.id, look()).filter(k => k !== 'own');
/* new values for some settings, the rest stay. What Random would pick beside the rest, and at last any value at all */
function shuffle(ids) {
  const p = look(), one = ids.length === 1, kept = locked(); ids = ids.filter(id => (id === 'form' || shows(S.tab, p).includes(id)) && (one || !(id in kept))); if (!ids.length) return; step();
  if (ids.includes('form')) { const L = SHAPES.filter(f => f !== p.form && (S.family === 'all' || FORMS[f].family === S.family)); if (L.length) { const form = any(L), r = draw(wordy(), { form }), q = reshape(p, form); for (const id of FORMS[form].uses) if (!S.locks[id]) q[id] = r[id]; change({ look: settings(q) }); } return all(); }
  const was = JSON.stringify(ids.map(i => p[i])), rest = Object.fromEntries(Object.entries(p).filter(([k]) => !ids.includes(k))); let q = null;
  for (let i = 0; i < 24 && !q; i++) { const r = draw(wordy(), rest); if (JSON.stringify(ids.map(k => r[k])) !== was && (!one || r[ids[0]] !== 'none')) q = r; }
  if (!q) { q = { ...p }; for (const id of ids) { const L = values(OF[id]).filter(v => v !== p[id]); if (L.length) q[id] = any(L); } } q = { ...p, ...Object.fromEntries(ids.map(k => [k, q[k]])) }; if (q.emblem !== 'own') q.drawing = BLANK; change({ look: settings(q) }); all();
}
const lock = (id, name) => round(S.locks[id] ? 'lock' : 'unlock', `Lock ${name.toLowerCase()}`, () => { S.locks[id] ? delete S.locks[id] : S.locks[id] = 1; keep(); panel(); }, { ...on(S.locks[id]), 'data-f': 'lock' + id });
const row = (c, val, ctl) => el('div', { class: 'tm-row' }, el('div', { class: 'tm-name' }, el('span', {}, c.name), el('b', { class: 'g-num' }, val ?? ''), round('dice', `Shuffle ${c.name.toLowerCase()}`, () => shuffle([c.id]), { 'data-f': 'mix' + c.id }), lock(c.id, c.name)), ctl);
const steps = (c, L, v, pick) => { const look = picsOf(c, L), at = Math.max(0, L.indexOf(v)), to = d => pick(L[(at + d + L.length) % L.length]); return el('div', { class: 'tm-steps' }, round('arrow_left', `Previous ${c.name.toLowerCase()}`, () => to(-1), { 'data-f': 'prev' + c.id }), menu(el, c.name, L.map(k => ({ label: said(c, k), pic: () => look(k) })), at, i => pick(L[i]), { cols: across(L.length), key: c.id }), round('arrow_right', `Next ${c.name.toLowerCase()}`, () => to(1), { 'data-f': 'next' + c.id })); };
/* shapes, colors and emblems: what is chosen on one button, and a few others beside it. The button opens all of them, in place of the tab */
const dyed = c => c.kind === 'color' || c.id === 'emblemColor', QUICK = ['own', 'grim', 'claws', 'chevrons', 'star', 'heart'], said = (c, k) => c.id === 'emblem' ? k === 'own' ? 'My drawing' : OURS[k]?.name || words(k) : say(c.id, k);
const cell = (c, k) => {
  const v = look()[c.id], name = c.id === 'emblem' && k === 'own' ? 'Draw your own' : said(c, k), a = { title: name, 'aria-label': `${c.name}: ${name}`, 'data-f': c.id + k, ...on(v === k) }, pick = () => { set(c.id, k); panel(); };
  return c.id === 'form' ? btn('hm-pick', pick, a, shape(k), el('span', {}, name)) : c.id === 'emblem' ? btn('sh-pic', k === 'own' ? drawOwn : pick, a, emblem(k)) : btn('tm-color', pick, { ...a, style: `background:${tint(c.id, k)}` }, ...(k === 'none' ? [icon('cross')] : [])); };
const face = (c, v) => c.id === 'form' ? shape(v) : c.id === 'emblem' ? v === 'own' ? svg(sign(squares(look().drawing))) : emblem(v) : v === 'none' ? icon('cross') : el('i', { class: 'sh-dot', style: `background:${tint(c.id, v)}` }), few = (c, v) => c.id === 'form' ? [] : c.id === 'emblem' ? QUICK.filter(k => k !== v).slice(0, 3) : c.list.filter(k => k !== v && k !== 'none').filter((_, i, L) => i % Math.max(1, Math.floor(L.length / 3)) === 0).slice(0, 3);
const tray = c => { const v = look()[c.id]; return el('div', { class: 'sh-tray' }, btn('sh-chosen', () => { S.open = c.id; turn.first('open' + c.id); panel(); $('.sh-pick button').focus({ preventScroll: true }); }, { 'aria-label': `${c.name}: ${said(c, v)}`, 'data-f': 'tray' + c.id }, face(c, v), el('span', {}, said(c, v)), el('b', { class: 'tm-m-arrow' })), ...few(c, v).map(k => cell(c, k))); };
const fill = i => i.style.setProperty('--at', (i.value - i.min) / (i.max - i.min)), tell = (c, v) => c.id === 'emblemSize' ? v + '%' : c.step < 1 ? Math.round(v * 100) + '%' : c.min < 0 && v > 0 ? '+' + v : String(v);
function slider(c, v) { const i = el('input', { type: 'range', class: 'g-range', 'data-f': c.id, min: c.min, max: c.max, step: c.step, value: v, 'aria-label': c.name }); let live = false; i.addEventListener('input', () => { fill(i); i.closest('.tm-row').querySelector('b').textContent = tell(c, +i.value); set(c.id, +i.value, live); live = true; }); fill(i); i.addEventListener('change', () => { live = false; panel(); head(); }); return i; }
function control(id) {
  const c = OF[id], p = look(), v = p[id], put = x => { set(id, x); panel(); head(); };
  if (id === 'form' || id === 'emblem' || dyed(c)) return row(c, '', tray(c));
  if (c.kind === 'flag') return row(c, '', segs(c.name, [[false, 'Off'], [true, 'On']], v, put));
  if (c.kind === 'number') { const L = values(c); return L.length < 5 ? row(c, '', segs(c.name, L.map(k => [k, tell(c, k)]), v, put)) : row(c, tell(c, v), slider(c, v)); }
  const L = has(id, p); return row(c, '', L.length > 4 || L.map(k => said(c, k)).join('').length > 24 ? steps(c, L, v, put) : segs(c.name, L.map(k => [k, said(c, k), () => picsOf(c, L)(k)]), v, put));
}
/* a drawing of one's own, in place of an icon: the last one, or the icon that was there to start from. The same 16 x 16 squares as in the shield and the armor maker */
function drawOwn() { step(); const p = look(); if (S.drawn === BLANK && p.emblem !== 'none' && p.emblem !== 'own') S.drawn = OURS[p.emblem]?.bits || trace(p.emblem); change({ look: settings({ ...p, emblem: 'own', drawing: S.drawn }) }); S.open = 'drawing'; all(); }
const shut = () => { const id = S.open === 'drawing' ? 'emblem' : S.open; S.open = null; panel(); bar(); $(`[data-f="tray${id}"]`)?.focus({ preventScroll: true }); };
function panel() {
  keepFocus($('.tm-side'), () => {
    const p = look(), tabs = $('.tm-tabs'), T = tabsOf(p); if (!T.includes(S.tab)) { S.tab = T[0]; S.open = null; } const pen = S.open === 'drawing'; if (pen ? !PLACES[p.form] || p.emblem !== 'own' : S.open && !shows(S.tab, p).includes(S.open)) S.open = null; const c = !pen && S.open && OF[S.open];
    if (root.classList.contains('is-drawing') !== pen) { root.classList.toggle('is-drawing', pen); bar(); } const was = root.classList.contains('is-picking'); root.classList.toggle('is-picking', !!c); if (was !== !!c) bar();
    const done = () => btn('g-btn tm-mix', shut, { 'data-f': 'done' }, icon('checkmark'), 'Done');
    if (pen && S.open) {
      const light = ['white', 'bone', 'yellow', 'steel', 'pink'].includes(p.emblemColor), d = pad(el, S.drawn, { back: light ? '#3c4048' : '#c9ccd2', face: COLORS[p.emblemColor], mirror: () => S.mirror, send: (v, live) => { S.drawn = v; set('drawing', v, live); }, done: head });
      tabs.removeAttribute('role'); tabs.replaceChildren(el('div', { class: 'sh-pick' }, round('arrow_left', 'Back', shut), el('b', {}, 'My drawing'), el('span', {}), btn('g-btn g-btn--sm', () => { S.mirror = !S.mirror; panel(); }, { ...on(S.mirror), 'data-f': 'mirror' }, 'Mirror'), btn('g-btn g-btn--sm', () => { S.drawn = BLANK; set('drawing', BLANK); panel(); head(); }, { 'data-f': 'clear' }, 'Clear')));
      return turn.deal('drawing', { whole: d }, done());
    }
    if (c) {
      tabs.removeAttribute('role'); tabs.replaceChildren(el('div', { class: 'sh-pick' }, round('arrow_left', 'Back', shut), el('b', {}, c.name), el('span', {}, said(c, p[c.id])), round('dice', `Shuffle ${c.name.toLowerCase()}`, () => { turn.first('open' + c.id); shuffle([c.id]); }, { 'data-f': 'mix' + c.id }), lock(c.id, c.name)));
      const L = has(c.id, p, S.family); return turn.deal('open' + c.id, { cls: c.id === 'form' ? 'hm-shapes' : c.id === 'emblem' ? 'sh-icons' : 'sh-colors', size: c.id === 'form' ? small.matches ? 70 : 82 : 46, grid: L.map(k => cell(c, k)) }, done());
    }
    const ids = shows(S.tab, p); tabs.setAttribute('role', 'tablist'); tabs.replaceChildren(...T.map(t => btn('', () => { S.tab = t; S.open = null; turn.first(t); panel(); }, { role: 'tab', 'aria-selected': String(S.tab === t), 'data-f': 'tab' + t }, t)));
    turn.deal(S.tab, [...(small.matches && S.tab === 'Shape' ? [el('div', { class: 'tm-row' }, el('div', { class: 'tm-name' }, el('span', {}, 'Name')), el('div', { class: 'sh-two' }, nameBox(), seedBox()))] : []), ...ids.map(control)], btn('g-btn tm-mix', () => shuffle(S.tab === 'Shape' && ids.length > 1 ? ids.slice(1) : ids), { 'data-f': 'mix' }, icon('dice'), el('span', {}, 'Shuffle', el('span', { class: 'sh-long' }, ' ' + S.tab.toLowerCase()))));
  });
}
const nameBox = () => el('input', { class: 'g-input sh-name', 'aria-label': 'Name', title: 'Name', 'data-f': 'name', maxlength: 40, autocomplete: 'off', spellcheck: 'false', value: nameOf(S.item), onkeydown: e => { if (e.key === 'Enter') e.target.blur(); }, onchange: e => { step(); S.item = { ...S.item, name: e.target.value.trim() }; keep(); head(); foot(); } });
/* the seed: the same one makes the same headpiece again. A finished design has none to type */
const seedBox = () => el('input', { class: 'g-input sh-seed', 'aria-label': 'Seed', title: 'Seed', placeholder: 'Seed', 'data-f': 'seed', value: Object.hasOwn(STYLES, S.item.params.seed) ? '' : S.item.params.seed, maxlength: 24, autocomplete: 'off', spellcheck: 'false', onkeydown: e => { if (e.key === 'Enter') e.target.blur(); }, onchange: e => chance(e.target.value.trim()) });
/* the bar: the name, and into the pack. A pack holds one headpiece: said here, before and after another one takes its place. And that it goes where the helmet goes, when the pack has a painted one too */
function foot() {
  settle(); const old = held(), same = S.mine && sig(old) === sig(S.item) && nameOf(old) === nameOf(S.item), another = old && !S.mine;
  const main = same ? ['checkmark', 'In my pack', () => PACK.open()] : S.mine ? ['checkmark', 'Save changes', save] : another ? ['arrows_clockwise', 'Replace it', save] : ['backpack', 'Add to my pack', save];
  const note = another ? el('p', { class: 'sh-one' }, el('span', {}, 'A pack holds one headpiece. Yours has ', el('b', {}, nameOf(old)), '.')) : S.was && same ? el('div', { class: 'sh-one' }, el('span', {}, 'It took the place of ', el('b', {}, nameOf(S.was)), '.'), btn('sh-back', back, { 'data-f': 'back' }, 'Put it back')) : same && helmet() ? el('p', { class: 'sh-one' }, el('span', {}, 'It goes where the helmet goes. In the game, wear this one or ', el('b', {}, helmet().name || 'your helmet'), '.')) : el('i', { class: 'sh-gap' });
  keepFocus(root, () => {
    $('.tm-foot').replaceChildren(btn('g-btn', () => document.querySelector('[data-again-pick]')?.click(), { 'data-f': 'again', 'aria-label': 'Pick another', title: 'Pick another' }, icon('arrow_left'), el('span', { class: 'sh-long' }, 'Pick another')), ...(small.matches ? [] : [nameBox()]), note,
      btn('g-btn', e => more(el, e.currentTarget), { 'data-f': 'more', 'aria-haspopup': 'dialog', 'aria-expanded': 'false' }, icon('plus'), el('span', {}, 'Add more', el('span', { class: 'sh-long' }, ' to your pack'))), btn('g-btn g-btn--ink', main[2], { 'data-f': 'go' }, icon(main[0]), el('span', {}, main[1])));
  }); if (S.edit !== headed) head();
}

/* ---- start ---- */
/* #carved_pumpkin: the one in the pack. #emeralddragon-headpiece and the like: a link to one exact wand (links.js) */
function hash() { const h = location.hash.slice(1); if (!h) return false; history.replaceState(null, '', location.pathname + location.search); if (h === HEAD) return open(); const i = read(h); if (!i) return false; step(); S.item = i; S.mine = S.edit = false; S.was = null; S.open = null; all(); return true; }
bench.replaceChildren(root); if (new URLSearchParams(location.search).get('skin') === '1') S.view = 'player';   // from the skin converter
if (V) { V.look(S.view); dress(); new ResizeObserver(fit).observe(stage); fit(); requestAnimationFrame(loop); new IntersectionObserver(L => { visible = L[L.length - 1].isIntersecting; V.dirty = true; }).observe(stage); }
settle(); if (!hash()) all(); lookFor(); addEventListener('storage', lookFor); addEventListener('pageshow', e => { if (e.persisted) lookFor(); });
addEventListener('hashchange', () => { if (hash()) PACK.close(); }); PACK.change = () => { if (!held()) S.was = null; settle(); foot(); }; pics();
window.PackShackMaker = { S, get V() { return V; }, get drawn() { return beside.idle; }, get idle() { return big.idle && small2.idle && !stage.classList.contains('is-busy'); }, chance, shuffle, link: () => link(S.item) };   // for tests
