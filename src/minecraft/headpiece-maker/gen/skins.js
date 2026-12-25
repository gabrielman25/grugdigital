// Colors of living things, added to the tool maker's tables
import { TABLES } from './palette.js';
export const SKINS = {
  emerald: { c: [40, 128, 74], L: .52, pop: 1.4, min: .12, span: 1.1 }, crimson: { c: [164, 40, 40], L: .50, pop: 1.3, min: .16, span: 1.1 }, night: { c: [58, 56, 78], L: .40, pop: 1.5, min: .04, span: 1.15 }, bronze: { c: [178, 122, 56], L: .60, pop: 1.2, min: .10, span: 1.1 }, frost: { c: [128, 190, 220], L: .74, pop: 1.2, min: .06, span: 1.05 }, violet: { c: [110, 70, 160], L: .50, pop: 1.3, min: .13, span: 1.1 }, sand: { c: [206, 170, 112], L: .72, pop: 1.1, min: .07, span: 1.05 }, teal: { c: [30, 124, 124], L: .54, pop: 1.4, min: .10, span: 1.1 },
  gray: { c: [128, 130, 140], L: .58, pop: 1.2, min: .015, span: 1.05 }, brown: { c: [122, 80, 48], L: .50, pop: 1.3, min: .07, span: 1.05 }, tawny: { c: [204, 132, 62], L: .66, pop: 1.2, min: .11 }, snow: { c: [226, 226, 230], L: .84, pop: 1, min: .008, span: .9 }, black: { c: [54, 50, 58], L: .36, pop: 1.3, min: .015, span: 1.05 }, russet: { c: [186, 84, 40], L: .58, pop: 1.25, min: .14 },
  rosy: { c: [236, 156, 170], L: .78, pop: 1.1, min: .06, span: .95 }, lemon: { c: [244, 206, 84], L: .82, pop: 1.15, min: .12, span: .95 }, lime: { c: [122, 190, 70], L: .68, pop: 1.25, min: .12, span: 1.05 }, coral: { c: [232, 98, 78], L: .64, pop: 1.25, min: .14, span: 1.05 }, ocean: { c: [52, 96, 158], L: .50, pop: 1.3, min: .10, span: 1.1 }, slate: { c: [98, 116, 136], L: .56, pop: 1.2, min: .035, span: 1.05 }
};
TABLES.skin = SKINS;
export const SCALY = ['emerald', 'crimson', 'night', 'bronze', 'frost', 'violet', 'teal', 'sand'], FURRY = ['gray', 'brown', 'tawny', 'snow', 'black', 'russet'];
// quieter paints for things that would rather not be seen
Object.assign(TABLES.paint, { sage: { c: [112, 128, 92], L: .57, pop: 1.05, min: .03 }, graphite: { c: [72, 76, 86], L: .42, pop: 1.1, min: .01, span: 1.05 }, dune: { c: [192, 166, 124], L: .70, pop: 1.05, min: .04 }, navy: { c: [48, 66, 108], L: .42, pop: 1.2, min: .05, span: 1.05 } });
