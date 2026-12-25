// The horse maker, on one still screen: the horse, the up to seven in the pack, twelve menus with a picture of every choice, and the bar. Harper's page (the horse chat), with Pack Shack's own bar and My pack in place of its download.
/* T.herd: [{ code, name }], up to seven, name only when somebody gave it one. T.at: the one on show. T.size, T.foals, T.donkeys: for the whole pack. T.who: horse, foal, donkey or mule, only to look at.
   T.over: the name of the one in the pack whose place the picked one takes. A picked card leaves { start: id } in localStorage (static/pack-shack/catalog.js) */
import CAT from '../gen/src/horse-catalog.js'; import { el, icon, btn, on, round, keepFocus } from '../../horse-armor-maker/page/dom.js'; import { SADDLE, SWATCHES, TABS, paint as brush, paints, partsOf } from './choices.js'; import { fill, idle, texture } from './draw.js'; import { draw, dressed } from './view.js';
import { KEYS, MOST, clean, nameOf, open, read as code, ready, shows, title, write } from './items.js'; import { link, read as follow } from './links.js'; import { picture } from './packs.js';
const PACK = window.PackShack, KEY = 'grug.packshack.horses.v1', bench = document.getElementById('bench'), any = l => l[Math.floor(Math.random() * l.length)], WHO = [['horse', 'Horse'], ['foal', 'Foal'], ['donkey', 'Donkey'], ['mule', 'Mule']];

/* ---- what is being made ---- */
const T = { herd: [], at: 0, size: 16, foals: true, donkeys: true, over: '', tab: 'color', part: 'body', who: 'horse', saddle: false, armor: false }, past = [];
const keep = () => { try { const { herd, at, size, foals, donkeys, over } = T; localStorage.setItem(KEY, JSON.stringify({ herd, at, size, foals, donkeys, over })); } catch { } };
/* what the pack holds, in order. A horse taken out in the drawer leaves no gap */
const inPack = () => { const I = PACK.items(); return KEYS.map(k => [k, clean(I[k])]).filter(x => x[1]); }, own = i => i.name && i.name !== title(i.params.code) ? { code: i.params.code, name: i.name } : { code: i.params.code };
function pull() { const L = inPack(); T.herd = L.map(x => own(x[1])); if (L.length) { const p = L[0][1].params; T.size = p.size; T.foals = p.foals; T.donkeys = p.donkeys; } }
/* a new one joins the ones in the pack. With seven there it takes the last one's place */
function begin(c, size) { pull(); if (size) T.size = size; T.over = ''; if (T.herd.length < MOST) T.herd.push({ code: c }); else { T.over = called(MOST - 1); T.herd[MOST - 1] = { code: c }; } T.at = T.herd.length - 1; }
const called = (i = T.at) => T.herd[i].name || title(T.herd[i].code), now = () => T.herd[T.at].code;
try { const o = JSON.parse(localStorage.getItem(KEY)); if (o && typeof o === 'object') {
  if (typeof o.start === 'string' && ready(o.start)) begin(ready(o.start)); else { T.herd = (Array.isArray(o.herd) ? o.herd : []).slice(0, MOST).map(h => { const c = h && code(h.code); return c && (typeof h.name === 'string' && h.name ? { code: c, name: h.name.slice(0, 40) } : { code: c }); }).filter(Boolean); if (o.size === 8) T.size = 8; T.foals = o.foals !== false; T.donkeys = o.donkeys !== false; if (Number.isInteger(o.at) && T.herd[o.at]) T.at = o.at; if (typeof o.over === 'string') T.over = o.over.slice(0, 40); }
} } catch { }
const snap = () => JSON.stringify([T.herd, T.at, T.size, T.foals, T.donkeys]), step = () => { past.push(snap()); if (past.length > 80) past.shift(); };
function put(c, same) { step(); T.herd[T.at] = same && T.herd[T.at].name ? { code: c, name: T.herd[T.at].name } : { code: c }; all(); }   // same: still the same horse, so a name somebody gave it stays
const changed = go => { const h = open(now()); go(h); return write(h); }, change = go => put(changed(go), true), dye = c => put(write(brush(open(now()), T.part, c)), true);
let luck = null; const roll = () => { if (!luck) { luck = CAT.list('r' + Math.floor(Math.random() * 1e9), 'all'); for (let i = 0; i < CAT.first.length; i++) luck.next(); } return write(luck.next()); };   // the first of a list are the same every time
function shuffle() {   // only what the open menu is about
  if (T.tab === 'paint') { const was = paints(open(now()))[T.part]; return dye(any(SWATCHES.filter(c => c !== was))); } const t = tab(), was = t.at(open(now())); change(h => t.set(h, any(t.list.filter(x => x[0] !== was))[0]));
}
function undo() { const p = past.pop(); if (!p) return; [T.herd, T.at, T.size, T.foals, T.donkeys] = JSON.parse(p); all(); }

/* ---- the page. Its boxes and their measures are the horse armor maker's (maker.css) ---- */
const canvas = el('canvas', { class: 'ha-gl', tabindex: 0, role: 'img' }), stage = el('div', { class: 'ha-stage' }, canvas, el('div', { class: 'ha-tl' }), el('div', { class: 'ha-tr' }), el('div', { class: 'ha-low' }));
const root = el('div', { class: 'ha hm' }, stage, el('div', { class: 'ha-side' }, el('div', { class: 'ha-slots', role: 'group', 'aria-label': 'Horses in your pack' }), el('div', { class: 'ha-head' }), el('div', { class: 'ha-tabs', role: 'tablist' }), el('div', { class: 'hm-parts', role: 'group', 'aria-label': 'What to paint' }), el('div', { class: 'ha-body' }), el('div', { class: 'ha-turn' })), el('div', { class: 'ha-bar' })), $ = s => root.querySelector(s); bench.replaceChildren(root);

/* ---- a horse armor from My pack, shown on the horse. Its picture comes from the horse armor maker's own worker ---- */
const METALS = ['iron', 'gold', 'diamond', 'leather'], armor = { key: '', pic: null };
const suit = () => { for (const s of METALS) { const i = PACK.item('horse-armor/' + s); if (i && i.t === 'horse-armor' && i.params && typeof i.params.code === 'string') return { code: i.params.code, size: i.params.size === 8 ? 8 : 16, slot: s === 'leather' ? s : 'iron', name: i.name }; } return null; };
function fetchArmor() { const s = suit(), k = JSON.stringify(s); if (!s || armor.key === k) return; armor.key = k; armor.pic = null; try { const w = new Worker('/static/pack-shack/horse-armor/worker.js'); w.onmessage = ({ data }) => { w.terminate(); if (armor.key === k && data.r) { armor.pic = data.r; coat(); } }; w.onerror = e => { e.preventDefault?.(); w.terminate(); }; w.postMessage({ n: 1, job: { what: { ...s, tex: true } } }); } catch { } }

/* ---- the big view: turned by dragging, nearer with the wheel or two fingers. It stands still (the owner's call: no movement) ---- */
let yaw = 52, pitch = 14, near = 1, spinning = false, wait = 0, last = 0, touch = null, tex = null, wanted = '', L = null; const hold = new Map(), phone = matchMedia('(max-width:860px) and (max-aspect-ratio:1/1)');
// where the buttons are: on a phone Horse, Foal, Donkey and Mule stand over the animal, and "In the pack" beside it
const room = q => { if (!phone.matches) return { low: (($('.ha-low').offsetHeight || 0) + 8) * q }; const who = $('.hm-who'); return { low: 46 * q, high: ((who?.offsetTop || 0) + (who?.offsetHeight || 0) - 6) * q, x: $('.hm-too') ? 26 * q : 0 }; };
function paint() {
  wait = 0; const r = stage.getBoundingClientRect(); if (!tex || r.width < 20 || !root.isConnected) return; const moves = hold.size || spinning, q = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt((moves ? 6e5 : 2e6) / (r.width * r.height))), w = Math.max(1, Math.round(r.width * q)), h = Math.max(1, Math.round(r.height * q));
  const o = draw(tex, { width: w, height: h, yaw, pitch, near, ...room(q), animal: tex.who, saddle: T.saddle }, L); L = o.L; canvas.width = w; canvas.height = h; canvas.getContext('2d').putImageData(new ImageData(o.data, w, h), 0, 0);
}
const look = () => { if (!wait) wait = requestAnimationFrame(paint); };
/* the old horse stays until the new one is painted, so nothing flashes */
function coat() { const who = T.who, a = who === 'horse' && T.armor && suit() ? armor.pic : null, k = [now(), T.size, who, a ? armor.key : ''].join(); if (wanted === k) return look(); wanted = k; texture(now(), T.size, who, () => wanted !== k).then(r => { if (wanted !== k) return; tex = dressed(r, a); tex.who = who; look(); }, () => { if (wanted === k) wanted = ''; }); }
function loop(t) { if (!root.isConnected || !spinning) { last = 0; return look(); } const dt = Math.min(60, t - (last || t)); last = t; if (!hold.size) yaw += dt * .024; if (!root.hidden) paint(); requestAnimationFrame(loop); }
const gap = () => { const [a, b] = [...hold.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]) || 1; }, zoom = k => { near = Math.max(.7, Math.min(4, near * k)); look(); }, tilt = v => Math.max(-20, Math.min(80, v));
canvas.addEventListener('pointerdown', e => { try { canvas.setPointerCapture(e.pointerId); } catch { } hold.set(e.pointerId, [e.clientX, e.clientY]); touch = hold.size === 2 ? gap() : null; });
canvas.addEventListener('pointermove', e => { const p = hold.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; hold.set(e.pointerId, [e.clientX, e.clientY]); if (hold.size === 2) { const g = gap(); if (touch) zoom(g / touch); touch = g; } else if (hold.size === 1) { yaw -= dx * .55; pitch = tilt(pitch + dy * .4); look(); } });
for (const n of ['pointerup', 'pointercancel']) canvas.addEventListener(n, e => { hold.delete(e.pointerId); touch = null; look(); });
canvas.addEventListener('wheel', e => { e.preventDefault(); zoom(Math.exp(-e.deltaY * (e.deltaMode ? .05 : .0014))); }, { passive: false }); canvas.addEventListener('dblclick', () => home());
canvas.addEventListener('keydown', e => { const k = { ArrowLeft: [9, 0], ArrowRight: [-9, 0], ArrowUp: [0, 7], ArrowDown: [0, -7] }[e.key]; if (k) { yaw += k[0]; pitch = tilt(pitch + k[1]); look(); } else if (e.key === '+' || e.key === '=') zoom(1.15); else if (e.key === '-') zoom(1 / 1.15); else return; e.preventDefault(); });
const home = () => { yaw = 52; pitch = 14; near = 1; look(); };
/* a button with a picture of what it puts on the horse: the same canvas as long as the page is open */
const thumbs = {}, thumb = k => thumbs[k] ||= el('canvas', { width: 1, height: 1, 'aria-hidden': 'true' });
function buttons() {
  keepFocus(stage, () => {
    $('.ha-tl').replaceChildren(el('div', { class: 'ha-pill', role: 'group', 'aria-label': 'Pixels' }, [8, 16].map(d => btn('', () => { if (T.size === d) return; step(); T.size = d; all(); }, { ...on(T.size === d), 'data-f': 'x' + d }, 'x' + d))));
    $('.ha-tr').replaceChildren(round('rotate', 'Spin', () => { spinning = !spinning; buttons(); if (spinning && !last) requestAnimationFrame(loop); }, on(spinning)), round('expand', 'Reset view', home));
    const herd = T.who === 'foal' ? ['foals', 'Foals'] : T.who === 'horse' ? null : ['donkeys', 'Donkeys and mules'], s = suit(), wear = (k, name, act, ...c) => btn('ha-fx hm-wear', act, { ...on(T[k]), 'data-f': k, title: name, 'aria-label': name }, ...c, el('span', {}, name));
    if (T.who !== 'foal') fill(thumb('saddle'), { code: now(), size: T.size, saddle: true }, { width: 88, height: 88, ...SADDLE });
    $('.ha-low').replaceChildren(el('div', { class: 'ha-pill hm-who', role: 'group', 'aria-label': 'Look at it as' }, WHO.map(([k, name]) => btn('', () => { T.who = k; buttons(); coat(); }, { ...on(T.who === k), 'data-f': k }, name))),
      ...(T.who === 'foal' ? [] : [wear('saddle', 'Saddle', () => { T.saddle = !T.saddle; buttons(); }, thumb('saddle'))]), ...(T.who === 'horse' && s ? [wear('armor', 'Horse armor', () => { T.armor = !T.armor; buttons(); coat(); }, icon('shield'))] : []),
      ...(herd ? [btn('ha-fx hm-too', () => { step(); T[herd[0]] = !T[herd[0]]; all(); }, { ...on(T[herd[0]]), 'data-f': herd[0], 'aria-label': herd[1] + ' in the pack', title: T.who === 'foal' ? 'They have pictures of their own from Minecraft 26.1 on' : null }, icon(T[herd[0]] ? 'checkmark' : 'plus'), el('span', {}, el('span', { class: 'ha-long' }, herd[1] + ' '), 'in the pack'))] : []));
  }); if (T.armor) fetchArmor(); look();
}

/* ---- the horses in the pack: the one on show, the others, and a place for one more ---- */
const SMALL = { width: 168, height: 136, yaw: 56, pitch: 16 }, TINY = { width: 104, height: 88, yaw: 56, pitch: 16 };
function slots() {
  keepFocus($('.ha-slots'), () => $('.ha-slots').replaceChildren(...T.herd.map((h, i) => { const cv = $(`.ha-slots [data-f="slot${i}"] canvas`) || el('canvas', { width: 1, height: 1 }); fill(cv, { code: h.code, size: T.size }, TINY); return btn('ha-slot', () => { T.at = i; all(); }, { ...on(T.at === i), 'data-f': 'slot' + i, 'aria-label': `${called(i)}: ${shows(i, T.herd.length)}`, title: called(i) }, cv); }),
    ...(T.herd.length < MOST ? [btn('ha-slot is-empty', () => { step(); T.herd.push({ code: roll() }); T.at = T.herd.length - 1; all(); }, { 'data-f': 'more-horses', 'aria-label': 'Another horse', title: 'Another horse' }, icon('plus'))] : [])));
}
function head() {
  keepFocus($('.ha-head'), () => { const u = round('arrow_uturn_up_left', 'Undo', undo), x = round('trash_can', 'Take this horse out', () => { step(); T.herd.splice(T.at, 1); T.at = Math.max(0, T.at - 1); all(); }, { 'data-f': 'empty' }); u.disabled = !past.length; x.disabled = T.herd.length < 2; $('.ha-head').replaceChildren(u, btn('g-btn g-btn--primary ha-random', () => put(roll()), { 'data-f': 'random' }, icon('dice'), 'Random'), x); });
}

/* ---- the menus and their choices, dealt out over as many pages as they need: nothing scrolls ---- */
const page = {}, tab = () => TABS.find(t => t.id === T.tab), pictured = matchMedia('(min-width:861px) and (min-height:761px)');
function choices() {
  const h = open(now()), t = tab(); if (T.tab === 'paint') { const c = paints(h)[T.part]; return SWATCHES.map(v => ({ id: v.slice(1), color: v, name: 'Color ' + v, on: v === c, act: () => dye(v) })); }
  const at = t.at(h); return t.list.map(([id, name]) => ({ id, name, on: at === id, what: { code: changed(o => t.set(o, id)), size: T.size, saddle: !!t.saddle }, view: { ...SMALL, ...t.view }, act: () => change(o => t.set(o, id)) }));
}
function deal(n, w, h, dots) {   // the biggest tiles that all fit on one page, or else as many as go on a page
  const G = 8; if (dots) { const c = Math.max(6, Math.floor((w + G) / 48)), r = Math.max(1, Math.floor((h + G) / 48)); return { c, r, h: Math.min(56, (h + G) / r - G) }; }
  const high = c => { const t = (w - G * (c - 1)) / c; return Math.min(132, w < 380 ? t * .62 + 18 : t * .74 + 22); }; for (let c = 2; c <= 6; c++) { const t = (w - G * (c - 1)) / c; if (t < 78) break; const r = Math.ceil(n / c); if (r * (high(c) + G) - G <= h) return { c, r, h: Math.min(140, (h + G) / r - G) }; }
  const c = Math.max(2, Math.floor((w + G) / (w < 380 ? 72 + G : 88 + G))), r = Math.max(1, Math.floor((h + G) / (Math.min(high(c), h) + G))); return { c, r, h: Math.min(140, (h + G) / r - G) };
}
let shown = '';
function panel(turned) {
  const dots = T.tab === 'paint', bar = $('.hm-parts'); bar.hidden = !dots;
  if (dots) { const h = open(now()), c = paints(h), P = partsOf(h); if (!P.some(p => p[0] === T.part)) T.part = 'body'; keepFocus(bar, () => bar.replaceChildren(...P.map(([k, name]) => btn('', () => { T.part = k; shown = ''; panel(); }, { ...on(T.part === k), 'data-f': 'part' + k }, el('i', { style: `background:${c[k]}` }), name)))); }
  const body = $('.ha-body'), all = choices(), D = deal(all.length, body.clientWidth || 360, body.clientHeight || 300, dots), size = D.c * D.r, pages = Math.ceil(all.length / size), at = Math.max(0, all.findIndex(x => x.on)), k0 = T.tab + size;
  if (page[T.tab] == null || !turned && shown !== k0) page[T.tab] = Math.floor(at / size); page[T.tab] = Math.min(pages - 1, page[T.tab]); shown = k0; const p = page[T.tab];
  keepFocus(root, () => {
    const cvs = new Map([...root.querySelectorAll('.ha-tabs button')].map(b => [b.dataset.f, b.querySelector('canvas')]));
    $('.ha-tabs').replaceChildren(...TABS.map(t => { const f = 'tab' + t.id, cv = pictured.matches && (cvs.get(f) || el('canvas', { width: 1, height: 1, 'aria-hidden': 'true' })); if (cv) fill(cv, { code: now(), size: T.size, saddle: !!t.saddle }, { ...TINY, ...(t.id === 'paint' ? { yaw: 90, pitch: 0, mid: [0, 7.5, 1], zoom: 1.7 } : t.view) }); return btn('', () => { T.tab = t.id; if (t.saddle && !T.saddle) { T.saddle = true; buttons(); } shown = ''; panel(); }, { role: 'tab', 'aria-selected': String(T.tab === t.id), 'data-f': f }, cv, el('span', {}, t.name)); }));
    const old = new Map([...body.querySelectorAll('.ha-tile')].map(b => [b.dataset.f, b.querySelector('canvas')])); body.style.cssText = `--cols:${D.c};--high:${Math.floor(D.h)}px`;
    body.replaceChildren(...all.slice(p * size, p * size + size).map(x => { const f = T.tab + x.id; if (x.color) return btn('hm-dot', () => { if (!x.on) x.act(); }, { ...on(x.on), 'data-f': f, 'aria-label': x.name, style: `background:${x.color}` }); const cv = old.get(f) || el('canvas', { width: 1, height: 1, 'aria-hidden': 'true' }); fill(cv, x.what, x.view); return btn('ha-tile', () => { if (!x.on) x.act(); }, { ...on(x.on), 'data-f': f }, cv, el('span', {}, x.name)); }));
    const to = i => { page[T.tab] = i; panel(true); }, prev = round('arrow_left', 'Previous page', () => to(p - 1)), next = round('arrow_right', 'Next page', () => to(p + 1)); prev.disabled = p === 0; next.disabled = p === pages - 1;
    $('.ha-turn').replaceChildren(btn('g-btn ha-mix', shuffle, { 'data-f': 'mix' }, icon('dice'), 'Shuffle ', el('span', {}, tab().name.toLowerCase())), el('div', { class: 'ha-pages', hidden: pages < 2 }, prev, pages > (body.clientWidth < 380 ? 6 : 10) ? el('b', { class: 'hm-count' }, `${p + 1} / ${pages}`) : el('span', {}, Array.from({ length: pages }, (_, i) => btn('', () => to(i), { 'aria-label': `Page ${i + 1} of ${pages}`, 'aria-current': String(i === p), tabindex: -1 }))), next));
  });
}
{ const body = $('.ha-body'); let at = null, sum = 0, rest = 0; const by = d => { const b = root.querySelectorAll('.ha-pages .ha-ic')[d > 0 ? 1 : 0]; if (b && !b.disabled && b.getClientRects().length) b.click(); };   // a finger or the wheel turns the page too
  body.addEventListener('pointerdown', e => { at = e.pointerType === 'mouse' ? null : [e.clientX, e.clientY]; }); body.addEventListener('pointerup', e => { if (!at) return; const dx = e.clientX - at[0], dy = e.clientY - at[1]; at = null; if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) { const stop = v => { v.preventDefault(); v.stopPropagation(); }; body.addEventListener('click', stop, { capture: true, once: true }); setTimeout(() => body.removeEventListener('click', stop, true), 60); by(-dx); } });
  body.addEventListener('wheel', e => { if (e.ctrlKey || e.timeStamp - rest < 380) return; sum += e.deltaY + e.deltaX; if (Math.abs(sum) < 30) return; by(sum); sum = 0; rest = e.timeStamp; }, { passive: true }); }

/* ---- My pack: every horse here goes in, and one taken out here comes out ---- */
const nameBox = () => el('input', { class: 'g-input ha-name', 'aria-label': 'Name', title: 'Name', 'data-f': 'name', value: called(), maxlength: 40, autocomplete: 'off', spellcheck: 'false', onkeydown: e => { if (e.key === 'Enter') e.target.blur(); }, onchange: e => { const v = e.target.value.trim(), h = T.herd[T.at]; step(); T.herd[T.at] = v && v !== title(h.code) ? { code: h.code, name: v } : { code: h.code }; all(); } });
const item = i => ({ t: 'horse', name: called(i), params: { code: T.herd[i].code, size: T.size, foals: T.foals, donkeys: T.donkeys } }), equal = (h, i) => { const n = i < T.herd.length && item(i); return !!n && nameOf(h) === n.name && JSON.stringify(h.params) === JSON.stringify(n.params); };
const photo = d => { const cv = el('canvas', { width: d.width, height: d.height }); cv.getContext('2d').putImageData(new ImageData(d.data, d.width, d.height), 0, 0); return cv.toDataURL('image/png'); };
function save() { const had = PACK.items(), next = {}; KEYS.forEach((k, i) => { if (i >= T.herd.length) { if (had[k]) next[k] = null; return; } const h = clean(had[k]); if (h && equal(h, i)) return; const n = item(i); n.pic = photo(picture(n)); next[k] = n; }); T.over = ''; PACK.put(next, '' /* the bar says it */); keep(); bar(); }
/* "Add more to your pack": the page's own picture cards, over the bar */
function more(e) {
  const old = root.querySelector('.ha-more'), b = e.currentTarget; if (old) return old.shut(); const cards = document.querySelector('.ps-more .ps-small'); if (!cards) return;
  const box = el('div', { class: 'ha-more', role: 'dialog', 'aria-label': 'Add more to your pack' }, [...cards.children].map(c => { const k = c.cloneNode(true); k.querySelectorAll('img').forEach(i => i.removeAttribute('loading')); return k; })), away = e => { if (!box.contains(e.target) && !e.target.closest('[data-f=more]')) box.shut(); };
  box.shut = () => { box.remove(); document.removeEventListener('pointerdown', away, true); const m = $('[data-f=more]'); m.setAttribute('aria-expanded', 'false'); m.focus({ preventScroll: true }); };
  box.addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); box.shut(); } }); root.append(box); b.setAttribute('aria-expanded', 'true'); document.addEventListener('pointerdown', away, true); box.querySelector('a')?.focus({ preventScroll: true });
}
function bar() {
  const P = inPack().map(x => x[1]), kept = P.every(equal), done = kept && P.length === T.herd.length, main = done ? ['checkmark', 'In my pack', () => PACK.open()] : kept ? ['backpack', 'Add to my pack', save] : ['checkmark', 'Save changes', save];
  const note = T.over && !done ? ['It takes the place of ', T.over] : ['You see it on ', shows(T.at, T.herd.length)];
  keepFocus($('.ha-bar'), () => $('.ha-bar').replaceChildren(btn('g-btn ha-back', () => document.querySelector('[data-again-pick]')?.click(), { 'data-f': 'again', 'aria-label': 'Pick another', title: 'Pick another' }, icon('arrow_left'), el('span', {}, 'Pick another')), nameBox(), el('p', { class: 'ha-note' + (T.over && !done ? '' : ' is-plain') }, note[0], el('b', {}, note[1]), '.'),
    btn('g-btn ha-add', more, { 'data-f': 'more', 'aria-haspopup': 'dialog', 'aria-expanded': 'false' }, icon('plus'), el('span', {}, 'Add more', el('span', { class: 'ha-long' }, ' to your pack'))), btn('g-btn g-btn--ink ha-get', main[2], { 'data-f': 'go' }, icon(main[0]), el('span', {}, main[1]))));
}

function all() { T.at = Math.max(0, Math.min(T.herd.length - 1, T.at)); keep(); canvas.setAttribute('aria-label', `${called()}, in 3D. Drag it, or use the arrow keys, to turn it.`); slots(); head(); coat(); buttons(); panel(true); bar(); }

/* ---- start ---- */
/* #horse_1: the one in the pack, from My pack's pencil. #nebula-horse and the like: a link to one exact horse (links.js) */
function hash() { const h = location.hash.slice(1); if (!h) return false; history.replaceState(null, '', location.pathname + location.search); const i = inPack().findIndex(x => x[0] === h), f = i < 0 && follow(h); if (!f && i < 0) return false; if (T.herd.length) step(); if (f) begin(f.code, f.size); else { pull(); T.at = i; T.over = ''; } shown = ''; for (const k in page) delete page[k]; all(); return true; }
if (!hash()) { if (!T.herd.length) { pull(); if (!T.herd.length) T.herd = [{ code: ready('nebula') }]; } all(); }
const eye = new ResizeObserver(() => { look(); panel(true); }); eye.observe(stage); eye.observe($('.ha-body')); document.fonts?.ready.then(() => panel(true));
addEventListener('hashchange', () => { if (hash()) PACK.close(); }); PACK.change = () => { if (T.over && inPack().length < MOST) T.over = ''; buttons(); coat(); bar(); };
window.PackShackMaker = { T, get idle() { return idle() && !wait && !!tex && !(T.armor && suit() && !armor.pic); }, get eye() { return [yaw, pitch, near]; }, link: () => link(now(), T.size) };   // for tests
