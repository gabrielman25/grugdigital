// Colors of living things, added to the tool maker's tables
import { TABLES } from './palette.js';
export const SKINS = {
  emerald: { c: [40, 128, 74], L: .52, pop: 1.4, min: .12, span: 1.1 }, crimson: { c: [164, 40, 40], L: .50, pop: 1.3, min: .16, span: 1.1 }, night: { c: [58, 56, 78], L: .40, pop: 1.5, min: .04, span: 1.15 }, bronze: { c: [178, 122, 56], L: .60, pop: 1.2, min: .10, span: 1.1 }, frost: { c: [128, 190, 220], L: .74, pop: 1.2, min: .06, span: 1.05 }, violet: { c: [110, 70, 160], L: .50, pop: 1.3, min: .13, span: 1.1 }, sand: { c: [206, 170, 112], L: .72, pop: 1.1, min: .07, span: 1.05 }, teal: { c: [30, 124, 124], L: .54, pop: 1.4, min: .10, span: 1.1 },
  gray: { c: [128, 130, 140], L: .58, pop: 1.2, min: .015, span: 1.05 }, brown: { c: [122, 80, 48], L: .50, pop: 1.3, min: .07, span: 1.05 }, tawny: { c: [204, 132, 62], L: .66, pop: 1.2, min: .11 }, snow: { c: [226, 226, 230], L: .84, pop: 1, min: .008, span: .9 }, black: { c: [54, 50, 58], L: .36, pop: 1.3, min: .015, span: 1.05 }, russet: { c: [186, 84, 40], L: .58, pop: 1.25, min: .14 }
};
TABLES.skin = SKINS;
export const SCALY = ['emerald', 'crimson', 'night', 'bronze', 'frost', 'violet', 'teal', 'sand'], FURRY = ['gray', 'brown', 'tawny', 'snow', 'black', 'russet'];
