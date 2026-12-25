// What the catalog's filters and its search know about a wand, read out of its settings: so a new one that nobody has seen can be found just like the finished ones.
import { FAMILIES } from '../gen/index.js'; import { HEADS_OF } from './said.js'; import { fireRamp } from '../gen/fires.js';
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');
export const TYPES = Object.entries(FAMILIES), HANDLES = [['gnarled', 'Gnarled wood'], ['straight', 'Straight wood'], ['twisted', 'Twisted wood'], ['turned', 'Turned wood'], ['wound', 'Wound with metal'], ['vine', 'Vines'], ['rod', 'Metal'], ['scaled', 'Dragon hide'], ['bone', 'Bone'], ['cracked', 'Glowing rock']];
/* the color filter goes by the fire: that is what people see first */
const FIRE = { fire: 'orange', soul: 'teal', green: 'green', violet: 'purple', rose: 'pink', sun: 'yellow', blood: 'red', frost: 'white', sea: 'blue' }, HANG = { strip: null, knot: null, none: null, chain: 'chain', leaves: 'leaves' };
export const wandFacts = p => ({ g: HEADS_OF[p.head].family, tags: [p.shaft, slug(HEADS_OF[p.head].name), HANG[p.fabric] === undefined ? p.fabric : HANG[p.fabric]].filter(Boolean), colors: [FIRE[p.fire] || 'orange'], hex: '#' + fireRamp(p.fire).five[1].map(v => Math.round(v).toString(16).padStart(2, '0')).join('') });
export const SUGGEST = ['dragon-breath', 'burning-skull', 'phoenix', 'lantern', 'fire-crystal', 'candle-staff', 'pumpkin-lamp', 'sun-scepter'];
