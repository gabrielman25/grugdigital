// A part of the converter's way through for one whole thing out of a big catalog: the headpiece (headpiece.js) and the flint and steel (wand.js). Scroll through designs without an end, change the one that is picked,
// and your character wears or holds it. The generator, the worker and the and the one thing in My pack are that maker's own, so what is made here can be changed further over there.
/* host: { items(), put({ slot: thing or null }), back(), next(), home(), show(what, name), turn(behind) or hold(view), swing() }
   K: what the two differ in. { cls, key, slot, src: its folder, field: what the worker calls it, clean, ready, rolled, sig, nameOf, styles: ids in order, kindOf(id), kin(look), kinds: { id: name }, first, settings (cleans a look), of: SPEC by id,
        said(id, value), pic(id, value, tools): a small picture for the lists, if there is one, cards: the folder with the pictures of the finished ones, ask: how its worker is asked, where that differs, tint(id, value), values(id, look), tabs(look, tools) -> { name: () => rows }, low(tools) -> what stands under the picture, foot(tools) -> what stands over Back and Next (the bow and the crossbow: weapon.js), place: { at(item), as(item, slot): as the pack keeps it, fit(item): as it is drawn, if that is something else, had(), keep(), read(stored) } instead of slot, when it can go to more than one, same(old look, new look): Random should try again } */
import { menu } from '../tool-maker/page/menu.js'; import { skin } from '../tool-maker/page/skin.js'; import { any, el, icon, on, btn, round, row, pill, hold, bench } from './ui.js'; import { hand, canvas, paint, wordy } from './work.js';
export function thing(host, K) {
  let it = K.ready(K.first), kind = 'all', tab = 'Design', list = null; const was = [], KINDS = [['all', 'All kinds'], ...Object.entries(K.kinds)], look = () => it.params.look, dense = () => it.params.density, fine = (i, d = dense()) => ({ ...i, params: { ...i.params, density: d } });
  const keep = () => { try { localStorage.setItem(K.key, JSON.stringify({ item: it, kind, ...P0.keep?.() })); } catch { } }, P0 = K.place || { at: () => [K.slot], as: i => i, had: () => [] }, get = () => { for (const k of [...new Set([...P0.at(it), ...(K.slots || [])])]) { const i = K.clean(host.items()[k]); if (i) return i; } return null; }, fit = P0.fit || (i => P0.as(i, P0.at(i)[0]));
  function pull() { const p = get(); if (p) it = p; }
  try { const o = JSON.parse(localStorage.getItem(K.key)); it = K.clean(o?.item) || it; if (o) P0.read?.(o); if (Object.hasOwn(K.kinds, o?.kind)) kind = o.kind; } catch { } pull();

  // how the maker's worker is asked: most of them the same way
  const ASK = { big: item => ({ item }), small: (item, size) => ({ pic: item, size }), man: (item, skin) => ({ photo: item, view: 'player', skin, yaw: K.turn ?? K.yaw, w: 460, h: 460 }), answer: d => d[K.field], ...K.ask };

  /* ---- two workers: one for the thing on the character, always the newest, and one for the small pictures ---- */
  const big = hand(K.src + 'worker.js'), small = hand(K.src + 'worker.js'); let late = 0, slow = 0;
  // a large one at x16 takes a moment: its shape and colors come first, the shadows follow
  function build() { const n = ++late, name = K.sig(it), item = fit(it), ok = d => { if (n === late) host.show(ASK.answer(d), name, item); }, t = performance.now(), first = K.rough && (dense() === 16 || slow > 700); if (first) big.ask(ASK.big(item), true).then(d => { slow = performance.now() - t; ok(d); }, () => { }); big.ask({ ...ASK.big(item), ...(first ? { rough: true } : {}) }, !first).then(d => { if (!first) slow = performance.now() - t; ok(d); }, () => { }); }
  let mine = ['-', null]; function saved() { const i = get(), s = i ? K.sig(i) : ''; if (mine[0] !== s) mine = [s, i ? hand2().ask(ASK.big(i)).then(ASK.answer).catch(() => { mine = ['-', null]; return null; }) : Promise.resolve(null)]; return mine[1]; }
  let third = null; const hand2 = () => third ||= hand(K.src + 'worker.js');   // for the other parts: never pushed aside by what is being made here
  // without a graphics card: the character with it, on the visitor's own skin
  let own = null, asked = Promise.resolve(); const me = () => asked = asked.then(() => skin(K.src + 'player.png')).then(k => k ? own = { S: k.size, px: new Uint8Array(k.px), slim: k.slim } : own, () => own), flat = (i = it) => me().then(s => big.ask(ASK.man(fit(i), s))).then(canvas);

  /* ---- the page ---- */
  const { root, $, page, choices } = bench('is-thing ' + K.cls, { tab: () => tab, draw: () => draw(), back: () => host.back(), next: () => { save(); keep(); host.next(); } });
  $('.tm-side').prepend(el('div', { class: 'ar-kind' })); if (K.foot) $('.tm-foot').prepend(el('div', { class: 'tm-slot' }));
  const step = () => { was.push(JSON.stringify(it)); if (was.length > 60) was.shift(); }, all = () => { draw(); build(); }, act = f => () => { step(); f(); all(); };
  const put = p => { it = { ...it, name: '', params: { ...it.params, look: K.settings(p) } }; }, set = (id, v) => put({ ...look(), [id]: v });

  /* the endless part: finished designs first, then new ones for as long as somebody scrolls. Pictures are only made for what is near the screen */
  function endless() {
    const room = el('div', { class: 'ar-list' }), grid = el('div', { class: 'tm-designs' }); room.append(grid); let rest = [], bag = [], got = [], n = 0;
    const near = new IntersectionObserver(L => { for (const { target: b, isIntersecting: y } of [...L].reverse()) y ? shot(b) : off(b); /* the worker takes the last one first: so the top row comes first */ }, { root: room, rootMargin: '250px 0px' });
    function shot(b) { if (b.shown || b.asked) return; b.asked = true; small.ask({ tag: b.tag, ...ASK.small(b.item, 132) }).then(d => { b.asked = false; b.shown = true; paint(b.querySelector('canvas'), d); }, () => { b.asked = false; }); }
    function off(b) { if (b.asked) small.drop(m => m.tag === b.tag); if (b.shown) { b.shown = false; b.querySelector('canvas').width = 1; } }
    const next = () => { if (rest.length) return K.ready(rest.shift()); if (!bag.length) bag = kind === 'all' ? Object.keys(K.kinds).sort(() => Math.random() - .5) : [kind]; return K.rolled(wordy(), { family: bag.pop() }); };
    function tile(i) { const b = btn('tm-design', () => { step(); it = fine(i); mark(); keep(); head(); build(); }, { 'data-f': 'd' + i.params.seed }, el('i', {}, card(i) ? el('img', { src: card(i), alt: '', loading: 'lazy', decoding: 'async' }) : el('canvas', { width: 1, height: 1 })), el('span', {}, K.nameOf(i))); b.shown = !!card(i); b.item = i; b.sig = K.sig(fine(i, 8)); b.tag = 'd' + ++n; got.push(b); if (!b.shown) near.observe(b); return b; }
    // Pack Shack's catalog has the pictures of the finished ones as files
    function card(i) { const id = i.params.seed; return K.cards && K.styles.includes(id) && K.sig(fine(i, 8)) === K.sig(fine(K.ready(id), 8)) ? K.cards + id + '.webp' : ''; }
    const more = k => { grid.append(...Array.from({ length: k }, () => tile(next()))); mark(); }, fill = () => { while (room.clientHeight && room.scrollTop + room.clientHeight * 3 > room.scrollHeight && got.length < 3000) more(12); };
    const mark = () => { const s = K.sig(fine(it, 8)); for (const b of got) b.setAttribute('aria-pressed', String(b.item.params.seed === it.params.seed && b.sig === s)); };
    const start = () => { got.forEach(b => near.unobserve(b)); got = []; bag = []; rest = [K.first, ...K.styles.filter(k => k !== K.first)].filter(k => kind === 'all' || K.kindOf(k) === kind); grid.replaceChildren(); room.scrollTop = 0; if (kind === 'all' || K.kin(look()) === kind) front(it); fill(); };
    // the one that is on stands first, unless it is among the first ones anyway
    const front = i => { const d = fine(i, 8), at = rest.indexOf(d.params.seed), as = at >= 0 && K.sig(fine(K.ready(d.params.seed), 8)) === K.sig(d); if (as && at < 9) return; if (as) rest.splice(at, 1); grid.prepend(tile(d)); };
    room.addEventListener('scroll', fill, { passive: true }); start(); return { room, start, fill, mark, front: i => { front(i); mark(); room.scrollTop = 0; } };
  }

  /* ---- the choices of the other tabs ---- */
  const seg = (id, L, at) => el('div', { class: 'tm-seg' }, ...L.map(([k, name]) => btn('', act(() => set(id, k)), { ...on(k === at), 'data-f': id + k }, name)));
  const steps = (id, name, L, at) => { const to = d => act(() => set(id, L[(at + d + L.length) % L.length])); return el('div', { class: 'tm-steps' }, round('arrow_left', `Previous ${name.toLowerCase()}`, to(-1), { 'data-f': 'prev' + id }), menu(el, name, L.map(k => ({ label: K.said(id, k), ...(K.pic ? { pic: () => K.pic(id, k, T) } : {}) })), at, i => act(() => set(id, L[i]))(), { cols: L.length > 24 && K.pic ? Math.max(2, Math.min(4, Math.floor((innerWidth - 24) / 165))) : L.length > 7 ? 2 : 1, key: id }), round('arrow_right', `Next ${name.toLowerCase()}`, to(1), { 'data-f': 'next' + id })); };
  function slider(id, c, v) { const fill = i => i.style.setProperty('--at', (i.value - i.min) / (i.max - i.min)), i = el('input', { type: 'range', class: 'g-range', min: c.min, max: c.max, step: c.step, value: v, 'aria-label': c.name, 'data-f': id }); let live = false; i.addEventListener('input', () => { if (!live) step(); live = true; set(id, +i.value); fill(i); keep(); build(); }); i.addEventListener('change', () => { live = false; draw(); }); fill(i); return i; }
  function control(id) {
    const c = K.of[id], v = look()[id], name = c.name; if (c.kind === 'flag') return row(name, seg(id, [[false, 'Off'], [true, 'On']], v)); if (c.kind === 'number' && (c.max - c.min) / c.step > 4) return row(name, slider(id, c, v));
    const L = c.kind === 'number' ? Array.from({ length: Math.round((c.max - c.min) / c.step) + 1 }, (_, i) => +(c.min + i * c.step).toFixed(2)) : K.values(id, look());
    if (c.kind === 'color' || K.dye?.includes(id)) return colors(id, name, L); return row(name, L.length > 4 || L.map(k => K.said(id, k)).join('').length > 22 ? steps(id, name, L, Math.max(0, L.indexOf(v))) : seg(id, L.map(k => [k, K.said(id, k)]), v));
  }
  // sixteen of its colors, light to dark and round the wheel, and always the one it has
  const colors = (id, name, L) => { const v = look()[id], few = L.length > 16 ? L.filter((k, i) => k === v || i % Math.ceil(L.length / 15) === 0).slice(0, 16) : L; return row(name, el('div', { class: 'tm-colors' }, ...(few.includes(v) ? few : [v, ...few.slice(0, 15)]).map(k => btn('tm-color', act(() => set(id, k)), { ...on(k === v), title: K.said(id, k), 'aria-label': `${name}: ${K.said(id, k)}`, 'data-f': id + k, style: k === 'none' ? null : `background:${K.tint(id, k)}` }, ...(k === 'none' ? [icon('cross')] : []))))); };
  const T = { host, item: () => it, tab: () => tab, look, set, put, act, control, small, kind: () => kind, draw: () => draw() }, long = () => tab === 'Design', tabs = () => ({ Design: null, ...K.tabs(look(), T) });
  function head() { hold(root, () => $('.tm-head').replaceChildren(btn('g-btn g-btn--icon', () => { const o = was.pop(); if (o) it = JSON.parse(o); all(); }, { 'aria-label': 'Undo', title: 'Undo', disabled: !was.length, 'data-f': 'undo' }, icon('arrow_uturn_up_left')), btn('g-btn g-btn--primary tm-random', act(random), { 'data-f': 'random' }, icon('dice'), 'Random'))); }
  function random() { const p = look(), family = kind === 'all' ? any(Object.keys(K.kinds)) : kind; let r = K.rolled(wordy(), { family }); for (let i = 0; i < 9 && K.same(p, r.params.look); i++) r = K.rolled(wordy(), { family }); it = fine(r); list?.front(it); }
  function draw() {
    keep(); const P = tabs(); if (!(tab in P)) tab = 'Design'; hold(root, () => {
      $('.tm-tl').replaceChildren(pill('Pixels', '', [8, 16].map(d => btn('', act(() => { it = fine(it, d); }), { ...on(dense() === d), 'data-f': 'x' + d }, 'x' + d))));
      $('.tm-tr').replaceChildren(round('expand', 'Reset view', () => host.home())); $('.tm-low').replaceChildren(...K.low(T)); if (K.foot) $('.tm-slot').replaceChildren(...K.foot(T));
      $('.ar-kind').replaceChildren(menu(el, 'Kind', KINDS.map(k => ({ label: k[1] })), KINDS.findIndex(k => k[0] === kind), i => { kind = KINDS[i][0]; if (tab !== 'Shape' && tab !== 'Head') tab = 'Design'; list?.start(); draw(); }, { cols: innerWidth < 480 ? 2 : 1, key: 'kind' })); head();
      $('.tm-tabs').replaceChildren(...Object.keys(P).map(t => btn('', () => { tab = t; delete page.pages[t]; draw(); }, { role: 'tab', 'aria-selected': String(t === tab), 'data-f': 'tab' + t }, t)));
      root.classList.toggle('is-long', long()); if (long()) { list ||= endless(); const b = $('.tm-body'), y = list.room.scrollTop; $('.tm-dots').replaceChildren(); if (b.firstChild !== list.room) { b.replaceChildren(list.room); list.room.scrollTop = list.y || 0; } else list.room.scrollTop = y; list.mark(); list.fill(); } else choices(P[tab]());
    });
  }

  /* ---- My pack: the game has one of these, so a pack holds one (or the same one in two places: K.place) ---- */
  function save() {
    const next = { ...it, name: K.nameOf(it) }, L = P0.at(it), all = host.items(), put = {}, same = k => all[k] && K.sig(all[k]) === K.sig(next); for (const k of P0.had()) if (!L.includes(k) && all[k]) put[k] = null;   // what this part put somewhere else before
    const todo = L.filter(k => !(same(k) && all[k].pic && all[k].name === next.name)); for (const k of todo) put[k] = P0.as(next, k); P0.had(L); if (Object.keys(put).length) host.put(put); if (!todo.length) return;
    small.ask(ASK.small(fit(it), 96)).then(p => { const now = host.items(), pic = canvas(p).toDataURL('image/png'), more = {}; for (const k of todo) if (now[k] && K.sig(now[k]) === K.sig(next)) more[k] = { ...P0.as(next, k), pic }; if (Object.keys(more).length) host.put(more); }, () => { });
  }
  new ResizeObserver(() => { if (long()) list?.fill(); }).observe($('.tm-body')); root.addEventListener('scroll', e => { if (list && e.target === list.room) list.y = list.room.scrollTop; }, true);
  return { root, draw, saved, flat: () => flat(), flatSaved: () => { const i = get(); return i && flat(i); }, open() { pull(); K.open(T); me(); draw(); build(); }, get pad() { return $('.tm-low').offsetHeight + 16; } };
}
