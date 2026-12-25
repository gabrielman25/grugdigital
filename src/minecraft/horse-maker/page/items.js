// What a horse in My pack is made of, and how it is kept: small and plain. The workers, the editor, the catalog and the checks all use it.
/* item: { t: 'horse', name, params: { code, size: 8 | 16, foals, donkeys } }, kept as horses/horse_1 to horses/horse_7. The game has seven coats: one horse goes on all of them, more share them out in order.
   size, foals and donkeys hold for the whole pack, so every horse in it says the same.
   code: a whole horse in one line, the same line makes the same horse again: color.pattern.mane.tail.hair.face.legs.hooves.eyes.saddle.seed, and behind it what somebody chose on top:
   .x5 another layout of the same pattern, .b .p .d .m .t and six digits: the paint of body, pattern, detail, mane and tips */
import HC from '../gen/src/horse-coats.js'; import CAT from '../gen/src/horse-catalog.js'; import FINISHED from './finished.js';
export const MOST = 7, KEYS = Array.from({ length: MOST }, (_, i) => 'horse_' + (i + 1)), N = CAT.names, COATS = ['white', 'creamy', 'chestnut', 'brown', 'black', 'gray', 'dark brown'];
const O = HC.options, has = (o, k) => Object.prototype.hasOwnProperty.call(o, k), HEX = /^[0-9a-f]{6}$/, PAINT = { b: 'body', p: 'two', d: 'accent', m: 'mane', t: 'tips' }, LIST = [['pattern', O.pattern], ['mane', O.mane], ['tail', O.tail], ['look', O.look], ['face', O.face], ['legs', O.legs]];
/* the generator's horse, { seed, want, own }, as a code. settle() holds on to everything it has, so what somebody changes later leaves the rest alone. Every horse here is settled, the catalog's too: so the one on the card is the one that opens */
export function write(h) {
  const { seed, want: s, own: o = {} } = CAT.settle(h), w = { ...s, ...Object.fromEntries(['look', 'feather'].filter(k => h.want[k] != null).map(k => [k, h.want[k]])) }, c = o.colors || {};
  return [w.magic || w.coat || 'wild', ...LIST.map(([k]) => w[k]), w.feather ? 'feathered' : 'smooth', o.eye.slice(1), o.tack, String(seed).replace(/\./g, '_'), ...(o.mix ? ['x' + o.mix] : []), ...Object.entries(PAINT).filter(([, k]) => c[k]).map(([l, k]) => l + c[k].slice(1))].join('.').toLowerCase();
}
/* a code as the generator's horse, or null when it isn't one */
export function open(code) {
  if (typeof code !== 'string' || code.length > 180) return null; const [color, ...r] = code.trim().toLowerCase().split('.'), want = {}, own = {};
  if (has(N.magic, color)) want.magic = color; else if (has(N.coat, color)) want.coat = color; else if (color === 'wild') want.family = 'wild'; else return null;
  for (const [k, l] of LIST) { const v = r.shift(); if (!l.includes(v)) return null; want[k] = v; } const hoof = r.shift(), eye = r.shift(), tack = r.shift(), seed = r.shift();
  if (!['smooth', 'feathered'].includes(hoof) || !HEX.test(eye) || !has(HC.tack, tack || '') || !/^[a-z0-9_]{1,24}$/.test(seed)) return null; if (color === 'wild' && !has(HC.wild, want.pattern)) return null;
  want.feather = hoof === 'feathered'; own.eye = '#' + eye; own.tack = tack;
  for (const x of r) { const v = x.slice(1); if (x[0] === 'x' && /^([1-9]|1[01])$/.test(v)) own.mix = +v; else if (has(PAINT, x[0]) && HEX.test(v)) (own.colors ||= {})[PAINT[x[0]]] = '#' + v; else return null; }
  return { seed: seed.replace(/_/g, '.'), want, own };
}
export const read = v => { const h = open(String(v ?? '')); return h && write(h); };
const made = new Map(), kept = (code, go) => { if (!made.has(code)) { if (made.size > 300) made.clear(); made.set(code, {}); } return go(made.get(code)); };
/* the design the generator paints. Two choices it only takes on some coats are put in here: the hair of a paint or splash coat, and the feathered hooves of a wild one */
export function design(h) { const s = CAT.spec(h), w = h.want; if (w.look) s.hair.look = w.look; if (w.feather && !s.feather) s.feather = s.hair.a; return s; }
export const spec = code => kept(code, m => m.spec ||= design(open(code)));
/* the finished ones, by their id and by their code */
const READY = new Map(FINISHED.map(x => [x[0], x[1]])), CALLED = new Map(FINISHED.map(x => [x[1], x[2]])); export const ready = id => READY.get(id) || null, finished = FINISHED.map(([id, code, name]) => ({ id, code, name }));
export const title = code => CALLED.get(code) || kept(code, m => m.name ||= CAT.name(open(code)));
/* A pack is kept in the browser, where anything can change it: only what the maker knows comes through. null when it isn't a horse */
export function clean(it) { const p = it && it.t === 'horse' && it.params, code = p && typeof p === 'object' && read(p.code); return code ? { t: 'horse', name: typeof it.name === 'string' ? it.name.slice(0, 40) : '', params: { code, size: p.size === 8 ? 8 : 16, foals: p.foals !== false, donkeys: p.donkeys !== false } } : null; }
export const sig = it => { const c = clean(it); return c && [c.params.code, c.params.size, +c.params.foals, +c.params.donkeys].join(' '); }, nameOf = it => it.name || title(it.params.code);
/* which of the game's horses horse number i of n shows on. static/pack-shack/data.js says the same in My pack (HORSE_SLOT) */
export const shows = (i, n) => { if (n < 2) return 'every horse'; const l = COATS.filter((_, c) => c % n === i); return l.length > 1 ? l.slice(0, -1).join(', ') + ' and ' + l.at(-1) + ' horses' : l[0] + ' horses'; };
