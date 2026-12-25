// What the catalog's filters and its search know about a totem, read out of its settings: so a new one that nobody has seen can be found just like the finished ones.
import { ORDER } from '../gen/index.js'; import { LABEL, TAGS, COLORS, colorsOf } from '../catalog/names.js'; import { HOLD_SHORT } from './words.js';
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''), SKIP = ['As it is'];
export const TYPES = ['plain', ...ORDER].map(s => [s, LABEL[s]]), THEMES = [...new Set(Object.values(TAGS).flat())].filter(t => !SKIP.includes(t)).sort().map(t => [slug(t), t]);
/* other words people look for it with */
const ALSO = { idol: ['aztec'], guardian: ['wings'], bobble: ['bobblehead'], pharaoh: ['egypt', 'mummy'], globe: ['snow-globe'], snow: ['snowman'], bloom: ['flower'], cookie: ['christmas'], pole: ['totem-pole'], astro: ['astronaut'], statue: ['statue'], nest: ['nesting-dolls'], chess: ['chess'] };
const FROM = ['made', 'metal', 'wings', 'low', 'mid', 'piece', 'holds', 'tree', 'cake', 'stone'], WORDS = { shirt: '', dark: 'wood', rose: 'rose-gold', stone: 'stone', feather: 'angel', gifts: 'presents', pine: 'christmas' };
export const tagsOf = P => [...new Set([...TAGS[P.style].filter(t => !SKIP.includes(t)).map(slug), ...(ALSO[P.style] || []), ...FROM.map(k => P.set[k]).filter(v => typeof v === 'string').map(v => WORDS[v] ?? slug(v)), P.hold !== 'hand' && slug(HOLD_SHORT[P.hold])].filter(Boolean))];
/* px: its picture, for the colors. Those of a character that isn't the visitor's say little, but the idol's gold is gold on everybody */
export const totemFacts = (P, px) => { const c = colorsOf(px); if (!c.length) c.push('Gray'); return { g: P.style, tags: tagsOf(P), colors: c.map(k => k.toLowerCase()), hex: COLORS[c[0]] }; };
export const SUGGEST = ['christmas', 'dragon', 'angel', 'chess', 'snow-globe', 'gold', 'diamond', 'on-shoulder', 'cradled'];
