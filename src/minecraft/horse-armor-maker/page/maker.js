// The horse armor maker, on one still screen: the horse, its four slots, the choices with a picture each, and the bar. Josie's page (the horse armor chat), with Pack Shack's own bar and My pack in place of its download.
/* T.slots: a code or null for leather, iron, gold and diamond. T.names: what somebody called one, in place of its own name. T.at: the slot on show. T.wolf: the slot whose matching wolf armor goes into the pack too.
   T.over: the name of the one in the pack whose place the picked one takes. A picked card leaves { start: id } in localStorage (static/pack-shack/catalog.js) */
import A from '../gen/horse-armor.js'; import S from '../gen/shared/horse-shape.js'; import { el, icon, btn, on, round, keepFocus } from './dom.js'; import { O, DESIGN, COLOR } from './facts.js'; import { fill, idle } from './draw.js'; import { dress, drawWolf } from './work.js'; import { SLOTS, WOLF, clean, nameOf, read as code, ready } from './items.js'; import { link, read as follow } from './links.js'; import { title } from './names.js'; import { picture } from './packs.js';
const PACK = window.PackShack, KEY = 'grug.packshack.horse-armor.v1', bench = document.getElementById('bench');
const SLOT = Object.fromEntries(O.slots.map(s => [s.id, s.name])), METAL = { leather: '#A06540', iron: '#C9CED1', gold: '#F0C24A', diamond: '#5BD3C8' }, NATURE = { leather: 'copper', iron: 'iron', gold: 'gold', diamond: 'frost' }, any = l => l[Math.floor(Math.random() * l.length)], number = () => 1 + Math.floor(Math.random() * 99999);
const SHORT = { chess_queen: 'Queen', diamond_shape: 'Diamond', tree_evergreen: 'Tree', lightning_bolt: 'Lightning', paw_print: 'Paw' };

/* ---- what is being made ---- */
const none = () => ({ leather: null, iron: null, gold: null, diamond: null }), T = { slots: none(), names: {}, at: 'iron', size: 16, wolf: null, over: '', locks: {}, tab: 'design', dye: null, era: 'new', mine: true }, past = [];
const keep = () => { try { const { slots, names, at, size, wolf, locks, over } = T; localStorage.setItem(KEY, JSON.stringify({ slots, names, at, size, wolf, locks, over })); } catch { } };
/* what the pack holds, as the page keeps it. The matching wolf armor there is ours only as long as nobody has changed it on the wolf armor page: what a visitor made there wins */
const held = s => clean(PACK.items()[s]), wolfItem = () => { const i = PACK.item(WOLF); return i && i.t === 'wolf-armor' && i.params ? i : null; }, ours = () => { const i = wolfItem(); return i && i.with === 'horse' ? i : null; }, theirs = () => { const i = wolfItem(); return i && i.with !== 'horse' ? i : null; };
function pull() { T.slots = none(); T.names = {}; T.wolf = null; for (const s of SLOTS) { const h = held(s); if (h) { T.slots[s] = h.params.code; T.size = h.params.size; if (h.name && h.name !== title(h.params.code)) T.names[s] = h.name; } } const w = ours(); if (w) T.wolf = SLOTS.find(s => T.slots[s] && A.wolf(T.slots[s]) === w.params.code) || null; }
/* a new one goes into the first slot that is free in the pack, iron first */
function begin(c, size) { pull(); if (size) T.size = size; T.at = ['iron', 'gold', 'diamond', 'leather'].find(s => !T.slots[s]) || 'iron'; T.over = held(T.at) ? nameOf(held(T.at)) : ''; T.slots[T.at] = c; delete T.names[T.at]; }
try { const o = JSON.parse(localStorage.getItem(KEY)); if (o && typeof o === 'object') {
  if (o.size === 8) T.size = 8; for (const k of ['design', 'color', 'pattern']) if (o.locks && o.locks[k]) T.locks[k] = 1;
  if (typeof o.start === 'string' && ready(o.start)) begin(ready(o.start)); else { for (const s of SLOTS) { T.slots[s] = o.slots && o.slots[s] ? code(o.slots[s]) : null; if (T.slots[s] && o.names && typeof o.names[s] === 'string') T.names[s] = o.names[s].slice(0, 40); } if (SLOTS.includes(o.at)) T.at = o.at; if (T.slots[o.wolf]) T.wolf = o.wolf; if (typeof o.over === 'string') T.over = o.over.slice(0, 40); }
} } catch { }
const now = () => A.resolve(T.slots[T.at]), snap = () => JSON.stringify([T.slots, T.at, T.size, T.wolf, T.names]), step = () => { past.push(snap()); if (past.length > 80) past.shift(); };
const settle = () => { if (!T.slots[T.at]) T.at = SLOTS.find(s => T.slots[s]) || 'iron'; if (T.at !== 'leather' && T.tab === 'dye') T.tab = 'design'; if (T.wolf && !(T.slots[T.wolf] && A.wolf(T.slots[T.wolf]))) T.wolf = null; };
function put(c, own) { if (!c) return; step(); T.slots[T.at] = A.resolve(c).code; if (!own) delete T.names[T.at]; settle(); all(); }   // own: the name somebody gave it stays
const change = o => { const n = now(); put([o.design || n.design, o.color || n.color, o.pattern || n.pattern, o.seed || n.seed].concat((o.pattern || n.pattern) === 'emblem' ? o.emblem || n.emblem || 'star' : []).join('.'), true); };
function chance() { const n = now(), h = {}; for (const k in T.locks) { h[k] = n[k]; if (k === 'pattern' && n.pattern === 'emblem') h.emblem = n.emblem; } let r; for (let i = 0; i < 30; i++) { r = A.roll(number(), h); if (h.design || r.design !== n.design) break; } put(r.code); }
function shuffle() {   // only what the open tab is about
  const n = now(); if (T.tab === 'dye') { T.dye = any(O.dyes.filter(d => d.id !== T.dye)).id; return all(); } if (T.tab === 'emblem') return change({ pattern: 'emblem', emblem: any(O.emblems.filter(e => e.id !== n.emblem)).id });
  if (T.tab === 'pattern') return change({ pattern: any(DESIGN[n.design].suits.filter(p => p !== n.pattern && p !== 'emblem')), seed: number() }); change({ [T.tab]: any((T.tab === 'design' ? O.designs : O.colors).filter(x => x.id !== n[T.tab])).id });
}
function undo() { const p = past.pop(); if (!p) return; [T.slots, T.at, T.size, T.wolf, T.names] = JSON.parse(p); settle(); all(); }

/* ---- the page ---- */
const canvas = el('canvas', { class: 'ha-gl', tabindex: 0, role: 'img' }), stage = el('div', { class: 'ha-stage' }, canvas, el('div', { class: 'ha-tl' }), el('div', { class: 'ha-tr' }), el('div', { class: 'ha-low' }));
const root = el('div', { class: 'ha' }, stage, el('div', { class: 'ha-side' }, el('div', { class: 'ha-slots', role: 'group', 'aria-label': 'Slots' }), el('div', { class: 'ha-head' }), el('div', { class: 'ha-tabs', role: 'tablist' }), el('div', { class: 'ha-body' }), el('div', { class: 'ha-turn' })), el('div', { class: 'ha-bar' })), $ = s => root.querySelector(s); bench.replaceChildren(root);
const what = (c, slot = T.at) => ({ code: c, size: T.size, slot: slot === 'leather' ? 'leather' : 'iron', ...(slot === 'leather' ? { dye: T.dye, era: T.era } : {}) });

/* ---- the visitor's own horse, when My pack holds one: the first. Its picture comes from the horse maker's own worker ---- */
const mine = { key: '', pic: null, name: '' };
function stable() {
  const i = [1, 2, 3, 4, 5, 6, 7].map(n => PACK.item('horses/horse_' + n)).find(Boolean), p = i && i.t === 'horse' && i.params, k = p && typeof p.code === 'string' ? JSON.stringify([p.code, T.size]) : ''; if (mine.key === k) return; mine.key = k; if (!k) { mine.pic = null; return; }
  try { const w = new Worker('/static/pack-shack/horses/worker.js'); w.onmessage = ({ data }) => { w.terminate(); if (mine.key !== k || !data.r) return; mine.pic = { ...data.r, kind: 'horse' }; mine.name = String(i.name || 'My horse'); buttons(); }; w.onerror = e => { e.preventDefault?.(); w.terminate(); }; w.postMessage({ n: 1, job: { what: { code: p.code, size: T.size, tex: true } } }); } catch { }
}

/* ---- the big view: turned by dragging, nearer with the wheel or two fingers. A little softer while it moves, sharp when it stands still ---- */
let yaw = 42, pitch = 14, near = 1, walk = 0, walking = false, spinning = false, wait = 0, last = 0, touch = null; const hold = new Map(), phone = matchMedia('(max-width:860px) and (max-aspect-ratio:1/1)'), second = document.createElement('canvas');
function paint() {
  wait = 0; const r = stage.getBoundingClientRect(); if (r.width < 20 || !root.isConnected) return; const moves = hold.size || walking || spinning || Math.abs(walk) > .01, dpr = window.devicePixelRatio || 1, q = Math.min(dpr, 2, Math.sqrt((moves ? 3.2e5 : 1.5e6) / (r.width * r.height))), w = Math.max(1, Math.round(r.width * q)), h = Math.max(1, Math.round(r.height * q));
  const pal = T.wolf === T.at && A.wolf(T.slots[T.at]), low = (phone.matches ? 40 : $('.ha-low').offsetHeight || 0) * q * .5, wide = pal ? 66 : 45, s = Math.min(w / wide, (h - low * 2) / 43) * near, px = canvas.getContext('2d'), swing = Math.sin(walk);
  const pic = S.render(dress(what(T.slots[T.at]), T.mine && mine.pic), { width: w, height: h, yaw, pitch, scale: s, x: pal ? 9.5 * s : 0, y: s - low, soft: .3, pose: S.stride(swing) }); canvas.width = w; canvas.height = h; px.putImageData(new ImageData(pic.data, w, h), 0, 0);
  if (pal) { second.width = w; second.height = h; const g = drawWolf(pal, T.size, { width: w, height: h, yaw, pitch, scale: s, x: -20 * s, y: s - low + 10.4 * s * Math.cos(pitch * Math.PI / 180) }); second.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(g.data), w, h), 0, 0); px.drawImage(second, 0, 0); }
}
const look = () => { if (!wait) wait = requestAnimationFrame(paint); };
function loop(t) { if (!root.isConnected) return; const dt = Math.min(60, t - (last || t)); last = t; if (walking) walk += dt * .0052; else if (walk) { walk %= Math.PI; walk = walk > Math.PI / 2 ? Math.min(Math.PI, walk + dt * .006) : Math.max(0, walk - dt * .006); if (walk >= Math.PI) walk = 0; } if (spinning && !hold.size) yaw += dt * .024; if (!root.hidden) paint(); if (walking || spinning || walk) requestAnimationFrame(loop); else { last = 0; look(); } }
const go = () => { if (!last) requestAnimationFrame(loop); }, gap = () => { const [a, b] = [...hold.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]) || 1; }, zoom = k => { near = Math.max(.7, Math.min(4, near * k)); look(); };
canvas.addEventListener('pointerdown', e => { try { canvas.setPointerCapture(e.pointerId); } catch { } hold.set(e.pointerId, [e.clientX, e.clientY]); touch = hold.size === 2 ? gap() : null; });
canvas.addEventListener('pointermove', e => { const p = hold.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; hold.set(e.pointerId, [e.clientX, e.clientY]); if (hold.size === 2) { const g = gap(); if (touch) zoom(g / touch); touch = g; } else if (hold.size === 1) { yaw -= dx * .55; pitch = Math.max(-20, Math.min(80, pitch + dy * .4)); look(); } });
for (const n of ['pointerup', 'pointercancel']) canvas.addEventListener(n, e => { hold.delete(e.pointerId); touch = null; look(); });
canvas.addEventListener('wheel', e => { e.preventDefault(); zoom(Math.exp(-e.deltaY * (e.deltaMode ? .05 : .0014))); }, { passive: false }); canvas.addEventListener('dblclick', () => home());
canvas.addEventListener('keydown', e => { const k = { ArrowLeft: [9, 0], ArrowRight: [-9, 0], ArrowUp: [0, 7], ArrowDown: [0, -7] }[e.key]; if (k) { yaw += k[0]; pitch = Math.max(-20, Math.min(80, pitch + k[1])); look(); } else if (e.key === '+' || e.key === '=') zoom(1.15); else if (e.key === '-') zoom(1 / 1.15); else return; e.preventDefault(); });
const home = () => { yaw = 42; pitch = 14; near = 1; look(); };
function buttons() {
  keepFocus(stage, () => {
    $('.ha-tl').replaceChildren(el('div', { class: 'ha-pill', role: 'group', 'aria-label': 'Pixels' }, [8, 16].map(d => btn('', () => { if (T.size === d) return; step(); T.size = d; all(); }, { ...on(T.size === d), 'data-f': 'x' + d }, 'x' + d))));
    $('.ha-tr').replaceChildren(round('footsteps', 'Walk', () => { walking = !walking; buttons(); go(); }, on(walking)), round('rotate', 'Spin', () => { spinning = !spinning; buttons(); go(); }, on(spinning)), round('expand', 'Reset view', home));
    const pal = A.wolf(T.slots[T.at]); $('.ha-low').replaceChildren(...(T.at === 'leather' ? [el('div', { class: 'ha-pill', role: 'group', 'aria-label': 'Minecraft version' }, [['old', 'To 1.21.10'], ['new', '1.21.11 on']].map(([k, n]) => btn('', () => { T.era = k; all(); }, { ...on(T.era === k), 'data-f': k }, n)))] : []), ...(pal ? [btn('ha-fx', () => { step(); T.wolf = T.wolf === T.at ? null : T.at; all(); }, { ...on(T.wolf === T.at), 'data-f': 'wolf', title: 'Matching wolf armor', 'aria-label': 'Matching wolf armor' }, icon('paw_print'), el('span', {}, 'Matching wolf armor'))] : []), ...(mine.pic ? [btn('ha-fx ha-mine', () => { T.mine = !T.mine; buttons(); }, { ...on(T.mine), 'data-f': 'mine', title: 'On my horse: ' + mine.name, 'aria-label': 'On my horse' }, icon('chess_knight'), el('span', {}, 'My horse'))] : []));
  }); look();
}

/* ---- the four slots. An empty one, pressed, gets the same design in its own metal ---- */
const SMALL = { width: 168, height: 136, yaw: 46 };
function slots() {
  keepFocus($('.ha-slots'), () => $('.ha-slots').replaceChildren(...SLOTS.map(s => { const c = T.slots[s], old = $(`.ha-slots [data-f="slot${s}"] canvas`), cv = c && (old || el('canvas', { width: 1, height: 1 }));
    if (cv) fill(cv, what(c, s), SMALL); return btn('ha-slot' + (c ? '' : ' is-empty'), () => { if (!c) { step(); const n = now(); T.slots[s] = [n.design, NATURE[s], n.pattern, n.seed].concat(n.emblem || []).join('.'); } T.at = s; settle(); all(); }, { ...on(T.at === s), 'data-f': 'slot' + s, 'aria-label': c ? `${SLOT[s]}: ${called(s)}` : `${SLOT[s]}: add one` }, cv || icon('plus'), el('span', {}, el('i', { style: `background:${METAL[s]}` }), SLOT[s])); })));
}
function head() {
  const full = SLOTS.filter(s => T.slots[s]).length; keepFocus($('.ha-head'), () => { const u = round('arrow_uturn_up_left', 'Undo', undo), x = round('trash_can', `Empty the ${SLOT[T.at].toLowerCase()} slot`, () => { step(); T.slots[T.at] = null; delete T.names[T.at]; settle(); all(); }, { 'data-f': 'empty' }); u.disabled = !past.length; x.disabled = full < 2; $('.ha-head').replaceChildren(u, btn('g-btn g-btn--primary ha-random', chance, { 'data-f': 'random' }, icon('dice'), 'Random'), codeBox(), x); });
}

/* ---- the choices, dealt out over as many pages as they need: nothing scrolls ---- */
const TABS = [['design', 'Design'], ['color', 'Color'], ['pattern', 'Pattern'], ['emblem', 'Emblem'], ['dye', 'Dye']], page = {};
function choices() {
  const n = now(), own = (o, p) => [o.design || n.design, o.color || n.color, p || n.pattern, n.seed].concat((p || n.pattern) === 'emblem' ? o.emblem || n.emblem || 'star' : []).join('.');
  if (T.tab === 'design') return O.designs.map(d => ({ id: d.id, name: d.name, on: n.design === d.id, what: what(own({ design: d.id })), act: () => change({ design: d.id }) }));
  if (T.tab === 'color') return O.colors.map(c => ({ id: c.id, name: c.name, on: n.color === c.id, what: what(own({ color: c.id })), act: () => change({ color: c.id }) }));
  if (T.tab === 'pattern') return O.patterns.filter(p => p.id !== 'emblem').map(p => ({ id: p.id, name: p.name, on: n.pattern === p.id, what: what(own({}, p.id)), act: () => change({ pattern: p.id }) }));
  if (T.tab === 'dye') return [{ id: 'none', name: 'No dye', on: !T.dye, what: { ...what(T.slots.leather), dye: null }, act: () => { T.dye = null; all(); } }, ...O.dyes.map(d => ({ id: d.id, name: d.name, on: T.dye === d.id, what: { ...what(T.slots.leather), dye: d.id }, act: () => { T.dye = d.id; all(); } }))];
  return O.emblems.map(e => ({ id: e.id, name: SHORT[e.id] || e.name, on: n.emblem === e.id, what: { ...what(own({ emblem: e.id }, 'emblem')), slot: 'iron' }, view: { width: 168, height: 136, yaw: 90, pitch: 0, scale: 13, x: -134, y: 6 }, act: () => change({ pattern: 'emblem', emblem: e.id }) }));
}
function deal(n, w, h) {   // the biggest tiles that all fit on one page, or else as many as go on a page
  const G = 8, high = c => { const t = (w - G * (c - 1)) / c; return Math.min(132, w < 380 ? t * .62 + 18 : t * .74 + 22); }; for (let c = 2; c <= 6; c++) { const t = (w - G * (c - 1)) / c; if (t < 78) break; const r = Math.ceil(n / c); if (r * (high(c) + G) - G <= h) return { c, r, h: Math.min(140, (h + G) / r - G) }; }
  const c = Math.max(2, Math.floor((w + G) / (w < 380 ? 72 + G : 88 + G))), r = Math.max(1, Math.floor((h + G) / (Math.min(high(c), h) + G))); return { c, r, h: Math.min(140, (h + G) / r - G) };
}
let shown = '';
function panel(turned) {
  if (!T.slots[T.at]) return; const L = TABS.filter(t => t[0] !== 'dye' || T.at === 'leather'), body = $('.ha-body'), all = choices(), D = deal(all.length, body.clientWidth || 360, body.clientHeight || 300), size = D.c * D.r, pages = Math.ceil(all.length / size), at = Math.max(0, all.findIndex(x => x.on));
  if (page[T.tab] == null || !turned && shown !== T.tab + size) page[T.tab] = Math.floor(at / size); page[T.tab] = Math.min(pages - 1, page[T.tab]); shown = T.tab + size; const p = page[T.tab];
  keepFocus(root, () => {
    $('.ha-tabs').replaceChildren(...L.map(([k, name]) => btn('', () => { T.tab = k; shown = ''; panel(); }, { role: 'tab', 'aria-selected': String(T.tab === k), 'data-f': 'tab' + k }, name)));
    const old = new Map([...body.querySelectorAll('.ha-tile')].map(b => [b.dataset.f, b.querySelector('canvas')])); body.style.cssText = `--cols:${D.c};--high:${Math.floor(D.h)}px`;
    body.replaceChildren(...all.slice(p * size, p * size + size).map(x => { const f = T.tab + x.id, cv = old.get(f) || el('canvas', { width: 1, height: 1, 'aria-hidden': 'true' }); fill(cv, x.what, x.view || SMALL); return btn('ha-tile', () => { if (!x.on) x.act(); }, { ...on(x.on), 'data-f': f }, cv, el('span', {}, x.name)); }));
    const key = T.tab === 'emblem' ? 'pattern' : T.tab, to = i => { page[T.tab] = i; panel(true); }, prev = round('arrow_left', 'Previous page', () => to(p - 1)), next = round('arrow_right', 'Next page', () => to(p + 1)); prev.disabled = p === 0; next.disabled = p === pages - 1;
    $('.ha-turn').replaceChildren(btn('g-btn ha-mix', shuffle, { 'data-f': 'mix' }, icon('dice'), 'Shuffle ', el('span', {}, L.find(t => t[0] === T.tab)[1].toLowerCase())), ...(key === 'dye' ? [] : [round(T.locks[key] ? 'lock' : 'unlock', T.locks[key] ? `Random leaves the ${key} as it is` : `Lock the ${key}`, () => { T.locks[key] ? delete T.locks[key] : T.locks[key] = 1; keep(); panel(true); }, { ...on(T.locks[key]), 'data-f': 'lock' })]),
      el('div', { class: 'ha-pages', hidden: pages < 2 }, prev, el('span', {}, Array.from({ length: pages }, (_, i) => btn('', () => to(i), { 'aria-label': `Page ${i + 1} of ${pages}`, 'aria-current': String(i === p), tabindex: -1 }))), next));
  });
}
{ const body = $('.ha-body'); let at = null, sum = 0, rest = 0; const by = d => { const b = root.querySelectorAll('.ha-pages .ha-ic')[d > 0 ? 1 : 0]; if (b && !b.disabled && b.getClientRects().length) b.click(); };   // a finger or the wheel turns the page too
  body.addEventListener('pointerdown', e => { at = e.pointerType === 'mouse' ? null : [e.clientX, e.clientY]; }); body.addEventListener('pointerup', e => { if (!at) return; const dx = e.clientX - at[0], dy = e.clientY - at[1]; at = null; if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) { const stop = v => { v.preventDefault(); v.stopPropagation(); }; body.addEventListener('click', stop, { capture: true, once: true }); setTimeout(() => body.removeEventListener('click', stop, true), 60); by(-dx); } });
  body.addEventListener('wheel', e => { if (e.ctrlKey || e.timeStamp - rest < 380) return; sum += e.deltaY + e.deltaX; if (Math.abs(sum) < 30) return; by(sum); sum = 0; rest = e.timeStamp; }, { passive: true }); }

/* the code: the same one makes the same armor again. Wolf armor codes work too */
const codeBox = () => el('input', { class: 'g-input ha-code', 'aria-label': 'Armor code', title: 'The same code makes the same armor again', 'data-f': 'code', value: T.slots[T.at], maxlength: 80, autocomplete: 'off', autocapitalize: 'none', spellcheck: 'false', onfocus: e => e.target.select(), onkeydown: e => { if (e.key === 'Enter') e.target.blur(); }, onchange: e => { const v = code(e.target.value); if (v) put(v); else e.target.value = T.slots[T.at]; } });
const called = (s = T.at) => T.names[s] || title(T.slots[s]), nameBox = () => el('input', { class: 'g-input ha-name', 'aria-label': 'Name', title: 'Name', 'data-f': 'name', value: called(), maxlength: 40, autocomplete: 'off', spellcheck: 'false', onkeydown: e => { if (e.key === 'Enter') e.target.blur(); }, onchange: e => { const v = e.target.value.trim(); step(); if (v && v !== title(T.slots[T.at])) T.names[T.at] = v; else delete T.names[T.at]; all(); } });

/* ---- My pack: every filled slot goes in, and an emptied one comes out ---- */
const pal = () => T.wolf ? A.wolf(T.slots[T.wolf]) : null, same = s => { const h = held(s), c = T.slots[s]; return h ? h.params.code === c && h.params.size === T.size && nameOf(h) === called(s) : !c; }, paired = () => { const w = ours(), c = pal(); return !!theirs() || (w ? w.params.code === c && w.params.size === T.size : !c); };
const photo = (d) => { const cv = el('canvas', { width: d.width, height: d.height }); cv.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(d.data), d.width, d.height), 0, 0); return cv.toDataURL('image/png'); };
function save() {
  const next = {}; for (const s of SLOTS) { if (same(s)) continue; if (!T.slots[s]) { next[s] = null; continue; } const i = { t: 'horse-armor', name: called(s), params: { code: T.slots[s], size: T.size } }; i.pic = photo(picture(s, i)); next[s] = i; }
  if (!paired()) { const c = pal(); if (!c) next[WOLF] = null; else { const w = A.resolve(c); next[WOLF] = { t: 'wolf-armor', name: `${COLOR[w.color].name} ${DESIGN[w.design].name.toLowerCase()} armor`, params: { code: c, size: T.size }, with: 'horse', pic: photo(drawWolf(c, T.size, { width: 96, height: 96, yaw: 38, pitch: 16, scale: 3.5, x: -3, y: 2 })) }; } }
  T.over = ''; PACK.put(next, '' /* the bar says it */); keep(); bar();
}
/* "Add more to your pack": the page's own picture cards, over the bar */
function more(e) {
  const old = root.querySelector('.ha-more'), b = e.currentTarget; if (old) return old.shut(); const cards = document.querySelector('.ps-more .ps-small'); if (!cards) return;
  const box = el('div', { class: 'ha-more', role: 'dialog', 'aria-label': 'Add more to your pack' }, [...cards.children].map(c => { const k = c.cloneNode(true); k.querySelectorAll('img').forEach(i => i.removeAttribute('loading')); return k; })), away = e => { if (!box.contains(e.target) && !e.target.closest('[data-f=more]')) box.shut(); };
  box.shut = () => { box.remove(); document.removeEventListener('pointerdown', away, true); const m = $('[data-f=more]'); m.setAttribute('aria-expanded', 'false'); m.focus({ preventScroll: true }); };
  box.addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); box.shut(); } }); root.append(box); b.setAttribute('aria-expanded', 'true'); document.addEventListener('pointerdown', away, true); box.querySelector('a')?.focus({ preventScroll: true });
}
function bar() {
  const had = SLOTS.filter(held), done = SLOTS.every(same) && paired(), main = done ? ['checkmark', 'In my pack', () => PACK.open()] : had.every(same) && (!ours() || paired()) ? ['backpack', 'Add to my pack', save] : ['checkmark', 'Save changes', save];
  const note = T.over && !done ? ['It takes the place of ', T.over] : T.wolf && theirs() ? ['Your own wolf armor stays: ', String(theirs().name || 'wolf armor').slice(0, 40)] : null;
  keepFocus($('.ha-bar'), () => $('.ha-bar').replaceChildren(btn('g-btn ha-back', () => document.querySelector('[data-again-pick]')?.click(), { 'data-f': 'again', 'aria-label': 'Pick another', title: 'Pick another' }, icon('arrow_left'), el('span', {}, 'Pick another')), nameBox(), el('p', { class: 'ha-note' }, note && [note[0], el('b', {}, note[1]), '.']),
    btn('g-btn ha-add', more, { 'data-f': 'more', 'aria-haspopup': 'dialog', 'aria-expanded': 'false' }, icon('plus'), el('span', {}, 'Add more', el('span', { class: 'ha-long' }, ' to your pack'))), btn('g-btn g-btn--ink ha-get', main[2], { 'data-f': 'go' }, icon(main[0]), el('span', {}, main[1]))));
}

function all() { settle(); keep(); stable(); canvas.setAttribute('aria-label', `${called()}, in 3D. Drag it, or use the arrow keys, to turn it.`); slots(); head(); buttons(); panel(true); bar(); }

/* ---- start ---- */
/* #iron: the one in the pack, from My pack's pencil. #storm-ironside-horse-armor and the like: a link to one exact armor (links.js) */
function hash() { const h = location.hash.slice(1); if (!h) return false; history.replaceState(null, '', location.pathname + location.search); const f = SLOTS.includes(h) ? null : follow(h); if (!f && !(SLOTS.includes(h) && held(h))) return false; if (Object.values(T.slots).some(Boolean)) step(); if (f) begin(f.code, f.size); else { pull(); T.at = h; T.over = ''; } shown = ''; for (const k in page) delete page[k]; settle(); all(); return true; }
if (!hash()) { if (!Object.values(T.slots).some(Boolean)) { pull(); if (!Object.values(T.slots).some(Boolean)) T.slots[T.at] = 'plate.steel.trim.11'; } settle(); all(); }
const eye = new ResizeObserver(() => { look(); panel(true); }); eye.observe(stage); eye.observe($('.ha-body')); document.fonts?.ready.then(() => panel(true));
addEventListener('hashchange', () => { if (hash()) PACK.close(); }); PACK.change = () => { if (T.over && !held(T.at)) T.over = ''; stable(); buttons(); bar(); };
window.PackShackMaker = { T, get idle() { return idle() && !wait && (!mine.key || !!mine.pic); }, get eye() { return [yaw, pitch, near, walk]; }, chance, link: () => link(T.slots[T.at], T.size) };   // for tests
