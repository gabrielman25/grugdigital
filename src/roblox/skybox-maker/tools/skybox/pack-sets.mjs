// node tools/skybox/pack-sets.mjs <folder of *-ps.json> <out folder>   Takes the PlayStation 1 pieces the skyboxes use out of the packed demo levels, byte for byte
import fs from 'node:fs'; const [DIR, OUT] = process.argv.slice(2);
const KEEP = /^(wall[A-F]|cornerA|cornerB|table[AB]|stepsA|rock[AB]|stone[A-C]|archA|spire[AB]|iceArch|ice[AB]|lava[A-C]|gem[A-C]|oreAmethyst|oreAqua|oreRuby|oreEmerald|oreTopaz|oreTourmaline)$/;
fs.mkdirSync(OUT, { recursive: true });
for (const n of ['valley', 'canyon', 'frost', 'shore', 'ember', 'dusk']) {
  const f = JSON.parse(fs.readFileSync(`${DIR}/${n}-ps.json`)), D = Buffer.from(f.data, 'base64'), out = []; let at = 0; const put = ([o, l]) => { while (at % 4) { out.push(Buffer.alloc(1)); at++; } const p = [at, l]; out.push(D.subarray(o, o + l)); at += l; return p; }, pic = q => Array.isArray(q) ? put(q) : { ...q, at: put(q.at) };
  const pieces = {}; for (const [k, q] of Object.entries(f.head.pieces)) { if (!KEEP.test(k)) continue; const parts = q.parts.filter(p => p.name !== 'ground').map(p => ({ ...p, p: put(p.p), nn: put(p.nn), u: put(p.u), ...(p.i ? { i: put(p.i) } : {}) })), o = { parts }; if (q.map) o.map = pic(q.map); if (q.gls) o.gls = pic(q.gls); if (q.lamp) o.lamp = q.lamp; pieces[k] = o; }
  const ground = f.head.ground.map(g => ({ map: pic(g.map) })), s = JSON.stringify({ head: { pieces, ground }, data: Buffer.concat(out).toString('base64') }); fs.writeFileSync(`${OUT}/${n}.json`, s); console.log(n, Object.keys(pieces).length, (s.length / 1e6).toFixed(2) + ' MB', Object.keys(pieces).join(' '));
}
