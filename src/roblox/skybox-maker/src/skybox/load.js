// Opens the packed terrain pieces and trees
import { open } from '../demo/app/load.js';
import { geo, tex } from '../demo/world.js';
export async function openSet(file) { return (await open(file, false, () => { })).lib; }
export async function openTrees(file) { const f = { head: { pieces: {}, ground: [] }, data: file.data }; for (const [k, q] of Object.entries(file.head.trees)) f.head.pieces[k] = { parts: [{ name: 'tree', n: q.n, lo: q.lo, d: q.d, p: q.p, nn: q.nn, u: q.u, i: q.i, w: q.w }], map: q.map }; const { lib } = await open(f, false, () => { }), out = {}; for (const k in lib) { const g = lib[k].parts[0].geo; out[k] = { geo: g, map: lib[k].map, H: file.head.trees[k].H }; } return out; }
