// The guns and bows part of the converter's way through: a gun, a bow or a crossbow in your character's hands, and one press loads it. A short version of Pack Shack's maker (../weapon-maker), on the same generator, worker
// and things in My pack ('weapons/bow', 'weapons/crossbow'). thing.js does the rest.
import { clean as settings, options, shown, states, useful } from '../weapon-maker/gen/index.js'; import { ARMS, first } from '../weapon-maker/gen/hold.js'; import { useOf } from '../weapon-maker/gen/person.js';
import { FAMILIES, FORMS, SPEC, STYLES, label } from '../weapon-maker/page/said.js'; import { KEYS, clean, nameOf, put, ready, rolled, sig, suits } from '../weapon-maker/page/items.js'; import { AT, LINES } from '../weapon-maker/page/sheet.js'; import { swatch } from '../weapon-maker/page/facts.js';
import { menu } from '../tool-maker/page/menu.js'; import { el, icon, on, btn, row, pill } from './ui.js'; import { hand, paint } from './work.js'; import { thing } from './thing.js';
const SRC = '/static/pack-shack/weapons/', OF = Object.fromEntries(SPEC.map(c => [c.id, c])), slot = k => 'weapons/' + k, SPOTS = [['bow', 'Bow'], ['crossbow', 'Crossbow'], ['all', 'Bow and crossbow']], COLORS = SPEC.filter(c => c.kind === 'color').map(c => c.id);
const css = (id, v) => 'rgb(' + swatch(id, v).map(Math.round) + ')', shape = f => { const i = AT['form:' + f]; return el('i', { class: 'fw-shape', style: `background-image:url(${SRC}sheet.webp);background-size:800% ${LINES}00%;background-position:${i % 8 / 7 * 100}% ${(i >> 3) / (LINES - 1) * 100}%` }); };
const step = (s, d, replaces) => ({ groups: d.groups, display: d.display, use: useOf(s, replaces), t: s.t, at: s.at || 0 });

/* host: see thing.js. show(steps): the one at rest, and once they are made all the steps of the load. hold(view): 'body' or 'hand', load() */
export function weapons(host) {
  let view = 'body', want = 'bow', had = [], round = 0, later = 0, waits = false, whole = false; const more = Array.from({ length: Math.max(2, Math.min(4, (navigator.hardwareConcurrency || 2) - 1)) }, () => hand(SRC + 'worker.js')), strips = new Map();
  /* where it goes: what the visitor said, as far as its shape can. The game has one bow and one crossbow; a standing bow can only be the bow */
  const spots = it => { const can = FORMS[it.params.look.form].suits, L = (want === 'all' ? KEYS : [want]).filter(k => can.includes(k)); return L.length ? L : [can[0]]; };
  const place = { at: it => spots(it).map(slot), as: (it, k) => put(it, k.slice(8)), had: L => L ? had = L : had, keep: () => ({ want, had }), read: o => { if (SPOTS.some(s => s[0] === o.want)) want = o.want; if (Array.isArray(o.had)) had = o.had.filter(k => KEYS.map(slot).includes(k)); } };
  // the steps of the load come after the one at rest: at once when somebody asks for them, or a moment later
  let now = null, T2 = null; function show(d, name, item) {
    const n = ++round, at = item.params.look.replaces, L = states(at); clearTimeout(later); whole = false; now = null; for (const m of more) m.drop(() => true); const rest = step(L[0], d, at); host.show([rest]);
    now = () => { now = null; clearTimeout(later); Promise.all(L.slice(1).map((s, i) => more[i % more.length].ask({ item, key: s.key }).then(d => step(s, d.state, at)))).then(all => { if (n !== round) return; whole = true; host.show([rest, ...all], at); if (waits) { waits = false; load(); T2?.draw(); } }, () => { }); }; later = setTimeout(() => now?.(), 700); if (waits) now();
  }
  function load() { if (whole) host.load(); else { waits = true; now?.(); T2?.draw(); } }
  /* a small picture of every choice, on this very shape in its colors: the worker draws all of one setting at once */
  function strip(T, id, list) {
    const p = T.look(), base = Object.keys(STYLES).find(s => STYLES[s].params.form === p.form), item = { t: 'weapon', name: '', params: { seed: base, density: 8, arrow: false, look: settings({ ...STYLES[base].params, ...Object.fromEntries(COLORS.map(c => [c, p[c]])), form: p.form, replaces: FORMS[p.form].suits[0] }) } }, key = id + sig(item); let s = strips.get(key);
    if (!s) { s = T.small.ask({ tag: 'bits', bits: item, id, list }); strips.set(key, s); s.catch(() => strips.delete(key)); if (strips.size > 60) strips.delete(strips.keys().next().value); }
    return list.map((v, i) => { const c = el('canvas', { width: 72, height: 72 }); s.then(d => { const n = d.w * d.h * 4; paint(c, { w: d.w, h: d.h, px: d.px.subarray(i * n, i * n + n) }); }, () => { }); return el('i', {}, c); });
  }
  const part = (T, id) => {
    const c = OF[id], p = T.look(), L = options(id, p.form), v = shown(id, p.form, p[id]); if (c.kind === 'number' && L.length > 5 || c.kind === 'color') return T.control(id); const pics = strip(T, id, L);
    return row(c.name, el('div', { class: 'fw-bits' }, ...L.map((k, i) => { const name = c.kind === 'flag' ? k ? 'On' : 'Off' : c.kind === 'number' ? String(k) : label(id, k); return btn('tm-design', T.act(() => T.set(id, k)), { ...on(k === v), 'aria-label': `${c.name}: ${name}`, 'data-f': id + k }, pics[i], el('span', {}, name)); })));
  };
  const tabs = (p, T) => {
    const has = c => useful(c.id, p), sizes = SPEC.filter(c => c.kind === 'number' && has(c)), parts = SPEC.filter(c => (c.kind === 'flag' || c.kind === 'pick') && !['form', 'replaces', 'shot'].includes(c.id) && has(c)), forms = Object.keys(FORMS).filter(f => T.kind() === 'all' || FORMS[f].family === T.kind());
    return {
      Shape: () => [el('div', { class: 'tm-designs' }, ...forms.map(f => btn('tm-design', T.act(() => T.put({ ...T.look(), form: f, replaces: FORMS[f].suits[0] })), { ...on(p.form === f), 'data-f': 'form' + f }, shape(f), el('span', {}, FORMS[f].name))))],
      ...(sizes.length ? { Size: () => sizes.sort((a, b) => (options(a.id, p.form).length > 5) - (options(b.id, p.form).length > 5)).map(c => part(T, c.id)) } : {}), ...(parts.length ? { Parts: () => parts.map(c => part(T, c.id)) } : {}), Colors: () => COLORS.filter(id => useful(id, p)).map(T.control)
    };
  };
  const low = T => [(T2 = T, btn('g-btn g-btn--primary tm-swing', load, { 'data-f': 'load', 'aria-busy': waits ? 'true' : null }, icon(waits ? 'hourglass' : 'play'), FORMS[T.look().form].hold === 'bow' ? 'Draw it' : 'Load it')), pill('View', 'tm-views', [['body', 'Player', 'person_body'], ['hand', 'First person', 'eye']].map(([m, name, i]) => btn('', () => { view = m; T.draw(); host.hold(m); }, { ...on(view === m), 'data-f': 'view' + m }, icon(i), name)))];
  const foot = T => { const can = FORMS[T.look().form].suits, L = SPOTS.filter(s => s[0] === 'all' ? can.length > 1 : can.includes(s[0])), i = L.findIndex(s => s[0] === want); return [el('span', { 'aria-hidden': 'true' }, 'Replaces'), L.length > 1 ? menu(el, 'Replaces', L.map(s => ({ label: s[1] })), Math.max(0, i), i => T.act(() => { want = L[i][0]; })(), { cols: 1, key: 'at' }) : el('b', { class: 'fw-only' }, L[0][1])]; };
  return thing({ ...host, show }, { cls: 'is-weapon', key: 'grug.flow.weapon.v1', slots: KEYS.map(slot), place, src: SRC, field: 'state', yaw: -30, turn: 52, clean, ready, rolled, sig: it => sig(put(it, FORMS[it.params.look.form].suits[0])), nameOf, settings, styles: Object.keys(STYLES), kinds: FAMILIES, kin: p => FORMS[p.form].family, kindOf: id => FORMS[STYLES[id].params.form].family, first: Object.keys(STYLES)[0],
    of: OF, said: label, tint: css, values: (id, p) => options(id, p.form), same: (a, b) => a.form === b.form, tabs, low, foot, open: () => { view = 'body'; host.hold('body'); } });
}
/* how the player's arms are and where the thing starts, for the 3D picture (../tool-maker/page/loaded.js) */
export const arms = (use, t) => ARMS[use](t), eyes = (use, t) => first(use, 1, t);
