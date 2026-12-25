// What a pet in My pack is made of, and how it is kept. Small and plain: the worker, the editor and the checks all use it.
/* item: { t, name, params }, kept under the thing it changes:
     wolf, wolf_ashen, ...   t 'wolf'        params { code, size }       'wolf' is every wolf without a pet of its own
     collar                  t 'wear'        params { wear: ['hat', ...], size }   not there: the plain collar
     cats                    t 'cat'         params { coats: { tabby: code, ... }, collar, size }
     cries, cries_cat        t 'cries'       params { voice }
     wolf_armor              t 'wolf-armor'  params { code, size }       (in the pack as wolf-armor/wolf_armor) */
import W from './art.js'; import '../art/sound.js'; import '../art/pack.js';
const IN = W.inside; export const COATS = IN.pack.COATS, CATS = W.cats(), WEAR = W.accessories().flatMap(g => g.items);
export const keyOf = coat => coat === 'main' ? 'wolf' : 'wolf_' + coat, coatOf = key => key === 'wolf' ? COATS[0] : COATS.find(c => 'wolf_' + c[0] === key);
const cap = s => s[0].toUpperCase() + s.slice(1), low = s => s.toLowerCase(), size = v => v === 8 ? 8 : 16, seed = v => Number.isInteger(v) && v >= 1 && v <= 999999999 ? v : 1, word = v => typeof v === 'string' ? v.slice(0, 40) : '';
const named = (list, id) => list.find(x => x.id === id).name, resolve = (f, code) => { if (typeof code !== 'string' || code.length > 120) throw new Error('no code'); return f({ code }).code; };
/* 'Zombie golden tiger'. An element covers the color, so it takes its place: 'Magma fox' */
export function petName(code) { const p = W.resolve({ code }), a = W.animals().find(x => x.id === p.animal), c = low(p.element ? named(W.elements, p.element) : named(a.colors, p.color)), n = low(a.name); return cap(`${p.state === 'living' ? '' : p.state + ' '}${n.startsWith(c) ? '' : c + ' '}${n}`); }
export function armorName(code) { const a = W.resolveArmor(code), L = W.armors(); return `${named(L.colors, a.color)} ${low(named(L.designs, a.design))} armor`; }
export const wearName = wear => { const n = wear.map(w => low(named(WEAR, w))); return n.length ? cap(n.length > 1 ? n.slice(0, -1).join(', ') + ' and ' + n.at(-1) : n[0]) : 'No collar'; };
/* A pack is kept in the browser, where anything can change it: only what the maker knows comes through. null when it isn't one */
export function clean(it) {
  const p = it && it.params; if (!p || typeof p !== 'object') return null; const name = word(it.name);
  try {
    if (it.t === 'wolf') return { t: 'wolf', name, params: { code: resolve(W.resolve, p.code), size: size(p.size) } };
    if (it.t === 'wolf-armor') return { t: 'wolf-armor', name, params: { code: resolve(W.resolveArmor, p.code), size: size(p.size) } };
    if (it.t === 'cries') return { t: 'cries', name, params: { voice: seed(p.voice) } };
    if (it.t === 'wear') return { t: 'wear', name, params: { wear: Object.values(IN.dye.worn((Array.isArray(p.wear) ? p.wear : []).filter(w => IN.dye.WEAR.includes(w)))), size: size(p.size) } };
    if (it.t === 'cat') return { t: 'cat', name, params: { coats: Object.fromEntries(CATS.coats.map(c => { let k = c.code; try { k = resolve(W.resolveCat, p.coats[c.id]); } catch { } return [c.id, k]; })), collar: CATS.collars.some(c => c.id === p.collar) ? p.collar : 'collar', size: size(p.size) } };
  } catch { } return null;
}
