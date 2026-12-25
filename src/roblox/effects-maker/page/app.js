// The effects maker: a catalog without an end, and one screen where a visitor makes an effect their own.
'use strict';
const G = require('./gen.js'), { View, Flat } = require('./view.js'), { crew } = require('./work.js'), LIC = require('./license.js');
const { make, clean, settle, entry, pool, nameOf, paletteOf, isColor, kindOf, themesFor, FAMILIES, THEMES, IDS, KINDS, RANGE, encode, decode, normalize, plan, play, rbxmx, zip } = G;
const KEY = 'grug.effects.v1', doc = document, root = doc.getElementById('app'), quiet = matchMedia('(prefers-reduced-motion: reduce)');
const el = (t, a = {}, ...c) => { const e = doc.createElement(t); for (const [k, v] of Object.entries(a)) k === 'class' ? (e.className = v) : k.startsWith('on') ? e.addEventListener(k.slice(2), v) : v === true ? e.setAttribute(k, '') : v !== false && v !== undefined && v !== null && e.setAttribute(k, v); e.append(...c); return e; };
const icon = n => { const t = doc.createElement('template'); t.innerHTML = `<svg class="g-icon" viewBox="0 0 16 16" aria-hidden="true">${window.FX_ICONS[n] || ''}</svg>`; return t.content.firstChild; };
const btn = (cls, act, a, ...c) => el('button', { type: 'button', class: cls, onclick: act, ...a }, ...c), on = v => ({ 'aria-pressed': String(!!v) });
const round = (ic, name, act, a = {}) => btn('fx-ic', act, { title: name, 'aria-label': name, 'data-f': name, ...a }, icon(ic));
const $ = s => root.querySelector(s), css = c => `rgb(${c.map(v => Math.round(v * 255))})`, any = L => L[Math.floor(Math.random() * L.length)], seed = () => 1 + Math.floor(Math.random() * 9999998), same = (a, b) => encode(a) === encode(b);
function keepFocus(box, act) { const f = box.contains(doc.activeElement) ? doc.activeElement.dataset.f : null; act(); if (f) { const e = [...box.querySelectorAll('[data-f]')].find(x => x.dataset.f === f); if (e) e.focus({ preventScroll: true }); } }

/* ---- what the page knows ---- */
const S = { view: 'shelf', it: null, tag: '', kind: '', locks: {}, picks: [], tab: 'Kind', open: null, figure: true, day: false, still: false }, past = [];
const USES = [['', 'All'], ['slash', 'Slashes'], ['hit', 'Hits'], ['projectile', 'Shots'], ['shield', 'Shields'], ['aura', 'Auras'], ['trail', 'Trails'], ['buff', 'Boosts'], ['spawn', 'Arrivals'], ['pickup', 'Pickups'], ['magic', 'Magic'], ['scenery', 'Scenery']];
const USE_PIC = { '': 'comets-storm-12', slash: 'slash-ember-8', hit: 'slam-magma-6', projectile: 'throw-magma-5', shield: 'dome-lagoon-3', aura: 'aura-hex-4', trail: 'runtrail-volt-4', buff: 'levelup-dawn-3', spawn: 'spawn-moon-4', pickup: 'collect-dawn-3', magic: 'portal-hex-5', scenery: 'waterfall-tide-3' };
const KIND_NAME = { fire: 'Fire', magma: 'Lava', water: 'Water', stone: 'Stone', ice: 'Ice', storm: 'Storm', toxic: 'Goo', leaf: 'Leaves', wind: 'Wind', dark: 'Dark', light: 'Light', metal: 'Metal' };
const first = decode('slash-frost-1042'), read = c => { try { return decode(c); } catch (e) { return null; } };
try { const o = JSON.parse(localStorage.getItem(KEY)); if (o) { S.it = read(o.it); S.picks = (Array.isArray(o.picks) ? o.picks : []).map(read).filter(Boolean).slice(0, 24); S.figure = o.figure !== false; S.day = !!o.day; for (const k in o.locks || {}) if (/^[a-z]{1,12}$/i.test(k)) S.locks[k] = 1; } } catch (e) { /* nothing kept, or not ours */ }
S.it = S.it || first;
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify({ it: encode(S.it), picks: S.picks.map(encode), figure: S.figure, day: S.day, locks: S.locks })); } catch (e) { /* private window */ } };

/* ---- the painter: one graphics context for everything ---- */
let V; try { V = new View(doc.createElement('canvas')); V.onback = () => { for (const c of live) c.painted = false; big.dirty = true; }; } catch (e) { V = new Flat(); }
const flat = V instanceof Flat, crewed = crew(() => URL.createObjectURL(new Blob([window.FX_WORKER], { type: 'text/javascript' })));
const known = new Map(); // recipes built so far, oldest let go
function build(o, now) { const k = (o.raw ? 'raw ' : '') + encode(o), was = known.get(k); if (was) { known.delete(k); known.set(k, was); return Promise.resolve(was); } return crewed.ask(o, now).then(d => { d.n = normalize(d.rec); known.set(k, d); if (known.size > 160) known.delete(known.keys().next().value); return d; }); }
const clockOf = (d, t) => Math.max(0, t - d.plan.from), bestList = (d, fig = true) => play(d.n, d.plan, clockOf(d, d.plan.best), fig);

/* ---- small pictures for menus: drawn once, a few each frame ---- */
const chores = [], shots = new Map();
function pic(code, o = {}) { // a canvas that fills itself in
  const c = el('canvas', { class: 'fx-pic', width: 120, height: 96, 'aria-hidden': 'true' }), key = code + JSON.stringify(o), was = shots.get(key), g = c.getContext('2d');
  if (was) { g.drawImage(was, 0, 0); c.classList.add('is-in'); return c; }
  const e = decode(code); if (!e) return c; e.raw = true;
  build(e).then(d => { chores.push(() => { const s = doc.createElement('canvas'); s.width = 120; s.height = 96; V.paint(s.getContext('2d'), d.rec, bestList(d, o.figure !== false), { near: o.near || 0.86, yaw: o.yaw }); shots.set(key, s); g.drawImage(s, 0, 0); c.classList.add('is-in'); }); wake(); }, () => {});
  return c;
}
const kindCode = (id, th) => `${id}-${(th || themesFor(id)[(IDS.indexOf(id) * 5 + 2) % themesFor(id).length]).toLowerCase().replace(/ /g, '')}-7`, themeCode = th => `slash-${th.toLowerCase().replace(/ /g, '')}-8`, NEAR = { figure: false, near: 0.62 };

/* ---- the page ---- */
const shelf = el('main', { class: 'fx-shelf' }), stage = el('div', { class: 'fx-stage' }), side = el('div', { class: 'fx-side g-card' }, el('div', { class: 'fx-head' }), el('div', { class: 'fx-tabs', role: 'tablist' }), el('div', { class: 'fx-body' }), el('div', { class: 'fx-foot' })), shop = el('main', { class: 'fx-shop', hidden: true }, stage, side), dock = el('div', { class: 'fx-dock', hidden: true, role: 'region', 'aria-label': 'My effects' });
root.append(shelf, shop, dock);
const small = el('p', { class: 'fx-small' }, 'Not tried in Roblox Studio yet, so results may vary. Not sponsored or endorsed by Roblox Corporation.'); // the catalog has no end, so this stands at its top

/* ---- the catalog ---- */
let cards = [], upTo = 0, end = null, grid = null, down = 0; const live = new Set();
const near = new IntersectionObserver(L => { for (const e of L) e.isIntersecting ? e.target.card.come() : e.target.card.go(); }, { rootMargin: '700px 0px' }), seen = new IntersectionObserver(L => { for (const e of L) { e.target.card.seen = e.intersectionRatio >= 0.35; } wake(); }, { threshold: [0, 0.35, 0.7] }), last = new IntersectionObserver(L => { if (L.some(e => e.isIntersecting)) more(); }, { rootMargin: '1400px 0px' });
const picked = o => S.picks.findIndex(p => same(p, o));
function pick(o) { const i = picked(o); if (i >= 0) S.picks.splice(i, 1); else if (S.picks.length < 24) S.picks.push(clean(o)); keep(); docked(); for (const c of cards) c.mark(); if (S.view === 'shop') foot(); }
class Card {
  constructor(o) {
    this.o = clean(o); this.clock = 0; const name = nameOf(this.o);
    this.canvas = el('canvas', { width: 1, height: 1, 'aria-hidden': 'true' }); this.ctx = this.canvas.getContext('2d');
    this.plus = btn('fx-plus', () => pick(this.o), {}, icon('plus')); this.mark();
    this.node = el('article', { class: 'fx-card' }, btn('fx-shot', () => open(this.o), { 'aria-label': `Make ${name} yours` }, this.canvas), el('div', { class: 'fx-under' }, el('b', {}, name), ...(LIC.isFree(this.o) ? [el('span', { class: 'fx-free' }, 'Free')] : []), this.plus));
    this.node.card = this; near.observe(this.node); seen.observe(this.node);
    this.node.addEventListener('pointerenter', () => { this.over = true; }); this.node.addEventListener('pointerleave', () => { this.over = false; });
  }
  mark() { const y = picked(this.o) >= 0; if (this.was === y) return; this.was = y; this.plus.replaceChildren(icon(y ? 'checkmark' : 'plus')); this.plus.setAttribute('aria-pressed', String(y)); const t = `${y ? 'Remove from' : 'Add to'} my effects: ${nameOf(this.o)}`; this.plus.setAttribute('aria-label', t); this.plus.title = y ? 'Remove from my effects' : 'Add to my effects'; }
  come() { if (this.here) return; this.here = true; live.add(this); build(this.o).then(d => { if (!this.here) return; this.d = d; this.clock = clockOf(d, d.plan.best); this.painted = false; wake(); }, () => {}); }
  go() { this.here = this.seen = this.moves = false; live.delete(this); crewed.drop(this.o); this.d = null; this.canvas.width = this.canvas.height = 1; this.canvas.classList.remove('is-in'); this.painted = false; }
  size() { const w = this.canvas.clientWidth, k = Math.min(devicePixelRatio || 1, 2), W = Math.max(2, Math.min(760, Math.round(w * k))), H = Math.round(W * 2 / 3); if (Math.abs(this.canvas.width - W) > 1) { this.canvas.width = W; this.canvas.height = H; } }
  draw() { this.size(); const ok = V.paint(this.ctx, this.d.rec, play(this.d.n, this.d.plan, this.clock), { near: 0.88 }); if (ok && !this.painted) { this.painted = true; this.canvas.classList.add('is-in'); } }
  off() { this.node.remove(); near.unobserve(this.node); seen.unobserve(this.node); this.go(); }
}
function more() { if (S.view !== 'shelf' || !grid) return; const L = []; if (!upTo) L.push(...LIC.freeOnes().filter(o => (!S.tag || FAMILIES[o.family].tags.includes(S.tag)) && (!S.kind || kindOf(o.theme) === S.kind)).map(o => new Card(o))); // the free ones first
  for (let i = 0; i < 16; i++) { const e = entry(upTo++, S.tag, S.kind); if (e) L.push(new Card(e)); } cards.push(...L); grid.append(...L.map(c => c.node)); last.unobserve(end); if (L.length) last.observe(end); }
addEventListener('scroll', () => { if (S.view === 'shelf' && end && end.isConnected && end.getBoundingClientRect().top < innerHeight + 900) more(); }, { passive: true }); // an observer alone can stay silent after a fast scroll
function shelve(fresh) {
  if (grid && !fresh) return; for (const c of cards) c.off(); cards = []; upTo = 0; last.disconnect(); end = end || el('i', { class: 'fx-end' }); grid = el('div', { class: 'fx-grid' });
  const row = (name, L, at, set, pics) => el('div', { class: 'fx-row', role: 'group', 'aria-label': name }, ...L.map(([k, n]) => btn('fx-tile', () => { set(k); keepFocus(shelf, () => shelve(true)); }, { ...on(at === k), 'data-f': name + k, disabled: !pool(name === 'Use' ? k : S.tag, name === 'Use' ? S.kind : k).length }, pics(k), el('span', {}, n))));
  const was = [...shelf.querySelectorAll('.fx-row')].map(r => r.scrollLeft);
  shelf.replaceChildren(el('div', { class: 'fx-title' }, el('h1', { class: 'g-h1' }, 'Your Roblox effects'), btn('g-btn g-btn--primary g-btn--lg', () => { const o = roll({}); open(o); }, { 'data-f': 'go' }, icon('dice'), 'Surprise me')), small,
    row('Use', USES, S.tag, k => { S.tag = k; }, k => pic(USE_PIC[k], { near: k === 'scenery' || k === 'spawn' ? 0.95 : 0.8 })), row('Element', [['', 'Any'], ...KINDS.map(k => [k, KIND_NAME[k]])], S.kind, k => { S.kind = k; }, k => (k ? pic(themeCode(THEMES.find(t => t[1] === k)[0]), NEAR) : pic('nova-bubblegum-3', { figure: false, near: 0.7 }))), grid, end);
  shelf.querySelectorAll('.fx-row').forEach((r, i) => { r.scrollLeft = was[i] || 0; }); more();
}
/* which previews move: those in view, the middle of the screen first, as many as this device draws with ease */
let most = matchMedia('(pointer: coarse)').matches || innerWidth < 700 ? 3 : 6, slow = 0, quick = 0;
function choose() {
  const mid = innerHeight / 2, L = [...live].filter(c => c.seen && c.d).map(c => { const r = c.node.getBoundingClientRect(); return [c.over ? -1 : Math.abs((r.top + r.bottom) / 2 - mid) + (c.moves ? -60 : 0) + r.left * 0.01, c]; }).sort((a, b) => a[0] - b[0]);
  const go = quiet.matches || flat ? 0 : most; L.forEach(([, c], i) => { if (i < go) { c.moves = true; c.rests = false; } else if (c.moves) c.rests = true; }); for (const c of live) if (!c.seen && c.moves) { c.moves = false; c.painted = false; c.clock = clockOf(c.d, c.d.plan.best); }
}
let before = 0, tick = 0, looked = 0, awake = false, work = 0;
function wake() { if (!awake) { awake = true; requestAnimationFrame(frame); } }
function frame(t) {
  awake = false; const gap = Math.min(250, t - before); before = t; const began = performance.now(); let busy = false;
  for (let i = 0; i < 3 && chores.length; i++) chores.shift()(); if (chores.length) busy = true;
  if (S.view === 'shelf') {
    if (t - looked > 200) { looked = t; choose(); }
    tick += gap; const go = tick >= 30, dt = go ? Math.min(100, tick) / 1000 : 0; if (go) tick = 0; let stills = 0;
    for (const c of live) {
      if (!c.d) continue;
      if (c.moves && go && !doc.hidden) { const a = c.clock; c.clock += dt; if (c.rests) { const D = c.d.plan.to - c.d.plan.from, b = clockOf(c.d, c.d.plan.best), k = Math.floor((a - b) / D + 1e-6); if (Math.floor((c.clock - b) / D) > k) { c.clock = b; c.moves = c.rests = false; } } c.draw(); } // stops only once it looks its best
      else if (!c.painted) { if (stills++ < 2) c.draw(); else busy = true; }
      if (c.moves) busy = true;
    }
    if (go) { work = work * 0.9 + (performance.now() - began) * 0.1; if (gap > 45 || work > 14) { if (++slow > 20) { most = Math.max(1, most - 1); slow = quick = 0; } } else if (gap < 24 && work < 7) { if (++quick > 60) { most = Math.min(12, most + 1); slow = quick = 0; } } }
  } else busy = bigFrame(gap) || busy;
  if (busy) wake();
}

/* ---- the big view ---- */
const canvas = el('canvas', { class: 'fx-gl', role: 'img', width: 2, height: 2 }), big = { ctx: canvas.getContext('2d'), d: null, clock: 0, dirty: true, yaw: 0, tilt: 0, near: 1, turn: 0 }, hold = new Map(); let two = 0, moved = 0, tapped = 0, asked = 0;
stage.append(canvas, el('div', { class: 'fx-tl' }), el('div', { class: 'fx-tr' }), el('p', { class: 'fx-name' }));
function bigFrame(gap) {
  if (!big.d) return false; const runs = !S.still; if (runs && !doc.hidden) big.clock += gap / 1000; if (!runs && !big.dirty) return false;
  big.dirty = false; V.paint(big.ctx, big.d.rec, play(big.d.n, big.d.plan, big.clock, S.figure), { yaw: big.yaw, tilt: big.tilt, near: big.near, day: S.day }); return runs;
}
function show(again) { // build what is chosen now; the old one keeps playing until the new one is there
  keep(); const mine = ++asked, o = S.it; stage.querySelector('.fx-name').textContent = nameOf(o); canvas.setAttribute('aria-label', nameOf(o)); address(o);
  build(o, true).then(d => { if (mine !== asked) return; const other = !big.d || big.d.rec.family !== d.rec.family || again; big.d = d; if (other || S.still) big.clock = S.still ? clockOf(d, d.plan.best) : 0; big.dirty = true; wake(); }, () => {});
}
function fit() { const b = stage.getBoundingClientRect(); if (shop.hidden || !b.width) return; const k = Math.min(2, devicePixelRatio || 1, Math.sqrt(2200000 / (b.width * b.height))), W = Math.max(2, Math.round(b.width * k)), H = Math.max(2, Math.round(b.height * k)); if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; big.dirty = true; if (big.d) V.paint(big.ctx, big.d.rec, play(big.d.n, big.d.plan, big.clock, S.figure), { yaw: big.yaw, tilt: big.tilt, near: big.near, day: S.day }); wake(); } }
new ResizeObserver(fit).observe(stage);
const turned = () => { big.dirty = true; wake(); }, zoom = k => { big.near = Math.max(0.35, Math.min(1.8, big.near * k)); turned(); }, apart = () => { const [a, b] = [...hold.values()]; return Math.hypot(a.x - b.x, a.y - b.y) || 1; };
canvas.addEventListener('pointerdown', e => { try { canvas.setPointerCapture(e.pointerId); } catch (x) { /* fine without */ } hold.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (hold.size === 1) moved = 0; two = hold.size === 2 ? apart() : 0; });
canvas.addEventListener('pointermove', e => { const p = hold.get(e.pointerId); if (!p) return; const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; moved += Math.abs(dx) + Math.abs(dy); if (hold.size === 2) { const d = apart(); zoom(two / d); two = d; } else { big.yaw -= dx * 0.45; big.tilt = Math.max(-20, Math.min(70, big.tilt + dy * 0.3)); turned(); } });
for (const n of ['pointerup', 'pointercancel']) canvas.addEventListener(n, e => { if (!hold.delete(e.pointerId) || n !== 'pointerup' || moved > 6 || hold.size) return; if (e.timeStamp - tapped < 330) { big.yaw = big.tilt = 0; big.near = 1; turned(); } tapped = e.timeStamp; });
canvas.addEventListener('wheel', e => { e.preventDefault(); zoom(Math.exp(e.deltaY * (e.deltaMode ? 0.05 : 0.0012))); }, { passive: false });
function bar() {
  keepFocus(stage, () => { stage.querySelector('.fx-tl').replaceChildren(btn('g-btn fx-back', () => home(), { 'data-f': 'back' }, icon('arrow_left'), 'Catalog'));
    stage.querySelector('.fx-tr').replaceChildren(round(S.still ? 'play' : 'pause', S.still ? 'Play' : 'Pause', () => { S.still = !S.still; bar(); turned(); }, { 'data-f': 'play' }), round('person_body', 'Figure', () => { S.figure = !S.figure; keep(); bar(); turned(); }, on(S.figure)), round('moon', 'Night', () => { S.day = !S.day; keep(); bar(); turned(); }, on(!S.day))); });
}

/* ---- the choices ---- */
const step = () => { past.push(encode(S.it)); if (past.length > 80) past.shift(); }, all = again => { head(); panel(); foot(); bar(); show(again); };
const set = (ch, live) => { if (!live) step(); S.it = clean({ ...S.it, ...ch }); show(); if (!live) { head(); foot(); } };
// Random: a new seed, and new values for whatever isn't locked. from: what to hold on to
function roll(from) {
  const L = S.locks, it = from || S.it, now = it.family ? settle(it) : null, o = { seed: seed(), settings: {} };
  o.theme = L.theme && it.theme ? it.theme : any(THEMES)[0]; const ids = IDS.filter(id => themesFor(id).includes(o.theme) && (it.family || !S.tag || FAMILIES[id].tags.includes(S.tag)) && id !== it.family); o.family = L.family && it.family ? it.family : any(ids);
  if (!themesFor(o.family).includes(o.theme)) o.theme = any(themesFor(o.family)); if (L.colors && it.theme) o.colors = it.colors || it.theme;
  if (now) { for (const k in now.settings) if (L[k] && k in FAMILIES[o.family].settings) o.settings[k] = now.settings[k]; for (const k in RANGE) if (L[k]) o[k] = now[k]; }
  return clean(o);
}
const lock = (id, name) => round(S.locks[id] ? 'lock' : 'unlock', `Keep ${name.toLowerCase()}`, () => { S.locks[id] ? delete S.locks[id] : (S.locks[id] = 1); keep(); panel(); }, { ...on(S.locks[id]), 'data-f': 'lock' + id });
function head() {
  keepFocus(side, () => { const back = btn('g-btn g-btn--icon', () => { const p = past.pop(); if (p) { S.it = decode(p); all(true); } }, { title: 'Undo', 'aria-label': 'Undo', 'data-f': 'undo', disabled: !past.length }, icon('arrow_uturn_up_left'));
    side.querySelector('.fx-head').replaceChildren(back, btn('g-btn g-btn--primary fx-random', () => { step(); S.it = roll(); S.open = null; big.yaw = big.tilt = 0; big.near = 1; all(true); }, { 'data-f': 'random' }, icon('dice'), 'Random'), round('link', 'Code', () => { S.open = S.open === 'code' ? null : 'code'; panel(); }, { ...on(S.open === 'code'), 'data-f': 'code' })); });
}
const TABS = [['Kind', 'swords'], ['Element', 'fire'], ['Colors', 'pipette'], ['Shape', 'cube']];
const show2 = v => String(+v.toFixed(v < 10 ? 1 : 0)), pct = v => Math.round(v * 100) + '%';
function slider(id, name, min, max, stepBy, value, say, put, cls = '') {
  const out = el('b', { class: 'g-num' }, say(value)), i = el('input', { type: 'range', class: 'g-range ' + cls, min, max, step: stepBy, value, 'aria-label': name, 'data-f': id }); let live = false;
  i.addEventListener('input', () => { out.textContent = say(+i.value); put(+i.value, live); live = true; }); i.addEventListener('change', () => { live = false; head(); foot(); });
  return el('div', { class: 'fx-set' }, el('div', { class: 'fx-set-top' }, el('span', {}, name), out, id === 'hue' || id === 'strong' ? '' : lock(id, name)), i);
}
/* The panel never scrolls: what doesn't fit lies on the next leaf */
let flip = () => {}; const leaf = {};
const pager = (n, at, to) => { flip = d => { if (n > 1) to((at + d + n) % n); }; return n < 2 ? [] : [el('div', { class: 'fx-pager' }, round('arrow_left', 'Back', () => flip(-1), { 'data-f': 'pageback' }), el('span', { class: 'g-num' }, `${at + 1}/${n}`), round('arrow_right', 'More', () => flip(1), { 'data-f': 'pagemore' }))]; };
function panel() {
  keepFocus(side, () => {
    const body = side.querySelector('.fx-body'), tab = S.tab, o = S.it, rem = parseFloat(getComputedStyle(doc.documentElement).fontSize) || 16; side.querySelector('.fx-tabs').replaceChildren(...TABS.map(([t, ic]) => btn('', () => { S.tab = t; S.open = null; delete leaf[t]; panel(); head(); }, { role: 'tab', 'aria-selected': String(tab === t && !S.open), 'data-f': 'tab' + t }, icon(ic), el('span', {}, t))));
    const top = (name, ...x) => el('div', { class: 'fx-top' }, el('b', {}, name), ...x), room = t => { body.replaceChildren(t, el('div', { class: 'fx-view' })); return [body.lastChild, body.lastChild.clientWidth || 300, body.lastChild.clientHeight || 300]; };
    flip = () => {}; if (S.open === 'code') return codeLeaf(body, top); if (S.open === 'done') return doneLeaf(body, top);
    // pictures to pick from, as many as fit
    const pictures = (id, name, L, at, cell) => { const [, W, H] = room(top(name, lock(id, tab))), cols = Math.max(3, Math.floor(W / (4.7 * rem))), tall = W / cols * 0.8 + 1.1 * rem, rows = Math.max(1, Math.floor(H / (tall * 0.84))), per = cols * rows, n = Math.ceil(L.length / per), page = Math.min(n - 1, leaf[tab] === undefined ? Math.max(0, Math.floor(at / per)) : leaf[tab]); body.replaceChildren(top(name, lock(id, tab), ...pager(n, page, i => { leaf[tab] = i; panel(); })), el('div', { class: 'fx-view fx-cells', style: `--w:${100 / cols}%;--h:${Math.floor(Math.min(H / rows, tall))}px` }, ...L.slice(page * per, page * per + per).map(cell))); };
    if (tab === 'Kind') return pictures('family', FAMILIES[o.family].name, IDS, IDS.indexOf(o.family), id => btn('fx-cell', () => { const can = themesFor(id); set({ family: id, theme: can.includes(o.theme) ? o.theme : can.find(t => kindOf(t) === kindOf(o.theme)) || can[0], settings: {} }); panel(); }, { ...on(id === o.family), 'data-f': 'kind' + id }, pic(kindCode(id)), el('span', {}, FAMILIES[id].name)));
    if (tab === 'Element') { const can = themesFor(o.family); return pictures('theme', o.theme, can, can.indexOf(o.theme), t => btn('fx-cell', () => { set({ theme: t }); panel(); }, { ...on(t === o.theme), 'data-f': 'el' + t }, pic(themeCode(t), NEAR), el('span', {}, t))); }
    if (tab === 'Colors') {
      const own = isColor(o.colors), at = o.colors || o.theme, P = paletteOf(o), hsl = own ? toHsl(o.colors) : toHsl(hexOf(P[2])), put = (h, s, live) => { S.hs = [h, s]; set({ colors: fromHsl(h, s) }, live); marks(); }, hs = own && S.hs && fromHsl(...S.hs) === o.colors ? S.hs : [hsl[0], hsl[1]], [view, W, H] = room(top(own ? 'Your own' : at, lock('colors', 'Colors')));
      const sw = THEMES.map(t => { const p = paletteOf({ theme: t[0] }); return btn('fx-sw', () => { set({ colors: t[0] }); panel(); }, { ...on(!own && at === t[0]), title: t[0], 'aria-label': t[0], 'data-f': 'sw' + t[0], style: `background:linear-gradient(135deg,${css(p[0])} 0%,${css(p[0])} 24%,${css(p[1])} 24%,${css(p[1])} 50%,${css(p[2])} 50%,${css(p[2])} 76%,${css(p[3])} 76%,${css(p[3])} 100%)` }); });
      const marks = () => { sw.forEach(b => b.setAttribute('aria-pressed', 'false')); body.querySelector('.fx-top b').textContent = 'Your own'; }, cols = H > 230 ? 8 : 11;
      const grid = el('div', { class: 'fx-sws', style: `grid-template-columns:repeat(${cols},minmax(0,1fr))` }, ...sw), sets = el('div', { class: H < 230 ? 'fx-sets is-two' : 'fx-sets' }, slider('hue', 'Any color', 0, 359, 1, Math.round(hs[0]), () => '', (v, l) => put(v, hs[1] = hs[1] || 0.8, l) || (hs[0] = v), 'fx-hue'), slider('strong', 'Strength', 0, 1, 0.02, hs[1], pct, (v, l) => { hs[1] = v; put(hs[0], v, l); })); view.append(grid, sets);
      if (view.scrollHeight > H + 1) sets.classList.add('is-two'); if (view.scrollHeight > H + 1) grid.style.gridTemplateColumns = 'repeat(11,minmax(0,1fr))'; return; // measured, so nothing is cut off
    }
    const now = settle(o), rows = Object.entries(FAMILIES[o.family].settings).map(([k, [n, lo, hi, whole]]) => slider(k, n, lo, hi, whole ? 1 : +((hi - lo) / 60).toFixed(3) || 0.01, now.settings[k], whole ? String : show2, (v, l) => set({ settings: { ...S.it.settings, [k]: v } }, l)))
      .concat([['tempo', 'Speed'], ['scale', 'Size'], ['amount', 'Amount']].filter(([k]) => k !== 'amount' || !FAMILIES[o.family].settings.pieces).map(([k, n]) => slider(k, n, ...RANGE[k], 0.02, now[k], pct, (v, l) => set({ [k]: v }, l))));
    const [view, , H] = room(top(FAMILIES[o.family].name)); view.classList.add('fx-sets'); view.append(...rows);
    const tall = rows[0].offsetHeight || 60, two = tall * rows.length > H + 4; view.classList.toggle('is-two', two); const fits = Math.max(1, Math.floor((H + 4) / tall)) * (two ? 2 : 1), n = Math.ceil(rows.length / fits); if (n > 1) { const at = Math.min(n - 1, leaf[tab] || 0); view.replaceChildren(...rows.slice(at * fits, at * fits + fits)); body.querySelector('.fx-top').append(...pager(n, at, i => { leaf[tab] = i; panel(); })); }
  });
}
const hexOf = c => '#' + c.map(v => Math.round(v * 255).toString(16).padStart(2, '0')).join('');
const toHsl = x => { const [r, g, b] = [1, 3, 5].map(i => parseInt(x.slice(i, i + 2), 16) / 255), hi = Math.max(r, g, b), lo = Math.min(r, g, b), d = hi - lo, l = (hi + lo) / 2; return [d ? ((hi === r ? (g - b) / d : hi === g ? (b - r) / d + 2 : (r - g) / d + 4) * 60 + 360) % 360 : 0, d ? Math.min(1, d / (1 - Math.abs(2 * l - 1))) : 0]; };
const fromHsl = (h, s) => '#' + [0, 8, 4].map(n => { const k = (n + h / 30) % 12; return Math.round(255 * (0.55 - s * 0.45 * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, '0'); }).join('');
{ const body = side.querySelector('.fx-body'); let size = '', wheel = 0, x0 = null, y0 = 0; new ResizeObserver(() => { const s = body.clientWidth + 'x' + body.clientHeight; if (s !== size && !shop.hidden) { size = s; panel(); } }).observe(body); if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(() => { if (!shop.hidden) panel(); });
  body.addEventListener('wheel', e => { e.preventDefault(); if (Math.abs(e.deltaY) < 8 || e.timeStamp - wheel < 260) return; wheel = e.timeStamp; flip(e.deltaY > 0 ? 1 : -1); }, { passive: false });
  body.addEventListener('touchstart', e => { const t = e.touches[0]; x0 = e.touches.length === 1 && !e.target.closest('input') ? t.clientX : null; y0 = t.clientY; }, { passive: true }); body.addEventListener('touchend', e => { if (x0 === null) return; const t = e.changedTouches[0], d = t.clientX - x0; if (Math.abs(d) > 45 && Math.abs(d) > Math.abs(t.clientY - y0) * 1.5) flip(d < 0 ? 1 : -1); x0 = null; }); }

/* ---- the code of an effect, and its link where the page has an address ---- */
const ours = () => /^https?:$/.test(location.protocol) && !inClaude && !!window.FX_SITE, linkOf = o => (ours() ? location.origin + location.pathname + '#' : '') + encode(o);
function codeLeaf(body, top) {
  const box = el('input', { class: 'g-input', 'aria-label': 'Code', 'data-f': 'codebox', value: linkOf(S.it), autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', onfocus: e => e.target.select() }), copy = btn('g-btn', async () => { let ok = true; try { await navigator.clipboard.writeText(box.value); } catch (e) { box.focus(); box.select(); try { ok = doc.execCommand('copy'); } catch (x) { ok = false; } } said(copy, ok ? 'checkmark' : 'cross', ok ? 'Copied' : 'Select and copy it'); }, { 'data-f': 'copy' }, icon('sticker'), 'Copy');
  const go = btn('g-btn g-btn--primary', () => { const o = decode(box.value); if (!o) return said(go, 'cross', 'Not a code'); step(); S.it = o; S.open = null; all(true); }, { 'data-f': 'usecode' }, 'Open'); box.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); go.click(); } });
  body.replaceChildren(top(ours() ? 'Link to this effect' : 'Code of this effect', round('cross', 'Close', () => { S.open = null; panel(); head(); }, { 'data-f': 'close' })), el('div', { class: 'fx-view fx-code' }, box, el('div', { class: 'fx-two' }, copy, go), el('p', {}, ours() ? 'It makes exactly this effect again. Paste one here to open it.' : 'It makes exactly this effect again. Paste one here and press Open.')));
}
function said(b, ic, text) { if (b.busy) return; const was = [...b.childNodes]; b.busy = true; b.style.minWidth = b.offsetWidth + 'px'; b.setAttribute('aria-live', 'polite'); b.replaceChildren(icon(ic), text); setTimeout(() => { b.busy = false; b.style.minWidth = ''; if (b.isConnected) b.replaceChildren(...was); }, 1700); }

/* ---- download ---- */
let inClaude = null; if (window.claude && window.claude.use) window.claude.use('downloads').then(d => { inClaude = d; if (S.view === 'shop') foot(); }, () => {});
const HOW = n => ['In Studio, open the Model tab and choose Insert from File. It may sit under Advanced.', n > 1 ? 'Pick the file. Your effects arrive in one folder, each with a flat part named Origin.' : 'Pick the file. Your effect arrives with a flat part named Origin.', 'Press Play. The effect plays wherever Origin is.'];
const fileName = s => s.replace(/[^A-Za-z0-9 -]/g, '').trim() || 'My effect';
async function save(list, b, then) {
  await LIC.ready; if (LIC.locked(list)) { LIC.card({ el, icon, btn }, then, () => { if (S.view === 'shop') foot(); docked(); }); return null; }
  b.disabled = true; let ok = true;
  try {
    const recs = []; for (const o of list) recs.push({ ...(await build(o, true)).rec, code: encode(o) }); const name = fileName(list.length > 1 ? 'My effects' : recs[0].name), xml = rbxmx(recs, window.FX_PLAYER);
    if (inClaude) await inClaude.save({ filename: name.replace(/ /g, '-') + '.zip', data: new Blob([zip([[name + '.rbxmx', xml], ['How to use it.txt', ['Unzip this first.', ...HOW(list.length)].map((s, i) => `${i + 1}. ${s}`).concat('', 'Results may vary: nobody has opened one of these files in Roblox Studio yet.', '', 'Codes to make them again:', ...list.map(encode), '').join('\r\n')]])], { type: 'application/zip' }) });
    else { const a = el('a', { href: URL.createObjectURL(new Blob([xml], { type: 'application/octet-stream' })), download: name + '.rbxmx' }); doc.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); }
  } catch (e) { ok = (e && e.name === 'AbortError') || /declin|cancel|den/i.test((e && (e.code || e.message)) || '') ? null : false; }
  b.disabled = false; if (ok === false) said(b, 'cross', 'Try again'); return ok;
}
function doneLeaf(body, top) { body.replaceChildren(top('Bring it into your game', round('cross', 'Close', () => { S.open = null; panel(); head(); }, { 'data-f': 'close' })), el('div', { class: 'fx-view fx-how' }, el('ol', {}, ...(inClaude ? ['Unzip the file you just saved.'] : []).concat(HOW(1)).map(s => el('li', {}, s))), el('p', {}, 'Results may vary: nobody has opened one in Studio yet.'))); }
function foot() {
  keepFocus(side, () => { const y = picked(S.it) >= 0, add = btn('g-btn g-btn--lg fx-add', () => pick(S.it), { ...on(y), title: y ? 'Remove from my effects' : 'Add to my effects', 'aria-label': y ? 'Remove from my effects' : 'Add to my effects', 'data-f': 'add' }, icon(y ? 'checkmark' : 'plus'), ...(S.picks.length ? [el('b', { class: 'g-num' }, String(S.picks.length))] : []));
    const get = btn('g-btn g-btn--ink g-btn--lg fx-get', () => take(), { 'data-f': 'get' }, icon(LIC.locked([S.it]) ? 'lock' : 'arrow_down_to_bracket'), 'Download'), take = async () => { if (await save([S.it], get, () => side.querySelector('[data-f=get]').click())) { S.open = 'done'; panel(); head(); } }; side.querySelector('.fx-foot').replaceChildren(add, get); });
}
/* what was picked, along the bottom of the catalog */
function docked() {
  const n = S.picks.length; dock.hidden = !n || S.view !== 'shelf'; root.classList.toggle('has-dock', !dock.hidden); if (dock.hidden) return;
  const get = btn('g-btn g-btn--ink g-btn--lg', () => take(), { 'data-f': 'getall' }, icon(LIC.locked(S.picks) ? 'lock' : 'arrow_down_to_bracket'), n > 1 ? `Download ${n}` : 'Download'), take = async () => { if (await save(S.picks, get, () => dock.querySelector('[data-f=getall]').click())) { S.how = true; docked(); } };
  keepFocus(dock, () => dock.replaceChildren(...(S.how ? [el('div', { class: 'fx-how' }, el('ol', {}, ...(inClaude ? ['Unzip the file you just saved.'] : []).concat(HOW(n)).map(s => el('li', {}, s)))), round('cross', 'Close', () => { S.how = false; docked(); }, { 'data-f': 'how' })] : [el('div', { class: 'fx-picks' }, ...S.picks.map(o => el('div', { class: 'fx-one' }, btn('fx-pick', () => open(o), { 'aria-label': `Change ${nameOf(o)}`, title: nameOf(o) }, pic(encode(o))), btn('fx-x', () => pick(o), { 'aria-label': `Remove ${nameOf(o)}`, title: 'Remove' }, icon('cross'))))), get])));
}

/* ---- from the catalog into the maker and back, with the browser's own Back button too ---- */
const hist = (how, h) => { try { history[how]({ fx: 1 }, '', h); } catch (e) { /* a page without an address of its own */ } }, address = o => { if (S.view === 'shop' && window.FX_SITE) hist('replaceState', '#' + encode(o)); };
function view(v) { if (S.view === 'shelf' && v === 'shop') down = scrollY; S.view = v; doc.documentElement.classList.toggle('is-shop', v === 'shop'); shelf.hidden = v === 'shop'; shop.hidden = v !== 'shop'; if (v === 'shop') { scrollTo(0, 0); for (const c of live) c.moves = c.rests = false; fit(); S.still = quiet.matches; big.yaw = big.tilt = 0; big.near = 1; all(true); fit(); } else { shelve(); scrollTo(0, down); } docked(); wake(); }
let came = false;
function open(o) { if (!same(o, S.it)) step(); S.it = clean(o); S.open = null; S.tab = S.tab || 'Kind'; for (const k in leaf) delete leaf[k]; if (window.FX_SITE) { hist('pushState', '#' + encode(o)); came = true; } view('shop'); }
function home() { if (came) { came = false; history.back(); setTimeout(() => { if (S.view === 'shop') view('shelf'); }, 250); } else { if (window.FX_SITE) hist('replaceState', location.pathname + location.search); view('shelf'); } }
function follow() { const h = location.hash, o = h.length > 3 ? decode(h) : null; if (o) { S.it = o; S.open = null; if (S.view === 'shop') all(true); else view('shop'); } else if (S.view !== 'shelf' || !grid) { came = false; view('shelf'); } }
addEventListener('popstate', follow); addEventListener('resize', () => { for (const c of live) c.painted = false; wake(); }); doc.addEventListener('visibilitychange', wake); quiet.addEventListener && quiet.addEventListener('change', () => { S.still = quiet.matches; if (S.view === 'shop') { bar(); show(); } for (const c of live) { c.moves = false; if (c.d) c.clock = clockOf(c.d, c.d.plan.best); c.painted = false; } wake(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && S.view === 'shop' && S.open) { S.open = null; panel(); head(); } });
follow(); LIC.ready.then(on => { if (on) { if (S.view === 'shop') foot(); docked(); } });
window.EffectsMaker = { LIC, S, fit, open, home, roll, save, big, live, get cards() { return cards; }, get most() { return most; }, set most(v) { most = v; }, get idle() { return crewed.idle && !chores.length; }, flat, V, all, G }; // for tests
