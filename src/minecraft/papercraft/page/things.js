// What a hand can hold: things from the visitor's own Pack Shack pack, and everything that the two makers can make. The makers load when somebody looks for the first time.
import { load } from 'makers';
const PACK = 'grug.packshack.v1';
let M = null, wait = null; export const makers = () => wait ||= load().then(m => M = m, e => { wait = null; throw e; });
export const KINDS = [['sword', 'Swords'], ['axe', 'Axes'], ['pickaxe', 'Pickaxes'], ['shovel', 'Shovels'], ['hoe', 'Hoes'], ['mace', 'Maces'], ['shield', 'Shields']];
const flats = new Map(), copy = o => JSON.stringify(o);
const thing = (key, name, item) => ({ key, name, shield: item.t === 'shield', get flat() { let f = flats.get(key); if (!f) { f = M.flat(item); f.key = key; flats.set(key, f); } return f; } });
// only what the makers know comes through: anything can change what a browser keeps
export function waiting() { let o = null; try { o = JSON.parse(localStorage.getItem(PACK))?.items; } catch { } return o && typeof o === 'object' ? Object.entries(o).filter(([k]) => /^(tools\/[a-z]+_[a-z]+|shields\/shield)$/.test(k)) : []; }
export function own() { const out = []; for (const [, v] of waiting()) { let it = null; try { it = M.clean(v); if (it) { const t = thing('own ' + copy(it), it.name || (it.t === 'shield' ? 'My shield' : 'My ' + it.t), it); t.flat; out.push(t); } } catch { } } return out; }
export const designs = kind => Object.entries(M.DESIGNS[kind]).map(([id, name]) => thing(kind + ' ' + id, name, M.ready(kind, id)));
export function random(kind) { for (let i = 0; ; i++) { const seed = Math.floor(Math.random() * 1e9).toString(36), t = thing(kind + ' ? ' + seed, 'Random', M.chance(kind, seed)); try { t.flat; return t; } catch (e) { if (i > 5) throw e; } } }
// a thing as a picture
export function picture(t, make, size = 160) { const f = t.flat, s = make(f.w, f.h), g = s.getContext('2d'), I = g.createImageData(f.w, f.h), c = make(size, size), x = c.getContext('2d'), k = Math.min(size * .94 / f.w, size * .94 / f.h); I.data.set(f.px); g.putImageData(I, 0, 0); x.imageSmoothingEnabled = k < 1; x.imageSmoothingQuality = 'high'; x.drawImage(s, (size - f.w * k) / 2, (size - f.h * k) / 2, f.w * k, f.h * k); return c; }
