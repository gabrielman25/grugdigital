// New ground and new rocks from the asset studio's own terrain generator, which runs as it is, in its own worker. Every landscape after the first is made with these.
// Its address stays the same when the studio gets a new build. If it can't be had, or is slow, the kit's rocks are used and nobody notices.
import { rng } from './noise.js';
const GEN = '/asset-studio/gens/terrain.js';
// what may come out in each place: stone and its colors, ground colors, and moss or snow on it
const pick = { forest: { style: ['granite', 'earth', 'slate'], tone: ['grey', 'green', 'soil'], moss: [.3, .9], base: ['grass', '#4f7a35', '#5b7d33', '#466f38'], path: ['dirt', '#7d5f43', '#6f5238'] },
  valley: { style: ['granite', 'chalk', 'marble'], tone: ['grey', 'cream', 'pink'], moss: [0, .4], base: ['grass', '#6b7f3a', '#5f8a3a', '#7a8a3c'], path: ['dirt', '#8a6a48', '#a08058'] },
  cliffs: { style: ['chalk', 'sandstone', 'granite'], tone: ['cream', 'gold', 'grey'], moss: [0, .3], base: ['grass', '#5d8a3c', '#6f8f45'], path: ['sand', '#cbb083', '#d8c39a'] },
  peaks: { style: ['granite', 'slate', 'ice'], tone: ['grey', 'blue', 'ice'], moss: [0, 0], snow: [.3, .8], base: ['snow'], path: ['gravel', '#8a857c', '#77736c'] },
  autumn: { style: ['slate', 'earth', 'granite'], tone: ['blue', 'soil', 'charcoal'], moss: [.1, .6], base: ['grass', '#a8662f', '#b8742f', '#8f7a35'], path: ['dirt', '#7d5f43', '#6a4c34'] },
  mesas: { style: ['desert', 'sandstone'], tone: ['rust', 'gold', 'pink'], moss: [0, 0], base: ['sand', '#c98f5c', '#cbb083', '#b8744a'], path: ['sand', '#d8a878', '#a9623c'] },
  lava: { style: ['volcanic', 'lava', 'basalt'], tone: ['black', 'charcoal'], moss: [0, 0], base: ['gravel', '#55524f', '#4a4240'], path: ['dirt', '#38322f', '#4a3a34'] },
  moonwood: { style: ['slate', 'granite', 'basalt'], tone: ['blue', 'grey', 'violet'], moss: [.3, .9], base: ['grass', '#3f8275', '#4f7a35', '#4a6f58'], path: ['dirt', '#5a4a42', '#6a5648'] },
  crystals: { style: ['slate', 'basalt'], tone: ['violet', 'teal', 'candy'], moss: [0, .3], base: ['grass', '#75609a', '#3f8275', '#cf8fa6'], path: ['sand', '#a78bc0', '#8f7aa8'] } };
// the kit's name for a rock -> the generator's kind of it, and how big
const AS = { rocks: ['boulders', 2.6, 1], stone: ['boulders', 1.6, .9], crag: ['outcrop', 4, 2.4], stones: ['spires', 4, 3], cliff: ['cliff', 6, 4.6], arch: ['arch', 7, 5.3], spires: ['spires', 4.4, 5.4], gems: ['crystals', 4, 3.4], gems2: ['crystals', 3, 2.4] };
const HAS = { forest: ['rocks', 'crag'], valley: ['rocks', 'crag', 'stone'], cliffs: ['rocks', 'crag', 'arch'], peaks: ['rocks', 'crag', 'cliff'], autumn: ['rocks', 'crag'], mesas: ['spires', 'rocks', 'crag', 'arch'], lava: ['spires', 'rocks', 'crag'], moonwood: ['rocks', 'crag', 'stones'], crystals: ['gems', 'rocks', 'gems2'] };
let W = null, n = 0; const wait = new Map();
function ask(op, q) { if (!W) { W = new Worker(GEN); W.onmessage = e => { const { id, r, err } = e.data, f = wait.get(id); if (!f || !('r' in e.data) && !err) return; wait.delete(id); err ? f.no(new Error(err)) : f.ok(r); }; W.onerror = e => { e.preventDefault?.(); for (const f of wait.values()) f.no(new Error('generator')); wait.clear(); W = null; }; } return new Promise((ok, no) => { wait.set(++n, { ok, no }); W.postMessage({ id: n, op, q, size: 1 }); }); }
export const stop = () => { if (W) W.terminate(); W = null; for (const f of wait.values()) f.no(new Error('stopped')); wait.clear(); };
/* everything for one landscape, one after the other: about ten seconds of quiet work. Rejects when it can't be done */
export async function fresh(world, seed) {
  const C = pick[world], r = rng('own' + world + seed), one = L => r.pick(L), rocks = {}, tiles = {}, style = one(C.style), tone = one(C.tone);
  for (const [k, L] of [['base', C.base], ['path', C.path]]) if (L.length > 1) {   // snow stays the kit's: smoother
    const t = await ask('tile', { kind: L[0], color: one(L.slice(1)), seed: r.int(1, 9999), tile: 10.24, S: 256 }); tiles[k] = { px: t.px, S: t.S }; }
  for (const k of HAS[world]) {
    const [prop, wide, high] = AS[k], id = r.int(1, 1e6), gem = prop === 'crystals', locks = { width: +(wide * r.range(.85, 1.15)).toFixed(1), height: +(high * r.range(.85, 1.15)).toFixed(1), style, ground: C.base[0], cover: C.snow ? 'snow' : 'none', moss: +r.range(...C.moss).toFixed(2), snow: C.snow ? +r.range(...C.snow).toFixed(2) : 0, ...(gem ? { tone: one(['violet', 'teal', 'candy', 'ice']), rockTone: tone } : { tone }) };
    const params = await ask('roll', { prop, seed: id, locks }), g = await ask('make', { prop, seed: id, params, quick: true, whole: true }); rocks[k] = { prims: g.prims.map(p => ({ pos: p.pos, nrm: p.nrm, uv: p.uv, idx: p.idx })), px: g.px, S: g.S };
  }
  return { rocks, tiles };
}
