// The bed maker, on one still screen: the bed in 3D, which of the game's beds it takes the place of, the choices with a picture each, and the bar. Betty's page (the bed chat), with Pack Shack's own bar, catalog and My pack in place of its own.
/* S.item: the bed on show. S.on: the game's beds it takes the place of. S.from: those of the pack that hold it already. S.auto: nobody has picked a bed to replace yet, so another one pressed comes instead of the first. S.open: the setting whose choices are shown, or 'beds'.
   A picked card leaves { start: id } in localStorage (static/pack-shack/catalog.js) */
import { SPEC, clothSwatch, frameSwatch, iconMask, pillowSwatch, random, trimSwatch, useful } from '../gen/index.js'; import { CLOTHS } from '../gen/materials.js';
import { el, icon, btn, on, keepFocus } from '../../horse-armor-maker/page/dom.js'; import { skin } from '../../tool-maker/page/skin.js'; import { ORDER, WOOL, clean, follow, link, nameOf, ready, rolled, sig, title, word } from './items.js'; import { jobs } from './jobs.js'; import { mesh, sleeper } from './quads.js'; import { Viewer } from './viewer.js'; import KINDS from './kinds.json'; import PEOPLE from './people.js';
const PACK = window.PackShack, KEY = 'grug.packshack.beds.v1', bench = document.getElementById('bench'), OF = Object.fromEntries(SPEC.map(s => [s.id, s])), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const round = (n, name, act, a = {}) => btn('bm-ic', act, { title: name, 'aria-label': name, 'data-f': name, ...a }, icon(n)), svg = s => { const t = document.createElement('template'); t.innerHTML = `<svg viewBox="0 0 16 16" class="g-icon" aria-hidden="true" fill="currentColor">${s}</svg>`; return t.content.firstChild; };
const cap = s => s[0].toUpperCase() + s.slice(1).replace(/_/g, ' '), hex = c => CLOTHS[c] || c;
/* the settings on each tab. Which of them do something on this bed, useful() in gen/ knows */
export const TABS = { Frame: ['frame', 'head', 'headIcon', 'headColor', 'height', 'foot', 'posts', 'base', 'over', 'trim', 'gem', 'cushion', 'extra'], Blanket: ['design', 'icon', 'blanket', 'blanket2', 'blanket3', 'blanket4', 'weave', 'edge', 'drape', 'fold', 'foldColor', 'throw', 'throwDesign', 'throwWeave', 'pet'], Pillows: ['pillows', 'lie', 'pillow', 'pillowDesign', 'pillow1', 'pillow2', 'pillowIcon', 'small', 'smallDesign', 'front', 'frontDesign', 'pillow3', 'pillowWeave'] };
const NAMES = { frame: 'Material', head: 'Headboard', headIcon: 'Its icon', headColor: 'Its color', height: 'Height', foot: 'Footboard', posts: 'Posts', base: 'Legs', over: 'Canopy', trim: 'Metal', gem: 'Gems', cushion: 'Cushions', extra: 'Extras', design: 'Design', icon: 'Icon', blanket: 'Color', blanket2: 'Color 2', blanket3: 'Color 3', blanket4: 'Color 4', weave: 'Cloth', edge: 'Edge', drape: 'Length', fold: 'Fold', foldColor: 'Fold color', throw: 'Throw', throwDesign: 'Its design', throwWeave: 'Its cloth', pet: 'On the bed', pillows: 'How many', lie: 'Tidy', pillow: 'Shape', pillowDesign: 'Design', pillow1: 'Color', pillow2: 'Color 2', pillowIcon: 'Icon', small: 'Small ones', smallDesign: 'Their design', front: 'Front one', frontDesign: 'Its design', pillow3: 'Its color', pillowWeave: 'Cloth' };

/* ---- what is being made ---- */
const S = { item: null, on: [], from: [], auto: true, density: 16, tab: 'Frame', open: null, mix: false, locks: {}, painted: false, night: false, who: -1 }, past = [];
const held = c => clean(PACK.items()[c]), key = it => sig(it) + '|' + nameOf(it), alike = c => { const h = held(c); return !!h && key(h) === key(S.item); }, P = () => S.item.params;
const keep = () => { try { const { item, on, from, auto, density, night, locks } = S; localStorage.setItem(KEY, JSON.stringify({ item, on, from, auto, density, night, locks })); } catch { } };
const step = () => { past.push(JSON.stringify(S.item)); if (past.length > 80) past.shift(); };
/* a new one goes into the first bed that is free in the pack */
function begin(it) { S.item = it; S.on = [ORDER.find(c => !held(c)) || 'red']; S.from = []; S.auto = true; past.length = 0; S.open = null; }
/* one out of the pack, with every bed it lies in */
function edit(c) { S.item = held(c); S.density = S.item.density; S.on = ORDER.filter(alike); S.from = S.on.slice(); S.auto = false; past.length = 0; S.open = null; }
try { const o = JSON.parse(localStorage.getItem(KEY)); if (o && typeof o === 'object') {
  if (o.density === 8) S.density = 8; S.night = !!o.night; for (const k in o.locks || {}) if (OF[k]) S.locks[k] = 1; const known = l => Array.isArray(l) ? ORDER.filter(c => l.includes(c)) : [];
  if (typeof o.start === 'string' && ready(o.start)) begin(ready(o.start, S.density)); else if (S.item = clean(o.item)) { S.on = known(o.on); S.from = known(o.from).filter(held); S.auto = !!o.auto; if (S.auto && !S.from.length && (!S.on[0] || held(S.on[0]))) S.on = [ORDER.find(c => !held(c)) || 'red']; }
} } catch { }

/* ---- workers: one for the bed on show, always the newest, and one for small pictures. The page does it itself where a browser allows none ---- */
class Hand {
  constructor() { this.next = []; this.job = null; this.n = 0; try { this.w = new Worker('/static/pack-shack/beds/worker.js'); this.w.onmessage = ({ data }) => { this.sure = true; if (this.job?.n === data.n) this.done(data.err, data); }; this.w.onerror = e => { e.preventDefault?.(); if (this.sure) return this.done('worker'); this.w = null; const j = this.job; this.job = null; if (j) this.next.unshift(j); this.pump(); }; } catch { this.w = null; } }
  done(err, d) { if (err) console.error('bed worker', err); const j = this.job; this.job = null; err ? j?.no(new Error(err)) : j?.ok(d); this.pump(); }
  pump() { if (this.job || !this.next.length) return; const j = this.job = this.next.shift(); j.n = ++this.n; if (this.w) this.w.postMessage({ n: j.n, ...j.m }); else setTimeout(() => { let d, e; try { d = jobs[j.m.job](j.m); } catch (x) { e = String(x); } this.done(e, d); }, 20); }
  ask(m, only) { return new Promise((ok, no) => { if (only) this.next.length = 0; this.next.push({ m, ok, no }); this.pump(); }); }
  get idle() { return !this.job && !this.next.length; }
}
const big = new Hand(), small = new Hand();
const paint = (c, d) => { c.width = d.w; c.height = d.h; const x = c.getContext('2d'), I = x.createImageData(d.w, d.h); if (d.px.length === d.w * d.h * 3) for (let i = 0, j = 0; i < d.px.length; i += 3, j += 4) { I.data[j] = d.px[i]; I.data[j + 1] = d.px[i + 1]; I.data[j + 2] = d.px[i + 2]; I.data[j + 3] = 255; } else I.data.set(d.px); x.putImageData(I, 0, 0); return c; };

/* ---- the page ---- */
const canvas = el('canvas', { class: 'bm-gl', tabindex: 0, role: 'img' }), stage = el('div', { class: 'bm-stage' }, canvas, el('div', { class: 'bm-tl' }), el('div', { class: 'bm-tr' }), el('div', { class: 'bm-low' })), row = el('div', { class: 'bm-row', role: 'group', 'aria-label': 'Which beds it replaces' }), panel = el('section', { class: 'bm-side', 'aria-label': 'Your choices' }), foot = el('div', { class: 'bm-bar' });
const root = el('div', { class: 'bm' }, stage, row, panel, foot); bench.replaceChildren(root);
let V = null, shown = 0, slow = 0, bed = null, last = 0; const fingers = new Map();
const view = () => { if (!V || !bed) return; S.painted ? V.show(bed.painted, bed.flatS, bed.flat, { lo: [0, 0, 0], hi: [16, 13, 32] }) : V.show(bed.solid, bed.S, bed.px, bed.box); };
function build() {
  canvas.setAttribute('aria-label', `${nameOf(S.item)}, in 3D. Drag it, or use the arrow keys, to turn it.`); const n = ++shown, item = S.item, t = performance.now();
  if (!V) return big.ask({ job: 'photo', item, w: 480, h: 480 }, true).then(d => { if (n === shown) paint(canvas, d); }, () => { });
  /* a slow device gets the bed without its soft shadows first */
  const full = () => big.ask({ job: 'bed', item }, true).then(d => { if (n !== shown) return; slow = performance.now() - t; bed = d; view(); }, () => { });
  if (slow > 1100) big.ask({ job: 'bed', item, quick: true }, true).then(d => { if (n !== shown) return; bed = d; view(); return full(); }, () => { }); else full();
}
/* who lies in it: the visitor's own skin from the skin converter first, when there is one, then four of ours in turn */
let own; const face = async i => { const im = new Image(); im.src = PEOPLE[i]; await im.decode(); const c = el('canvas', { width: im.width, height: im.height }), x = c.getContext('2d'); x.drawImage(im, 0, 0); return { size: im.width, px: x.getImageData(0, 0, im.width, im.height).data, slim: false }; };
async function dress() { try { own = await skin(PEOPLE[0]) || own; S.who = (S.who + 1) % (PEOPLE.length + (own?.mine ? 1 : 0)); const k = own?.mine && S.who === 0 ? own : await face(S.who - (own?.mine ? 1 : 0)); V?.dress(mesh(sleeper(k.slim)), mesh(sleeper(k.slim, true)), k.size, new Uint8Array(k.px)); } catch { } }
const loop = t => { if (!root.isConnected) return; const dt = Math.min(100, t - last); last = t; V?.tick(dt, fingers.size); requestAnimationFrame(loop); };
function bind() {
  let two = 0; const far = () => { const [a, b] = [...fingers.values()]; return Math.hypot(a.x - b.x, a.y - b.y) || 1; }; if (!V) return;
  canvas.addEventListener('pointerdown', e => { try { canvas.setPointerCapture(e.pointerId); } catch { } fingers.set(e.pointerId, { x: e.clientX, y: e.clientY }); two = fingers.size === 2 ? far() : 0; });
  canvas.addEventListener('pointermove', e => { const p = fingers.get(e.pointerId); if (!p) return; const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; if (fingers.size === 1) V.drag(dx, dy); else if (fingers.size === 2 && two) { const f = far(); V.near(f / two); two = f; } });
  for (const t of ['pointerup', 'pointercancel']) canvas.addEventListener(t, e => { fingers.delete(e.pointerId); two = 0; }); canvas.addEventListener('wheel', e => { e.preventDefault(); V.near(Math.exp(-e.deltaY * (e.deltaMode ? .05 : .0014))); }, { passive: false }); canvas.addEventListener('dblclick', () => V.home());
  canvas.addEventListener('keydown', e => { const d = { ArrowLeft: [-22, 0], ArrowRight: [22, 0], ArrowUp: [0, 22], ArrowDown: [0, -22] }[e.key]; if (d) V.drag(...d); else if (e.key === '+' || e.key === '=') V.near(1.15); else if (e.key === '-') V.near(1 / 1.15); else return; e.preventDefault(); });
}
function buttons() {
  keepFocus(stage, () => {
    stage.querySelector('.bm-tl').replaceChildren(el('div', { class: 'bm-pill', role: 'group', 'aria-label': 'Pixels' }, [8, 16].map(d => btn('', () => { if (S.item.density === d) return; step(); S.density = d; S.item = { ...S.item, density: d }; all(); }, { ...on(S.item.density === d), 'data-f': 'x' + d }, 'x' + d))));
    if (!V) return; stage.classList.toggle('is-dark', V.night);
    stage.querySelector('.bm-tr').replaceChildren(round('person_body', V.asleep ? 'Get up' : 'Lie down', async () => { V.asleep = !V.asleep; buttons(); if (V.asleep) await dress(); V.dirty = true; }, { ...on(V.asleep), 'data-f': 'sleep' }), round('moon', 'Night', () => { V.night = S.night = !V.night; V.dirty = true; keep(); buttons(); }, { ...on(V.night), 'data-f': 'night' }), round('rotate', 'Spin', () => { V.spin = !V.spin; buttons(); }, { ...on(V.spin), 'data-f': 'spin' }), round('expand', 'Reset view', () => V.home()));
    stage.querySelector('.bm-low').replaceChildren(el('div', { class: 'bm-pill bm-views', role: 'group', 'aria-label': 'Minecraft version' }, [[false, '3D bed', '1.21.4 and newer'], [true, 'Painted bed', '1.20.1 to 1.21.3']].map(([k, n, v]) => btn('', () => { S.painted = k; view(); buttons(); }, { ...on(S.painted === k), 'data-f': 'v' + k }, el('b', {}, n), el('small', {}, v)))));
    V.pad = stage.querySelector('.bm-low').offsetHeight + 14; V.top = innerWidth > 860 ? 10 : 46; V.dirty = true;
  });
}

/* ---- the choices: tiles that show what is picked, and behind each one its pictures. Nothing scrolls: what doesn't fit is on the next page ---- */
const val = (id, v) => ({ ...P(), [id]: v }), kind = (id, v) => { const at = KINDS.at[id === 'small' || id === 'front' ? 'pillow' : id]?.[v]; return at === undefined ? null : el('i', { class: 'bm-kind', style: `--x:${at % KINDS.cols};--y:${Math.floor(at / KINDS.cols)}` }); };
const flat = d => paint(el('canvas', { class: 'bm-sw', 'aria-hidden': 'true' }), d), dot = c => el('i', { class: 'bm-dot', style: 'background:' + hex(c) }), mask = id => { const m = iconMask(id); let p = ''; for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) if (m[y * 16 + x]) { let w = 1; while (x + w < 16 && m[y * 16 + x + w]) w++; p += `M${x} ${y}h${w}v1h-${w}z`; x += w - 1; } return svg(`<path d="${p}"/>`); };
const SAME = { headColor: p => p.trim, cushion: p => p.blanket2, blanket4: p => p.blanket2 };
/* the picture of one value of a setting */
function pic(id, v) {
  const p = val(id, v), k = kind(id, v); if (k) return k; if (id === 'frame') return flat(frameSwatch(v)); if (id === 'trim') return flat(trimSwatch(v)); if (id === 'gem') return flat(trimSwatch(v === 'same' ? (['ruby', 'emerald', 'sapphire', 'amethyst'].includes(p.trim) ? p.trim : 'ruby') : v));
  if (id === 'design' || id === 'weave') return flat(clothSwatch(id === 'weave' ? { ...p, design: 'plain' } : { ...p, weave: 'smooth' }, id === 'design' ? { w: 20, h: 20 } : {})); if (id === 'throwDesign' || id === 'throwWeave') return flat(clothSwatch({ ...p, design: id === 'throwWeave' ? 'plain' : v, weave: id === 'throwWeave' ? v : 'smooth', blanket: p.throw === 'none' ? p.blanket : p.throw, blanket2: p.blanket, blanket4: 'same' })); if (id === 'pillowWeave') return flat(clothSwatch({ ...p, design: 'plain', weave: v, blanket: p.pillow1 }));
  if (id === 'pillowDesign' || id === 'smallDesign' || id === 'frontDesign') return flat(pillowSwatch(p, id === 'pillowDesign' ? 0 : id === 'smallDesign' ? 1 : 2)); if (id === 'icon' || id === 'headIcon') return mask(v); if (id === 'pillowIcon') return mask(v === 'same' ? p.icon : v);
  if (v === 'none') return icon('cross'); if (v === 'same') { const c = SAME[id]?.(p); return id === 'headColor' ? flat(trimSwatch(p.trim)) : dot(c || p.blanket2); } return dot(v);
}
/* shorter words where the generator's don't fit under a picture */
const SHORT = { crest: 'Framed icon', stamps: 'Icon squares', steps: 'Stepped', cow: 'Cow', sunrise: 'Sun rays' };
const label = (id, v) => { const s = OF[id]; return /design$/i.test(id) && SHORT[v] ? SHORT[v] : v === 'same' ? (id === 'gem' || id === 'headColor' ? 'Like the metal' : id === 'pillowIcon' ? 'Like the blanket' : 'Same') : v === 'none' && s.kind === 'color' ? 'None' : /^#/.test(v) ? 'Your own' : s.kind === 'number' ? String(v) : s.names?.[v] || cap(String(v)); };
const values = s => s.kind === 'number' ? Array.from({ length: s.max - s.min + 1 }, (_, i) => s.min + i) : s.list;
/* a name that nobody typed goes along with the bed; one that somebody typed stays */
const named = (was, it) => !was.name || was.name === title(was) ? { ...it, name: title(it) } : it;
function set(id, v, live) { if (!live) step(); S.item = named(S.item, { ...S.item, params: { ...P(), [id]: v } }); live ? (keep(), strip(), bar(), build()) : all(); }
function roll(id) { const now = P()[id]; let v = now; for (let i = 0; i < 40 && v === now; i++) v = random(word()).params[id]; if (v === now) { const L = values(OF[id]); v = L[Math.floor(Math.random() * L.length)]; } set(id, v); }
function chance() { step(); const L = Object.keys(S.locks), p = P(); S.item = rolled(word(), S.item.density, L.length ? Object.fromEntries(L.map(i => [i, p[i]])) : undefined); all(); }
function undo() { const o = past.pop(); if (!o) return; S.item = clean(JSON.parse(o)); S.density = S.item.density; all(); }
const wide = () => innerWidth > 860 && innerHeight > 460;
function choices() {
  keepFocus(panel, () => { const W = panel.clientWidth - 24, sheetH = panel.clientHeight; if (W < 40 || !sheetH) return; const id = S.open;
    if (!id) {
      const use = useful(S.item), L = TABS[S.tab].filter(i => use.has(i)), back = round('arrow_uturn_up_left', 'Undo', undo); back.disabled = !past.length; const cols = wide() ? 4 : W > 520 ? 7 : 5, rows = Math.max(wide() ? 4 : 2, Math.ceil(L.length / cols));
      panel.replaceChildren(el('div', { class: 'bm-head' }, back, btn('g-btn g-btn--brand bm-random', chance, { 'data-f': 'random' }, icon('dice'), 'Random'), which()), el('div', { class: 'bm-tabs', role: 'tablist' }, Object.keys(TABS).map(t => btn('', () => { S.tab = t; choices(); }, { role: 'tab', 'aria-selected': String(S.tab === t), 'data-f': 'tab' + t }, t))),
        el('div', { class: 'bm-tiles', style: `--cols:${cols};--rows:${rows}` }, L.map(i => btn('bm-tile', () => { S.open = i; S.mix = false; choices(); }, { 'data-f': 's-' + i, 'aria-label': `${NAMES[i]}: ${label(i, P()[i])}`, title: label(i, P()[i]) }, el('span', { class: 'bm-show' }, pic(i, P()[i]), S.locks[i] && el('em', {}, icon('lock'))), el('span', { class: 'bm-word' }, NAMES[i])))));
      return;
    }
    const back = round('arrow_left', 'Back', close), dots = el('div', { class: 'bm-dots' });
    if (id === 'beds') { const four = wide() || W < 520; panel.replaceChildren(el('div', { class: 'bm-head' }, back, el('h2', {}, 'Which beds does it replace?')), el('div', { class: 'bm-tiles bm-beds', style: `--cols:${four ? 4 : 8};--rows:${four ? 4 : 2}` }, ORDER.map(spot))); return; }
    const s = OF[id], now = P()[id], lock = round(S.locks[id] ? 'lock' : 'unlock', S.locks[id] ? 'Random may change it' : 'Random keeps it', () => { if (S.locks[id]) delete S.locks[id]; else S.locks[id] = 1; keep(); choices(); }, { ...on(S.locks[id]), 'data-f': 'lock' }), head = el('div', { class: 'bm-head' }, back, el('h2', {}, OF[id].tab === 'frame' || /^(design|icon|weave)$/.test(id) || !/^(Color|Design|Cloth|Icon|Shape)/.test(NAMES[id]) ? NAMES[id] : (OF[id].tab === 'pillows' ? 'Pillow ' : 'Blanket ') + NAMES[id].toLowerCase()), round('dice', 'Another one', () => roll(id)), lock);
    if (S.mix) { panel.replaceChildren(head, mixer(id, now)); return; }
    const L = values(s), color = s.kind === 'color', plain = color || /con$/.test(id), gap = 6, H = sheetH - 60 - 12, cols = plain ? Math.max(5, Math.floor((W + gap) / (wide() ? 62 : 58))) : Math.max(4, Math.floor((W + gap) / (wide() ? 98 : 84))), cw = (W - gap * (cols - 1)) / cols, ch = plain ? Math.min(cw, 62) : cw * (wide() ? .8 : .62) + 18, fit = h => Math.max(1, Math.floor((h + gap) / (ch + gap)));
    const cells = [...(color ? [btn('bm-opt bm-own', () => { S.mix = true; choices(); }, { ...on(/^#/.test(now)), 'data-f': 'o-own', 'aria-label': 'Your own color', title: 'Your own color' }, /^#/.test(now) ? dot(now) : el('i', { class: 'bm-dot bm-any' }), icon('pipette'))] : []), ...L.map(v => btn('bm-opt', () => set(id, v), { ...on(v === now), 'data-f': 'o-' + v, 'aria-label': label(id, v), title: label(id, v) }, pic(id, v), !plain && el('span', {}, label(id, v))))];
    let rows = fit(H); if (cells.length > rows * cols) rows = fit(H - 44); const n = rows * cols, pages = []; for (let i = 0; i < cells.length; i += n) pages.push(cells.slice(i, i + n));
    const book = el('div', { class: 'bm-book' }, pages.map(c => el('div', { class: 'bm-leaf', style: `--cols:${cols};--ch:${ch}px` }, c))), old = panel.querySelector('.bm-book'), was = panel.dataset.id === id && old ? Math.round(old.scrollLeft / Math.max(1, old.clientWidth)) : Math.max(0, pages.findIndex(c => c.some(b => b.getAttribute('aria-pressed') === 'true')));
    panel.dataset.id = id; panel.replaceChildren(head, book, ...(pages.length > 1 ? [dots] : [])); const to = i => book.scrollTo({ left: Math.max(0, Math.min(pages.length - 1, i)) * book.clientWidth, behavior: calm ? 'instant' : 'smooth' }), at = () => Math.round(book.scrollLeft / Math.max(1, book.clientWidth)); book.scrollTo({ left: Math.min(was, pages.length - 1) * book.clientWidth, behavior: 'instant' });
    if (pages.length > 1) { const mark = () => { const a = at(); [...dots.querySelectorAll('i')].forEach((d, i) => d.classList.toggle('is', i === a)); }; dots.replaceChildren(round('arrow_left', 'Previous', () => to(at() - 1)), el('span', {}, pages.map(() => el('i'))), round('arrow_right', 'Next', () => to(at() + 1))); book.addEventListener('scroll', mark, { passive: true }); mark(); let turned = 0; book.addEventListener('wheel', e => { if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return; e.preventDefault(); if (Math.abs(e.deltaY) < 8 || e.timeStamp - turned < 300) return; turned = e.timeStamp; to(at() + Math.sign(e.deltaY)); }, { passive: false }); }
    book.addEventListener('keydown', e => { const i = cells.indexOf(document.activeElement), d = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: cols, ArrowUp: -cols }[e.key]; if (i < 0 || !d) return; e.preventDefault(); const j = Math.max(0, Math.min(cells.length - 1, i + d)); cells[j].focus({ preventScroll: true }); if (Math.floor(j / n) !== at()) to(Math.floor(j / n)); });
  });
}
function close() { const f = S.open; S.open = null; S.mix = false; choices(); panel.querySelector(`[data-f="${f === 'beds' ? 'which' : 's-' + f}"]`)?.focus({ preventScroll: true }); }
/* a color of one's own: a field from pale to deep, and a strip with every hue */
const toHsv = h => { const [r, g, b] = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255), M = Math.max(r, g, b), d = M - Math.min(r, g, b); return [d ? 60 * (M === r ? ((g - b) / d + 6) % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4) : 0, M ? d / M : 0, M]; }, toHex = (h, s, v) => '#' + [5, 3, 1].map(n => { const k = (n + h / 60) % 6; return Math.round((v - v * s * Math.max(0, Math.min(k, 4 - k, 1))) * 255).toString(16).padStart(2, '0'); }).join('');
function mixer(id, now) {
  let [h, s, v] = toHsv(/^#/.test(now) ? now : /^(none|same)$/.test(now) ? hex(P().blanket) : hex(now)); const knob = el('i', { class: 'bm-knob' }), hue = el('i', { class: 'bm-knob' }), field = el('div', { class: 'bm-field', tabindex: 0, role: 'slider', 'aria-label': 'Pale to deep', 'data-f': 'field' }, knob), strip = el('div', { class: 'bm-hue', tabindex: 0, role: 'slider', 'aria-label': 'Hue', 'aria-valuemin': 0, 'aria-valuemax': 360, 'data-f': 'hue' }, hue); let begun = false, wait = 0;
  const draw = () => { field.style.background = `linear-gradient(to top,#000,transparent),linear-gradient(to right,#fff,hsl(${h} 100% 50%))`; knob.style.cssText = `left:${s * 100}%;top:${(1 - v) * 100}%;background:${toHex(h, s, v)}`; hue.style.cssText = `left:${h / 3.6}%;background:hsl(${h} 100% 50%)`; strip.setAttribute('aria-valuenow', Math.round(h)); field.setAttribute('aria-valuetext', toHex(h, s, v)); }, use = () => { draw(); if (!begun) { step(); begun = true; } clearTimeout(wait); wait = setTimeout(() => set(id, toHex(h, s, v), true), 40); };
  const drag = (box, act) => { const f = e => { const r = box.getBoundingClientRect(); act(Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)), Math.max(0, Math.min(1, (e.clientY - r.top) / r.height))); use(); }; box.addEventListener('pointerdown', e => { try { box.setPointerCapture(e.pointerId); } catch { } f(e); box.onpointermove = f; }); for (const t of ['pointerup', 'pointercancel']) box.addEventListener(t, () => { box.onpointermove = null; }); };
  drag(field, (x, y) => { s = x; v = 1 - y; }); drag(strip, x => { h = Math.min(359.9, x * 360); }); field.addEventListener('keydown', e => { const d = { ArrowRight: [.04, 0], ArrowLeft: [-.04, 0], ArrowUp: [0, .04], ArrowDown: [0, -.04] }[e.key]; if (!d) return; e.preventDefault(); s = Math.max(0, Math.min(1, s + d[0])); v = Math.max(0, Math.min(1, v + d[1])); use(); }); strip.addEventListener('keydown', e => { const d = { ArrowRight: 6, ArrowLeft: -6 }[e.key]; if (!d) return; e.preventDefault(); h = (h + d + 360) % 360; use(); }); draw(); return el('div', { class: 'bm-mixer' }, field, strip);
}

/* ---- which of the game's beds it takes the place of: a row under the bed, or a page of the choices where there is no room for it ---- */
const tiny = c => { const t = document.createElement('template'); t.innerHTML = `<svg viewBox="0 0 16 12" class="bm-mini" aria-hidden="true"><path fill="#a87c4a" d="M0 2h2v10H0zM14 5h2v7h-2zM2 9h12v1H2z"/><path fill="${WOOL[c]}" d="M6 5h8v4H6z"/><path fill="#f3f1ea" d="M2 5h4v4H2z"/></svg>`; return t.content.firstChild; };
const other = c => !S.from.includes(c) && held(c) && !alike(c) ? held(c) : null;   // another design lies in it
function spot(c) {
  const mine = S.on.includes(c), o = other(c), url = o && PACK.items()[c].pic, act = () => { if (S.auto) S.on = [c]; else S.on = mine ? S.on.filter(x => x !== c) : ORDER.filter(x => x === c || S.on.includes(x)); S.auto = false; keep(); if (S.open === 'beds') choices(); strip(); bar(); };
  return btn('bm-bed', act, { ...on(mine), 'data-f': 'b-' + c, 'aria-label': `${cap(c)} bed${o ? ', now ' + nameOf(o) : ''}`, title: `${cap(c)} bed${o ? ': ' + nameOf(o) : ''}` }, url && !mine ? el('img', { src: url, alt: '', width: 96, height: 96 }) : tiny(c), mine && el('em', {}, icon('checkmark')));
}
const which = () => btn('bm-which', () => { S.open = 'beds'; choices(); }, { 'data-f': 'which', 'aria-label': `Which beds it replaces. Now: ${S.on.map(cap).join(', ') || 'none'}` }, el('span', {}, 'Replaces'), S.on.length ? S.on.slice(0, 2).map(tiny) : icon('plus'), S.on.length > 2 && el('b', {}, '+' + (S.on.length - 2)));
function strip() { keepFocus(row, () => row.replaceChildren(el('span', {}, 'Replaces'), ...ORDER.map(spot))); const w = panel.querySelector('.bm-which'); if (w) keepFocus(panel, () => w.replaceWith(which())); }

/* ---- My pack: it goes into every bed that is on, and out of those that were let go ---- */
const gone = () => S.from.filter(c => !S.on.includes(c) && held(c));
function save() {
  const next = {}, mine = S.on.slice(); for (const c of gone()) next[c] = null; for (const c of mine) if (!alike(c)) next[c] = { ...S.item, name: nameOf(S.item).slice(0, 40) };
  S.from = mine; S.auto = false; PACK.put(next, '' /* the bar says it */); keep(); strip(); bar();
  const it = S.item; small.ask({ job: 'photo', item: it, w: 96, h: 96 }).then(d => { const url = paint(el('canvas'), d).toDataURL('image/png'); for (const c of mine) { const h = held(c); if (h && key(h) === key(it)) PACK.picture(c, url); } strip(); }, () => { });
}
/* "Add more to your pack": the page's own picture cards, over the bar */
function more(e) {
  const old = root.querySelector('.bm-more'), b = e.currentTarget; if (old) return old.shut(); const cards = document.querySelector('.ps-more .ps-small'); if (!cards) return;
  const box = el('div', { class: 'bm-more', role: 'dialog', 'aria-label': 'Add more to your pack' }, [...cards.children].map(c => { const k = c.cloneNode(true); k.querySelectorAll('img').forEach(i => i.removeAttribute('loading')); return k; })), away = e => { if (!box.contains(e.target) && !e.target.closest('[data-f=more]')) box.shut(); };
  box.shut = () => { box.remove(); document.removeEventListener('pointerdown', away, true); const m = foot.querySelector('[data-f=more]'); m.setAttribute('aria-expanded', 'false'); m.focus({ preventScroll: true }); };
  box.addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); box.shut(); } }); root.append(box); b.setAttribute('aria-expanded', 'true'); document.addEventListener('pointerdown', away, true); box.querySelector('a')?.focus({ preventScroll: true });
}
const nameBox = () => el('input', { class: 'g-input bm-name', 'aria-label': 'Name', title: 'Name', 'data-f': 'name', value: nameOf(S.item), maxlength: 40, autocomplete: 'off', spellcheck: 'false', onkeydown: e => { if (e.key === 'Enter') e.target.blur(); }, onchange: e => { const v = e.target.value.trim(); step(); S.item = { ...S.item, name: v || title(S.item) }; keep(); strip(); bar(); } });
function bar() {
  const out = gone(), done = S.on.length && S.on.every(alike) && !out.length, main = done ? ['checkmark', 'In my pack', () => PACK.open()] : S.from.some(held) ? ['checkmark', 'Save changes', save] : ['backpack', 'Add to my pack', save];
  const o = S.on.map(other).filter(Boolean), note = !S.on.length && !out.length ? ['Pick a bed for it to replace'] : o.length ? ['It takes the place of ', nameOf(o[0]) + (o.length > 1 ? ` and ${o.length - 1} more` : '')] : null;
  keepFocus(foot, () => { const go = btn('g-btn g-btn--ink bm-get', main[2], { 'data-f': 'go' }, icon(main[0]), el('span', {}, main[1])); go.disabled = !S.on.length && !out.length;
    foot.replaceChildren(btn('g-btn bm-back', () => document.querySelector('[data-again-pick]')?.click(), { 'data-f': 'again', 'aria-label': 'Pick another', title: 'Pick another' }, icon('arrow_left'), el('span', {}, 'Pick another')), nameBox(), el('p', { class: 'bm-note' }, note && [note[0], note[1] && el('b', {}, note[1]), '.']),
      btn('g-btn bm-add', more, { 'data-f': 'more', 'aria-haspopup': 'dialog', 'aria-expanded': 'false' }, icon('plus'), el('span', {}, 'Add more', el('span', { class: 'bm-long' }, ' to your pack'))), go); });
}
let drawn = ''; function all() { keep(); buttons(); choices(); strip(); bar(); const s = sig(S.item); if (s !== drawn) { drawn = s; build(); } }

/* ---- start ---- */
/* #red: the one in the pack, from My pack's pencil. #fireside-bed and the like: a link to one exact bed (items.js) */
function hash() { const h = location.hash.slice(1); if (!h) return false; history.replaceState(null, '', location.pathname + location.search); if (ORDER.includes(h) && held(h)) edit(h); else { const it = follow(h); if (!it) return false; begin(it); S.density = it.density; } all(); return true; }
try { V = new Viewer(canvas); V.night = S.night; } catch { stage.classList.add('is-flat'); }
if (!hash()) { if (!S.item) begin(ready('fireside', S.density)); all(); }
bind(); last = performance.now(); requestAnimationFrame(loop);
let size = ''; const eye = new ResizeObserver(() => { const b = stage.getBoundingClientRect(); if (!b.width) return; V?.resize(b.width, b.height, Math.min(2.5, devicePixelRatio || 1)); const s = innerWidth + 'x' + innerHeight + panel.clientHeight + 'x' + panel.clientWidth; if (s !== size) { size = s; choices(); buttons(); } }); eye.observe(stage); eye.observe(panel); document.fonts?.ready.then(() => { choices(); buttons(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && S.open && !root.querySelector('.bm-more') && root.contains(document.activeElement)) close(); });
addEventListener('hashchange', () => { if (hash()) PACK.close(); }); PACK.change = () => { S.from = S.from.filter(held); strip(); if (S.open === 'beds') choices(); bar(); };
window.PackShackMaker = { S, get idle() { return big.idle && small.idle && !!(bed || !V); }, get view() { return V; }, chance, set, link: () => link(S.item) };   // for tests
