// What the page needs to know about the settings: which tab each is on, which do nothing right now, and which side of the box shows a choice best. The shulker box chat's own rules.
import { SPEC } from '../gen/spec.js'; import { BUILT } from '../gen/parts.js'; import { FILLS } from '../gen/inside.js';
const of = (...groups) => SPEC.filter(c => groups.includes(c.group)).map(c => c.id);
/* Dyes is a page of its own in maker.js, with dyeOn on it */
export const TABS = { Box: of('Box'), Frame: of('Frame', 'Metal'), Parts: of('Built', 'Lock'), Marks: [...of('Mark').filter(id => id !== 'drawing'), ...of('Age')], Inside: of('Inside'), Dyes: ['dyeOn'] };
const HELD = ['iron', 'girdle', 'straps', 'web', 'rope', 'chain', 'vine'], DRESSED = ['cushion', 'record', 'icing', 'crust', 'bloom'], LIT = { built: ['hatchdoor', 'window', 'screen', 'radio', 'oven', 'furnace', 'portholes', 'rails', 'tank'], latch: ['keypad', 'glow', 'button'], crown: ['lens', 'stove', 'jewel', 'grate'] }, PAINTED = ['drawers', 'chest4', 'apothecary', 'doors', 'hatchdoor', 'window', 'oven', 'furnace', 'louvres', 'hive'];
const NEEDS = {
  color2: p => p.pattern !== 'none', frameColor: p => p.frame !== 'none' || p.brace !== 'none', halves: p => p.frame !== 'none' || p.caps !== 'none', braceTop: p => p.brace !== 'none',
  bandColor: p => !['none', 'vine'].includes(p.bands) || DRESSED.includes(p.crown) || p.built === 'radio', bandAt: p => HELD.includes(p.bands), builtOn: p => p.built !== 'none' && !BUILT[p.built].all, builtColor: p => PAINTED.includes(p.built), glow: p => Object.entries(LIT).some(([k, L]) => L.includes(p[k])),
  lock: p => ['padlock', 'chained', 'heart', 'plate'].includes(p.latch), text: p => p.mark === 'text', markSize: p => !['none', 'text'].includes(p.mark), markColor: p => p.mark !== 'none', markOn: p => p.mark !== 'none', markLow: p => p.mark === 'text', stripeColor: p => p.stripe !== 'none', coverColor: p => !['none', 'web'].includes(p.cover), fillColor: p => p.fill !== 'empty', few: p => !!FILLS[p.fill].few
};
export const useful = (id, p) => NEEDS[id]?.(p) ?? true;
/* which face to show in the little picture of a choice. Settings that aren't here show the whole box */
export const FACE = { wall: 'north', pattern: 'north', frame: 'north', halves: 'north', brace: 'north', bands: 'north', bandAt: 'north', caps: 'north', stripe: 'north', built: 'south', latch: 'south', handles: 'west', crown: 'top', label: 'south', fill: 'deck' };
/* drawers or a screen need the place where a lock would sit: the one picked last wins */
export const tidy = (id, p) => id === 'built' && BUILT[p.built].busy && p.latch !== 'none' ? { ...p, latch: 'none' } : id === 'latch' && p.latch !== 'none' && BUILT[p.built].busy ? { ...p, built: 'none' } : p;
