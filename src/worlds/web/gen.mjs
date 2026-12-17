// Reads one JSON request on stdin, writes the layout as JSON. The builder calls it; it needs nothing installed.
import { world } from './worldgen.js';
let s = ''; for await (const c of process.stdin) s += c; const q = JSON.parse(s), { cells, ...P } = world(q.seed, q.want, q.min, q.max, q.themes, q.opt || {});
P.cells = cells.map(c => [c.x, c.z, c.k, c.e ? c.e.join('') : 0, c.q.i]);   // for the preview's players
console.log(JSON.stringify(P));
