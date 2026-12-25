// The settings of a frame: what the page shows, what Random picks from, and the finished frames. The same shape as the shield maker's spec.js.
import { SHAPES, SURFACES, CARVINGS, PIECES, WEATHER } from './frame.js'; import { COLORS } from '../../shield-maker/gen/colors.js'; import { ICONS } from '../../shield-maker/gen/emblems.js';
const names = T => Object.fromEntries(Object.entries(T).map(([k, v]) => [k, v.name || v]));
const num = (id, name, group, min, max, def) => ({ id, name, group, kind: 'number', min, max, def }), pick = (id, name, group, T, def) => ({ id, name, group, kind: 'pick', list: Object.keys(T), names: names(T), def }), color = (id, name, group, def, more) => ({ id, name, group, kind: 'color', list: [...(more ? [more] : []), ...Object.keys(COLORS)], def });
/* the icons that still read when they are a few pixels big */
export const BADGES = ['star', 'heart', 'skull', 'moon', 'sun', 'chess_queen', 'chess_rook', 'spade', 'club', 'diamond', 'droplet', 'leaf', 'sprout', 'tree_evergreen', 'paw_print', 'fish', 'anchor', 'sword', 'shield', 'key', 'gem_emerald', 'note', 'eye', 'bone', 'lightning_bolt', 'snowflake', 'bell', 'trophy', 'house', 'apple'].filter(k => ICONS[k]);
export const SPEC = [
  pick('shape', 'Shape', 'frame', { none: { name: 'No frame' }, ...SHAPES }, 'scoop'), num('width', 'Width', 'frame', 1, 5, 3), pick('surface', 'Material', 'frame', SURFACES, 'wood'), color('color', 'Color', 'frame', 'walnut'),
  pick('carving', 'Carving', 'carving', CARVINGS, 'none'), color('carveColor', 'Carving color', 'carving', 'same', 'same'), num('lip', 'Inner edge', 'carving', 0, 2, 1), color('lipColor', 'Inner edge color', 'carving', 'gold'),
  pick('corners', 'Corners', 'corners', PIECES, 'none'), { id: 'cornerIcon', name: 'On the corners', group: 'corners', kind: 'badge', list: ['none', ...BADGES], def: 'none' }, pick('middles', 'Middles', 'corners', PIECES, 'none'), { id: 'middleIcon', name: 'On the middles', group: 'corners', kind: 'badge', list: ['none', ...BADGES], def: 'none' }, color('pieceColor', 'Color', 'corners', 'gold'), color('iconColor', 'Badge color', 'corners', 'white'),
  num('mat', 'Card', 'more', 0, 3, 0), color('matColor', 'Card color', 'more', 'cream'), num('wear', 'Wear', 'more', 0, 3, 1), pick('weather', 'Weather', 'more', WEATHER, 'none')
];
const OF = Object.fromEntries(SPEC.map(c => [c.id, c]));
export const defaults = () => Object.fromEntries(SPEC.map(c => [c.id, c.def]));
/* only settings the maker knows come through */
export const clean = p => Object.fromEntries(SPEC.map(c => { const v = p?.[c.id]; return [c.id, c.kind === 'number' ? (typeof v === 'number' && Number.isFinite(v) ? Math.min(c.max, Math.max(c.min, Math.round(v))) : c.def) : c.list.includes(v) ? v : c.def]; }));
/* what does nothing right now isn't shown */
const framed = p => p.shape !== 'none', WHEN = { width: framed, surface: framed, color: framed, carving: framed, lip: framed, corners: framed, middles: framed, wear: framed, weather: framed, mat: framed, carveColor: p => framed(p) && p.carving !== 'none', lipColor: p => framed(p) && p.lip > 0, cornerIcon: p => framed(p) && p.corners !== 'none', middleIcon: p => framed(p) && p.middles !== 'none', pieceColor: p => framed(p) && (p.corners !== 'none' || p.middles !== 'none'), iconColor: p => framed(p) && (p.corners !== 'none' && p.cornerIcon !== 'none' || p.middles !== 'none' && p.middleIcon !== 'none'), matColor: p => framed(p) && p.mat > 0 };
export const useful = (id, p) => !WHEN[id] || WHEN[id](p);

/* finished frames: the first ones to pick from */
const S = (name, p) => ({ name, params: { ...defaults(), wear: 0, ...p } });
export const STYLES = {
  museum: S('Museum', { shape: 'scoop', surface: 'metal', color: 'gold', carving: 'leaves', corners: 'petals', lipColor: 'gold', wear: 1 }),
  gallery: S('Gallery', { shape: 'flat', width: 1, surface: 'smooth', color: 'charcoal', lip: 0 }),
  oak: S('Plain oak', { shape: 'flat', width: 2, surface: 'wood', color: 'oak', lip: 0 }),
  study: S('Study', { shape: 'wave', surface: 'wood', color: 'walnut', lipColor: 'gold' }),
  parlor: S('Parlor', { shape: 'round', surface: 'wood', color: 'cherry', carving: 'beads', carveColor: 'gold', lipColor: 'gold' }),
  poster: S('White card', { shape: 'flat', width: 1, surface: 'smooth', color: 'charcoal', lip: 0, mat: 2, matColor: 'white' }),
  cabin: S('Log cabin', { shape: 'logs', surface: 'bark', color: 'oak', lip: 0 }),
  barn: S('Barn', { shape: 'boards', surface: 'planks', color: 'driftwood', carving: 'studs', carveColor: 'iron', lip: 0, wear: 2 }),
  castle: S('Castle', { shape: 'box', surface: 'bricks', color: 'granite', corners: 'block', pieceColor: 'slate', cornerIcon: 'chess_rook', iconColor: 'gold', lipColor: 'slate' }),
  ruin: S('Ruin', { shape: 'slope', surface: 'stone', color: 'granite', lip: 0, wear: 2, weather: 'moss' }),
  temple: S('Temple', { shape: 'steps', surface: 'stone', color: 'sandstone', carving: 'key', carveColor: 'bronze', corners: 'block', pieceColor: 'sandstone', lipColor: 'gold' }),
  palace: S('Palace', { shape: 'wave', surface: 'marble', color: 'white', carving: 'rope', carveColor: 'gold', corners: 'shell', middles: 'shell', pieceColor: 'gold', lipColor: 'gold' }),
  royal: S('Royal', { shape: 'double', surface: 'smooth', color: 'crimson', carving: 'diamonds', carveColor: 'gold', corners: 'round', pieceColor: 'gold', cornerIcon: 'chess_queen', iconColor: 'crimson', lipColor: 'gold' }),
  amethyst: S('Amethyst', { shape: 'ridge', surface: 'crystal', color: 'amethyst', corners: 'diamond', pieceColor: 'silver', lipColor: 'silver' }),
  frost: S('Frost', { shape: 'ridge', surface: 'crystal', color: 'ice', corners: 'round', cornerIcon: 'snowflake', pieceColor: 'frost', iconColor: 'white', lipColor: 'frost', weather: 'snow' }),
  lava: S('Lava', { shape: 'flat', surface: 'glow', color: 'lava', corners: 'knob', pieceColor: 'obsidian', lipColor: 'obsidian' }),
  crypt: S('Crypt', { shape: 'slope', surface: 'stone', color: 'slate', carving: 'runes', carveColor: 'turquoise', corners: 'strap', pieceColor: 'iron', middles: 'round', middleIcon: 'skull', iconColor: 'bone', lipColor: 'iron' }),
  sweetheart: S('Sweetheart', { shape: 'double', surface: 'smooth', color: 'pink', carving: 'hearts', carveColor: 'crimson', corners: 'round', cornerIcon: 'heart', pieceColor: 'white', iconColor: 'crimson', lipColor: 'white' }),
  candy: S('Candy cane', { shape: 'round', surface: 'candy', color: 'red', lipColor: 'white' }),
  garden: S('Garden', { shape: 'round', surface: 'wood', color: 'birch', carving: 'vine', carveColor: 'forest', corners: 'petals', pieceColor: 'pink', lipColor: 'forest' }),
  ivy: S('Old wall', { shape: 'box', surface: 'bricks', color: 'rust', lip: 0, weather: 'ivy' }),
  ship: S('Ship', { shape: 'flat', surface: 'planks', color: 'walnut', carving: 'rope', carveColor: 'sand', corners: 'round', cornerIcon: 'anchor', pieceColor: 'navy', iconColor: 'white', lipColor: 'gold' }),
  dragon: S('Dragon', { shape: 'round', surface: 'scales', color: 'emerald', corners: 'knob', pieceColor: 'gold', lipColor: 'gold' }),
  copper: S('Copper', { shape: 'scoop', surface: 'hammered', color: 'copper', corners: 'strap', pieceColor: 'copper', lipColor: 'jade', wear: 2 }),
  stars: S('Night sky', { shape: 'flat', surface: 'smooth', color: 'navy', carving: 'stars', carveColor: 'yellow', lipColor: 'gold' }),
  saddle: S('Saddle', { shape: 'round', surface: 'leather', color: 'brown', carving: 'studs', carveColor: 'silver', corners: 'strap', pieceColor: 'silver', lipColor: 'tan' })
};
export const ready = id => Object.hasOwn(STYLES, id) ? clean(STYLES[id].params) : null;

/* Random: a kind of frame first, then parts and colors that belong to it, so that it never looks thrown together */
const by = k => Object.keys(COLORS).filter(c => COLORS[c].kind === k && c !== 'rubber' && c !== 'concrete' && c !== 'hivis'), WOOD = by('wood'), METAL = by('metal'), STONE = by('stone'), PAINT = by('paint'), GEM = by('gem'), HIDE = by('leather');
const KINDS = {
  classic: [6, r => ({ shape: r.pick(['scoop', 'wave', 'round', 'double', 'steps', 'ridge']), surface: r.pick(['wood', 'wood', 'metal', 'hammered']), carving: r.weighted([['leaves', 3], ['beads', 3], ['ovals', 2], ['rope', 2], ['key', 1], ['flowers', 1], ['waves', 1], ['ribs', 1], ['none', 2]]), corners: r.pick(['none', 'petals', 'round', 'shell', 'block', 'diamond']), middles: r.pick(['none', 'none', 'none', 'shell', 'petals', 'knob']) })],
  rustic: [4, r => ({ shape: r.pick(['boards', 'boards', 'logs', 'flat', 'slope']), surface: r.pick(['wood', 'planks', 'bark']), carving: r.weighted([['none', 4], ['studs', 3], ['ribs', 1], ['zigzag', 1], ['vine', 1]]), corners: r.pick(['none', 'none', 'strap', 'block', 'round']), middles: 'none', lip: r.pick([0, 0, 1]), weather: r.weighted([['none', 6], ['moss', 1.5], ['snow', 1], ['ivy', 1]]), wear: r.int(1, 3) })],
  modern: [3, r => ({ shape: r.pick(['flat', 'flat', 'round', 'slope', 'box']), surface: r.pick(['smooth', 'smooth', 'metal', 'marble']), carving: r.weighted([['none', 6], ['ribs', 1], ['zigzag', 1], ['diamonds', 1]]), corners: 'none', middles: 'none', width: r.int(1, 2), lip: r.int(0, 1), mat: r.pick([0, 0, 1, 2]), wear: 0 })],
  stone: [3, r => ({ shape: r.pick(['box', 'slope', 'steps', 'flat', 'round']), surface: r.pick(['stone', 'bricks', 'marble']), carving: r.weighted([['none', 4], ['runes', 2], ['key', 1.5], ['blocks', 1.5], ['waves', 1]]), corners: r.pick(['none', 'block', 'block', 'round', 'strap']), middles: r.pick(['none', 'none', 'round', 'block']), weather: r.weighted([['none', 5], ['moss', 2], ['ivy', 2], ['snow', 1]]), wear: r.int(0, 2) })],
  magic: [3, r => ({ shape: r.pick(['ridge', 'round', 'flat', 'scoop']), surface: r.pick(['crystal', 'crystal', 'glow', 'scales']), carving: r.weighted([['none', 6], ['runes', 2], ['diamonds', 1], ['stars', 1]]), corners: r.pick(['diamond', 'knob', 'round', 'petals']), middles: r.pick(['none', 'none', 'diamond', 'knob']) })],
  playful: [3, r => ({ shape: r.pick(['round', 'flat', 'double', 'wave']), surface: r.pick(['smooth', 'candy', 'smooth', 'leather']), carving: r.pick(['hearts', 'stars', 'flowers', 'beads', 'braid', 'zigzag', 'waves', 'none']), corners: r.pick(['round', 'knob', 'petals', 'diamond', 'none']), middles: 'none', weather: r.weighted([['none', 8], ['drips', 1]]) })]
};
const BASE = { wood: WOOD, planks: WOOD, bark: WOOD, metal: METAL, hammered: METAL, stone: STONE, marble: ['white', 'granite', 'obsidian', 'pink', 'forest', 'cream', 'slate'], bricks: [...STONE, 'rust', 'crimson', 'white', 'sand'], smooth: PAINT, crystal: GEM, glow: ['lava', 'orange', 'lime', 'sky', 'purple', 'turquoise'], candy: ['red', 'pink', 'green', 'sky', 'purple', 'orange', 'mint'], scales: [...GEM, 'jade', 'crimson', 'frost'], leather: HIDE };
export function random(r, held = {}) {
  const [, f] = KINDS[r.weighted(Object.entries(KINDS).map(([k, v]) => [k, v[0]]))], p = { ...defaults(), width: r.weighted([[1, 1], [2, 3], [3, 4], [4, 2], [5, 1]]), lip: r.weighted([[0, 2], [1, 6], [2, 2]]), wear: r.int(0, 1), mat: r.weighted([[0, 10], [1, 1], [2, 1]]), ...f(r), ...held };
  const trim = r.pick(['gold', 'gold', 'gold', 'silver', 'bronze', 'copper', 'steel', 'iron']), other = r.pick([...PAINT, ...GEM]), set = (k, v) => { if (!(k in held)) p[k] = v; };
  set('color', r.pick(BASE[p.surface] || PAINT)); set('carveColor', r.weighted([['same', 4], [trim, 4], [other, 2]])); if (p.carving === 'runes') set('carveColor', r.pick(['turquoise', 'amber', 'lava', 'lime', 'amethyst', 'ruby'])); set('lipColor', r.weighted([[trim, 6], ['white', 1], [other, 1]])); set('pieceColor', r.weighted([[trim, 6], [other, 2], [p.color, 1]])); set('iconColor', r.pick(['white', 'gold', 'crimson', 'cream', 'charcoal', other])); set('matColor', r.pick(['white', 'cream', 'charcoal', 'sand', other]));
  if (p.corners !== 'none' && p.corners !== 'petals' && p.corners !== 'shell' && p.corners !== 'strap' && p.corners !== 'knob') set('cornerIcon', r.chance(.5) ? r.pick(BADGES) : 'none'); if (['round', 'block', 'diamond'].includes(p.middles)) set('middleIcon', p.cornerIcon !== 'none' && r.chance(.5) ? p.cornerIcon : r.pick(BADGES)); if (p.iconColor === p.pieceColor) set('iconColor', p.pieceColor === 'white' ? 'crimson' : 'white');
  return clean(p);
}
export { OF };
