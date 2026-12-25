// The headpiece part of the converter's way through: a 3D helmet, hat or mask that the game shows in place of a carved pumpkin. A short version of Pack Shack's headpiece maker (../headpiece-maker), on the
// same generator, worker and the same one thing in My pack ('headpieces/carved_pumpkin'). thing.js does the rest.
import { SPEC, STYLES, FORMS, FAMILIES, clean as settings } from '../headpiece-maker/page/spec.js'; import { OURS, COLORS, PLACES, BLANK } from '../headpiece-maker/gen/marks.js'; import { ICONS } from '../headpiece-maker/gen/emblems.js';
import { KEY, clean, ready, rolled, sig, nameOf, reshape } from '../headpiece-maker/page/items.js'; import { has, shows } from '../headpiece-maker/page/rules.js'; import { say, words } from '../headpiece-maker/page/names.js'; import { swatch } from '../headpiece-maker/page/facts.js';
import { el, icon, on, btn, row, pill } from './ui.js'; import { thing } from './thing.js';
const SRC = '/static/pack-shack/headpieces/', OF = Object.fromEntries(SPEC.map(c => [c.id, c])), SHAPES = Object.keys(FORMS), LINES = Math.ceil(SHAPES.length / 8), css = c => 'rgb(' + c.map(Math.round) + ')';
/* one picture with all the shapes on it, eight in a row (../headpiece-maker/shapes.mjs) */
const shape = f => { const i = SHAPES.indexOf(f); return el('i', { class: 'hp-shape', 'aria-hidden': 'true', style: `background-image:url(${SRC}shapes.webp);background-size:800% ${LINES}00%;background-position:${i % 8 / 7 * 100}% ${(i >> 3) / (LINES - 1) * 100}%` }); };
const bit = (v, i) => parseInt(v[i >> 2], 16) >> 3 - i % 4 & 1, squares = h => Array.from({ length: 256 }, (_, i) => bit(h, i) ? `M${i % 16} ${i >> 4}h1.02v1.02h-1.02Z` : '').join('');
const sign = (d, e) => { const t = document.createElement('template'); t.innerHTML = `<svg class="g-icon" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" ${e ? 'fill-rule="evenodd" ' : ''}d="${d}"/></svg>`; return t.content.firstChild; };
const emblem = id => { if (id === 'none') return icon('cross'); const I = ICONS[id]; return I ? sign(I.p.map(L => { let d = ''; for (let i = 0; i < L.length; i += 2) d += (i ? 'L' : 'M') + L[i] + ' ' + L[i + 1]; return d + 'Z'; }).join(''), I.e) : sign(squares(OURS[id].bits)); };
/* the emblem of the shield in the pack, or else the armor's, also when somebody drew it: the same clan on all of them */
const clan = host => { const A = host.items(), s = A['shields/shield']?.params?.look, a = Object.entries(A).find(([k]) => /^armor\/[a-z]+_(helmet|chestplate|leggings|boots)$/.test(k))?.[1]?.params?.look; for (const [w, p] of [['shield', s], ['armor', a]]) { const e = p?.emblem; if (e === 'own' ? /^[0-9a-f]{64}$/.test(p.drawing) && p.drawing !== BLANK : e !== 'none' && OF.emblem.list.includes(e || '')) return { w, emblem: e, drawing: e === 'own' ? p.drawing : BLANK }; } return null; };

/* host: see thing.js. turn(behind): the back of the head */
export function headpieces(host) {
  let behind = false;
  const tabs = (p, T) => {
    const parts = [...shows('Shape', p).filter(id => id !== 'form'), ...shows('Extras', p).filter(id => !/Size$|Color$|Stripes$/.test(id))], forms = SHAPES.filter(f => T.kind() === 'all' || FORMS[f].family === T.kind()), L = shows('Emblem', p), c = PLACES[p.form] && clan(host), same = c && p.emblem === c.emblem && (c.emblem !== 'own' || p.drawing === c.drawing);
    return {
      Shape: () => [el('div', { class: 'tm-designs' }, ...forms.map(f => btn('tm-design', T.act(() => T.put(reshape(T.look(), f))), { ...on(p.form === f), 'data-f': 'form' + f }, shape(f), el('span', {}, FORMS[f].name))))],
      ...(parts.length ? { Parts: () => parts.map(T.control) } : {}), Colors: () => shows('Colors', p).map(T.control),
      ...(PLACES[p.form] ? { Emblem: () => [el('div', { class: 'tm-designs is-icons' }, ...(c ? [btn('tm-design ar-clan', T.act(() => T.put({ ...T.look(), emblem: c.emblem, drawing: c.drawing })), { ...on(same), title: `As on the ${c.w}`, 'aria-label': `As on the ${c.w}`, 'data-f': 'clan' }, icon(c.w === 'shield' ? 'shield' : 'armor_chestplate'))] : []),
        ...OF.emblem.list.filter(k => k !== 'own').map(k => { const name = OURS[k]?.name || words(k); return btn('tm-design', T.act(() => T.put({ ...T.look(), emblem: k, drawing: BLANK })), { ...on(p.emblem === k && !(same && k !== 'none')), title: name, 'aria-label': name, 'data-f': 'e' + k }, emblem(k)); })), ...L.filter(id => id === 'emblemColor' || id === 'emblemPlace').map(T.control)] } : {})
    };
  };
  const low = T => [pill('Side', 'tm-views', [['Front', false], ['Back', true]].map(([n, b]) => btn('', () => { behind = b; T.draw(); host.turn(b); }, { ...on(behind === b), 'data-f': 'side' + n }, n)))];
  return thing(host, { cls: 'is-headpiece', key: 'grug.flow.headpiece.v1', slot: 'headpieces/' + KEY, src: SRC, field: 'headpiece', rough: true, yaw: -28, clean, ready, rolled, sig, nameOf, settings, styles: Object.keys(STYLES), kinds: FAMILIES, kin: p => FORMS[p.form].family, kindOf: id => FORMS[STYLES[id].params.form].family, first: 'emeralddragon',   // the face shows between its jaws
   
    of: { ...OF, emblemPlace: { ...OF.emblemPlace, name: 'Place' } }, dye: ['emblemColor'], said: say, tint: (id, v) => id === 'emblemColor' ? COLORS[v] : css(swatch(id, v)), values: (id, p) => has(id, p), same: (a, b) => a.form === b.form, tabs, low, open: () => { behind = false; host.turn(false); } });
}
