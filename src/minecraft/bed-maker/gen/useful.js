// Which settings change something on this bed right now. A menu leaves the others out.
import { compose } from './build.js'; import { DESIGNS, cloth } from './cloth.js'; import { HEADS } from './frame.js'; import { LAYOUTS, PILLOW_DESIGNS, PILLOW_SHAPES } from './pillows.js'; import { colorAt } from './materials.js';
const bank = {}, FOUR = ['red', 'lime', 'navy', 'cream'];
/* how many of the four blanket colors a design uses: a set of their places */
export const colorsOf = design => bank[design] ||= (() => { const at = new Map(FOUR.map((c, i) => [cloth({ design: 'plain', colors: [c], d: 2 })(0, 20)[0].mid.join(), i])), use = cloth({ design, colors: FOUR, d: 2, seed: 7, top: 10, end: 32 }), S = new Set([0]); for (let s = -11; s < 11; s += .5) for (let t = 10; t < 34; t += .5) S.add(at.get(use(s + .25, t + .25)[0].mid.join()) ?? 0); void colorAt; return S; })();
/* P: all settings of a bed, from clean(). Gives the ids that matter, as a Set */
export function useful(it) {
  const P = it.params, { M, o } = compose(it), has = (...L) => M.boxes.some(b => L.includes(b.paint)), D = DESIGNS[P.design], C = colorsOf(P.design), looks = new Set(LAYOUTS[P.pillows]().map(l => l[5])), on = [];
  const add = (ok, ...ids) => { if (ok) on.push(...ids); }, icon = (s, d) => PILLOW_DESIGNS[d].icon || s === 'icon', T = P.throw !== 'none';
  add(true, 'frame', 'head', 'height', 'foot', 'posts', 'base', 'over', 'trim', 'extra', 'design', 'blanket', 'blanket2', 'weave', 'edge', 'drape', 'fold', 'throw', 'pet', 'pillows', 'pillow', 'pillowDesign', 'pillow1', 'pillow2', 'pillowWeave');
  add(HEADS[P.head].icon, 'headIcon'); add(has(o.shape, o.sweet), 'headColor'); add(has(o.G), 'gem'); add(has(o.C), 'cushion'); add(D.icons && P.design !== 'night', 'icon'); add(C.has(2), 'blanket3'); add(C.has(3), 'blanket4'); add(P.fold !== 'none', 'foldColor'); add(T, 'throwDesign', 'throwWeave');
  add(P.pillows !== 4 && P.pillows < 6, 'lie'); add(looks.has(1), 'small', 'smallDesign'); add(looks.has(2), 'front', 'frontDesign', 'pillow3'); add(icon(P.pillow, P.pillowDesign) || looks.has(1) && icon(P.small, P.smallDesign) || looks.has(2) && icon(P.front, P.frontDesign), 'pillowIcon');
  return new Set(on);
}
