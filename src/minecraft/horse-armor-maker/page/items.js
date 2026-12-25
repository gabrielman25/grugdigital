// What a horse armor in My pack is made of, and how it is kept: small and plain. The workers, the editor, the catalog and the checks all use it.
/* item: { t: 'horse-armor', name, params: { code, size: 8 | 16 } }, kept by the armor it takes the place of: horse-armor/leather, iron, gold, diamond. A pack holds one of each */
import A from '../gen/horse-armor.js'; import FINISHED from '../gen/catalog/finished.js'; import { title } from './names.js';
export const SLOTS = ['leather', 'iron', 'gold', 'diamond'], NAME = { leather: 'Leather', iron: 'Iron', gold: 'Gold', diamond: 'Diamond' }, WOLF = 'wolf-armor/wolf_armor';
/* a code as the generator writes it, or null */
export const read = v => { try { const s = String(v ?? '').trim().toLowerCase(); return s.length < 80 && s.includes('.') ? A.resolve(s).code : null; } catch { return null; } };
/* A pack is kept in the browser, where anything can change it: only what the maker knows comes through. null when it isn't a horse armor */
export function clean(it) { const p = it && it.t === 'horse-armor' && it.params, code = p && typeof p === 'object' && typeof p.code === 'string' && read(p.code); return code ? { t: 'horse-armor', name: typeof it.name === 'string' ? it.name.slice(0, 40) : '', params: { code, size: p.size === 8 ? 8 : 16 } } : null; }
export const sig = it => { const c = clean(it); return c && c.params.code + ' ' + c.params.size; }, nameOf = it => it.name || title(it.params.code);
/* a finished design by its id */
const READY = new Map(FINISHED.map(x => [x.id, x.code])); export const ready = id => READY.get(id) || null, finished = FINISHED.map(x => ({ id: x.id, code: x.code, name: title(x.code) }));
