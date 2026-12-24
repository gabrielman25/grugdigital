// The swords and tools maker inside Pack Shack. static/pack-shack/shack.js loads it into #bench and keeps the pack (window.PackShack);
// this file holds what is being made, the 3D view and the choices. Heavy work happens in worker.js.
import * as THREE from 'three';
import { Viewer } from './viewer.js'; import { skin } from './skin.js'; import { menu } from './menu.js'; import { color } from './color.js'; import { readPack } from './pack.js'; import { roll } from './roll.js'; import { KINDS, SUITS, EFFECTS, kind, designs, designKey, designOf, full, usesOf, glyph } from './kinds.js'; import { TIERS, itemOf, LOOK, clean } from './items.js';
const BASE = document.currentScript.src.replace(/[^/]*$/, ''), PACK = window.PackShack, bench = document.querySelector('#bench'), KEY = 'grug.packshack.tools.v1',
  FLOW = PACK.flow || null;   // inside the skin converter (/skins/, skins/kit/kit.js): see through to its fog, always one screen high, and its own way on
const el = (t, a = {}, ...c) => { const e = document.createElement(t); for (const [k, v] of Object.entries(a)) k === 'class' ? e.className = v : k.startsWith('on') ? e.addEventListener(k.slice(2), v) : v === true ? e.setAttribute(k, '') : v !== false && v !== undefined && e.setAttribute(k, v); e.append(...c); return e; };
const icon = n => { const t = document.createElement('template'); t.innerHTML = window.GRUG.icon(n); return t.content.firstChild; }, cap = s => s[0].toUpperCase() + s.slice(1), btn = (cls, act, a, ...c) => el('button', { type: 'button', class: cls, onclick: act, ...a }, ...c);
const round = (n, name, act, a = {}) => btn('tm-ic', act, { title: name, 'aria-label': name, 'data-f': name, ...a }, icon(n)), on = v => ({ 'aria-pressed': String(!!v) });
const ICONS = { sword: 'sword', pickaxe: 'pickaxe', axe: 'axe', shovel: 'shovel', mace: 'sledgehammer', hoe: 'sprout' };

/* ---- what is being made ----
   S.tools[kind]: { seed, made, style, params, effect }. S.look holds for the tool on show. S.at: where it sits in My pack, or null for a new one.
   S.edit: it was opened from the pack, so another design or Random still changes that one */
const VIEWS = [['free', 'Tool', 'cube'], ['body', 'Player', 'person_body'], ['hand', 'First person', 'eye'], ['slot', 'Slot', 'grid_fine']];
const S = { kind: 'sword', tools: {}, look: { ...LOOK }, locks: {}, tab: 'Design', at: null, edit: false, slot: null, night: false, view: 'free' }, past = [], first = k => roll(k, kind(k).ready[0].name);
const toTool = it => ({ seed: it.seed, made: it.made, style: it.style, params: it.params, effect: it.effect });
try { const o = JSON.parse(localStorage.getItem(KEY)); if (o && kind(o.kind)) { S.kind = o.kind; for (const k of KINDS) { const c = clean({ t: k.id, look: o.look, ...o.tools?.[k.id] }); if (o.tools?.[k.id] && c) { S.tools[k.id] = toTool(c); S.look = c.look; } } S.locks = o.locks && typeof o.locks === 'object' ? o.locks : {}; S.night = !!o.night; if (VIEWS.some(v => v[0] === o.view) && !FLOW) S.view = o.view; S.at = typeof o.at === 'string' ? o.at : null; S.edit = !!o.edit; } } catch { }
for (const k of KINDS) S.tools[k.id] ||= first(k.id);
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify({ kind: S.kind, tools: S.tools, look: S.look, locks: S.locks, night: S.night, view: S.view, at: S.at, edit: S.edit })); } catch { } };
const now = () => S.tools[S.kind], nameOf = (k, t) => designs(k)[designOf(k, t)]?.name || kind(k).name, item = (k = S.kind, t = now(), look = S.look) => ({ t: k, name: nameOf(k, t), ...toTool(t), look: { ...look } });
const sig = it => { const c = clean(it); return c && JSON.stringify([c.t, c.made, KINDS.find(k => k.id === c.t).controls.map(q => c.params[q.id]), c.effect, c.look]); };
const kept = () => { const L = Object.keys(S.locks[S.kind] || {}), t = now(), ids = L.flatMap(id => id === 'design' ? [designKey(S.kind)] : id === 'runes' ? ['runes', 'letters', 'shuffle'] : [id]).filter(id => id && id !== 'effect' && t.params[id] !== undefined); return { ...(L.includes('design') ? { style: designOf(S.kind, t) } : {}), params: Object.fromEntries(ids.map(id => [id, t.params[id]])), ...(L.includes('effect') ? { effect: t.effect } : {}), ...(L.includes('runes') ? { made: t.made } : {}) }; };

/* ---- where it goes in the pack: one game item for each tool ---- */
const slots = (k = S.kind) => TIERS.map(([t, name]) => [`${t}_${itemOf(k)}`, `${name} ${itemOf(k)}`]), have = () => PACK.items(), free = () => slots().map(s => s[0]).find(s => !have()[s]) || slots()[0][0];
const fits = key => slots().some(s => s[0] === key), slot = () => S.slot && fits(S.slot) ? S.slot : S.at || free();
const settle = () => { if (S.at && (!have()[S.at] || !fits(S.at))) { S.at = null; S.edit = false; } if (S.slot && !fits(S.slot)) S.slot = null; };
const fresh = () => { S.at = S.slot = null; S.edit = false; }, another = () => { if (!S.edit) fresh(); };   // another design is another tool, unless one from the pack is being changed
function open(key) { const it = clean(have()[key]); if (!it) return false; step(); S.kind = it.t; S.tools[it.t] = toTool(it); S.look = it.look; S.at = key; S.edit = true; S.slot = null; shows[it.t] = null; all(); return true; }
function save() {
  settle(); const key = slot(), it = item(), was = have(), other = key !== S.at && was[key], next = { [key]: it }; if (S.at && S.at !== key) next[S.at] = other || null;
  const fresh1 = !S.at; PACK.put(next, fresh1 ? other ? 'Swapped' : 'Added' : 'Saved', fresh1 && !!other); S.at = key; S.slot = null; keep(); foot();
pics();
}

// the small picture of each tool in the pack, for My pack and the finish page. One that was missed (the page was left too soon) is made the next time
const drawing = new Set();
function pics() { const P = have(); for (const key of Object.keys(P)) { const it = P[key], s = sig(it); if (it.pic || !s || drawing.has(s)) continue; drawing.add(s); ask({ pic: it, size: 96 }).then(d => { const c = el('canvas', { width: 96, height: 96 }); c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(d.px.buffer), 96, 96), 0, 0); const url = c.toDataURL('image/png'); for (const [k, q] of Object.entries(have())) if (sig(q) === s) PACK.picture(k, url); }, () => { }).finally(() => drawing.delete(s)); } }

/* ---- the worker: what is on show first, then small pictures, then one random tool ahead of time ---- */
let w; const asked = new Map(), side = []; let job = null, want = null, ahead = null, n = 0, slow = false;
const send = (j, m) => { job = j; j.n = ++n; if (j.uses) asked.set(n, j.uses); w.postMessage({ n, ask: !!j.uses, ...m }); };
function pump() { if (!job) { if (want) { const j = want; want = null; send(j, { item: j.item, draft: slow }); } else if (side.length) { const j = side.shift(); send(j, j.m); } else if (ahead && !ahead.sent) { ahead.sent = true; send(ahead, { item: ahead.item }); } } busy(!!job && job !== ahead && !job.m); }
function done(err, d) { const j = job; job = null; err ? j?.no?.(new Error(err)) : j?.ok(d); pump(); }
function start() {
  w = new Worker(BASE + 'worker.js'); w.onmessage = ({ data: d }) => { if ('uses' in d) { const f = asked.get(d.n); asked.delete(d.n); return f?.(d.uses); } if (!job || d.n !== job.n) return; if (d.draft) { job.drafted = true; return job.ok(d); } if (d.ms) slow = d.ms > 380; done(d.err, d); };
  w.onerror = e => done(e.message || 'worker');
}
start();
// on a slow device nobody waits for what nobody will see: the random tool made ahead, or the finish of a tool that has changed again
const hurry = () => { if (slow && job && !job.m && (job === ahead || job.drafted)) { w.terminate(); asked.clear(); job = null; start(); } };
const ask = m => new Promise((ok, no) => { side.push({ m, ok, no }); pump(); });
const wordy = () => Array.from(crypto.getRandomValues(new Uint8Array(5)), v => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[v % 32]).join('');
const mark = () => JSON.stringify([S.kind, S.look, S.locks[S.kind], kept(), designOf(S.kind, now())]);
function build() { keep(); hurry(); ahead = null; const k = S.kind, t = now(); want = { item: item(), uses: ids => { if (S.tools[k] === t) trim(k, ids); }, ok: d => { if (S.kind !== k) return; show(d); if (!d.draft && !want) think(); }, no: () => PACK.say('That one didn\'t work') }; pump(); foot(); }
// another design each time, unless the design is locked
const next = () => { const k = kept(), was = designOf(S.kind, now()); let t; for (let i = 0; i < 9; i++) { t = roll(S.kind, wordy(), k); if (S.locks[S.kind]?.design || designOf(S.kind, t) !== was) break; } return t; };
function think() { const t = next(), k = S.kind, a = ahead = { mark: mark(), t, item: item(k, t), uses: ids => { a.ids = ids; if (S.tools[k] === t) trim(k, ids); }, ok: d => { a.d = d; if (a.go) { ahead = null; show(d); think(); } }, no: () => { if (a.go) build(); } }; pump(); }
function random() { step(); const a = ahead; another(); if (a && a.mark === mark() && a.sent) { S.tools[S.kind] = a.t; shows[S.kind] = a.ids || null; keep(); if (a.d) { show(a.d); think(); } else { a.go = true; busy(true); } } else { S.tools[S.kind] = next(); shows[S.kind] = null; build(); } head(); panel(); foot(); }
const step = () => { past.push(JSON.stringify([S.kind, S.tools[S.kind], S.look, S.at, S.edit])); if (past.length > 60) past.shift(); };
function undo() { const p = past.pop(); if (!p) return; const [k, t, look, at, edit] = JSON.parse(p); Object.assign(S, { kind: k, look, at, edit, slot: null }); S.tools[k] = t; shows[k] = null; settle(); all(); }
// settings that do nothing on this tool are not in the list. Never changed under a finger on a slider
const shows = {}, useful = id => (shows[S.kind] || usesOf(S.kind, designOf(S.kind, now())))?.includes(id) ?? true; let sliding = false, late = false;
function trim(k, ids) { const same = k === S.kind && ids && kind(k).controls.every(c => ids.includes(c.id) === useful(c.id)); if (ids) shows[k] = ids; if (k === S.kind && !same) sliding ? late = true : panel(); }

/* ---- the page ---- */
const stage = el('div', { class: 'tm-stage' }, el('canvas', { class: 'tm-gl', role: 'img' }), el('div', { class: 'tm-tl' }), el('div', { class: 'tm-tr' }), el('div', { class: 'tm-low' }), el('div', { class: 'tm-busy' })), $ = s => root.querySelector(s);
const root = el('div', { class: 'tm' + (FLOW ? ' is-flow' : '') }, stage, el('div', { class: 'tm-side g-card' }, el('div', { class: 'tm-kinds', role: 'group', 'aria-label': 'Tool' }), el('div', { class: 'tm-head' }), el('div', { class: 'tm-tabs', role: 'tablist' }), el('div', { class: 'tm-body', onscroll: () => turned() }), el('div', { class: 'tm-dots' }), el('div', { class: 'tm-foot' })));
const busy = v => stage.classList.toggle('is-busy', v);

/* ---- the 3D view. Without a graphics card, the worker's own drawing ---- */
const canvas = root.querySelector('.tm-gl'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches; let V = null, shown = null, spin = false, last = 0, seen = true, own = false, later = 0;
try { V = new Viewer(new THREE.WebGLRenderer({ canvas, antialias: true, alpha: !!FLOW, powerPreference: 'high-performance' })); V.play = !calm; V.night = S.night; V.open = !!FLOW; } catch { stage.classList.add('is-flat'); }
function show(d) { canvas.setAttribute('aria-label', nameOf(S.kind, now())); if (!V) { if (!d.draft) ask({ pic: item(), size: 512 }).then(p => { canvas.width = canvas.height = 512; canvas.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(p.px.buffer), 512, 512), 0, 0); }, () => { }); return; } shown = readPack(d.files)[0]; V.show(shown); bar(); }
const fit = () => { if (!V) return; const b = stage.getBoundingClientRect(); V.resize(Math.max(1, b.width), Math.max(1, b.height), Math.min(3, devicePixelRatio || 1)); };
// nothing is drawn while nothing moves, or while the view is scrolled away. A hidden tab gets no frames at all
const loop = t => { if (!root.isConnected) return; const dt = Math.min(100, t - last); last = t; if (seen) { V.pass(dt, calm); if (spin && !hold.size && (S.view === 'free' || S.view === 'body')) { V.az += dt * .03; V.dirty = true; } if (V.dirty || V.busy(t)) V.render(t); } requestAnimationFrame(loop); };
const swing = () => { clearTimeout(later); V.swing(performance.now()); };
// the player wears the visitor's own skin from the converter, or ours. Looked up when it is first shown
const dress = () => skin(BASE + 'player.png').then(k => { if (k) { V.wear(k); own = k.mine; bar(); } }, () => { });
async function view(m, first) {
  S.view = m; keep(); bar(); if (m === 'body') await dress(); if (S.view !== m) return; V.mode = m; V.home(); clearTimeout(later);
  if (!calm && (m === 'body' || m === 'hand')) later = setTimeout(() => { if (S.view === m) V.swing(performance.now()); }, first ? 1200 : 450);   // it shows its swing once
}
const hold = new Map(); let moved = 0, two = null, tapped = 0; const spread = () => { const [a, b] = [...hold.values()]; return { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; };
if (V) {
  canvas.addEventListener('pointerdown', e => { try { canvas.setPointerCapture(e.pointerId); } catch { } hold.set(e.pointerId, { x: e.clientX, y: e.clientY, pan: e.button > 0 || e.shiftKey }); if (hold.size === 1) moved = 0; two = hold.size === 2 ? spread() : null; });
  canvas.addEventListener('pointermove', e => { const p = hold.get(e.pointerId); if (!p) return; const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; moved += Math.abs(dx) + Math.abs(dy); if (hold.size === 2) { const s = spread(); if (two) { V.near(s.d / two.d); V.slide(s.x - two.x, s.y - two.y); } two = s; } else if (hold.size === 1) p.pan ? V.slide(dx, dy) : V.drag(dx, dy); });
  const up = e => { const had = hold.delete(e.pointerId); two = null; if (!had || e.type !== 'pointerup' || moved > 6 || hold.size) return; const t = performance.now(); const twice = t - tapped < 320; if (twice && V.mode !== 'hand') V.home(); else if (V.mode === 'hand' || V.mode === 'body') swing(); tapped = twice ? 0 : t; }; for (const t of ['pointerup', 'pointercancel']) canvas.addEventListener(t, up);
  canvas.addEventListener('wheel', e => { if (V.mode === 'hand' || V.mode === 'slot') return; e.preventDefault(); V.near(Math.exp(-e.deltaY * (e.deltaMode ? .05 : .0014))); }, { passive: false }); canvas.addEventListener('contextmenu', e => e.preventDefault());
}
function particles(v) { S.look = { ...S.look, particles: v }; if (v && now().effect.type === 'none') shuffle(['effect']); else { bar(); panel(); build(); } }
function bar() {
  keepFocus(stage, () => {
    $('.tm-tl').replaceChildren(el('div', { class: 'tm-pill', role: 'group', 'aria-label': 'Pixels' }, ...[8, 16].map(d => btn('', () => { S.look = { ...S.look, density: d }; bar(); build(); }, { ...on(S.look.density === d), 'data-f': 'x' + d }, 'x' + d))), btn('tm-fx', () => particles(!S.look.particles), { ...on(S.look.particles), 'data-f': 'fx', title: 'Particles', 'aria-label': 'Particles' }, icon('stars'), el('span', {}, 'Particles')));
    if (!V) return;
    const turns = S.view === 'free' || S.view === 'body', held = S.view === 'body' || S.view === 'hand';
    $('.tm-tr').replaceChildren(...(turns ? [round('rotate', 'Spin', () => { spin = !spin; bar(); }, on(spin))] : []), ...(S.view !== 'slot' ? [round('expand', 'Reset view', () => V.home())] : []), ...(FLOW ? [] : [round('moon', held ? 'Night' : 'Dark background', () => { V.night = S.night = !V.night; V.dirty = true; keep(); bar(); }, { ...on(V.night), 'data-f': 'night' })]), ...(V.moving ? [round(V.play ? 'pause' : 'play', V.play ? 'Pause' : 'Play', () => { V.play = !V.play; V.dirty = true; bar(); }, { 'data-f': 'play' })] : []));
    $('.tm-low').replaceChildren(...(S.view === 'body' && !own && !FLOW ? [el('a', { class: 'tm-fx tm-own', href: '/skins/', 'data-f': 'own' }, icon('shirt'), 'Use my skin')] : []), ...(held ? [btn('g-btn g-btn--primary tm-swing', swing, { 'data-f': 'swing' }, icon(ICONS[S.kind] || 'sword'), 'Swing')] : []),
      el('div', { class: 'tm-pill tm-views', role: 'group', 'aria-label': 'View' }, ...VIEWS.map(([m, name, i]) => btn('', () => view(m), { ...on(S.view === m), 'data-f': 'view' + m }, icon(i), name))));
    stage.classList.toggle('is-held', held); $('.tm-low').classList.toggle('is-hand', S.view === 'hand'); V.pad = $('.tm-views').offsetHeight + 16; V.dirty = true;
  });
}
// everything is drawn anew after a change: whoever uses a keyboard stays where they were
function keepFocus(box, act) { const f = box.contains(document.activeElement) ? document.activeElement.dataset.f : null; act(); if (f) box.querySelector(`[data-f="${CSS.escape(f)}"]`)?.focus({ preventScroll: true }); }

/* ---- the choices ---- */
let headed = false;   // the head shows the button for a new one, while one from the pack is being changed
const all = () => { head(); panel(); bar(); build(); };
function head() {
  headed = S.edit;
  keepFocus($('.tm-side'), () => {
    $('.tm-kinds').replaceChildren(...KINDS.map(k => btn('tm-kind', () => { if (S.kind === k.id) return; step(); S.kind = k.id; fresh(); all(); }, { ...on(S.kind === k.id), 'data-f': k.id }, icon(ICONS[k.id] || 'cube'), k.name)));
    const back = round('arrow_uturn_up_left', 'Undo', undo, { class: 'g-btn g-btn--icon' }); back.disabled = !past.length;
    $('.tm-head').replaceChildren(back, btn('g-btn g-btn--primary tm-random', random, { 'data-f': 'random' }, icon('dice'), 'Random'), ...(S.edit ? [round('plus', 'Make a new one', () => { fresh(); keep(); foot(); }, { class: 'g-btn g-btn--icon' })] : []));
  });
}
const set = (id, v, live) => { const t = now(); if (!live) step(); S.tools[S.kind] = { ...t, params: { ...t.params, [id]: v } }; if (id === designKey(S.kind)) shows[S.kind] = null; build(); };
const lock = (id, name) => { const L = S.locks[S.kind] ||= {}, b = round(L[id] ? 'lock' : 'unlock', `Lock ${name.toLowerCase()}`, () => { L[id] ? delete L[id] : L[id] = 1; keep(); think(); const n = lock(id, name); b.replaceWith(n); n.focus(); }, on(L[id])); return b; };
// new values for some settings, everything else stays. Colors still go with the parts that stay. Letters are drawn anew with the runes
function shuffle(ids) {
  step(); const t = now(), old = JSON.stringify(ids.map(i => i === 'effect' ? t.effect : t.params[i])); let r;
  for (let k = 0; k < 12; k++) { const params = Object.fromEntries(Object.entries(t.params).filter(([i]) => !ids.includes(i))); r = roll(S.kind, wordy(), { params, ...(ids.includes(designKey(S.kind) || 'design') && !S.locks[S.kind]?.design ? {} : { style: designOf(S.kind, t) }), ...(ids.includes('effect') ? {} : { effect: t.effect }) }); if (ids.includes('gem') && ids.length === 1 && r.params.gem === 'none') continue; if (JSON.stringify(ids.map(i => i === 'effect' ? r.effect : r.params[i])) !== old) break; }
  const runes = ids.includes('runes'), own = 'shuffle' in t.params; if (runes && ids.length === 1) r.params.runes = t.params.runes === 'none' ? 'glow' : t.params.runes; if (runes && own) { r.params.letters = ''; r.params.shuffle = 1 + Math.floor(Math.random() * 999); }
  S.tools[S.kind] = { seed: t.seed, made: runes && !own ? wordy() : t.made, style: r.style, params: r.params, effect: r.effect }; if (ids.includes(designKey(S.kind))) shows[S.kind] = null; head(); bar(); panel(); build();
}
// a whole design at once. What is locked stays
function design(name) { step(); another(); shows[S.kind] = null; const d = designs(S.kind)[name], f = full(S.kind, name), k = kept(), id = designKey(S.kind); S.tools[S.kind] = { seed: d.name, made: 'A1', style: name, params: { ...f, ...k.params, ...(id ? { [id]: f[id] } : {}) }, effect: k.effect || { strength: 1, time: 2, color: null, ...d.effect } }; head(); panel(); build(); }

const row = (name, val, ctl, id) => el('div', { class: 'tm-row' }, el('div', { class: 'tm-name' }, el('span', {}, name), el('b', { class: 'g-num' }, val ?? ''), ...(ctl.matches('.g-switch') ? [ctl] : []), ...(id ? [round('dice', `Shuffle ${name.toLowerCase()}`, () => shuffle([id])), lock(id, name)] : [])), ...(ctl.matches('.g-switch') ? [] : [ctl]));
const fill = i => i.style.setProperty('--at', (i.value - i.min) / (i.max - i.min));
const range = (name, min, max, v, act, show = x => Math.round(x * 100) + '%', by = (max - min) / 50) => { const i = el('input', { type: 'range', class: 'g-range', min, max, step: by, value: v, 'aria-label': name, 'data-f': name }); let was = false; i.addEventListener('input', () => { sliding = true; fill(i); i.closest('.tm-row').querySelector('b').textContent = show(+i.value); act(+(+i.value).toFixed(3), was); was = true; }); fill(i); for (const e of ['change', 'pointerup', 'pointercancel', 'blur']) i.addEventListener(e, () => { was = false; sliding = false; if (late) { late = false; setTimeout(panel); } }); return [show(v), i]; };
const segs = (name, list, at, pick) => el('div', { class: 'tm-seg', role: 'group', 'aria-label': name }, ...list.map(([k, n]) => btn('', () => pick(k), { ...on(at === k), 'data-f': name + n }, n)));
// a list too long for buttons: the device's own list, and a step to either side to flick through it
const steps = (name, names, at, pick) => { const go = d => pick((at + d + names.length) % names.length); return el('div', { class: 'tm-steps' }, round('arrow_left', `Previous ${name.toLowerCase()}`, () => go(-1)), menu(el, name, names.map(label => ({ label })), at, pick, { cols: names.length > 7 ? 2 : 1 }), round('arrow_right', `Next ${name.toLowerCase()}`, () => go(1))); };
const paint = (name, k, label, c, at, pick) => btn('tm-color', () => pick(k), { title: label, 'aria-label': `${name}: ${label}`, 'data-f': name + k, ...on(at === k), style: c ? `background:${c}` : undefined }, ...(c ? [] : [icon(k === 'none' ? 'cross' : 'gem')]));
const TINTS = [['#ff5a3c', 'Red'], ['#ffb52e', 'Orange'], ['#5dff7a', 'Green'], ['#3cf0ff', 'Light blue'], ['#5a7bff', 'Blue'], ['#c05aff', 'Purple'], ['#ff4fc4', 'Pink'], ['#ffffff', 'White']];
const tint = (name, v, pick) => { const own = v && !TINTS.some(t => t[0] === v); return el('div', { class: 'tm-colors' }, paint(name, null, 'Same as the gem', null, v, pick), ...TINTS.map(([c, label]) => paint(name, c, label, c, v, pick)), color(el, name, v, { class: 'tm-color tm-any' + (own ? ' is-on' : ''), style: own ? `background:${v}` : undefined, inside: own ? [] : [icon('pipette')] }, pick, name + 'any')); };
const DEG = v => typeof v === 'number' ? v + '°' : v === 'none' ? 'None' : cap(String(v));
// the runes themselves: tap to choose them in order, tap again to take one out
function letters(c) { const v = now().params[c.id] || ''; return row(c.name, null, el('div', { class: 'tm-runes' }, ...c.list.map(l => { const M = glyph(l, now().params.runeSet), t = document.createElement('template'); t.innerHTML = `<svg viewBox="0 0 ${M[0].length} ${M.length}" aria-hidden="true"><path d="${M.flatMap((r, y) => [...r].map((q, x) => q === '#' ? `M${x} ${y}h1v1h-1z` : '')).join('')}"/></svg>`; const has = v.includes(l); return btn('', () => { set(c.id, has ? v.replace(l, '') : (v + l).slice(-c.most)); panel(); }, { 'aria-label': `Rune ${l.toUpperCase()}`, 'data-f': 'rune' + l, ...on(has) }, t.content.firstChild); }))); }
function control(c) {
  if (c.id === 'shuffle' || !useful(c.id)) return ''; if (c.kind === 'letters') return letters(c); const v = now().params[c.id], put = x => { set(c.id, x); panel(); };
  if (c.kind === 'number') { const [out, i] = range(c.name, c.min, c.max, v, (x, live) => set(c.id, x, live), String, c.step); return row(c.name, out, i, c.id); }
  if (c.kind === 'flag') return row(c.name, null, el('input', { type: 'checkbox', class: 'g-switch', checked: !!v, 'aria-label': c.name, 'data-f': c.id, onchange: () => put(!v) }), c.id);
  if (c.kind === 'color') return row(c.name, null, el('div', { class: 'tm-colors' }, ...c.list.map(k => paint(c.name, k, cap(k), c.colors[k], v, put))), c.id);
  return row(c.name, null, c.list.length > 6 ? steps(c.name, c.list.map(DEG), c.list.indexOf(v), i => put(c.list[i])) : segs(c.name, c.list.map(k => [k, DEG(k)]), v, put), c.id);
}
const look = (k, v) => { S.look = { ...S.look, [k]: v }; build(); }, pct = (name, k) => { const [o, i] = range(name, 0, 2, S.look[k], v => look(k, v)); return row(name, o, i); };
const mix = (name, L) => btn('g-btn tm-mix', () => { const X = S.locks[S.kind] || {}, ids = L.map(c => c.id).filter(id => !X[id] && !(X.design && id === designKey(S.kind)) && !(X.runes && (id === 'letters' || id === 'shuffle'))); if (ids.length) shuffle(ids); }, { 'data-f': 'mix' }, icon('dice'), 'Shuffle ' + name);
// where a setting goes. Settings added to the pack code later find their tab by their id
const gemmy = c => /gem|rune|letter|cut|count|shuffle/i.test(c.id), HANDLE = ['handle', 'shaft', 'end', 'grip', 'wrap', 'grip2', 'low', 'worn', 'pommel', 'neck', 'fabric', 'sway'], colored = c => c.kind === 'color' || c.id === 'finish', mine = f => kind(S.kind).controls.filter(f);
const ROW = KINDS.map(k => k.id), COLS = Math.max(...KINDS.map(k => Object.keys(designs(k.id)).length));
const PANELS = {
  Design() { const D = Object.entries(designs(S.kind)), at = designOf(S.kind, now()), y = ROW.indexOf(S.kind) / (ROW.length - 1) * 100; return [el('div', { class: 'tm-designs' }, ...D.map(([id, d], i) => btn('tm-design', () => design(id), { ...on(id === at), 'data-f': 'd' + id }, el('i', { style: `background-image:url(${BASE}designs.webp);background-size:${COLS * 100}% ${ROW.length * 100}%;background-position:${i / (COLS - 1) * 100}% ${y}%` }), el('span', {}, d.name)))),
    row('Keep this design', null, el('input', { type: 'checkbox', class: 'g-switch', checked: !!S.locks[S.kind]?.design, 'aria-label': 'Keep this design', 'data-f': 'keep', onchange: e => { const L = S.locks[S.kind] ||= {}; e.target.checked ? L.design = 1 : delete L.design; keep(); think(); } })),
    row('Seed', null, el('input', { class: 'g-input', 'aria-label': 'Seed', 'data-f': 'seed', value: now().seed, maxlength: 24, autocomplete: 'off', spellcheck: 'false', onchange: e => { const v = e.target.value.trim() || wordy(); step(); another(); shows[S.kind] = null; S.tools[S.kind] = roll(S.kind, v, kept()); head(); panel(); build(); } }))]; },
  Shape() { const L = mine(c => !colored(c) && !gemmy(c) && !HANDLE.includes(c.id)); return [mix('shape', L), ...L.map(control)]; },
  Handle() { const L = mine(c => HANDLE.includes(c.id)).sort((a, b) => HANDLE.indexOf(a.id) - HANDLE.indexOf(b.id)); return [mix('handle', L), ...L.map(control)]; },
  Gem() { const C = mine(gemmy), L = S.look, p = range('Pulse speed', 1, 12, 14 - L.pace, v => look('pace', 14 - v), String, 1); return [mix(C.some(c => c.id === 'runes') ? 'gem and runes' : 'gem', C), ...C.map(control), pct('Glow', 'glow'), row('Glow color', null, tint('Glow color', L.tint, v => { look('tint', v); panel(); })), pct('Glow pulse', 'breathe'), row('Pulse speed', p[0], p[1])]; },
  Colors() { const L = mine(c => colored(c) && !gemmy(c)); return [mix('colors', L), ...L.map(control), pct('Shading', 'shade')]; },
  Effects() { const f = now().effect, put = (o, live) => { const t = now(); if (!live) step(); S.tools[S.kind] = { ...t, effect: { ...t.effect, ...o } }; build(); }, list = ['none', ...SUITS[S.kind], ...EFFECTS.filter(e => !SUITS[S.kind].includes(e))], off = !S.look.particles || f.type === 'none', a = range('Strength', .4, 2, f.strength, (v, live) => put({ strength: v }, live)), b = range('Speed', 1, 5, 6 - f.time, (v, live) => put({ time: 6 - v }, live), String, 1);
    return [row('Effect', null, steps('Effect', list.map(DEG), off ? 0 : list.indexOf(f.type), i => { if (i) S.look = { ...S.look, particles: true }; put({ type: list[i] }); bar(); panel(); }), 'effect'), ...(off ? [] : [row('Strength', a[0], a[1]), row('Speed', b[0], b[1]), row('Color', null, tint('Color', f.color, v => { put({ color: v }); panel(); }))])]; }
};
/* The choices of a tab, side by side in pages, so there is never a scroll bar: arrows, dots, a swipe or the Tab key. On a phone's own Pack Shack page, where the page
   itself scrolls, they simply stand under each other */
const pages = {}, paged = () => FLOW || !matchMedia('(max-width:860px)').matches;
function panel() {
  keepFocus($('.tm-side'), () => {
    $('.tm-tabs').replaceChildren(...Object.keys(PANELS).map(t => btn('', () => { S.tab = t; delete pages[t]; panel(); if (paged()) return; const over = $('.tm-body').getBoundingClientRect().top - $('.tm-tabs').getBoundingClientRect().bottom; if (over < 0) scrollBy(0, over); }, { role: 'tab', 'aria-selected': String(S.tab === t), 'data-f': 'tab' + t }, t)));
    const box = $('.tm-body'), rows = PANELS[S.tab]().filter(Boolean); root.classList.toggle('is-paged', !!paged()); box.replaceChildren(...rows); $('.tm-dots').replaceChildren(); if (paged()) deal(box, rows);
  });
}
// the rows dealt out over pages as high as the panel
function deal(box, rows) {
  const H = box.clientHeight - parseFloat(getComputedStyle(box).paddingTop) - 2, W = box.clientWidth; if (H < 60) return; const out = []; let now = null, used = 0; const add = (e, h) => { if (!now || used + h > H) { out.push(now = el('div', { class: 'tm-page' })); used = 0; } now.append(e); used += h; };
  const grid = box.querySelector('.tm-designs'); let per = 0, tall = 0, lines = 1; if (grid) { const B = [...grid.children], top = B[0].offsetTop, cols = B.findIndex(b => b.offsetTop > top); tall = (cols > 0 ? B[cols].offsetTop : top + B[0].offsetHeight + 8) - top; lines = Math.max(1, Math.round((H + 8) / tall)); tall = Math.min(tall * 1.2, (H + 8) / lines); per = lines * (cols > 0 ? cols : B.length); }   // as many rows as fit, a little lower or higher so they fill the page
  const high = new Map(rows.map(r => [r, r.offsetHeight]));
  for (const r of rows) if (r === grid) { const B = [...grid.children]; for (let i = 0; i < B.length; i += per) { const g = el('div', { class: 'tm-designs', style: `grid-auto-rows:${tall - 8}px` }, ...B.slice(i, i + per)); now = null; add(g, Math.ceil(Math.min(per, B.length - i) / (per / lines)) * tall); } } else add(r, high.get(r));
  box.replaceChildren(...out); const n = out.length, on = out.findIndex(p => p.querySelector('.tm-design[aria-pressed=true]')), at = Math.min(n - 1, pages[S.tab] ??= Math.max(0, on)); box.scrollTo({ left: at * W, behavior: 'instant' });
  const go = i => box.scrollTo({ left: Math.max(0, Math.min(n - 1, i)) * W, behavior: calm ? 'instant' : 'smooth' });
  if (n > 1) $('.tm-dots').replaceChildren(round('arrow_left', 'Previous page', () => go(pages[S.tab] - 1)), el('span', {}, ...out.map((_, i) => btn('', () => go(i), { 'aria-label': `Page ${i + 1} of ${n}`, 'aria-current': String(i === at), tabindex: '-1' }))), round('arrow_right', 'Next page', () => go(pages[S.tab] + 1)));
}
function turned() { const box = $('.tm-body'), i = Math.round(box.scrollLeft / Math.max(1, box.clientWidth)); if (!paged() || i === pages[S.tab]) return; pages[S.tab] = i; [...$('.tm-dots').querySelectorAll('span button')].forEach((b, k) => b.setAttribute('aria-current', String(k === i))); }
// the game item it takes the place of: a plain shape in the color of its material. Not the game's own picture
const STUFF = { diamond: '#35c9c0', netherite: '#4b4247', iron: '#b9bdc2', golden: '#f0b92c', stone: '#85878a', wooden: '#9a6a3c' }, gameItem = k => { const i = icon(ICONS[k.split('_')[1]] || 'sword'); i.style.color = STUFF[k.split('_')[0]]; return i; };
// what it replaces in the game, and into the pack
function foot() {
  settle(); const key = slot(); const P = have(), other = key !== S.at && P[key], clean1 = S.at && key === S.at && sig(P[S.at]) === sig(item());
  const main = clean1 ? ['checkmark', 'In my pack', () => PACK.open()] : S.at ? ['checkmark', 'Save changes', save] : other ? ['arrows_clockwise', `Swap with ${other.name || 'it'}`, save] : ['backpack', 'Add to my pack', save];
  const go = FLOW ? [round('arrow_left', 'Back', () => FLOW.back(), { class: 'g-btn g-btn--icon g-btn--lg' }), btn('g-btn g-btn--primary g-btn--lg', () => { if (!clean1) save(); FLOW.next(); }, { 'data-f': 'go' }, 'Next')] : [btn('g-btn g-btn--ink g-btn--lg', main[2], { 'data-f': 'go' }, icon(main[0]), el('span', {}, main[1]))];
  keepFocus($('.tm-side'), () => $('.tm-foot').replaceChildren(
    el('div', { class: 'tm-slot' }, el('span', { 'aria-hidden': 'true' }, 'Replaces'), menu(el, 'Replaces', slots().map(([k, name]) => { const mine = P[k] && k !== S.at ? P[k] : null; return { label: name, note: mine?.name, pic: () => gameItem(k) }; }), slots().findIndex(q => q[0] === key), i => { S.slot = slots()[i][0]; foot(); }, { cols: 2, key: 'slot' })),
    el('div', { class: 'tm-go' }, ...go))); if (S.edit !== headed) head();
}

// the player and the tool as they stand now (empty: the player alone), on nothing: for the flow's last part
function shot(w, h, empty) { if (!V) return ''; const { w: W, h: H, pad, mode } = V, dpr = V.r.getPixelRatio(); V.mode = 'body'; V.pad = 0; V.resize(w, h, 1); V.bare = true; V.spot.visible = !empty; V.render(1e9); V.spot.visible = true; const url = canvas.toDataURL('image/png'); V.bare = false; V.mode = mode; V.pad = pad; V.resize(W, H, dpr); V.render(performance.now()); return url; }

/* ---- start ---- */
function hash() { const h = location.hash.slice(1); if (!h || FLOW) return false; history.replaceState(null, '', location.pathname + location.search); if (open(h)) return true; if (!kind(h)) return false; if (S.kind !== h) { step(); S.kind = h; fresh(); } all(); return true; }
bench.replaceChildren(root); let high = 0; const R = new ResizeObserver(() => { const h = (paged() ? $('.tm-body') : $('.tm-side')).offsetHeight * 1e4 + $('.tm-side').offsetWidth; if (h === high) return; high = h; if (!sliding) panel(); }); R.observe($('.tm-side')); R.observe($('.tm-body')); if (V) { new ResizeObserver(fit).observe(stage); fit(); requestAnimationFrame(loop); }
const asked1 = new URLSearchParams(location.search).get('skin') === '1'; if (asked1 || FLOW) S.view = 'body';   // from the skin converter
settle(); if (!hash()) all(); if (V) { new IntersectionObserver(L => { seen = L[L.length - 1].isIntersecting; V.dirty = true; }).observe(stage); view(S.view, true); const again = () => { if (S.view === 'body') dress(); }; addEventListener('storage', again); addEventListener('pageshow', e => { if (e.persisted) again(); }); }
addEventListener('hashchange', () => { if (hash()) PACK.close(); }); PACK.change = () => { settle(); foot(); }; pics();
window.PackShackMaker = { S, get V() { return V; }, get idle() { return !want && !side.length && (!job || job === ahead) && !ahead?.go; }, get shown() { return shown; }, get slow() { return slow; }, item, random, dress: () => V && dress(), again: () => { fresh(); keep(); foot(); }, open: key => open(key), shot };   // for tests
