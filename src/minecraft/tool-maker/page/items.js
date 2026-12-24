// What a tool in My pack is made of, and how it is kept. Small and plain: the worker, the editor and the checks all use it.
/* item: { t: kind, name: its design's name, seed, made, style, params, effect: { type, strength, time, color }, look }
   The key it is kept under is the game item it replaces, like diamond_sword */
import { SPEC, STYLES, EFFECTS, defaults } from '../gen/index.js';
// the game item a kind takes the place of. 1.20.1 has no mace, so a mace replaces a sword
export const itemOf = id => ['sword', 'pickaxe', 'axe', 'shovel', 'hoe'].includes(id) ? id : 'sword';
export const TIERS = [['diamond', 'Diamond'], ['netherite', 'Netherite'], ['iron', 'Iron'], ['golden', 'Golden'], ['stone', 'Stone'], ['wooden', 'Wooden']];
export const LOOK = { particles: true, density: 8, shade: 1, glow: 1, tint: null, breathe: 1, pace: 8 };
const HEX = /^#[0-9a-f]{6}$/i, between = (v, a, b, def) => typeof v === 'number' && Number.isFinite(v) ? Math.min(b, Math.max(a, v)) : def, word = (v, def) => typeof v === 'string' && v ? v.slice(0, 40) : def;
function setting(c, v) {
  if (c.kind === 'number') return between(v, c.min, c.max, c.def); if (c.kind === 'flag') return typeof v === 'boolean' ? v : c.def;
  if (c.kind === 'letters') return typeof v === 'string' ? [...new Set(v)].filter(l => c.list.includes(l)).slice(0, c.most).join('') : c.def;
  return c.list.includes(v) ? v : c.def;
}
/* A pack is kept in the browser, where anything can change it: only settings the maker knows come through. null when it isn't a tool */
export function clean(it) {
  if (!it || !SPEC[it.t]) return null; const p = it.params || {}, e = it.effect || {}, l = it.look || {}, d = defaults(it.t);
  return { t: it.t, name: word(it.name, ''), seed: word(it.seed, 'A1'), made: word(it.made, 'A1'), style: STYLES[it.t][it.style] ? it.style : undefined, params: { ...d, ...Object.fromEntries(SPEC[it.t].map(c => [c.id, setting(c, p[c.id])])) },
    effect: { type: EFFECTS.includes(e.type) ? e.type : 'none', strength: between(e.strength, .4, 2, 1), time: Math.round(between(e.time, 1, 5, 2)), color: HEX.test(e.color || '') ? e.color : null },
    look: { particles: l.particles !== false, density: l.density === 16 ? 16 : 8, shade: between(l.shade, 0, 2, 1), glow: between(l.glow, 0, 2, 1), tint: HEX.test(l.tint || '') ? l.tint : null, breathe: between(l.breathe, 0, 2, 1), pace: Math.round(between(l.pace, 2, 13, 8)) } };
}
