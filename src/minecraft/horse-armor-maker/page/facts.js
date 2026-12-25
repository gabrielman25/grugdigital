// What the catalog's filters and its search know about a horse armor, read out of its code: so a new one that nobody has seen can be found just like the finished ones.
import A from '../gen/horse-armor.js';
export const O = A.options(), by = l => Object.fromEntries(l.map(x => [x.id, x])), DESIGN = by(O.designs), COLOR = by(O.colors), PATTERN = by(O.patterns), EMBLEM = by(O.emblems);
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');
export const TYPES = O.families.map(f => [f.id, f.name]), PATTERNS = O.patterns.map(p => [p.id, p.name]);
/* the design's tag, and other words people look for it with */
const ALSO = { scale: ['snake'], samurai: ['samurai'], tech: ['robot'], bone: ['skeleton'], nomad: ['desert'], winged: ['wings'], crystal: ['gems'], raider: ['viking', 'fur'], forest: ['leaves'], legion: ['roman'], beetle: ['bug'], tide: ['ocean'], magma: ['lava'], stargazer: ['stars'], harness: ['ropes'], engineer: ['steampunk'], timber: ['wood'], wrapped: ['mummy'], hex: ['honeycomb'], garland: ['flowers'], jester: ['clown'], barding: ['medieval'], tournament: ['medieval'], plate: ['medieval'], chain: ['medieval'] };
/* the color filter's names for the two colors of each */
const NAMES = { iron: 'gray red', steel: 'gray yellow', gold: 'yellow red', copper: 'orange teal', obsidian: 'black purple', jade: 'green white', crimson: 'red yellow', frost: 'blue white', bone: 'white brown', leaf: 'green brown', midnight: 'blue yellow', ivory: 'white yellow', rose: 'pink red', ember: 'black orange', teal: 'teal pink', royal: 'purple yellow', forest: 'green yellow', sand: 'brown teal', sky: 'blue yellow', coal: 'black green' };
export function horseFacts(code) {
  const a = A.resolve(code), d = DESIGN[a.design];
  return { g: d.family, tags: [...new Set([a.pattern, slug(d.name), ...(ALSO[a.design] || []), a.emblem && slug(EMBLEM[a.emblem].name), A.wolf(code) && 'matching-wolf-armor'].filter(Boolean))], colors: NAMES[a.color].split(' '), hex: COLOR[a.color].swatch[0].toLowerCase() };
}
export const SUGGEST = ['dragon', 'samurai', 'robot', 'wings', 'viking', 'crystal', 'flowers', 'matching-wolf-armor'];
