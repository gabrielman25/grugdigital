// A winner's cup with the character jumping out of it
import { person } from '../person.js'; import { marked, ring } from '../bits.js'; import { paint, drum, tones, tone } from '../stuff.js'; import { noise } from '../math.js';
export const trophy = { name: 'Winner\'s cup', first: true, moves: 'arms', set: { made: ['gold', 'silver', 'bronze', 'rose', 'diamond', 'emerald'], mark: ['star', 'crown', 'heart', 'bolt', 'gem', 'clover'], foot: ['dark', 'marble', 'black'], pose: ['cheer', 'wave', 'open', 'hero'] },
  make({ M, skin, set, d, seed, rng }) {
    const T = set.made, look = (b, s = 0) => paint(T, { grain: 'metal', base: b, seed: seed + s, edge: .12 }), wood = set.foot === 'dark' ? 'wood' : 'stone'; M.box('foot', [0, 0, 0], [15, 3, 15], paint(set.foot, { grain: wood, base: set.foot === 'marble' ? .6 : .42, seed, rough: .6 })); M.box('foot top', [0, 3, 0], [12.5, 1.5, 12.5], paint(set.foot, { grain: wood, base: set.foot === 'marble' ? .7 : .52, seed: seed + 1, rough: .6 })); M.box('plate', [0, .6, 7.55], [8, 1.8, .5], look(.68), { skip: ['north'] });
    drum(M, 'cup foot', 4.5, 9, 1.2, look(.6)); drum(M, 'stem', 5.7, 4, 2, look(.45)); drum(M, 'knob', 7.7, 6, 1.4, look(.7)); drum(M, 'cup low', 9.1, 9, 2, look(.42)); drum(M, 'cup', 11.1, 13, 3, look(.52)); const wall = look(.6), dark = look(.2); drum(M, 'cup high', 14.1, 15.5, 7, (f, ...a) => (f === 'up' ? dark : wall)(f, ...a)); ring(M, 'rim', [0, 20.6, 0], 17, 2, 2, look(.78));
    const S = set.mark; M.box('badge', [0, 15, 7.8], [6, 5, .7], marked(look(.6), S, tone(tones(T), .12), .95), { skip: ['north'] });
    for (const s of [-1, 1]) { M.box('handle top', [s * 9.7, 18.5, 0], [4.5, 1.6, 2], look(.66)); M.box('handle', [s * 11.3, 12.5, 0], [1.6, 7, 2], look(.6)); M.box('handle low', [s * 9, 11.6, 0], [5.4, 1.6, 2], look(.5)); }
    M.group({ move: [0, 7.4, 0] }, () => person(M, skin, { pose: set.pose, only: ['head', 'body', 'armR', 'armL'] }));
    return { show: { turn: 18, tip: 10 } }; } };
