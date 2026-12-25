// The shield maker's colors.js plus the 16 dyes at the end ('dye_red' and so on).
// Every color a shield part can have, in one list, so any part can wear any of them. The ramps are the tool maker's own (palette.js), so a shield matches the swords; the rest are made the same way.
import { ramp7 } from './brush.js'; import { TABLES, lightOf } from './palette.js'; import { lab } from './color.js';
const own = {
  crimson: { c: [140, 26, 40], L: .45, pop: 1.3, min: .15 }, navy: { c: [34, 52, 104], L: .38, pop: 1.4, min: .10 }, forest: { c: [34, 84, 52], L: .42, pop: 1.4, min: .09 }, sky: { c: [110, 180, 232], L: .73, pop: 1.2, min: .09 }, lime: { c: [150, 200, 60], L: .76, pop: 1.1, min: .15 }, plum: { c: [84, 36, 84], L: .40, pop: 1.4, min: .11 }, cream: { c: [236, 218, 180], L: .84, pop: 1.05, min: .05, span: .95 }, charcoal: { c: [50, 52, 60], L: .36, pop: 1.2, min: .015 }, ice: { c: [150, 210, 236], L: .78, pop: 1.3, min: .06, span: 1.05 }, coral: { c: [240, 128, 104], L: .71, pop: 1.15, min: .13 }, mint: { c: [130, 214, 180], L: .80, pop: 1.1, min: .08 }, olive: { c: [92, 98, 56], L: .48, pop: 1.2, min: .05 }, coyote: { c: [150, 122, 84], L: .60, pop: 1.1, min: .05 }, sand: { c: [212, 190, 146], L: .77, pop: 1, min: .045 }, concrete: { c: [142, 146, 150], L: .62, pop: 1, min: .006 }, rubber: { c: [38, 38, 42], L: .30, pop: 1, min: .008, span: 1.05 }, hivis: { c: [206, 230, 40], L: .87, pop: 1, min: .17, span: .9 }, signred: { c: [196, 30, 40], L: .53, pop: 1.1, min: .18 }, signgreen: { c: [10, 110, 72], L: .47, pop: 1.2, min: .10 }, rust: { c: [150, 78, 40], L: .50, pop: 1.2, min: .09 }, lava: { c: [236, 92, 28], L: .64, pop: 1.2, min: .18 }
};
/* id: [table, name]. kind says what it looks like it is made of; surfaces look best in their own kind but take any */
const from = (kind, table, names) => names.map(n => { const [id, name] = n.split('='); return [id, { kind, table, name: name || id }]; });
export const COLORS = Object.fromEntries([
  ...from('wood', 'wood', ['oak', 'walnut', 'birch', 'cherry', 'ebony', 'ash', 'driftwood']),
  ...from('metal', 'metal', ['steel', 'silver', 'iron=dark', 'gold', 'bronze', 'copper', 'rosegold=rose']), ...from('metal', 'blade', ['blued', 'frost', 'violet', 'jade']),
  ...from('stone', 'stone', ['granite', 'flint', 'obsidian', 'sandstone', 'slate', 'mossrock=moss', 'bone', 'redstone']),
  ...from('paint', 'paint', ['red', 'orange', 'yellow', 'green', 'teal', 'blue', 'lilac', 'pink', 'white']), ...from('paint', 'cloth', ['purple']), ...['crimson', 'navy', 'forest', 'sky', 'lime', 'plum', 'cream', 'charcoal', 'coral', 'mint', 'lava', 'olive', 'coyote', 'sand', 'concrete', 'rubber', 'hivis', 'signred', 'signgreen', 'rust', 'ice'].map(id => [id, { kind: id === 'ice' ? 'gem' : 'paint', own: own[id] }]),
  ...from('leather', 'leather', ['brown', 'tan', 'oxblood', 'black']),
  ...from('gem', 'gem', ['turquoise', 'emerald', 'ruby', 'sapphire', 'amethyst', 'amber', 'moonstone', 'rose'])
]);
const memo = new Map(), lights = new Map();
export function ramp(id) { let r = memo.get(id); if (r) return r; const e = COLORS[id]; if (!e) throw new Error('no such color: ' + id); const { c, light, ...o } = e.own || TABLES[e.table][e.name]; r = ramp7(c, o); r.id = id; memo.set(id, r); return r; }
/* the ramp of something that glows in this color */
export function lightRamp(id) { let r = lights.get(id); if (r) return r; const e = COLORS[id]; r = e.kind === 'gem' && e.table ? lightOf(e.name) : ramp7(ramp(id).C[6], { L: Math.max(.76, lab(ramp(id).C[5])[0]), pop: 1.25, min: .02, span: .7 }); lights.set(id, r); return r; }
// what only the modern and scrap shields use by themselves
export const LATER = ['olive', 'coyote', 'sand', 'concrete', 'rubber', 'hivis', 'signred', 'signgreen', 'rust'];
export const kinds = k => Object.keys(COLORS).filter(id => COLORS[id].kind === k && !LATER.includes(id));
// how far apart two colors look: mostly by brightness, because that is what still shows in the dark and from far away
export const labOf = (id, tone = 3) => lab(ramp(id).C[tone + 2]);
export const apart = (a, b, ta = 3, tb = 3) => { const p = labOf(a, ta), q = labOf(b, tb); return Math.hypot((p[0] - q[0]) * 1.5, (p[1] - q[1]) * .9, (p[2] - q[2]) * .9); };

// The 16 dyes. Close to the game's own dye colors, so a box still says which one it is. L sets how bright the middle tone is, so white, gray and black stay apart
export const DYES = { white: [[240, 242, 240], .86, .72], light_gray: [[158, 158, 152], .685, .85], gray: [[74, 82, 86], .43, .85], black: [[30, 30, 36], .265, .72], brown: [[131, 84, 50], .465, .95], red: [[178, 44, 38], .52, 1], orange: [[249, 128, 29], .70, 1], yellow: [[254, 216, 61], .84, .85], lime: [[128, 199, 31], .75, .95], green: [[86, 118, 22], .495, .95], cyan: [[22, 156, 156], .60, 1], light_blue: [[88, 184, 226], .74, .95], blue: [[60, 72, 176], .455, 1], purple: [[130, 50, 182], .50, 1], magenta: [[204, 78, 194], .615, 1], pink: [[246, 146, 176], .775, .9] };
export const DYE_NAMES = Object.keys(DYES);
for (const [k, [c, L, span]] of Object.entries(DYES)) COLORS['dye_' + k] = { kind: 'dye', own: { c, L, span, pop: 1.05 } };
Object.assign(COLORS, { straw: { kind: 'stuff', own: { c: [214, 178, 92], L: .75, pop: 1.05, min: .09 } }, card: { kind: 'stuff', own: { c: [184, 142, 96], L: .665, pop: 1.05, min: .06, span: .8 } }, wicker: { kind: 'stuff', own: { c: [190, 146, 84], L: .65, pop: 1.1, min: .08 } }, moss: { kind: 'stuff', own: { c: [96, 138, 56], L: .57, pop: 1.1, min: .10 } }, snow: { kind: 'stuff', own: { c: [226, 236, 246], L: .87, pop: 1, min: .012, span: .65 } }, foam: { kind: 'stuff', own: { c: [58, 60, 68], L: .36, pop: 1, min: .008, span: .9 } }, paper: { kind: 'stuff', own: { c: [232, 224, 204], L: .87, pop: 1, min: .02, span: .7 } }, rope: { kind: 'stuff', own: { c: [196, 164, 112], L: .69, pop: 1.05, min: .06 } }, brass: { kind: 'metal', table: 'metal', name: 'brass' }, void: { kind: 'stuff', own: { c: [36, 24, 66], L: .28, pop: 1.2, min: .08 } }, bamboo: { kind: 'wood', own: { c: [196, 190, 96], L: .73, pop: 1.05, min: .08 } }, teak: { kind: 'wood', own: { c: [170, 112, 58], L: .59, pop: 1.2, min: .09 } }, mahogany: { kind: 'wood', own: { c: [112, 48, 34], L: .44, pop: 1.25, min: .09 } } });
