// The armor part of the skin converter's way through (/skins/, see skins/kit/kit.js): scroll through armors without an end, and your character wears what is picked. A short
// version of Pack Shack's armor maker (../armor-maker), on the same generator and the same things in My pack, so an armor made here can be changed further over there.
import { SPEC, STYLES, THEMES, TRIM_STYLES, SLOTS, MATERIALS, PIECE_IDS, alsoChanges, ramp, showColor } from '../armor-maker/gen/index.js'; import { BLANK, ICONS } from '../armor-maker/gen/emblem.js'; import { words } from '../armor-maker/gen/names.js'; import { draw as picture, model, wear } from '../armor-maker/gen/view3d.js';
import { clean, ready, rolled, sig, nameOf, kindOf, trimOf, TRIMS } from '../armor-maker/page/items.js'; import { change, useful } from '../armor-maker/page/rules.js'; import { menu, pop } from '../tool-maker/page/menu.js'; import { skin } from '../tool-maker/page/skin.js'; import { any, el, icon, on, btn, round, row, pill, hold, bench } from './ui.js';
const KEY = 'grug.flow.armor.v1', IN = 'armor/', SRC = '/static/pack-shack/armor/', OF = Object.fromEntries(SPEC.map(c => [c.id, c])), ALL = Object.keys(SLOTS), of = m => ALL.filter(k => SLOTS[k].material === m), IRON = of('iron');
const wordy = () => Array.from(crypto.getRandomValues(new Uint8Array(5)), v => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[v % 32]).join('');
const FIRST = 'crimsonshogun';   // the one everybody starts in: bright, and the face shows
const KINDS = [['all', 'All kinds'], ...Object.entries(THEMES).map(([k, t]) => [k, k === 'marine' ? 'Space soldier' : t.name])];   // the word the headpieces use too
const SHADES = ['white', 'silver', 'steel', 'charcoal', 'black', 'gold', 'bronze', 'brown', 'crimson', 'orange', 'yellow', 'forest', 'teal', 'sky', 'navy', 'purple', 'pink'], hex = id => { const C = ramp(id).C, [r, g, b] = C[6]; return 'rgb(' + (r * .3 + g * .59 + b * .11 > 165 ? C[7] : C[5]).map(Math.round) + ')'; };
const TABS = { Design: [], Shape: ['helmet', 'crest', 'chest', 'shoulder', 'arms', 'legs', 'boots', 'stuff', 'split', 'weather'], Colors: ['color', 'color2', 'second', 'third', 'metal', 'accent', 'emblemColor'], Emblem: [], Trim: [] };
const LABEL = { arms: 'Hands', chest: 'Chest', weather: 'Age', color: 'Main', color2: 'Pattern', second: 'Second', third: 'Third', metal: 'Edges', accent: 'Lights', emblemColor: 'Emblem' };
const LEAD = { leather: 'Leather', copper: 'Copper', chainmail: 'Chainmail', iron: 'Iron', gold: 'Gold', diamond: 'Diamond', netherite: 'Netherite', turtle: 'Turtle' }, list = L => L.length < 2 ? L.join('') : L.slice(0, -1).join(', ') + ' and ' + L.at(-1);

/* ---- the armor round the character: the generator's own boxes, each side turned outward so that the light falls on it. A box belongs to one piece by its place and its picture ---- */
const PIECE = (part, sheet) => sheet === 'inner' ? 'leggings' : part === 'head' ? 'helmet' : part.startsWith('leg') ? 'boots' : 'chestplate';
const outward = L => { const n = L.length * 4, mid = [0, 1, 2].map(i => L.reduce((s, q) => s + q.p.reduce((t, v) => t + v[i], 0), 0) / n); return L.map(q => { const [a, b, c] = q.p, u = b.map((v, i) => v - a[i]), w = c.map((v, i) => v - a[i]), N = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], d = N.reduce((s, v, i) => s + v * (q.p.reduce((t, p) => t + p[i], 0) / 4 - mid[i]), 0), T = L => d < 0 ? [...L].reverse() : L; return { p: T(q.p), uv: T(q.uv).map(t => t.map(v => v * 16)) }; }); };
const boxes = L => { const out = []; for (let i = 0; i < L.length; i += 6) out.push(...outward(L.slice(i, i + 6))); return out; }, BODY = Object.fromEntries(Object.entries(model(false)).map(([part, Q]) => [part, { outer: boxes(Q.outer), inner: boxes(Q.inner) }]));
const shapes = pieces => Object.fromEntries(Object.entries(BODY).map(([part, Q]) => [part, Object.fromEntries(['outer', 'inner'].filter(s => Q[s].length && pieces.includes(PIECE(part, s))).map(s => [s, Q[s]]))]));

// who wears them on the small pictures: a light gray body, the same on every one, as on Pack Shack's cards (the owner's call, December 24, 2026; BODY in ../catalog/armor-pose.js)
const PLAIN = { w: 64, h: 64, px: new Uint8Array(64 * 64 * 4) }; for (const [x, y, w, h] of [[0, 0, 32, 16], [0, 16, 56, 16], [16, 48, 32, 16]]) for (let v = y; v < y + h; v++) for (let u = x; u < x + w; u++) PLAIN.px.set([224, 227, 232, 255], (v * 64 + u) * 4);

/* host: { items(), put({ 'armor/iron_helmet': thing or null, ... }), back(), next(), home(), show(what), turn(behind) }. show gets the list that Player.dress() takes (../tool-maker/page/player.js) and a name for it, so a press on another armor can be told from the same one again */
export function armors(host) {
  let S = { armor: ready('armor', FIRST), trim: null, at: IRON, trimAt: TRIMS[0], had: [] }, kind = 'all', tab = 'Design', behind = false; const was = [], look = () => S.armor.params.look, dense = () => S.armor.params.density, fine = (i, d = dense()) => i && { ...i, params: { ...i.params, density: d } };
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify({ ...S, kind })); } catch { } }, get = k => clean(host.items()[IN + k]), full = () => Object.keys(host.items()).filter(k => k.startsWith(IN) && kindOf(k.slice(6)) && get(k.slice(6))).map(k => k.slice(6));
  function take(o) { const a = clean(o?.armor), t = clean(o?.trim), at = Array.isArray(o?.at) ? ALL.filter(k => o.at.includes(k)) : []; if (a?.t === 'armor') S.armor = a; S.trim = t?.t === 'trim' ? t : null; if (at.length) S.at = at; if (TRIMS.includes(o?.trimAt)) S.trimAt = o.trimAt; if (Array.isArray(o?.had)) S.had = o.had.filter(k => typeof k === 'string' && kindOf(k)); }
  // what My pack has goes first: the one made here, or else one from Pack Shack, on every piece it is on
  function pull() { const F = full(); S.had = S.had.filter(k => F.includes(k)); const mine = L => L.find(k => kindOf(k) === 'armor'), a = mine(S.had) || mine(F); if (!a) return; const i = get(a), s = sig(i), at = F.filter(k => kindOf(k) === 'armor' && sig(get(k)) === s), t = S.had.find(trimOf) || F.find(trimOf); S.armor = i; S.at = ALL.filter(k => at.includes(k)); S.trim = t ? get(t) : null; if (t) S.trimAt = t; S.had = [...at, ...(t ? [t] : [])]; }
  try { const o = JSON.parse(localStorage.getItem(KEY)); take(o); if (Object.hasOwn(THEMES, o?.kind)) kind = o.kind; } catch { } pull();

  /* ---- two workers: one for the armor on the character, always the newest, and one for the small pictures, the last asked first: those are the ones on the screen ---- */
  function hand() { let w = null, job = null, n = 0; const line = []; const pump = () => { if (job || !line.length) return; job = line.pop(); if (!w) { w = new Worker(SRC + 'worker.js'); w.onmessage = e => { if (job && e.data.n === n) done(e.data); }; w.onerror = () => done({ err: 'worker' }); } w.postMessage({ n: ++n, ...job.m }); }, done = d => { const j = job; job = null; d.err ? (console.error(d.err), j.no(new Error(d.err))) : j.ok(d); pump(); };
    return { ask: (m, only) => new Promise((ok, no) => { if (only) line.splice(0).forEach(j => j.no(new Error('newer'))); line.push({ m, ok, no }); pump(); }), drop: f => { for (let i = line.length; i--;) if (f(line[i].m)) line.splice(i, 1)[0].no(new Error('gone')); } }; }
  const big = hand(), small = hand(), seen = new Map(), paint = (c, d) => { c.width = d.w; c.height = d.h; c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(d.px.buffer), d.w, d.h), 0, 0); return c; };
  const tiny = m => { const key = JSON.stringify([m.icon, m.chip && 'c', m.item ? sig(m.item) : m.chip ? sig(m.chip) : '', m.size]); let p = seen.get(key); if (!p) { if (seen.size > 300) seen.clear(); p = small.ask(m); p.catch(() => seen.delete(key)); seen.set(key, p); } return p; };
  const showing = (armor, trim, pieces, key) => big.ask({ worn: { armor, trim, color: showColor(armor.params.look) } }, key).then(d => ({ shapes: shapes(pieces), outer: d.outer, inner: d.inner })), pieces = L => [...new Set(L.map(k => SLOTS[k].piece))];
  const build = () => { const at = pieces(S.at); const name = [sig(S.armor), S.trim && sig(fine(S.trim)), at].join('|'); showing(S.armor, fine(S.trim), at, true).then(L => host.show([L], name), () => { }); };
  /* what somebody with this pack has on: the pieces of one material together, first of the one that was made here. Different armors on different pieces are fine */
  function outfit() { const F = full().filter(k => kindOf(k) === 'armor'), by = m => F.filter(k => SLOTS[k].material === m).length, first = S.had.find(k => F.includes(k)), M = Object.keys(MATERIALS).sort((a, b) => (first ? (SLOTS[first].material === b) - (SLOTS[first].material === a) : 0) || by(b) - by(a)), sets = new Map(); for (const p of PIECE_IDS) { const k = M.map(m => F.find(k => SLOTS[k].material === m && SLOTS[k].piece === p)).find(Boolean); if (k) { const i = get(k), s = sig(i); if (!sets.has(s)) sets.set(s, { i, at: [] }); sets.get(s).at.push(p); } } const t = S.had.find(trimOf) || full().find(trimOf); return { sets: [...sets.values()], trim: t ? get(t) : null }; }
  let worn = ['', null]; function saved() { const { sets, trim } = outfit(), key = JSON.stringify([sets.map(s => [sig(s.i), s.at]), trim && sig(trim)]); if (worn[0] !== key) worn = [key, sets.length ? Promise.all(sets.map(s => showing(s.i, trim, s.at))).catch(() => { worn = ['', null]; return null; }) : Promise.resolve(null)]; return worn[1]; }
  // the visitor's own skin, for the flat picture without 3D
  let own = null, wide = null, asked = Promise.resolve(); const me = () => asked = asked.then(() => skin(SRC + 'player.png')).then(k => k ? own = { w: k.size, h: k.size, px: new Uint8Array(k.px) } : own, () => own);
  const photo = (hand, armor, trim, w, h, yaw = 28) => me().then(s => hand.ask({ photo: { armor, trim, color: armor ? showColor(armor.params.look) : 'gold' }, skin: s, yaw, w, h }));
  const flat = (a = S.armor, t = fine(S.trim)) => photo(big, a, t, 460, 560, behind ? 208 : 28).then(d => paint(el('canvas'), d)), flatBare = () => me().then(s => paint(el('canvas'), picture(460, 560, wear(s, []), { yaw: behind ? 208 : 28, ss: 2 }))), flatSaved = () => { const o = outfit(); return o.sets.length ? flat(o.sets[0].i, o.trim) : null; };

  /* ---- the page ---- */
  const { root, $, page, choices } = bench('is-armor', { tab: () => tab, draw: () => draw(), back: () => host.back(), next: () => { save(); host.next(); } });
  $('.tm-side').prepend(el('div', { class: 'ar-kind' })); $('.tm-foot').prepend(el('div', { class: 'tm-slot' }));
  const step = () => { was.push(JSON.stringify(S)); if (was.length > 60) was.shift(); }, act = f => () => { step(); f(); all(); }, all = () => { draw(); build(); };
  const put = p => { S.armor = { ...S.armor, name: '', params: { ...S.armor.params, look: p } }; }, set = (id, v) => put(change(look(), id, v));

  /* the endless part, for armors and for trims: finished ones first, then new ones for as long as somebody scrolls. Pictures are only made for what is near the screen */
  function endless(t) {
    const room = el('div', { class: 'ar-list' }), grid = el('div', { class: 'tm-designs' }); room.append(grid); let rest = [], bag = [], got = [];
    const near = new IntersectionObserver(L => { for (const { target: b, isIntersecting: y } of L) y ? shot(b) : off(b); }, { root: room, rootMargin: '250px 0px' }), key = m => m.photo && m.tag;
    function shot(b) { if (b.shown || b.asked) return; b.asked = true; const i = b.item; small.ask({ tag: b.tag, photo: t === 'armor' ? { armor: i, trim: null, color: 'gold' } : { armor: null, trim: i, color: 'gold' }, skin: PLAIN, yaw: b.yaw, w: 132, h: 168 }).then(d => { b.asked = false; b.shown = true; paint(b.querySelector('canvas'), d); }, () => { b.asked = false; }); }
    function off(b) { if (b.asked) small.drop(m => m.tag === b.tag); if (b.shown) { b.shown = false; b.querySelector('canvas').width = 1; } }
    const next = () => { if (rest.length) return ready(t, rest.shift()); if (t === 'trim') return rolled(t, wordy()); if (!bag.length) bag = kind === 'all' ? Object.keys(THEMES).sort(() => Math.random() - .5) : [kind]; return rolled(t, wordy(), { theme: bag.pop() }); };
    function tile(i) { const name = nameOf(i), b = btn('tm-design', () => { step(); if (t === 'armor') S.armor = fine(i); else S.trim = i; mark(); keep(); rest2(); build(); }, { 'data-f': t + i.params.seed }, el('i', {}, el('canvas', { width: 1, height: 1 })), el('span', {}, name)); b.item = i; b.tag = t + (tile.n = (tile.n || 0) + 1); b.yaw = got.length % 2 ? -28 : 28; got.push(b); near.observe(b); return b; }
    const more = n => { grid.append(...Array.from({ length: n }, () => tile(next()))); mark(); }, fill = () => { while (room.clientHeight && room.scrollTop + room.clientHeight * 3 > room.scrollHeight && got.length < 3000) more(12); };
    const mark = () => { const s = S[t] && sig(fine(S[t], 8)); for (const b of got) b.setAttribute('aria-pressed', String(!!s && b.item.params.seed === S[t].params.seed && sig(b.item) === s)); if (none) none.setAttribute('aria-pressed', String(!S.trim)); };
    const none = t === 'trim' && btn('tm-design ar-none', () => { step(); S.trim = null; mark(); keep(); rest2(); build(); }, { 'data-f': 'notrim' }, el('i', {}, icon('cross')), el('span', {}, 'None'));
    const start = () => { got.forEach(b => near.unobserve(b)); got = []; bag = []; rest = t === 'trim' ? Object.keys(TRIM_STYLES) : [FIRST, ...Object.keys(STYLES).filter(k => k !== FIRST)].filter(k => kind === 'all' || STYLES[k].theme === kind); grid.replaceChildren(...(none ? [none] : [])); room.scrollTop = 0; if (S[t]) front(S[t]); fill(); };
    // the one that is on stands first, unless it is among the first ones anyway
    const front = i => { const d = fine(i, 8), at = rest.indexOf(d.params.seed); if (at >= 0 && at < 9 && sig(ready(t, d.params.seed)) === sig(d)) return; if (at >= 0 && sig(ready(t, d.params.seed)) === sig(d)) rest.splice(at, 1); const b = tile(d); none ? none.after(b) : grid.prepend(b); };
    room.addEventListener('scroll', fill, { passive: true }); start();
    return { room, start, fill, mark, front: i => { front(i); mark(); room.scrollTop = 0; } };
  }
  const lists = {}; const wall = t => { wide = lists[t] ||= endless(t); return wide; };

  const steps = (name, id, L, at, go) => { const to = d => act(() => go((at + d + L.length) % L.length)); return el('div', { class: 'tm-steps' }, round('arrow_left', `Previous ${name.toLowerCase()}`, to(-1), { 'data-f': 'prev' + id }), menu(el, name, L.map(label => ({ label })), at, i => act(() => go(i))(), { cols: L.length > 7 ? 2 : 1, key: id }), round('arrow_right', `Next ${name.toLowerCase()}`, to(1), { 'data-f': 'next' + id })); };
  function control(id) {
    const c = OF[id], v = look()[id], name = LABEL[id] || c.name;
    if (c.kind === 'color') return row(name, el('div', { class: 'tm-colors' }, ...(SHADES.includes(v) ? [] : [v]).concat(SHADES.filter(k => c.list.includes(k))).slice(0, 16).map(k => btn('tm-color', act(() => set(id, k)), { ...on(k === v), title: words(k), 'aria-label': `${name}: ${words(k)}`, 'data-f': id + k, style: `background:${hex(k)}` }))));
    return row(name, steps(name, id, c.list.map(k => c.names[k]), c.list.indexOf(v), i => set(id, c.list[i])));
  }
  const emblem = id => { if (id === 'none') return icon('cross'); const I = ICONS[id], t = document.createElement('template'); t.innerHTML = `<svg class="g-icon" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" ${I.e ? 'fill-rule="evenodd" ' : ''}d="${I.p.map(L => { let d = ''; for (let i = 0; i < L.length; i += 2) d += (i ? 'L' : 'M') + L[i] + ' ' + L[i + 1]; return d + 'Z'; }).join('')}"/></svg>`; return t.content.firstChild; };
  // the emblem that the shield in the pack has, also when somebody drew it: the same clan on both
  const clan = () => { const s = host.items()['shields/shield']?.params?.look, e = s?.emblem; return e === 'own' ? /^[0-9a-f]{64}$/.test(s.drawing) && s.drawing !== BLANK ? { emblem: 'own', drawing: s.drawing } : null : Object.hasOwn(ICONS, e || '') ? { emblem: e, drawing: BLANK } : null; };
  const PANELS = {
    Emblem: () => { const c = clan(), p = look(), same = c && p.emblem === c.emblem && (c.emblem !== 'own' || p.drawing === c.drawing); return [el('div', { class: 'tm-designs is-icons' }, ...(c ? [btn('tm-design ar-clan', act(() => { set('emblem', c.emblem); put({ ...look(), drawing: c.drawing }); }), { ...on(same), title: 'As on the shield', 'aria-label': 'As on the shield', 'data-f': 'clan' }, icon('shield'))] : []), ...OF.emblem.list.filter(k => k !== 'own').map(k => btn('tm-design', act(() => set('emblem', k)), { ...on(p.emblem === k && !(same && k !== 'none')), title: words(k), 'aria-label': words(k), 'data-f': 'e' + k }, emblem(k))))]; }
  };
  const long = () => tab === 'Design' || tab === 'Trim';
  function draw() {
    keep(); hold(root, () => {
      $('.tm-tl').replaceChildren(pill('Pixels', '', [8, 16].map(d => btn('', act(() => { S.armor = fine(S.armor, d); }), { ...on(dense() === d), 'data-f': 'x' + d }, 'x' + d))));
      $('.tm-tr').replaceChildren(round('expand', 'Reset view', () => host.home()));
      $('.tm-low').replaceChildren(pill('Side', 'tm-views', [['Front', false], ['Back', true]].map(([n, b]) => btn('', () => { behind = b; draw(); host.turn(b); }, { ...on(behind === b), 'data-f': 'side' + n }, n))));
      $('.ar-kind').replaceChildren(menu(el, 'Kind', KINDS.map(k => ({ label: k[1] })), KINDS.findIndex(k => k[0] === kind), i => { kind = KINDS[i][0]; tab = 'Design'; if (lists.armor) lists.armor.start(); draw(); }, { cols: innerWidth < 480 || innerHeight > 1400 ? 2 : 3, key: 'kind' }));
      rest2();
      $('.tm-tabs').replaceChildren(...Object.keys(TABS).map(t => btn('', () => { tab = t; delete page.pages[t]; draw(); }, { role: 'tab', 'aria-selected': String(t === tab), 'data-f': 'tab' + t }, t)));
      root.classList.toggle('is-long', long()); if (long()) { const w = wall(tab === 'Trim' ? 'trim' : 'armor'), b = $('.tm-body'), y = w.room.scrollTop; $('.tm-dots').replaceChildren(); if (b.firstChild !== w.room) { b.replaceChildren(w.room); w.room.scrollTop = w.y || 0; } else w.room.scrollTop = y; w.mark(); w.fill(); } else choices(PANELS[tab] ? PANELS[tab]() : TABS[tab].filter(id => useful(id, look())).map(control));
    });
  }
  // the parts that change with a press on a picture: not the pictures themselves, so the list stays where it is
  function rest2() {
    hold(root, () => { $('.tm-head').replaceChildren(btn('g-btn g-btn--icon', () => { const o = was.pop(); if (o) { const had = S.had; S = JSON.parse(o); S.had = had; } all(); }, { 'aria-label': 'Undo', title: 'Undo', disabled: !was.length, 'data-f': 'undo' }, icon('arrow_uturn_up_left')), btn('g-btn g-btn--primary tm-random', act(random), { 'data-f': 'random' }, icon('dice'), 'Random')); where(true); });
  }
  function random() { if (tab === 'Trim') { S.trim = rolled('trim', wordy()); lists.trim?.front(S.trim); return; } S.armor = fine(rolled('armor', wordy(), { theme: kind === 'all' ? any(Object.keys(THEMES)) : kind }), dense()); lists.armor?.front(S.armor); }

  /* ---- what it replaces: any of the game's 29 pieces, the turtle shell too, and for a trim one of the eighteen, which go by their numbers (the owner's call) ---- */
  const says = () => tab === 'Trim' ? trimOf(S.trimAt).name : Object.keys(MATERIALS).flatMap(m => { const L = of(m).filter(k => S.at.includes(k)); return !L.length ? [] : [L.length === 4 ? LEAD[m] + ' armor' : `${LEAD[m]} ${m === 'turtle' ? 'shell' : list(L.map(k => SLOTS[k].piece))}`]; }).join(', ');
  /* up to 1.21.1 a material's helmet, chestplate and boots share one picture, so the ones nobody picked change along: said where they are picked */
  const note = () => { const L = alsoChanges(S.at).filter(k => !S.at.includes(k)), m = [...new Set(L.map(k => SLOTS[k].material))]; return !L.length ? '' : m.length > 1 ? 'Up to 1.21.1 the other pieces of these get plain armor' : `Up to 1.21.1 the ${LEAD[m[0]].toLowerCase()} ${list(L.map(k => SLOTS[k].piece))} get${L.length > 1 || /s$/.test(L[0]) ? '' : 's'} plain armor`; };
  function where(face) {
    if (face) { const t = says(), b = btn('tm-menu ar-to', () => where(), { 'data-f': 'where', 'aria-haspopup': 'dialog', 'aria-expanded': 'false', title: t, 'aria-label': 'Replaces: ' + t }, el('span', {}, t), el('b', { class: 'tm-m-arrow' })), old = $('.ar-to'); if (old && old.textContent === t) return; return $('.tm-slot').replaceChildren(el('span', { 'aria-hidden': 'true' }, 'Replaces'), b); }
    const trims = tab === 'Trim', box = el('div', { class: 'tm-m-box am-where' + (trims ? ' is-trims' : ''), role: 'dialog', 'aria-label': trims ? 'Pick the trim it replaces' : 'Pick what it replaces' }), pic = (k, i) => { const c = el('canvas', { width: 1, height: 1, 'aria-hidden': 'true' }); tiny(i ? { icon: k, item: i } : { icon: k }).then(d => paint(c, d), () => { }); return c; };
    const pick = (L, y) => { const s = new Set(S.at); for (const k of L) y ? s.add(k) : s.delete(k); if (!s.size) return; step(); S.at = ALL.filter(k => s.has(k)); keep(); draw2(); rest2(); build(); };
    const draw2 = () => hold(box, () => trims ? box.replaceChildren(el('div', { class: 'am-eighteen' }, ...TRIMS.map((k, i) => btn('am-trim', () => { step(); S.trimAt = k; keep(); draw2(); rest2(); }, { ...on(S.trimAt === k), 'data-f': 'slot' + k, 'aria-label': trimOf(k).name }, el('span', {}, String(i + 1))))), el('p', { class: 'am-note' }, 'Trims 17 and 18 came with 1.21'))
      : box.replaceChildren(el('div', { class: 'am-rows' }, ...Object.keys(MATERIALS).flatMap(m => { const L = of(m), y = L.every(k => S.at.includes(k)); return [btn('am-mat', () => pick(L, !y), { ...on(y), 'data-f': 'row' + m, 'aria-label': `${LEAD[m]}: every piece` }, LEAD[m], ...(MATERIALS[m].since ? [el('small', {}, MATERIALS[m].since + '+')] : [])), ...PIECE_IDS.map(p => { const k = L.find(k => SLOTS[k].piece === p); if (!k) return el('i'); const y = S.at.includes(k); return btn('am-slot', () => pick([k], !y), { ...on(y), 'data-f': 'slot' + k, title: SLOTS[k].name, 'aria-label': SLOTS[k].name }, pic(k, y ? S.armor : get(k))); })]; })), el('p', { class: 'am-note' }, note())));
    draw2(); pop($('.ar-to'), box, box.querySelector('[aria-pressed=true]') || box.querySelector('button'));
  }

  /* ---- My pack: one thing for each piece, and one for the trim. What was put there before and isn't picked any more goes out again ---- */
  function save() {
    const next = {}, now = host.items(), me = { ...S.armor, name: nameOf(S.armor) }, t = S.trim && { ...fine(S.trim), name: nameOf(S.trim) }, to = [...S.at, ...(t ? [S.trimAt] : [])], fresh = [];
    for (const k of S.had) if (!to.includes(k)) next[IN + k] = null; for (const k of to) { const i = trimOf(k) ? t : me, old = now[IN + k]; if (old && old.pic && sig(old) === sig(i) && old.name === i.name) continue; next[IN + k] = i; fresh.push(k); }
    S.had = to; keep(); if (!Object.keys(next).length) return; host.put(next);
    Promise.all(fresh.map(k => small.ask({ icon: k, item: next[IN + k], size: 96 }).then(d => [k, paint(el('canvas'), d).toDataURL('image/png')], () => null))).then(L => { const all = host.items(), P = {}; for (const [k, pic] of L.filter(Boolean)) if (all[IN + k] && sig(all[IN + k]) === sig(next[IN + k])) P[IN + k] = { ...all[IN + k], pic }; if (Object.keys(P).length) host.put(P); });
  }
  const high = new ResizeObserver(() => { if (long() && wide) wide.fill(); }); high.observe($('.tm-body'));
  root.addEventListener('scroll', e => { if (wide && e.target === wide.room) wide.y = wide.room.scrollTop; }, true);
  return { root, draw, saved, flat: () => flat(), flatSaved, flatBare, open() { pull(); behind = false; host.turn(false); me(); draw(); build(); }, get pad() { return $('.tm-low').offsetHeight + 16; } };
}
