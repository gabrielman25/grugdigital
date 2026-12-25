// The brand kit's icons on beds. They are drawn on 16 x 16 squares, so they are only used at sizes where those squares stay whole: full size, or half where it still reads.
import { ICONS } from './emblems.js'; import { EMBLEMS as KIT, stamp } from './emblem.js';
/* shapes the kit has no clear icon for, in one color, drawn on the same 16 x 16 squares */
const OWN = {
  rocket: ['.......##.......', '......####......', '.....######.....', '.....######.....', '.....##..##.....', '.....##..##.....', '.....######.....', '.....######.....', '.....######.....', '....########....', '...##########...', '..############..', '..###.####.###..', '..##..####..##..', '......####......', '.......##.......'],
  alien: ['.....######.....', '...##########...', '..############..', '.##############.', '.##############.', '.##############.', '.##..######..##.', '.#....####....#.', '.#.....##.....#.', '.##....##....##.', '..##...##...##..', '..############..', '...##########...', '....########....', '.....######.....', '......####......'],
  helmet: ['................', '....########....', '...##########...', '..############..', '..############..', '..############..', '..#....##....#..', '..#....##....#..', '..############..', '..##.#.##.#.##..', '..##.#.##.#.##..', '..############..', '...##########...', '....########....', '................', '................'],
  peak: ['................', '................', '.....##.........', '....####........', '....####........', '...######..##...', '...#####..####..', '..#####..######.', '..####..#######.', '.####..#########', '.###..##########', '###..###########', '##..############', '................', '................', '................']
};
for (const [k, R] of Object.entries(OWN)) ICONS[k] = { e: 0, p: R.flatMap((r, y) => [...r.matchAll(/#+/g)].map(m => [m.index, y, m.index + m[0].length, y, m.index + m[0].length, y + 1, m.index, y + 1])) };
export const EMBLEMS = [...KIT, ...Object.keys(OWN)];
export { stamp };
const bank = {};
/* how long the longer side of an icon is on its grid of 16. stamp() with this size draws it square for square */
export const longest = id => bank[id] ||= (() => { const I = ICONS[id]; if (!I) return 16; let a = 99, b = -99, c = 99, d = -99; for (const L of I.p) for (let i = 0; i < L.length; i += 2) { a = Math.min(a, L[i]); b = Math.max(b, L[i]); c = Math.min(c, L[i + 1]); d = Math.max(d, L[i + 1]); } return Math.max(b - a, d - c); })();
/* those that still read on 8 x 8 squares: small ones at x8, and on pillows */
export const TINY = ['airplane', 'anchor', 'apple', 'arrow_up', 'axe', 'bell', 'bone', 'chess_pawn', 'chess_queen', 'chess_rook', 'cloud', 'club', 'cog', 'dagger', 'diamond', 'droplet', 'egg', 'eye', 'feather', 'fish', 'flag_triangular', 'heart', 'hexagon', 'hourglass', 'house', 'lightning_bolt', 'moon', 'mountains', 'note', 'pickaxe', 'rocketship', 'shield', 'skull', 'snowflake', 'spade', 'spiral', 'sprout', 'star', 'sword', 'tree', 'tree_evergreen', 'triangle', 'trophy'];
/* those that read as a headboard, seen at a slant */
export const BOARD = ['anchor', 'apple', 'bell', 'bird', 'bone', 'butterfly', 'castle', 'chess_queen', 'chess_rook', 'cloud', 'club', 'cog', 'controller', 'crate', 'cup', 'diamond', 'eye', 'fish', 'gift', 'heart', 'house', 'jellyfish', 'joystick', 'leaf', 'lightning_bolt', 'moon', 'note_double', 'paw_print', 'potion', 'rabbit', 'rainbow', 'sailboat', 'sauropod', 'shield', 'skull', 'snowflake', 'spade', 'sprout', 'star', 'steering_wheel', 'sun', 'tortoise', 'tree', 'tree_evergreen', 'trophy', 'umbrella', 'wing', 'rocket', 'alien', 'helmet', 'peak'];
