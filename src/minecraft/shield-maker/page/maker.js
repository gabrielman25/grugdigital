// The shield maker inside Pack Shack. static/pack-shack/shack.js loads it into #bench and keeps the pack (window.PackShack); this file holds what is being made,
// the 3D view and the choices. The settings, their names, Random and the drawing are the shield chat's (gen/); the drawing happens in worker.js.
import * as THREE from 'three';
import { SPEC, STYLES, FAMILIES, clean as settings, random as draw } from '../gen/spec.js'; import { Rng } from '../gen/rng.js'; import { COLORS, ramp } from '../gen/colors.js'; import { ICONS } from '../gen/emblems.js'; import { trace, BLANK } from '../gen/emblem.js';
import { Viewer } from './viewer.js'; import { TABS, ORDER, useful, counted, title, words } from './rules.js'; import { KEY as SHIELD, clean, sig, ready } from './items.js'; import { menu } from '../../tool-maker/page/menu.js'; import { pager, more } from './screen.js'; import { drawing as pad } from './draw.js'; import { read, link } from './links.js'; import { skin } from '../../tool-maker/page/skin.js';
const BASE = document.currentScript.src.replace(/[^/]*$/, ''), PACK = window.PackShack, bench = document.querySelector('#bench'), KEY = 'grug.packshack.shields.v1', OF = Object.fromEntries(SPEC.map(c => [c.id, c])), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const el = (t, a = {}, ...c) => { const e = document.createElement(t); for (const [k, v] of Object.entries(a)) k === 'class' ? e.className = v : k.startsWith('on') ? e.addEventListener(k.slice(2), v) : v === true ? e.setAttribute(k, '') : v !== false && v !== undefined && v !== null && e.setAttribute(k, v); e.append(...c); return e; };
const svg = s => { const t = document.createElement('template'); t.innerHTML = s; return t.content.firstChild; }, icon = n => svg(window.GRUG.icon(n)), btn = (cls, act, a, ...c) => el('button', { type: 'button', class: cls, onclick: act, ...a }, ...c), on = v => ({ 'aria-pressed': String(!!v) });
const round = (n, name, act, a = {}) => btn('tm-ic', act, { title: name, 'aria-label': name, 'data-f': name, ...a }, icon(n)), art = new Map();
const emblem = id => { if (id === 'none') return icon('cross'); if (id === 'own') return icon('pencil'); let s = art.get(id); if (!s) { const I = ICONS[id]; art.set(id, s = `<svg class="g-icon" viewBox="0 0 16 16" aria-hidden="true"><path ${I.e ? 'fill-rule="evenodd" ' : ''}d="${I.p.map(L => { let d = ''; for (let i = 0; i < L.length; i += 2) d += (i ? 'L' : 'M') + L[i] + ' ' + L[i + 1]; return d + 'Z'; }).join('')}"/></svg>`); } return svg(s); };
const hex = id => { const C = ramp(id).C, [r, g, b] = C[6]; return 'rgb(' + (r * .3 + g * .59 + b * .11 > 165 ? C[7] : C[5]).map(Math.round) + ')'; }, wordy = () => Array.from(crypto.getRandomValues(new Uint8Array(5)), v => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[v % 32]).join('');

/* ---- what is being made ----
   S.item: a shield as My pack keeps it (items.js); its name is '' until somebody types one or it is a finished design. S.mine: it is the one in the pack.
   S.as: 'game', or 'shape', the custom shape of the same shield, which is a game file. S.drawn: the last drawing of one's own, so that Random never loses it
   S.edit: opened from the pack, so Random still changes that one. S.was: the one it took the place of, to put back */
const VIEWS = [['free', 'Shield', 'shield'], ['body', 'Player', 'person_body'], ['hand', 'First person', 'eye'], ['slot', 'Slot', 'grid_fine']], KINDS = [['all', 'All'], ...Object.entries(FAMILIES)];
const S = { item: null, mine: false, edit: false, was: null, family: 'all', locks: {}, tab: 'Frame', open: null, night: false, view: 'free', as: 'game', drawn: BLANK, mirror: true }, past = [];
/* the catalog leaves { start: a design } here (static/pack-shack/catalog.js) */
try { const o = JSON.parse(localStorage.getItem(KEY)); if (o && typeof o === 'object') { const fresh = typeof o.start === 'string' && Object.hasOwn(STYLES, o.start) && ready(o.start); S.item = fresh || clean(o.item); if (fresh && o.density === 16) S.item.params.density = 16; if (!fresh) { S.mine = !!o.mine; S.edit = !!o.edit; } if (FAMILIES[o.family]) S.family = o.family; for (const k in o.locks || {}) if (OF[k] && !fresh) S.locks[k] = 1; S.night = !!o.night; if (o.as === 'shape') S.as = 'shape'; if (/^[0-9a-f]{64}$/.test(o.drawn)) S.drawn = o.drawn; if (VIEWS.some(v => v[0] === o.view)) S.view = o.view; } } catch { }
S.item ||= ready(Object.keys(STYLES)[0]);
const look = () => S.item.params.look, density = () => S.item.params.density, nameOf = it => it.name || title(it.params.look), named = () => ({ ...S.item, name: nameOf(S.item) });
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify({ item: S.item, mine: S.mine, edit: S.edit, density: density(), family: S.family, locks: S.locks, night: S.night, view: S.view, as: S.as, drawn: S.drawn })); } catch { } };
const step = () => { past.push(JSON.stringify([S.item, S.mine, S.edit])); if (past.length > 80) past.shift(); }, change = p => { S.item = { ...S.item, params: { ...S.item.params, ...p } }; };

/* ---- My pack: one shield ---- */
const held = () => clean(PACK.items()[SHIELD]), settle = () => { if (!held()) S.mine = S.edit = false; };
function open() { const it = held(); if (!it) return false; step(); S.item = { ...it, name: it.name === title(it.params.look) ? '' : it.name }; S.mine = S.edit = true; S.was = null; all(); return true; }
function save() { const old = held(); S.was = old && !S.mine ? PACK.items()[SHIELD] : null; PACK.put({ [SHIELD]: named() }, '' /* the bar says it */); S.mine = true; keep(); foot(); pics(); }
/* the custom shape: a game file, which belongs to the commercial license. The finish page has the license and its check */
async function file() { const h = held(); if (!(S.mine && sig(h) === sig(S.item) && nameOf(h) === nameOf(S.item))) save(); for (let i = 0; i < 30 && !PACK.items()[SHIELD]?.pic; i++) await new Promise(ok => setTimeout(ok, 50)); /* its small picture goes along */ PACK.gameFile(SHIELD); }
function back() { const old = S.was; if (!old) return; S.was = null; PACK.put({ [SHIELD]: old }, ''); S.mine = S.edit = false; keep(); foot(); pics(); }
const drawing = new Set();   // the small picture for My pack and the finish page. One that was missed is made the next time
function pics() { const it = PACK.items()[SHIELD], s = it && sig(it); if (!s || it.pic || drawing.has(s)) return; drawing.add(s); return ask({ pic: it, size: 96 }).then(d => { const c = el('canvas', { width: 96, height: 96 }); c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(d.px.buffer), 96, 96), 0, 0); if (sig(PACK.items()[SHIELD]) === s) PACK.picture(SHIELD, c.toDataURL('image/png')); }, () => { }).finally(() => drawing.delete(s)); }

/* ---- the worker: always the newest shield, then small pictures ---- */
let job = null, want = null, n = 0; const side = [], w = new Worker(BASE + 'worker.js');
function pump() { if (!job) { job = want || side.shift() || null; if (job === want) want = null; if (job) { job.n = ++n; w.postMessage({ n, ...job.m }); } } busy(!!job && !job.m.pic); }
const done = (err, d) => { const j = job; job = null; err ? j?.no(new Error(err)) : j?.ok(d); pump(); }, ask = m => new Promise((ok, no) => { side.push({ m, ok, no }); pump(); });
w.onmessage = ({ data }) => { if (job && data.n === job.n) done(data.err, data); }; w.onerror = e => done(e.message || 'worker');
function build() { keep(); canvas.setAttribute('aria-label', nameOf(S.item)); want = { m: V ? { item: S.item, shape: S.as === 'shape' } : { pic: S.item, size: 512 }, ok: d => { if (V) { if (!want) V.show(d); } else { canvas.width = canvas.height = d.size; canvas.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(d.px.buffer), d.size, d.size), 0, 0); } }, no: () => { } }; pump(); foot(); }

/* ---- the page ---- */
const stage = el('div', { class: 'tm-stage' }, el('canvas', { class: 'tm-gl', role: 'img' }), el('div', { class: 'tm-tl' }), el('div', { class: 'tm-tr' }), el('div', { class: 'tm-low' }), el('div', { class: 'tm-busy' })), $ = s => root.querySelector(s);
const root = el('div', { class: 'tm sh' }, stage, el('div', { class: 'tm-side g-card' }, el('div', { class: 'sh-family' }), el('div', { class: 'tm-head' }), el('div', { class: 'tm-tabs', role: 'tablist' }), el('div', { class: 'tm-body' }), el('div', { class: 'sh-dots' })), el('div', { class: 'tm-foot' })), busy = v => stage.classList.toggle('is-busy', v);
// everything is drawn anew after a change: whoever uses a keyboard stays where they were
const turn = pager(el, $('.tm-body'), $('.sh-dots'), round);   // the choices, page by page
function keepFocus(box, act) { const f = box.contains(document.activeElement) ? document.activeElement.dataset.f : null; act(); if (f) box.querySelector(`[data-f="${CSS.escape(f)}"]`)?.focus({ preventScroll: true }); }

/* ---- the 3D view. Without a graphics card, the worker's own picture ---- */
const canvas = root.querySelector('.tm-gl'), hold = new Map(); let V = null, spin = false, last = 0, seen = true, own = false, moved = 0, two = null, tapped = 0;
try { V = new Viewer(new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' })); V.night = S.night; } catch { stage.classList.add('is-flat'); }
const fit = () => { if (!V) return; const b = stage.getBoundingClientRect(); V.resize(Math.max(1, b.width), Math.max(1, b.height), Math.min(3, devicePixelRatio || 1)); };
// nothing is drawn while nothing moves, or while the view is scrolled away
const loop = t => { if (!root.isConnected) return; const dt = Math.min(100, t - last); last = t; if (seen) { V.pass(dt, calm); if (spin && !hold.size && (S.view === 'free' || S.view === 'body')) { V.az += dt * .03; V.dirty = true; } if (V.dirty) V.render(); } requestAnimationFrame(loop); };
const spread = () => { const [a, b] = [...hold.values()]; return { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; }, raise = () => { V.raised = !V.raised; bar(); };
// the player wears the visitor's own skin from the converter, or ours. Looked up when it is first shown
const dress = () => skin(BASE + 'player.png').then(k => { if (k) { V.wear(k); own = k.mine; bar(); } }, () => { });
async function view(m) { if (S.as === 'shape') m = 'free'; S.view = m; if (m === 'body') V.raised = true; else if (m === 'hand') V.raised = false; /* on the player the front is what people want to see */ keep(); bar(); if (m === 'body') await dress(); if (S.view !== m) return; V.mode = m; V.home(); }
if (V) {
  canvas.addEventListener('pointerdown', e => { try { canvas.setPointerCapture(e.pointerId); } catch { } hold.set(e.pointerId, { x: e.clientX, y: e.clientY, pan: e.button > 0 || e.shiftKey }); if (hold.size === 1) moved = 0; two = hold.size === 2 ? spread() : null; });
  canvas.addEventListener('pointermove', e => { const p = hold.get(e.pointerId); if (!p) return; const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; moved += Math.abs(dx) + Math.abs(dy); if (hold.size === 2) { const s = spread(); if (two) { V.near(s.d / two.d); V.slide(s.x - two.x, s.y - two.y); } two = s; } else if (hold.size === 1) p.pan ? V.slide(dx, dy) : V.drag(dx, dy); });
  const up = e => { const had = hold.delete(e.pointerId); two = null; if (!had || e.type !== 'pointerup' || moved > 6 || hold.size) return; const t = performance.now(), twice = t - tapped < 320; if (V.mode === 'hand' || V.mode === 'body') raise(); else if (twice) V.home(); tapped = twice ? 0 : t; }; for (const t of ['pointerup', 'pointercancel']) canvas.addEventListener(t, up);
  canvas.addEventListener('wheel', e => { if (V.mode === 'hand' || V.mode === 'slot') return; e.preventDefault(); V.near(Math.exp(-e.deltaY * (e.deltaMode ? .05 : .0014))); }, { passive: false }); canvas.addEventListener('contextmenu', e => e.preventDefault());
}
function bar() {
  keepFocus(stage, () => {
    $('.tm-tl').replaceChildren(el('div', { class: 'tm-pill sh-as', role: 'group', 'aria-label': 'Shape' }, ...[['game', 'Minecraft'], ['shape', 'Custom']].map(([k, name]) => btn('', () => { if (S.as === k) return; S.as = k; if (V && S.view !== 'free') view('free'); keep(); bar(); build(); }, { ...on(S.as === k), 'data-f': 'as' + k }, name, ...(k === 'shape' ? [el('span', { class: 'sh-long' }, ' shape')] : [])))), el('div', { class: 'tm-pill sh-px', role: 'group', 'aria-label': 'Pixels' }, ...[8, 16].map(d => btn('', () => { if (density() === d) return; step(); change({ density: d }); head(); bar(); build(); }, { ...on(density() === d), 'data-f': 'x' + d }, 'x' + d))));
    if (!V) return; const turns = S.view === 'free' || S.view === 'body', out = S.view === 'body' || S.view === 'hand';
    $('.tm-tr').replaceChildren(...(turns ? [round('rotate', 'Spin', () => { spin = !spin; bar(); }, on(spin))] : []), ...(S.view !== 'slot' ? [round('expand', 'Reset view', () => V.home())] : []), round('moon', out ? 'Night' : 'Dark background', () => { V.night = S.night = !V.night; V.dirty = true; keep(); bar(); }, { ...on(V.night), 'data-f': 'night' }));
    $('.tm-low').replaceChildren(...(S.view === 'body' && !own ? [el('a', { class: 'tm-fx tm-own', href: '/skins/', 'data-f': 'own' }, icon('shirt'), 'Use my skin')] : []), ...(out ? [btn('g-btn g-btn--primary tm-swing', raise, { ...on(V.raised), 'data-f': 'block' }, icon('shield'), V.raised ? 'Lower it' : 'Block')] : []),
      S.as === 'shape' ? '' : el('div', { class: 'tm-pill tm-views', role: 'group', 'aria-label': 'View' }, ...VIEWS.map(([m, name, i]) => btn('', () => view(m), { ...on(S.view === m), 'data-f': 'view' + m }, icon(i), name))));
    stage.classList.toggle('is-held', out); $('.tm-low').classList.remove('is-hand'); V.pad = S.as === 'shape' ? 0 : ($('.tm-views').offsetHeight || -16) + 16; V.top = small.matches && innerHeight > innerWidth && S.view !== 'hand' && $('.tm-tl').offsetHeight ? 44 : 0; V.dirty = true;
  });
}

/* ---- the choices ---- */
const all = () => { head(); panel(); bar(); build(); }, segs = (name, list, at, pick) => el('div', { class: 'tm-seg', role: 'group', 'aria-label': name }, ...list.map(([k, label]) => btn('', () => pick(k), { ...on(at === k), 'data-f': name + k }, label)));
// a whole new shield. What is locked stays, and so does the kind
function chance(seed) { step(); const s = seed || wordy(), p = look(), locked = Object.fromEntries(Object.keys(S.locks).map(id => [id, p[id]])); if (!S.edit) S.mine = false; S.item = { t: 'shield', name: '', params: { seed: s, density: density(), look: draw(new Rng('shield|' + s), { drawing: p.drawing, ...locked, ...(S.family === 'all' ? {} : { family: S.family }) }) } }; all(); }
function undo() { const p = past.pop(); if (!p) return; [S.item, S.mine, S.edit] = JSON.parse(p); settle(); all(); }
const small = matchMedia('(max-width:860px)');   // a phone: there the name and the seed are the first choice of the first tab. The same width is in screen.css
small.addEventListener('change', () => all());
let headed = false;
function head() {
  headed = S.edit; keepFocus($('.tm-side'), () => {
    const kind = k => { S.family = k; keep(); head(); }; $('.sh-family').replaceChildren(segs('Kind', KINDS, S.family, kind));
    const b = round('arrow_uturn_up_left', 'Undo', undo, { class: 'g-btn g-btn--icon' }); b.disabled = !past.length;
    $('.tm-head').replaceChildren(b, el('div', { class: 'sh-kind-menu' }, menu(el, 'Kind', KINDS.map(k => ({ label: k[1] })), KINDS.findIndex(k => k[0] === S.family), i => kind(KINDS[i][0]), { key: 'kinds' })), btn('g-btn g-btn--primary tm-random', () => chance(), { 'data-f': 'random' }, icon('dice'), 'Random'), ...(small.matches ? [] : [seedBox()]));
  });
}
const set = (id, v, live) => { if (!live) step(); change({ look: { ...look(), [id]: v } }); build(); };
/* new values for some settings, the rest stay. First from the shield's own kind, then from the others, and at last any value at all */
function shuffle(ids) {
  ids = ids.filter(id => id !== 'drawing' && (!S.locks[id] || ids.length === 1)); if (!ids.length) return; step(); const p = look(), was = JSON.stringify(ids.map(i => p[i])), rest = Object.fromEntries(Object.entries(p).filter(([k]) => !ids.includes(k))); let q = null;
  for (const f of [p.family, ...Object.keys(FAMILIES).filter(f => f !== p.family)]) { for (let i = 0; i < 8 && !q; i++) { const r = draw(new Rng(wordy()), { ...rest, family: f }); if (JSON.stringify(ids.map(k => r[k])) !== was && (ids.length > 1 || r[ids[0]] !== 'none')) q = r; } if (q) break; }
  if (!q) { q = { ...p }; for (const id of ids) { const c = OF[id], L = (c.kind === 'number' ? Array.from({ length: c.max - c.min + 1 }, (_, i) => c.min + i) : c.list).filter(v => v !== p[id]); q[id] = L[Math.floor(Math.random() * L.length)]; } }
  change({ look: settings({ ...rest, ...Object.fromEntries(ids.map(k => [k, q[k]])) }) }); all();
}
const lock = (id, name) => round(S.locks[id] ? 'lock' : 'unlock', `Lock ${name.toLowerCase()}`, () => { S.locks[id] ? delete S.locks[id] : S.locks[id] = 1; keep(); panel(); }, { ...on(S.locks[id]), 'data-f': 'lock' + id });
const row = (c, val, ctl) => el('div', { class: 'tm-row' }, el('div', { class: 'tm-name' }, el('span', {}, c.name), el('b', { class: 'g-num' }, val ?? ''), round('dice', `Shuffle ${c.name.toLowerCase()}`, () => shuffle([c.id]), { 'data-f': 'mix' + c.id }), lock(c.id, c.name)), ctl);
const steps = (c, v, pick) => { const at = c.list.indexOf(v), to = d => pick(c.list[(at + d + c.list.length) % c.list.length]); return el('div', { class: 'tm-steps' }, round('arrow_left', `Previous ${c.name.toLowerCase()}`, () => to(-1), { 'data-f': 'prev' + c.id }), menu(el, c.name, c.list.map(k => ({ label: c.names[k] })), at, i => pick(c.list[i]), { cols: c.list.length > 7 ? 2 : 1, key: c.id }), round('arrow_right', `Next ${c.name.toLowerCase()}`, () => to(1), { 'data-f': 'next' + c.id })); };
// colors and emblems: what is chosen on one button. It opens all of them, in place of the tab
const QUICK = { color: ['white', 'charcoal', 'crimson', 'navy', 'gold', 'forest'], emblem: ['star', 'skull', 'heart', 'dragon', 'sword', 'moon'] };   // a few at once, beside it (after the shield chat's own page)
const tray = (c, face, label) => el('div', { class: 'sh-tray' }, btn('sh-chosen', () => { S.open = c.id; turn.first('open' + c.id); panel(); $('.sh-pick button').focus({ preventScroll: true }); }, { 'aria-label': `${c.name}: ${label}`, 'data-f': 'tray' + c.id }, face, el('span', {}, label), el('b', { class: 'tm-m-arrow' })), ...(QUICK[c.kind] || []).filter(k => k !== look()[c.id] && c.list.includes(k)).slice(0, 3).map(k => cell(c, k)));
const sorted = ['paint', 'wood', 'metal', 'stone', 'leather', 'gem'].flatMap(k => Object.keys(COLORS).filter(id => COLORS[id].kind === k));
const fill = i => i.style.setProperty('--at', (i.value - i.min) / (i.max - i.min));
function control(id) {
  const c = OF[id], v = look()[id], put = x => { set(id, x); panel(); };
  if (c.kind === 'number') { const show = x => id === 'number' && !x ? 'None' : id === 'turn' ? x * 45 + '°' : String(x), i = el('input', { type: 'range', class: 'g-range', min: c.min, max: c.max, step: 1, value: v, 'aria-label': c.name, 'data-f': id }); let live = false; i.addEventListener('input', () => { fill(i); i.closest('.tm-row').querySelector('b').textContent = show(+i.value); set(id, +i.value, live); live = true; }); fill(i); i.addEventListener('change', () => { live = false; panel(); head(); }); return row(c, show(v), i); }
  if (c.kind === 'color') return row(c, '', tray(c, el('i', { class: 'sh-dot', style: v === 'none' ? undefined : `background:${hex(v)}` }), words(v)));
  if (c.kind === 'emblem') return row(c, '', tray(c, v === 'own' ? squares(look().drawing) : emblem(v), words(v)));
  if (c.kind === 'drawing') return el('div', { class: 'tm-row' }, el('div', { class: 'tm-name' }, el('span', {}, c.name)), tray(c, squares(v), 'Change it'));
  return row(c, '', c.list.length > 5 ? steps(c, v, put) : segs(c.name, c.list.map(k => [k, c.names[k]]), v, put));
}
const squares = h => { let d = ''; for (let y = 0; y < 16; y++) { const r = parseInt(h.slice(y * 4, y * 4 + 4), 16); for (let x = 0; x < 16; x++) if (r >> 15 - x & 1) d += `M${x} ${y}h1v1h-1z`; } return svg(`<svg class="g-icon" viewBox="0 0 16 16" aria-hidden="true" shape-rendering="crispEdges"><path d="${d}"/></svg>`); };
/* a drawing of one's own, in place of an icon: the last one, or the icon that was there to start from */
function drawOwn(id) { step(); const p = look(), d = p.drawing !== BLANK ? p.drawing : S.drawn !== BLANK ? S.drawn : ICONS[p[id]] ? trace(p[id]) : BLANK; change({ look: { ...p, drawing: d, [id]: 'own', ...(id === 'emblem' ? { size: Math.max(p.size, 16) } : {}) } }); S.open = 'drawing'; all(); }
/* all the colors or emblems of one setting */
const cell = (c, k) => { const one = (cls, a, inside) => btn(cls, () => { set(c.id, k); panel(); }, { title: words(k), 'aria-label': `${c.name}: ${words(k)}`, 'data-f': c.id + k, ...on(look()[c.id] === k), ...a }, ...inside);
  return c.kind === 'color' ? k === 'none' ? one('tm-color', {}, [icon('cross')]) : one('tm-color', { style: `background:${hex(k)}` }, []) : k === 'own' ? one('sh-pic', { onclick: () => drawOwn(c.id) }, [icon('pencil')]) : one('sh-pic', {}, [emblem(k)]); };
function choices(c) {
  return c.kind === 'color' ? { cls: 'sh-colors', size: 40, grid: [...(c.list.includes('none') ? ['none'] : []), ...sorted].map(k => cell(c, k)) } : { cls: 'sh-icons', size: 46, grid: c.list.map(k => cell(c, k)) };
}
const shutTray = () => { const id = S.open; S.open = null; panel(); $(`[data-f="tray${id}"]`)?.focus({ preventScroll: true }); };
function panel() {
  keepFocus($('.tm-side'), () => {
    const p = look(), tabs = $('.tm-tabs'), c = S.open && OF[S.open], ids = SPEC.filter(c => TABS[S.tab].includes(c.group)).map(c => c.id); if (root.classList.contains('is-drawing') !== (S.open === 'drawing')) { root.classList.toggle('is-drawing'); bar(); }
    root.classList.toggle('is-picking', !!c && S.open !== 'drawing');
    if (S.open === 'drawing') { const p = look(), d = pad(el, p.drawing, { back: `rgb(${ramp(p.boss !== 'none' ? p.bossColor : p.color).C[4].map(Math.round)})`, face: hex(p.emblemColor), mirror: () => S.mirror, send: (v, live) => { S.drawn = v; set('drawing', v, live); }, done: head }); tabs.removeAttribute('role'); tabs.replaceChildren(el('div', { class: 'sh-pick' }, round('arrow_left', 'Back', shutTray), el('b', {}, c.name), el('span', {}), btn('g-btn g-btn--sm', () => { S.mirror = !S.mirror; panel(); }, { ...on(S.mirror), 'data-f': 'mirror' }, 'Mirror'), btn('g-btn g-btn--sm', () => { set('drawing', BLANK); S.drawn = BLANK; panel(); head(); }, { 'data-f': 'clear' }, 'Clear'))); return turn.deal('drawing', { whole: d }, btn('g-btn tm-mix', shutTray, { 'data-f': 'done' }, icon('checkmark'), 'Done')); }
    if (c) { tabs.removeAttribute('role'); tabs.replaceChildren(el('div', { class: 'sh-pick' }, round('arrow_left', 'Back', shutTray), el('b', {}, c.name), el('span', {}, words(p[c.id])), round('dice', `Shuffle ${c.name.toLowerCase()}`, () => { turn.first('open' + c.id); shuffle([c.id]); }, { 'data-f': 'mix' + c.id }), lock(c.id, c.name))); return turn.deal('open' + c.id, choices(c), btn('g-btn tm-mix', shutTray, { 'data-f': 'done' }, icon('checkmark'), 'Done')); }
    tabs.setAttribute('role', 'tablist'); tabs.replaceChildren(...Object.keys(TABS).map(t => btn('', () => { S.tab = t; turn.first(t); panel(); }, { role: 'tab', 'aria-selected': String(S.tab === t), 'data-f': 'tab' + t }, t)));
    const L = (S.tab === 'Emblem' ? ORDER : ids).filter(id => useful(id, p)); if (S.tab === 'Signs' && counted(p)) L.splice(1, 0, 'number');   // the number on the sign
    turn.deal(S.tab, [...(small.matches && S.tab === 'Frame' ? [el('div', { class: 'tm-row' }, el('div', { class: 'tm-name' }, el('span', {}, 'Name')), el('div', { class: 'sh-two' }, nameBox(), seedBox()))] : []), ...L.map(control)], btn('g-btn tm-mix', () => shuffle(ids), { 'data-f': 'mix' }, icon('dice'), el('span', {}, 'Shuffle', el('span', { class: 'sh-long' }, ' ' + S.tab.toLowerCase()))));
  });
}
const nameBox = () => el('input', { class: 'g-input sh-name', 'aria-label': 'Name', title: 'Name', 'data-f': 'name', maxlength: 40, autocomplete: 'off', spellcheck: 'false', value: nameOf(S.item), onkeydown: e => { if (e.key === 'Enter') e.target.blur(); }, onchange: e => { step(); S.item = { ...S.item, name: e.target.value.trim() }; keep(); head(); foot(); } });
/* the seed: the same one makes the same shield again. A finished design has none to type */
const seedBox = () => el('input', { class: 'g-input sh-seed', 'aria-label': 'Seed', title: 'Seed', placeholder: 'Seed', 'data-f': 'seed', value: Object.hasOwn(STYLES, S.item.params.seed) ? '' : S.item.params.seed, maxlength: 24, autocomplete: 'off', spellcheck: 'false', onchange: e => chance(e.target.value.trim()) });
/* the bar: the name, and into the pack. The game has one shield, so a pack holds one: said here, before and after another one takes its place */
function foot() {
  settle(); const old = held(), same = S.mine && sig(old) === sig(S.item) && nameOf(old) === nameOf(S.item), other = old && !S.mine;
  const main = S.as === 'shape' ? ['cube', 'Get the game file', file] : same ? ['checkmark', 'In my pack', () => PACK.open()] : S.mine ? ['checkmark', 'Save changes', save] : other ? ['arrows_clockwise', 'Replace it', save] : ['backpack', 'Add to my pack', save];
  const note = other ? el('p', { class: 'sh-one' }, el('span', {}, 'A pack holds one shield. Yours has ', el('b', {}, nameOf(old)), '.')) : S.was && same ? el('div', { class: 'sh-one' }, el('span', {}, 'It took the place of ', el('b', {}, nameOf(S.was)), '.'), btn('sh-back', back, { 'data-f': 'back' }, 'Put it back')) : el('i', { class: 'sh-gap' });
  keepFocus(root, () => {
    $('.tm-foot').replaceChildren(btn('g-btn', () => document.querySelector('[data-again-pick]')?.click(), { 'data-f': 'again', 'aria-label': 'Pick another', title: 'Pick another' }, icon('arrow_left'), el('span', { class: 'sh-long' }, 'Pick another')), ...(small.matches ? [] : [nameBox()]), note,
      btn('g-btn', e => more(el, e.currentTarget), { 'data-f': 'more', 'aria-haspopup': 'dialog', 'aria-expanded': 'false' }, icon('plus'), el('span', {}, 'Add more', el('span', { class: 'sh-long' }, ' to your pack'))), btn('g-btn g-btn--ink', main[2], { 'data-f': 'go' }, icon(main[0]), el('span', {}, main[1])));
  }); if (S.edit !== headed) head();
}

/* ---- start ---- */
/* #shield: the one in the pack. #seawarden-minecraft and the like: a link to one exact shield (links.js) */
function hash() { const h = location.hash.slice(1); if (!h) return false; history.replaceState(null, '', location.pathname + location.search); if (h === SHIELD) return open(); const l = read(h); if (!l) return false; step(); S.item = l.item; S.mine = S.edit = false; S.was = null; S.open = null; if (l.as) S.as = l.as; if (S.as === 'shape') S.view = 'free'; all(); return true; }
bench.replaceChildren(root); if (V) { new ResizeObserver(fit).observe(stage); fit(); requestAnimationFrame(loop); }
if (new URLSearchParams(location.search).get('skin') === '1') { S.view = 'body'; S.as = 'game'; }   // from the skin converter
settle(); if (!hash()) all(); if (V) { new IntersectionObserver(L => { seen = L[L.length - 1].isIntersecting; V.dirty = true; }).observe(stage); view(S.view); const again = () => { if (S.view === 'body') dress(); }; addEventListener('storage', again); addEventListener('pageshow', e => { if (e.persisted) again(); }); }
addEventListener('hashchange', () => { if (hash()) PACK.close(); }); PACK.change = () => { const h = held(); if (!h) S.was = null; settle(); foot(); }; pics();
window.PackShackMaker = { S, get V() { return V; }, get idle() { return !want && !side.length && !job; }, chance, shuffle, link: (as = S.as) => link(S.item, as) };   // for tests
