// Every color a shield part can have, in one list, so any part can wear any of them. The ramps are the tool maker's own (palette.js), so a shield matches the swords; the rest are made the same way.
import { ramp7 } from './brush.js'; import { TABLES, lightOf } from './palette.js'; import { lab } from './color.js';
const own = {
  crimson: { c: [140, 26, 40], L: .45, pop: 1.3, min: .15 }, navy: { c: [34, 52, 104], L: .38, pop: 1.4, min: .10 }, forest: { c: [34, 84, 52], L: .42, pop: 1.4, min: .09 }, sky: { c: [110, 180, 232], L: .73, pop: 1.2, min: .09 }, lime: { c: [150, 200, 60], L: .76, pop: 1.1, min: .15 }, plum: { c: [84, 36, 84], L: .40, pop: 1.4, min: .11 }, cream: { c: [236, 218, 180], L: .84, pop: 1.05, min: .05, span: .95 }, charcoal: { c: [50, 52, 60], L: .36, pop: 1.2, min: .015 }, ice: { c: [150, 210, 236], L: .78, pop: 1.3, min: .06, span: 1.05 }, coral: { c: [240, 128, 104], L: .71, pop: 1.15, min: .13 }, mint: { c: [130, 214, 180], L: .80, pop: 1.1, min: .08 }, olive: { c: [92, 98, 56], L: .48, pop: 1.2, min: .05 }, coyote: { c: [150, 122, 84], L: .60, pop: 1.1, min: .05 }, sand: { c: [212, 190, 146], L: .77, pop: 1, min: .045 }, umber: { c: [86, 68, 52], L: .41, pop: 1, min: .03 }, khaki: { c: [172, 158, 118], L: .68, pop: 1, min: .04 }, mist: { c: [176, 184, 194], L: .74, pop: 1, min: .012 }, concrete: { c: [142, 146, 150], L: .62, pop: 1, min: .006 }, rubber: { c: [38, 38, 42], L: .30, pop: 1, min: .008, span: 1.05 }, hivis: { c: [206, 230, 40], L: .87, pop: 1, min: .17, span: .9 }, signred: { c: [196, 30, 40], L: .53, pop: 1.1, min: .18 }, signgreen: { c: [10, 110, 72], L: .47, pop: 1.2, min: .10 }, rust: { c: [150, 78, 40], L: .50, pop: 1.2, min: .09 }, lava: { c: [236, 92, 28], L: .64, pop: 1.2, min: .18 }
};
/* id: [table, name]. kind says what it looks like it is made of; surfaces look best in their own kind but take any */
const from = (kind, table, names) => names.map(n => { const [id, name] = n.split('='); return [id, { kind, table, name: name || id }]; });
export const COLORS = Object.fromEntries([
  ...from('wood', 'wood', ['oak', 'walnut', 'birch', 'cherry', 'ebony', 'ash', 'driftwood']),
  ...from('metal', 'metal', ['steel', 'silver', 'iron=dark', 'gold', 'bronze', 'copper', 'rosegold=rose']), ...from('metal', 'blade', ['blued', 'frost', 'violet', 'jade']),
  ...from('stone', 'stone', ['granite', 'flint', 'obsidian', 'sandstone', 'slate', 'mossrock=moss', 'bone', 'redstone']),
  ...from('paint', 'paint', ['red', 'orange', 'yellow', 'green', 'teal', 'blue', 'lilac', 'pink', 'white']), ...from('paint', 'cloth', ['purple']), ...['crimson', 'navy', 'forest', 'sky', 'lime', 'plum', 'cream', 'charcoal', 'coral', 'mint', 'lava', 'olive', 'coyote', 'sand', 'khaki', 'umber', 'concrete', 'mist', 'rubber', 'hivis', 'signred', 'signgreen', 'rust', 'ice'].map(id => [id, { kind: id === 'ice' ? 'gem' : 'paint', own: own[id] }]),
  ...from('leather', 'leather', ['brown', 'tan', 'oxblood', 'black']),
  ...from('gem', 'gem', ['turquoise', 'emerald', 'ruby', 'sapphire', 'amethyst', 'amber', 'moonstone', 'rose'])
]);
const memo = new Map(), lights = new Map();
export function ramp(id) { let r = memo.get(id); if (r) return r; const e = COLORS[id]; if (!e) throw new Error('no such color: ' + id); const { c, light, ...o } = e.own || TABLES[e.table][e.name]; r = ramp7(c, o); r.id = id; memo.set(id, r); return r; }
/* the ramp of something that glows in this color */
export function lightRamp(id) { let r = lights.get(id); if (r) return r; const e = COLORS[id]; r = e.kind === 'gem' && e.table ? lightOf(e.name) : ramp7(ramp(id).C[6], { L: Math.max(.76, lab(ramp(id).C[5])[0]), pop: 1.25, min: .02, span: .7 }); lights.set(id, r); return r; }
// what only the modern and scrap shields use by themselves
export const LATER = ['olive', 'coyote', 'sand', 'khaki', 'umber', 'mist', 'concrete', 'rubber', 'hivis', 'signred', 'signgreen', 'rust'];
export const kinds = k => Object.keys(COLORS).filter(id => COLORS[id].kind === k && !LATER.includes(id));
// how far apart two colors look: mostly by brightness, because that is what still shows in the dark and from far away
export const labOf = (id, tone = 3) => lab(ramp(id).C[tone + 2]);
export const apart = (a, b, ta = 3, tb = 3) => { const p = labOf(a, ta), q = labOf(b, tb); return Math.hypot((p[0] - q[0]) * 1.5, (p[1] - q[1]) * .9, (p[2] - q[2]) * .9); };
