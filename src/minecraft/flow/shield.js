// The shield part of the skin converter's way through (/skins/, see skins/kit/kit.js): pick a design, and your character holds it. A short version of
// Pack Shack's shield maker (../shield-maker), on the same generator and the same thing in My pack, so a shield made here can be changed further over there.
import { SPEC, STYLES, FAMILIES, random as draw0 } from '../shield-maker/gen/spec.js'; import { Rng } from '../shield-maker/gen/rng.js'; import { COLORS, ramp } from '../shield-maker/gen/colors.js'; import { ICONS } from '../shield-maker/gen/emblems.js'; import { shieldQuads, HOLD } from '../shield-maker/gen/layout.js'; import { X, place } from '../shield-maker/gen/view.js';
import { clean, ready, sig } from '../shield-maker/page/items.js'; import { useful, title, words } from '../shield-maker/page/rules.js'; import { menu } from '../tool-maker/page/menu.js'; import { any, el, icon, on, btn, round, row, pill, hold, bench } from './ui.js';
const SLOT = 'shields/shield', KEY = 'grug.flow.shield.v1', OF = Object.fromEntries(SPEC.map(c => [c.id, c])), KINDS = Object.entries(FAMILIES), DESIGNS = Object.keys(STYLES).map(ready), of = it => it.params.look.family;
const wordy = () => Array.from(crypto.getRandomValues(new Uint8Array(5)), v => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[v % 32]).join('');
// where the game puts it, from the arm and from the eye. k: 0 at rest, 1 blocking
const mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k), pose = (id, k) => { const a = HOLD.rest[id], b = HOLD.block[id]; return place({ rotation: mix(a.rotation, b.rotation, k), translation: mix(a.translation, b.translation, k), scale: a.scale }, true); };
const QUADS = shieldQuads(null), third = k => pose('thirdperson_lefthand', k), first = k => X.chain(X.move(-.56, -.52, -.72), pose('firstperson_lefthand', k));
// a few of its many colors, light to dark and round the wheel. The one it has is always there too
const SHADES = ['white', 'charcoal', 'steel', 'gold', 'bronze', 'oak', 'ebony', 'crimson', 'orange', 'yellow', 'forest', 'teal', 'sky', 'navy', 'purple', 'pink'], hex = id => { const C = ramp(id).C, [r, g, b] = C[6]; return 'rgb(' + (r * .3 + g * .59 + b * .11 > 165 ? C[7] : C[5]).map(Math.round) + ')'; };
const TABS = { Design: [], Emblem: [], Frame: ['opening', 'frame', 'profile', 'corners', 'middles', 'width'], Front: ['sign', 'field', 'split', 'window', 'word', 'lamp', 'hazard', 'layout', 'size', 'emblemLook', 'boss', 'straps', 'weather', 'wear'], Colors: ['color', 'color2', 'frameColor', 'trim', 'emblemColor', 'bossColor', 'wordColor', 'hazardColor'] };
const LABEL = { opening: 'Shape', frame: 'Frame', field: 'Material', split: 'Pattern', layout: 'Emblem', size: 'Size', emblemLook: 'Look', boss: 'Plate', color: 'Front', color2: 'Second', frameColor: 'Frame', trim: 'Metal', emblemColor: 'Emblem', bossColor: 'Plate', wordColor: 'Word', hazardColor: 'Stripes' };
const ONLY = { sign: 'scrap', window: 'modern', word: 'modern', lamp: 'modern', hazard: 'modern' };   // what only one kind of shield has

/* host: { items(), put({ 'shields/shield': thing or null }), back(), next(), home(), show(what), hold({ raised, view }) }. show gets { quads, S, px, third, first } for the 3D picture */
export function shields(host) {
  let it = DESIGNS[0], kind = 'classic', tab = 'Design', raised = true, view = 'body'; const was = [], look = () => it.params.look;
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify({ item: it, kind })); } catch { } }, get = () => clean(host.items()[SLOT]);
  function take(o) { const c = clean(o); if (c) { it = c; kind = of(c); } } const pull = () => take(get());
  try { const o = JSON.parse(localStorage.getItem(KEY)); take(o?.item); if (FAMILIES[o?.kind]) kind = o.kind; } catch { } pull();

  /* ---- the worker: the newest shield first, then small pictures ---- */
  let w = null, job = null, n = 0; const line = [], made = new Map();
  function pump() { if (job || !line.length) return; job = line.shift(); job.n = ++n; if (!w) { w = new Worker('/static/pack-shack/shields/worker.js'); w.onmessage = e => { if (job && e.data.n === job.n) done(e.data); }; w.onerror = () => done({ err: 'worker' }); } w.postMessage({ n, ...job.m }); }
  const done = d => { const j = job; job = null; d.err ? (console.error(d.err), j.no(new Error(d.err))) : j.ok(d); pump(); };
  const ask = (key, m, soon) => { let p = made.get(key); if (!p) { if (made.size > 400) made.clear(); p = new Promise((ok, no) => line[soon ? 'unshift' : 'push']({ m, ok, no })); p.catch(() => made.delete(key)); made.set(key, p); pump(); } return p; };
  const picture = item => ask('S' + sig(item), { item }, true).then(d => ({ quads: QUADS, S: d.S, px: d.px, third, first }));   // for the 3D view
  const photo = (item, size) => ask('P' + size + sig(item), { pic: item, size });
  const paint = (c, d) => { c.width = c.height = d.size; c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(d.px.buffer), d.size, d.size), 0, 0); return c; };
  let late = 0; function build() { const mine = ++late; picture(it).then(d => { if (mine === late) host.show(d); }, () => { }); }
  const flat = (item = it) => photo(item, 512).then(p => paint(el('canvas'), p));   // without a graphics card: a picture of it
  const saved = () => { const s = get(); return s ? picture(s).catch(() => null) : Promise.resolve(null); };

  /* ---- the page ---- */
  const { root, $, page, choices } = bench('is-shield', { tab: () => tab, draw: () => draw(), back: () => host.back(), next: () => { save(); host.next(); } });
  $('.tm-side').prepend(el('div', { class: 'sh-kinds' }));
  const step = () => { was.push(JSON.stringify([it, kind])); if (was.length > 40) was.shift(); }, act = f => () => { step(); f(); all(); }, all = () => { draw(); build(); };
  const change = p => { it = { ...it, name: '', params: { ...it.params, look: { ...look(), ...p } } }; };
  const seg = (L, at, pick) => el('div', { class: 'tm-seg' }, ...L.map(([id, name]) => btn('', act(() => pick(id)), { ...on(id === at), 'data-f': 's' + id }, name)));
  const tile = d => { const c = el('canvas', { width: 128, height: 128 }), id = d.params.seed; photo(d, 128).then(p => paint(c, p), () => { }); return btn('tm-design', act(() => { it = { ...d, params: { ...d.params, density: it.params.density } }; }), { ...on(it.params.seed === id && it.name === d.name), 'data-f': 'd' + id }, el('i', {}, c), el('span', {}, d.name)); };
  const emblem = id => { if (id === 'none') return icon('cross'); const I = ICONS[id], t = document.createElement('template'); t.innerHTML = `<svg class="g-icon" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" ${I.e ? 'fill-rule="evenodd" ' : ''}d="${I.p.map(L => { let d = ''; for (let i = 0; i < L.length; i += 2) d += (i ? 'L' : 'M') + L[i] + ' ' + L[i + 1]; return d + 'Z'; }).join('')}"/></svg>`; return t.content.firstChild; };
  function control(id) {
    const c = OF[id], v = look()[id], name = LABEL[id] || c.name, put = x => change({ [id]: x });
    if (c.kind === 'color') return row(name, el('div', { class: 'tm-colors' }, ...(SHADES.includes(v) || v === 'none' ? [] : [v]).concat(SHADES.filter(k => c.list.includes(k))).slice(0, 16).map(k => btn('tm-color', act(() => put(k)), { ...on(k === v), title: words(k), 'aria-label': `${name}: ${words(k)}`, 'data-f': id + k, style: `background:${hex(k)}` }))));
    if (c.kind === 'number') { const fill = i => i.style.setProperty('--at', (i.value - i.min) / (i.max - i.min)), i = el('input', { type: 'range', class: 'g-range', min: c.min, max: c.max, step: 1, value: v, 'aria-label': name, 'data-f': id }); let live = false; i.addEventListener('input', () => { if (!live) step(); live = true; put(+i.value); fill(i); keep(); build(); }); i.addEventListener('change', () => { live = false; draw(); }); fill(i); return row(name, i); }
    if (c.list.length <= 4) return row(name, seg(c.list.map(k => [k, c.names[k]]), v, put));
    const at = c.list.indexOf(v), to = d => act(() => put(c.list[(at + d + c.list.length) % c.list.length]));
    return row(name, el('div', { class: 'tm-steps' }, round('arrow_left', `Previous ${name.toLowerCase()}`, to(-1), { 'data-f': 'prev' + id }), menu(el, name, c.list.map(k => ({ label: c.names[k] })), at, i => act(() => put(c.list[i]))(), { cols: c.list.length > 7 ? 2 : 1, key: id }), round('arrow_right', `Next ${name.toLowerCase()}`, to(1), { 'data-f': 'next' + id })));
  }
  const PANELS = {
    Design: () => [el('div', { class: 'tm-designs' }, ...DESIGNS.filter(d => of(d) === kind).map(tile))],
    Emblem: () => [el('div', { class: 'tm-designs is-icons' }, ...OF.emblem.list.filter(k => k !== 'own').map(k => btn('tm-design', act(() => change({ emblem: k })), { ...on(look().emblem === k), title: words(k), 'aria-label': words(k), 'data-f': 'e' + k }, emblem(k))))]
  };
  const rows = t => TABS[t].filter(id => (!ONLY[id] || ONLY[id] === of(it)) && useful(id, look())).map(control);
  function draw() {
    keep(); hold(root, () => {
      $('.tm-tl').replaceChildren(pill('Pixels', '', [8, 16].map(d => btn('', act(() => { it = { ...it, params: { ...it.params, density: d } }; }), { ...on(it.params.density === d), 'data-f': 'x' + d }, 'x' + d))));
      $('.tm-tr').replaceChildren(round('expand', 'Reset view', () => host.home()));
      $('.tm-low').replaceChildren(btn('g-btn g-btn--primary tm-swing', () => { raised = !raised; held(); draw(); }, { ...on(raised), 'data-f': 'block' }, icon('shield'), raised ? 'Lower it' : 'Block'), pill('View', 'tm-views', [['body', 'Player', 'person_body'], ['hand', 'First person', 'eye']].map(([m, name, i]) => btn('', () => { view = m; raised = m === 'body'; draw(); held(); }, { ...on(view === m), 'data-f': 'view' + m }, icon(i), name))));
      $('.sh-kinds').replaceChildren(el('div', { class: 'tm-seg', role: 'group', 'aria-label': 'Kind' }, ...KINDS.map(([k, name]) => btn('', () => { if (k === kind) return; step(); kind = k; tab = 'Design'; page.pages.Design = 0; it = DESIGNS.find(d => of(d) === k); all(); }, { ...on(k === kind), 'data-f': 'k' + k }, name))));
      $('.tm-head').replaceChildren(btn('g-btn g-btn--icon', () => { const o = was.pop(); if (o) [it, kind] = JSON.parse(o); all(); }, { 'aria-label': 'Undo', title: 'Undo', disabled: !was.length, 'data-f': 'undo' }, icon('arrow_uturn_up_left')), btn('g-btn g-btn--primary tm-random', act(() => { const s = wordy(); it = { t: 'shield', name: '', params: { seed: s, density: it.params.density, look: draw0(new Rng('shield|' + s), { family: kind }) } }; }), { 'data-f': 'random' }, icon('dice'), 'Random'));
      $('.tm-tabs').replaceChildren(...Object.keys(TABS).map(t => btn('', () => { tab = t; delete page.pages[t]; draw(); }, { role: 'tab', 'aria-selected': String(t === tab), 'data-f': 'tab' + t }, t)));
      choices(PANELS[tab] ? PANELS[tab]() : rows(tab));
    });
  }
  const held = () => host.hold({ raised, view });

  /* ---- My pack: the game has one shield, so a pack holds one ---- */
  function save() {
    const me = { ...it, name: it.name || title(look()) }, old = host.items()[SLOT], same = old && sig(old) === sig(me); if (same && old.pic && old.name === me.name) return;
    host.put({ [SLOT]: me }); photo(it, 96).then(p => { const now = host.items()[SLOT]; if (now && sig(now) === sig(me)) host.put({ [SLOT]: { ...me, pic: paint(el('canvas'), p).toDataURL('image/png') } }); }, () => { });
  }
  return { root, draw, saved, flat, flatSaved: () => get() && flat(get()), open() { pull(); raised = true; view = 'body'; draw(); build(); held(); }, get pad() { const s = $('.tm-swing'), v = $('.tm-views'); return v.offsetHeight + 16 + (s.offsetTop + s.offsetHeight <= v.offsetTop + 2 ? s.offsetHeight * .8 : 0); } };
}
