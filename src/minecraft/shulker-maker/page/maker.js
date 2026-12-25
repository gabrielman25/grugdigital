// The shulker box maker inside Pack Shack. static/pack-shack/shack.js loads it into #bench and keeps the pack (window.PackShack); this file holds what is being made, the big view and the choices.
// The generator, the 3D box with its lid, the small pictures and the seventeen colors are the shulker box chat's; the page around them is the shield maker's and the headpiece maker's, so whoever knows one knows the others.
import { COLORS, FORMS, KINDS, SPEC, STYLES, WORDS, clean as settings, formsOf, random, Rng, trace } from '../gen/index.js'; import { ICONS } from '../gen/emblems.js'; import { width } from '../gen/text.js';
import { Viewer } from './viewer.js'; import { FACE, TABS, tidy, useful } from './rules.js'; import { ALL, BLANK, KEY as BOX, clean, dyeName, item, nameOf, ready, rolled, sig, worn } from './items.js'; import { read, link } from './links.js'; import { title } from './names.js'; import { swatch } from './facts.js';
import { menu } from '../../tool-maker/page/menu.js'; import { pager, more } from '../../shield-maker/page/screen.js'; import { drawing as pad } from '../../shield-maker/page/draw.js';
const BASE = document.currentScript.src.replace(/[^/]*$/, ''), PACK = window.PackShack, bench = document.querySelector('#bench'), KEY = 'grug.packshack.shulkers.v1', INTO = 'grug.packshack.shulkers.into', OF = Object.fromEntries(SPEC.map(c => [c.id, c])), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const el = (t, a = {}, ...c) => { const e = document.createElement(t); for (const [k, v] of Object.entries(a)) k === 'class' ? e.className = v : k.startsWith('on') ? e.addEventListener(k.slice(2), v) : v === true ? e.setAttribute(k, '') : v !== false && v !== undefined && v !== null && e.setAttribute(k, v); e.append(...c); return e; };
const svg = s => { const t = document.createElement('template'); t.innerHTML = s; return t.content.firstChild; }, icon = n => svg(window.GRUG.icon(n)), btn = (cls, act, a, ...c) => el('button', { type: 'button', class: cls, onclick: act, ...a }, ...c), on = v => ({ 'aria-pressed': String(!!v) });
const round = (n, name, act, a = {}) => btn('tm-ic', act, { title: name, 'aria-label': name, 'data-f': name, ...a }, icon(n)), wordy = () => Array.from(crypto.getRandomValues(new Uint8Array(5)), v => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[v % 32]).join(''), any = L => L[Math.floor(Math.random() * L.length)], J = JSON.stringify, css = c => 'rgb(' + c.map(Math.round) + ')', art = new Map();
const badge = id => { if (id === 'none') return icon('cross'); if (id === 'own') return icon('pencil'); if (id === 'text') return el('b', { class: 'xb-abc', 'aria-hidden': 'true' }, 'ABC'); let s = art.get(id); if (!s) { const I = ICONS[id]; art.set(id, s = `<svg class="g-icon" viewBox="0 0 16 16" aria-hidden="true"><path ${I.e ? 'fill-rule="evenodd" ' : ''}d="${I.p.map(L => { let d = ''; for (let i = 0; i < L.length; i += 2) d += (i ? 'L' : 'M') + L[i] + ' ' + L[i + 1]; return d + 'Z'; }).join('')}"/></svg>`); } return svg(s); };
const words = k => { const s = String(k).replace(/_/g, ' '); return s[0].toUpperCase() + s.slice(1); }, HUE = { rosegold: 'Rose gold', mossrock: 'Mossy rock', hivis: 'High vis', signred: 'Signal red', signgreen: 'Bottle green', redstone: 'Red rock', card: 'Cardboard', void: 'Night', blued: 'Blued steel', rose: 'Rose quartz' };
const isColor = c => c.type === 'color', isMark = c => c.type === 'icon', CHOICES = Object.fromEntries(SPEC.map(c => [c.id, c.options ? Object.keys(c.options) : isColor(c) ? [...Object.keys(c.extra), ...Object.keys(COLORS).filter(k => !k.startsWith('dye_'))] : isMark(c) ? [...Object.keys(c.extra), ...Object.keys(ICONS)] : []])), named = (c, v) => c.options?.[v] ?? c.extra?.[v] ?? HUE[v] ?? words(v);

/* ---- what is being made ----
   S.item: the seventeen boxes as My pack keeps them (items.js): the design they share, and the designs of single colors. A design's name is '' until somebody types one or it is a finished one
   S.dye: the box on show, 'none' or a dye. What is changed is the design that box wears: its own, or else the one they share
   S.mine: these are the boxes in the pack. S.edit: opened from the pack, so Random still changes those. S.was: the ones they took the place of, to put back
   S.drawing: the last drawing of one's own, so that Random never loses it */
const S = { item: null, dye: 'none', mine: false, edit: false, was: null, kind: 'all', locks: {}, tab: 'Box', open: null, night: false, view: 'box', lid: false, drawing: BLANK, mirror: true }, past = [];
/* "Pick one for red" leads to the catalog and back: then the pick is for that box alone. Only within this tab, and only once */
const into = () => { let k = null; try { k = sessionStorage.getItem(INTO); sessionStorage.removeItem(INTO); } catch { } return ALL.includes(k) && S.item?.params.own[k] ? k : null; };
const take = (d, density) => { const k = into(); if (k) { S.item = { ...S.item, params: { ...S.item.params, own: { ...S.item.params.own, [k]: { ...d, ...(S.item.params.own[k].plain ? { plain: true } : {}) } } } }; S.dye = k; } else { S.item = item(d, density); S.dye = 'none'; S.mine = S.edit = false; S.was = null; } };
/* the catalog leaves { start: a design } here (static/pack-shack/catalog.js) */
try {
  const o = JSON.parse(localStorage.getItem(KEY)); if (o && typeof o === 'object') {
    S.item = clean(o.item); if (S.item) { S.mine = !!o.mine; S.edit = !!o.edit; if (ALL.includes(o.dye)) S.dye = o.dye; } for (const k in o.locks || {}) if (OF[k]) S.locks[k] = 1; if (Object.hasOwn(KINDS, o.kind)) S.kind = o.kind;
    const fresh = typeof o.start === 'string' && ready(o.start); if (fresh) { take(fresh, o.density === 16 ? 16 : 8); S.kind = 'all'; S.locks = {}; } else if (!/-shulker-box$/.test(location.hash)) into();
    S.night = !!o.night; if (o.view === 'bag') S.view = 'bag'; if (/^[0-9a-f]{64}$/.test(o.drawing)) S.drawing = o.drawing;
  }
} catch { }
S.item ||= item(ready(Object.keys(STYLES)[0]));
const own = () => S.item.params.own, cur = () => worn(S.item, S.dye), look = () => cur().look, density = () => S.item.params.density, shared = () => worn({ ...S.item, params: { ...S.item.params, own: {} } }, 'none');
const write = p => { S.item = { ...S.item, params: { ...S.item.params, ...p } }; }, put = d => { if (d.look.mark === 'own' && d.look.drawing !== BLANK) S.drawing = d.look.drawing; if (own()[S.dye]) write({ own: { ...own(), [S.dye]: d } }); else { S.item = { ...S.item, name: d.name }; write({ seed: d.seed, look: d.look }); } };
const keep = () => { try { const { item, dye, mine, edit, kind, locks, night, view, drawing } = S; localStorage.setItem(KEY, J({ item, dye, mine, edit, density: density(), kind, locks, night, view, drawing })); } catch { } };
const step = () => { past.push(J([S.item, S.dye, S.mine, S.edit])); if (past.length > 80) past.shift(); };

/* ---- My pack: one set of shulker boxes, because the game has seventeen and this is all of them ---- */
const every = () => ALL.every(k => own()[k]), setName = it => ALL.every(k => it.params.own[k]) ? 'Shulker boxes, 17 designs' : nameOf(worn({ ...it, params: { ...it.params, own: {} } }, 'none')), packed = () => ({ ...S.item, name: setName(S.item), params: { ...S.item.params, own: Object.fromEntries(Object.entries(own()).map(([k, d]) => [k, { ...d, name: nameOf(d) }])) } });
const held = () => clean(PACK.items()[BOX]), alike = (a, b) => a && b && J(clean(a)) === J(clean(b)), settle = () => { if (!held()) S.mine = S.edit = false; };
function open() { const it = held(); if (!it) return false; step(); S.item = it; S.dye = 'none'; S.mine = S.edit = true; S.was = null; S.open = null; all(); return true; }
function save() { const old = held(); S.was = old && !S.mine ? PACK.items()[BOX] : null; PACK.put({ [BOX]: packed() }, '' /* the bar says it */); S.mine = true; keep(); foot(); pics(); }
function back() { const old = S.was; if (!old) return; S.was = null; PACK.put({ [BOX]: old }, ''); S.mine = S.edit = false; keep(); foot(); pics(); }
const making = new Set();   // the small picture for My pack and the finish page. One that was missed is made the next time
function pics() { const it = PACK.items()[BOX], s = it && sig(it); if (!s || it.pic || making.has(s)) return; making.add(s); ask({ pic: it, size: 96 }, true).then(d => { if (sig(PACK.items()[BOX]) === s) PACK.picture(BOX, put2(el('canvas'), d).toDataURL('image/png')); }, () => { }).finally(() => making.delete(s)); }

/* ---- the workers: the box on show first, then the small pictures. One is kept free for the box on show, so a page full of small pictures never holds it up ---- */
const crew = [], queue = [], most = Math.max(1, Math.min(4, (navigator.hardwareConcurrency || 2) - 1)); let made = 0;
function hire() { const h = { w: new Worker(BASE + 'worker.js'), job: null, own: !crew.length }, over = (err, d) => { const j = h.job; h.job = null; err ? j?.no(new Error(err)) : j?.ok(d); pump(); }; h.w.onmessage = ({ data }) => { if (h.job && data.n === h.job.n) over(data.err, data); }; h.w.onerror = e => { e.preventDefault?.(); over(e.message || 'worker'); }; crew.push(h); return h; }
function pump() { while (queue.length) { const i = queue.findIndex(j => j.first); let h = crew.find(h => !h.job && (i >= 0 ? h.own : !h.own || most === 1)) || (i >= 0 && crew.find(h => !h.job)); if (!h && crew.length < Math.max(2, most)) { h = hire(); if (h.own && i < 0 && most > 1) continue; } if (!h) return; const j = queue.splice(i >= 0 ? i : 0, 1)[0]; h.job = j; j.n = ++made; h.w.postMessage({ ...j.m, n: j.n }); } }
const ask = (m, first) => new Promise((ok, no) => { queue.push({ m, ok, no, first }); pump(); }), drop = is => { for (let i = queue.length; i--;) if (is(queue[i])) { const [j] = queue.splice(i, 1); j.no(new Error('gone')); } };   // whatever small picture is no longer on the page needn't be painted anymore
const put2 = (c, d) => { c.width = d.w; c.height = d.h; c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(d.px.buffer, d.px.byteOffset, d.px.length), d.w, d.h), 0, 0); return c; }, seen = new Map(), store = (k, p) => { seen.set(k, p); if (seen.size > 420) seen.delete(seen.keys().next().value); };
function small(m, cls = 'xb-thumb') { const c = el('canvas', { width: 1, height: 1, class: cls, 'aria-hidden': 'true' }), key = J(m), p = seen.get(key); if (p) put2(c, p); else ask(m).then(p => { store(key, p); put2(c, p); }, () => { }); return c; }

/* ---- the page ---- */
const stage = el('div', { class: 'tm-stage' }, el('canvas', { class: 'tm-gl', role: 'img' }), el('div', { class: 'xb-slots' }), el('div', { class: 'tm-tl' }), el('div', { class: 'tm-tr' }), el('div', { class: 'xb-dyes', role: 'group', 'aria-label': 'Color of the box' })), $ = s => root.querySelector(s);
const root = el('div', { class: 'tm sh am xb' }, stage, el('div', { class: 'tm-side g-card' }, el('div', { class: 'tm-head' }), el('div', { class: 'tm-tabs', role: 'tablist' }), el('div', { class: 'tm-body' }), el('div', { class: 'sh-dots' })), el('div', { class: 'tm-foot' }));
const turn = pager(el, $('.tm-body'), $('.sh-dots'), round), phone = matchMedia('(max-width:860px)');   // the choices, page by page. A phone: there the name and the seed are the first choice of the first tab. The same width is in the shield maker's screen.css
phone.addEventListener('change', () => all());
// everything is drawn anew after a change: whoever uses a keyboard stays where they were
function keepFocus(box, act) { const f = box.contains(document.activeElement) ? document.activeElement.dataset.f : null; act(); if (f) box.querySelector(`[data-f="${CSS.escape(f)}"]`)?.focus({ preventScroll: true }); }

/* ---- the big view. Without a graphics card, the worker's own picture. The camera moves only when somebody drags, pinches, uses the wheel or asks for Spin, as in the other makers ---- */
const canvas = $('.tm-gl'), hold = new Map(); let V = null, two = null, moved = 0, tapped = 0, last = 0, shownAt = 0, flat = 45, visible = true;
try { V = new Viewer(canvas, calm); V.night = S.night; V.move = 'still'; } catch { stage.classList.add('is-flat'); }
const dye = () => S.dye === 'none' || cur().plain ? null : S.dye;
function build() { keep(); const n = ++shownAt; canvas.setAttribute('aria-label', `${nameOf(cur())}, ${dyeName(S.dye).toLowerCase()}`); drop(j => j.first && j.big); const m = V ? { job: 'box', d: cur(), size: density(), dye: dye() } : { job: 'photo', d: cur(), size: density(), dye: dye(), w: 440, h: 440, turn: flat, tilt: 27, open: S.lid }, p = ask(m, true); queue.forEach(j => { if (j.m === m) j.big = true; });
  p.then(d => { if (n === shownAt) V ? V.show(d) : put2(canvas, d); }, () => { }); if (S.view === 'bag') slots(); }
const fit = () => { if (!V) return; const b = stage.getBoundingClientRect(); if (b.width) { V.lift = Math.min(.35, ($('.xb-dyes').offsetHeight + 14) / b.height); V.resize(b.width, b.height, Math.min(3, devicePixelRatio || 1)); } }, spread = () => { const [a, b] = [...hold.values()]; return { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; };
canvas.addEventListener('pointerdown', e => { try { canvas.setPointerCapture(e.pointerId); } catch { } hold.set(e.pointerId, { x: e.clientX, y: e.clientY, pan: e.button > 0 || e.shiftKey }); if (hold.size === 1) moved = 0; two = hold.size === 2 ? spread() : null; });
canvas.addEventListener('pointermove', e => { const p = hold.get(e.pointerId); if (!p) return; const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; moved += Math.abs(dx) + Math.abs(dy); if (!V) { flat += dx * .5; if (!queue.some(j => j.first)) build(); return; } if (hold.size === 2) { const s = spread(); if (two) { V.near(s.d / two.d); V.slide(s.x - two.x, s.y - two.y); } two = s; } else if (hold.size === 1 && moved > 3) p.pan ? V.slide(dx, dy) : V.drag(dx, dy); });
// a tap on the box opens and closes it, two quick ones put the view back
for (const t of ['pointerup', 'pointercancel']) canvas.addEventListener(t, e => { const had = hold.delete(e.pointerId); two = null; if (!had || e.type !== 'pointerup' || moved > 6 || hold.size) return; const now = performance.now(); if (V && now - tapped < 320) V.home(); tapped = now; lid(!S.lid); });
function lid(v) { S.lid = v; if (V) V.up = v; else build(); bar(); }
if (V) { canvas.addEventListener('wheel', e => { e.preventDefault(); V.near(Math.exp(-e.deltaY * (e.deltaMode ? .05 : .0014))); }, { passive: false }); canvas.addEventListener('contextmenu', e => e.preventDefault()); }
const loop = t => { if (!root.isConnected) return; const dt = Math.min(100, t - last); last = t; if (visible && S.view === 'box') V.tick(dt, hold.size); requestAnimationFrame(loop); };
// all seventeen, as they lie in the inventory
const wear = k => { const d = worn(S.item, k); return { job: 'icon', d, dye: k === 'none' || d.plain ? null : k, size: 96 }; }, show = k => { if (S.dye === k) return; S.dye = k; S.open = null; all(); }, said = k => dyeName(k) + (own()[k] ? ', a design of its own' : '');
function slots() { drop(j => j.m.slot); $('.xb-slots').replaceChildren(el('div', {}, ...ALL.map(k => btn('xb-slot', () => show(k), { ...on(S.dye === k), title: dyeName(k), 'aria-label': said(k), 'data-f': 'slot' + k }, small({ ...wear(k), slot: 1 }))))); }
function bar() {
  keepFocus(stage, () => {
    const bag = S.view === 'bag', look = v => () => { S.view = v; keep(); bar(); fit(); }; stage.classList.toggle('is-slots', bag); if (bag) slots(); else $('.xb-slots').replaceChildren();
    $('.tm-tl').replaceChildren(el('div', { class: 'tm-pill sh-px', role: 'group', 'aria-label': 'Pixels' }, ...[8, 16].map(d => btn('', () => { if (density() === d) return; step(); write({ density: d }); head(); bar(); build(); foot(); }, { ...on(density() === d), 'data-f': 'x' + d }, 'x' + d))),
      el('div', { class: 'tm-pill tm-views', role: 'group', 'aria-label': 'View' }, ...[['box', 'In 3D', 'cube'], ['bag', 'All 17', 'grid_fine']].map(([v, name, i]) => btn('', look(v), { ...on(S.view === v), 'data-f': 'view' + v, 'aria-label': name, title: name }, icon(i), el('span', {}, name)))),
      ...(bag ? [] : [btn('tm-fx', () => lid(!S.lid), { ...on(S.lid), 'data-f': 'lid', 'aria-label': S.lid ? 'Close the lid' : 'Open the lid', title: S.lid ? 'Close the lid' : 'Open the lid' }, icon('box'), el('span', {}, S.lid ? 'Close it' : 'Open it'))]));
    $('.tm-tr').replaceChildren(...(V && !bag ? [round('rotate', 'Spin', () => { V.move = V.move === 'spin' ? 'still' : 'spin'; bar(); }, on(V.move === 'spin')), round('expand', 'Reset view', () => V.home()), round('moon', 'Dark background', () => { V.night = S.night = !V.night; V.dirty = true; keep(); bar(); }, { ...on(V.night), 'data-f': 'night' })] : []));
    $('.xb-dyes').replaceChildren(...(bag ? [] : ALL.map(k => btn('tm-color' + (k === 'none' ? ' xb-plain' : '') + (own()[k] ? ' is-own' : ''), () => show(k), { ...on(S.dye === k), title: dyeName(k), 'aria-label': said(k), 'data-f': 'dye' + k, ...(k === 'none' ? {} : { style: `background:${css(swatch('dye_' + k))}` }) }))));
  });
}

/* ---- the choices ---- */
const all = () => { head(); panel(); bar(); build(); foot(); }, segs = (name, list, at, pick) => el('div', { class: 'tm-seg', role: 'group', 'aria-label': name }, ...list.map(([k, n]) => btn('', () => pick(k), { ...on(at === k), 'data-f': name + k }, n)));
/* what Random leaves alone: what is locked, and a drawing of one's own: a clan keeps its mark */
const clan = p => p.mark === 'own' && p.drawing !== BLANK, MARK = ['mark', 'drawing', 'markColor'], locked = () => { const p = look(), L = Object.keys(S.locks); if (clan(p)) L.push(...MARK); return Object.fromEntries(L.map(id => [id, p[id]])); }, bent = d => ({ ...d, ...(cur().plain ? { plain: true } : {}) });
// a whole new design. What is locked stays, and so does the kind
function chance(seed) { step(); const h = locked(), hold = { ...(h.form || S.kind === 'all' ? {} : { kind: S.kind }), ...h }, was = look().form; let d = rolled(seed || wordy(), hold); if (!seed && !h.form) for (let i = 0; i < 6 && d.look.form === was; i++) d = rolled(wordy(), hold); if (!S.edit && !own()[S.dye]) S.mine = false; put(bent(d)); all(); }
function undo() { const p = past.pop(); if (!p) return; [S.item, S.dye, S.mine, S.edit] = JSON.parse(p); const d = look().drawing; if (d !== BLANK) S.drawing = d; settle(); all(); }
/* the kinds, with a picture of a box of each */
const KIND = ['all', ...Object.keys(KINDS)], one = k => Object.keys(STYLES).find(id => FORMS[STYLES[id].params.form].kind === k), kinds = () => menu(el, 'Kind', KIND.map(k => ({ label: k === 'all' ? 'All kinds' : KINDS[k], pic: () => k === 'all' ? icon('grid_fine') : small({ job: 'icon', d: ready(one(k)), size: 96 }) })), KIND.indexOf(S.kind), i => { S.kind = KIND[i]; keep(); head(); panel(); }, { cols: Math.max(1, Math.min(Math.floor((innerWidth - 24) / 165), Math.max(2, Math.ceil(KIND.length * 48 / (innerHeight - 40))))), key: 'kinds' });
let headed = false;
function head() { headed = S.edit; keepFocus($('.tm-side'), () => { const b = round('arrow_uturn_up_left', 'Undo', undo, { class: 'g-btn g-btn--icon' }); b.disabled = !past.length; $('.tm-head').replaceChildren(b, el('div', { class: 'am-kind' }, kinds()), btn('g-btn g-btn--primary tm-random', () => chance(), { 'data-f': 'random' }, icon('dice'), 'Random'), ...(phone.matches ? [] : [seedBox()])); }); }
/* another type is put together its own way. What is locked stays */
const retype = form => { const h = locked(); delete h.form; return random(new Rng(wordy()), { form, ...h }); };
const set = (id, v, live) => { if (!live) step(); const d = cur(), p = id === 'form' ? retype(v) : { ...tidy(id, { ...d.look, [id]: v }) }; p.drawing = p.mark === 'own' ? id === 'drawing' ? v : S.drawing : BLANK; put({ ...d, name: id === 'form' ? '' : d.name, look: settings(p) }); build(); foot(); };
/* new values for some settings, the rest stay. What Random would pick beside the rest, and at last any value at all */
function shuffle(ids) {
  const d = cur(), p = d.look, single = ids.length === 1; ids = ids.filter(id => id !== 'drawing' && useful(id, p) && (single || !(id in locked()))); if (!ids.length) return; step();
  if (single && ids[0] === 'form') { const L = formsOf(S.kind === 'all' ? '' : S.kind).filter(f => f !== p.form); if (L.length) put({ ...d, name: '', look: retype(any(L)) }); return all(); }
  const was = J(ids.map(i => p[i])), rest = Object.fromEntries(Object.entries(p).filter(([k]) => !ids.includes(k))); rest.form = p.form; let q = null; for (let i = 0; i < 24 && !q; i++) { const r = random(new Rng(wordy()), rest, true); if (J(ids.map(k => r[k])) !== was && (!single || r[ids[0]] !== 'none')) q = r; }
  if (!q) { q = { ...p }; for (const id of ids) { const c = OF[id], L = (c.type === 'bool' ? [true, false] : c.type === 'text' ? WORDS : c.min !== undefined ? Array.from({ length: Math.round((c.max - c.min) / (c.step || 1)) + 1 }, (_, i) => +(c.min + i * (c.step || 1)).toFixed(2)) : CHOICES[id]).filter(v => v !== p[id] && v !== 'own' && !(single && v === 'none')); if (L.length) q[id] = any(L); } }
  let out = settings({ ...p, ...Object.fromEntries(ids.map(k => [k, q[k]])) }); if (single) out = tidy(ids[0], out); if (out.mark !== 'own') out.drawing = BLANK; put({ ...d, look: settings(out) }); all();
}
// parts that this box has, so there is something to dye. And what can be picked: with a kind picked above, only its types
const takes = x => { const p = look(); return x === 'frame' ? p.frame !== 'none' || p.brace !== 'none' : x === 'bands' ? p.bands !== 'none' : x === 'second' ? p.pattern !== 'none' : x === 'stripe' ? p.stripe !== 'none' : x === 'built' ? useful('builtColor', p) : true; };
const has = c => { const p = look(); if (c.id === 'dyeOn') return CHOICES.dyeOn.filter(x => x === p.dyeOn || takes(x)); if (c.id !== 'form' || S.kind === 'all') return CHOICES[c.id]; const o = formsOf(S.kind); return o.includes(p.form) ? o : [p.form, ...o]; };
const lock = (id, name) => round(S.locks[id] ? 'lock' : 'unlock', `Lock ${name.toLowerCase()}`, () => { S.locks[id] ? delete S.locks[id] : S.locks[id] = 1; keep(); panel(); }, { ...on(S.locks[id]), 'data-f': 'lock' + id });
const row = (c, val, ctl) => el('div', { class: 'tm-row' }, el('div', { class: 'tm-name' }, el('span', {}, c.name), el('b', { class: 'g-num' }, val ?? ''), round('dice', `Shuffle ${c.name.toLowerCase()}`, () => shuffle([c.id]), { 'data-f': 'mix' + c.id }), lock(c.id, c.name)), ctl), plainRow = (name, ctl) => el('div', { class: 'tm-row' }, el('div', { class: 'tm-name' }, el('span', {}, name)), ctl);
/* the picture of a choice: this very box with it, or the one side where it shows best */
const sample = k => small({ job: 'icon', d: ready(Object.keys(STYLES).find(s => STYLES[s].params.form === k)), size: 96 }), pic = (c, k) => { const d = { ...cur(), plain: false }; return c.id === 'form' ? sample(k) : c.id === 'dyeOn' ? small({ job: 'icon', d: { ...d, look: { ...d.look, dyeOn: k } }, dye: S.dye === 'none' ? 'red' : S.dye, size: 96 }) : FACE[c.id] ? small({ job: 'face', d: { ...d, look: tidy(c.id, { ...d.look, [c.id]: k }) }, side: FACE[c.id] }, 'xb-thumb xb-face') : small({ job: 'icon', d: { ...d, look: { ...d.look, [c.id]: k } }, size: 96 }); };
const dot = (c, v) => c.extra[v] ? icon('link') : el('i', { class: 'sh-dot', style: `background:${css(swatch(v))}` }), face = (c, v) => c.options ? pic(c, v) : isColor(c) ? dot(c, v) : badge(v), redo = () => { panel(); head(); };
const cell = (c, k) => { const v = look()[c.id], name = k === 'own' && isMark(c) ? 'Draw your own' : named(c, k), a = { title: name, 'aria-label': `${c.name}: ${name}`, 'data-f': c.id + k, ...on(v === k) }, pick = () => { set(c.id, k); redo(); }; return c.options ? btn('xb-pick', pick, a, pic(c, k), el('span', {}, name)) : isColor(c) ? btn('tm-color', pick, { ...a, ...(c.extra[k] ? {} : { style: `background:${css(swatch(k))}` }) }, ...(c.extra[k] ? [icon('link')] : [])) : btn('sh-pic', k === 'own' ? drawOwn : pick, a, badge(k)); };
/* what is chosen on one button, and a few others or a way through them beside it. The button opens all of them, in place of the tab */
const QUICK = ['text', 'own', 'star', 'anchor', 'skull', 'heart'], beside = (c, v) => { if (c.options) { const L = has(c), go = d => { set(c.id, L[(L.indexOf(v) + d + L.length) % L.length]); redo(); }; return [round('arrow_left', `Previous ${c.name.toLowerCase()}`, () => go(-1), { 'data-f': 'prev' + c.id }), round('arrow_right', `Next ${c.name.toLowerCase()}`, () => go(1), { 'data-f': 'next' + c.id })]; } return (isColor(c) ? CHOICES[c.id].filter(k => k !== v && !c.extra[k]).filter((_, i, L) => i % Math.max(1, Math.floor(L.length / 3)) === 0) : QUICK.filter(k => k !== v)).slice(0, 3).map(k => cell(c, k)); };
const tray = c => { const v = look()[c.id]; return el('div', { class: 'sh-tray' }, btn('sh-chosen', () => { S.open = c.id; turn.first('open' + c.id); panel(); $('.sh-pick button').focus({ preventScroll: true }); }, { 'aria-label': `${c.name}: ${named(c, v)}`, 'data-f': 'tray' + c.id }, face(c, v), el('span', {}, named(c, v)), el('b', { class: 'tm-m-arrow' })), ...beside(c, v)); };
const tell = (c, v) => c.step ? Math.round(v * 100) + '%' : String(v), fill = i => i.style.setProperty('--at', (i.value - i.min) / (i.max - i.min));
function slider(c, v) { const i = el('input', { type: 'range', class: 'g-range', 'data-f': c.id, min: c.min, max: c.max, step: c.step || 1, value: v, 'aria-label': c.name }); let live = false; i.addEventListener('input', () => { fill(i); i.closest('.tm-row').querySelector('b').textContent = tell(c, +i.value); set(c.id, +i.value, live); live = true; }); fill(i); i.addEventListener('change', () => { live = false; redo(); }); return i; }
function writing(c, v) { const i = el('input', { class: 'g-input xb-words', maxlength: c.max, value: v, 'aria-label': 'Words', 'data-f': 'words', autocomplete: 'off', autocapitalize: 'characters', spellcheck: 'false' }); let live = false; i.addEventListener('input', () => { const t = i.value.toUpperCase().replace(/[^A-Z0-9 !?-]/g, ''); if (t !== i.value) i.value = t; if (t.trim() && width(t) <= 30) { set(c.id, t, live); live = true; } }); i.addEventListener('change', () => { live = false; redo(); }); return i; }
function control(id) { const c = OF[id], v = look()[id], put = x => { set(id, x); redo(); }; return c.type === 'bool' ? row(c, '', segs(c.name, [[false, 'Off'], [true, 'On']], v, put)) : c.type === 'text' ? row(c, '', writing(c, v)) : c.min !== undefined ? row(c, tell(c, v), slider(c, v)) : row(c, '', tray(c)); }

/* ---- the seventeen boxes: one design for all, or a design for each ---- */
function dyes() {
  const k = S.dye, mine = own()[k], grid = el('div', { class: 'xb-all', role: 'group', 'aria-label': 'The boxes' }, ...ALL.map(d => btn('xb-one' + (own()[d] ? ' is-own' : ''), () => show(d), { ...on(d === k), title: dyeName(d), 'aria-label': said(d), 'data-f': 'one' + d }, small(wear(d)))));
  return [...(phone.matches ? [] : [grid]),
    plainRow(dyeName(k), segs('Design', [['same', 'Shared design'], ['own', 'Its own']], mine ? 'own' : 'same', x => { if ((x === 'own') === !!mine) return; step(); const o = { ...own() }; if (mine) delete o[k]; else o[k] = structuredClone(shared()); write({ own: o }); all(); })),
    ...(mine && k !== 'none' ? [plainRow('Dye', segs('Dye', [[false, 'Takes the dye'], [true, 'Keeps its colors']], !!mine.plain, x => { step(); const d = { ...mine }; if (x) d.plain = true; else delete d.plain; write({ own: { ...own(), [k]: d } }); all(); }))] : []),
    ...(phone.matches && Object.keys(own()).length ? [plainRow('All 17 boxes', btn('g-btn tm-mix', same, { 'data-f': 'same' }, 'All the same'))] : []),
    control('dyeOn'), el('p', { class: 'xb-end' }, 'Shulkers in the End wear the undyed box.')];
}
function each() { step(); const L = Object.keys(STYLES).filter(id => S.kind === 'all' || FORMS[STYLES[id].params.form].kind === S.kind).sort(() => Math.random() - .5); write({ own: Object.fromEntries(ALL.map((k, i) => [k, ready(L[i % L.length])])) }); all(); }
function same() { step(); const d = { ...cur() }; delete d.plain; S.item = { ...S.item, name: d.name }; write({ seed: d.seed, look: d.look, own: {} }); all(); }

/* a drawing of one's own, in place of a mark: the last one, or the mark that was there to start from. The same 16 x 16 squares as in the shield, the armor and the headpiece maker */
function drawOwn() { step(); const d = cur(), p = { ...d.look }; if (S.drawing === BLANK && !['none', 'own', 'text'].includes(p.mark)) S.drawing = trace(p.mark); p.mark = 'own'; p.drawing = S.drawing; put({ ...d, look: settings(p) }); S.open = 'drawing'; all(); }
const shut = () => { const id = S.open === 'drawing' ? 'mark' : S.open; S.open = null; panel(); bar(); $(`[data-f="tray${id}"]`)?.focus({ preventScroll: true }); };
function panel() {
  drop(j => !j.first && !j.m.slot);
  keepFocus($('.tm-side'), () => {
    const p = look(), tabs = $('.tm-tabs'), ids = TABS[S.tab].filter(id => useful(id, p)), pen = S.open === 'drawing' && p.mark === 'own'; if (!pen && S.open && !ids.includes(S.open)) S.open = null; const c = !pen && S.open && OF[S.open];
    if (root.classList.contains('is-drawing') !== pen) { root.classList.toggle('is-drawing', pen); bar(); } const was = root.classList.contains('is-picking'); root.classList.toggle('is-picking', !!c); if (was !== !!c) { bar(); fit(); }
    const done = () => btn('g-btn tm-mix', shut, { 'data-f': 'done' }, icon('checkmark'), 'Done');
    if (pen) {
      const ink = swatch(p.markColor === 'auto' ? 'cream' : p.markColor), d = pad(el, S.drawing, { back: ink[0] * .3 + ink[1] * .6 + ink[2] * .1 > 140 ? '#3c4048' : '#c9ccd2', face: css(ink), mirror: () => S.mirror, send: (v, live) => { S.drawing = v; set('drawing', v, live); }, done: head });
      tabs.removeAttribute('role'); tabs.replaceChildren(el('div', { class: 'sh-pick' }, round('arrow_left', 'Back', shut), el('b', {}, 'My drawing'), el('span', {}), btn('g-btn g-btn--sm', () => { S.mirror = !S.mirror; panel(); }, { ...on(S.mirror), 'data-f': 'mirror' }, 'Mirror'), btn('g-btn g-btn--sm', () => { S.drawing = BLANK; set('drawing', BLANK); redo(); }, { 'data-f': 'clear' }, 'Clear')));
      return turn.deal('drawing', { whole: d }, done());
    }
    if (c) {
      tabs.removeAttribute('role'); tabs.replaceChildren(el('div', { class: 'sh-pick' }, round('arrow_left', 'Back', shut), el('b', {}, c.name), el('span', {}, named(c, p[c.id])), round('dice', `Shuffle ${c.name.toLowerCase()}`, () => { turn.first('open' + c.id); shuffle([c.id]); }, { 'data-f': 'mix' + c.id }), lock(c.id, c.name)));
      return turn.deal('open' + c.id, { cls: c.options ? 'xb-picks' : isColor(c) ? 'sh-colors' : 'sh-icons', size: c.options ? phone.matches ? 70 : 82 : 46, grid: has(c).map(k => cell(c, k)) }, done());
    }
    tabs.setAttribute('role', 'tablist'); tabs.replaceChildren(...Object.keys(TABS).map(t => btn('', () => { S.tab = t; S.open = null; turn.first(t); panel(); }, { role: 'tab', 'aria-selected': String(S.tab === t), 'data-f': 'tab' + t }, t)));
    if (S.tab === 'Dyes') { const b = btn('g-btn tm-mix', same, { 'data-f': 'same' }, el('span', {}, 'All the same')); b.disabled = !Object.keys(own()).length; return turn.deal('Dyes', dyes(), el('div', { class: 'xb-two' }, btn('g-btn tm-mix', each, { 'data-f': 'each' }, icon('dice'), el('span', {}, 'One for each')), ...(phone.matches ? [] : [b]))); }
    turn.deal(S.tab, [...(phone.matches && S.tab === 'Box' ? [plainRow('Name', el('div', { class: 'sh-two' }, nameBox(), seedBox()))] : []), ...ids.map(control)], btn('g-btn tm-mix', () => shuffle(ids.filter(id => id !== 'form')), { 'data-f': 'mix' }, icon('dice'), el('span', {}, 'Shuffle', el('span', { class: 'sh-long' }, ' ' + S.tab.toLowerCase()))));
  });
}
const enter = e => { if (e.key === 'Enter') e.target.blur(); }, nameBox = () => el('input', { class: 'g-input sh-name', 'aria-label': 'Name', title: 'Name', 'data-f': 'name', maxlength: 40, autocomplete: 'off', spellcheck: 'false', value: nameOf(cur()), onkeydown: enter, onchange: e => { step(); put({ ...cur(), name: e.target.value.trim() }); keep(); head(); foot(); } });
/* the seed: the same one makes the same design again. A finished design has none to type */
const seedBox = () => el('input', { class: 'g-input sh-seed', 'aria-label': 'Seed', title: 'Seed', placeholder: 'Seed', 'data-f': 'seed', value: Object.hasOwn(STYLES, cur().seed) ? '' : cur().seed, maxlength: 24, autocomplete: 'off', spellcheck: 'false', onkeydown: enter, onchange: e => chance(e.target.value.trim()) });
/* the bar: the name, and into the pack. A pack holds one set of shulker boxes: said here, before and after another one takes its place */
function foot() {
  settle(); const old = held(), in_ = S.mine && alike(old, packed()), another = old && !S.mine, k = own()[S.dye] ? S.dye : null, call = it => setName(clean(it));
  const main = in_ ? ['checkmark', 'In my pack', () => PACK.open()] : S.mine ? ['checkmark', 'Save changes', save] : another ? ['arrows_clockwise', 'Replace them', save] : ['backpack', 'Add to my pack', save];
  const note = another ? el('p', { class: 'sh-one' }, el('span', {}, 'A pack holds one set of shulker boxes. Yours has ', el('b', {}, call(old)), '.')) : S.was && in_ ? el('div', { class: 'sh-one' }, el('span', {}, 'They took the place of ', el('b', {}, call(S.was)), '.'), btn('sh-back', back, { 'data-f': 'back' }, 'Put them back')) : phone.matches ? el('i', { class: 'sh-gap' }) : el('p', { class: 'sh-one' }, el('span', {}, Object.keys(own()).length ? 'Shulkers in the End wear the undyed box.' : 'All 17 boxes wear it. Shulkers in the End wear the undyed one.'));
  keepFocus(root, () => {
    $('.tm-foot').replaceChildren(btn('g-btn', () => { try { k ? sessionStorage.setItem(INTO, k) : sessionStorage.removeItem(INTO); } catch { } document.querySelector('[data-again-pick]')?.click(); }, { 'data-f': 'again', 'aria-label': k ? `Pick one for ${dyeName(k).toLowerCase()}` : 'Pick another', title: k ? `Pick one for ${dyeName(k).toLowerCase()}` : 'Pick another' }, icon('arrow_left'), el('span', { class: 'sh-long' }, k ? `Pick one for ${dyeName(k).toLowerCase()}` : 'Pick another')), ...(phone.matches ? [] : [nameBox()]), note,
      btn('g-btn', e => more(el, e.currentTarget), { 'data-f': 'more', 'aria-haspopup': 'dialog', 'aria-expanded': 'false' }, icon('plus'), el('span', {}, 'Add more', el('span', { class: 'sh-long' }, ' to your pack'))), btn('g-btn g-btn--ink', main[2], { 'data-f': 'go' }, icon(main[0]), el('span', {}, main[1])));
  }); if (S.edit !== headed) head();
}

/* ---- start ---- */
/* #shulker_box: the ones in the pack. #emeraldchest-shulker-box and the like: a link to one exact design (links.js) */
function hash() { const h = location.hash.slice(1); if (!h) return false; history.replaceState(null, '', location.pathname + location.search); if (h === BOX) return open(); const i = read(h); if (!i) return false; step(); const k = density(); take(i.design, i.density === 16 ? 16 : k); if (i.design.look.drawing !== BLANK) S.drawing = i.design.look.drawing; S.open = null; all(); return true; }
bench.replaceChildren(root);
if (V) { new ResizeObserver(fit).observe(stage); requestAnimationFrame(loop); new IntersectionObserver(L => { visible = L[L.length - 1].isIntersecting; V.dirty = true; }).observe(stage); }
settle(); if (!hash()) all(); fit(); addEventListener('hashchange', () => { if (hash()) PACK.close(); }); PACK.change = () => { if (!held()) S.was = null; settle(); foot(); }; pics();
window.PackShackMaker = { S, get V() { return V; }, get idle() { return !queue.length && crew.every(h => !h.job); }, cur, chance, shuffle, all, each, same, link: () => link(cur(), density()) };   // for tests
