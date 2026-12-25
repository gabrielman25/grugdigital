// The compasses and clocks on Pack Shack's pictures, by the compass maker's own code: node compasses.mjs <work folder> [designs]. Read README.md first.
import fs from 'node:fs'; import path from 'node:path'; import { registerHooks } from 'node:module';
registerHooks({ resolve: (s, c, next) => s === 'fflate' ? { shortCircuit: true, url: 'data:text/javascript,import z from "node:zlib"; export const unzlibSync = b => new Uint8Array(z.inflateSync(b)), zlibSync = (b, o) => new Uint8Array(z.deflateSync(b, o))' } : next(s, c) });
const { thing } = await import('../catalog/clock-pose.js'), { X, draw } = await import('../compass-maker/gen/view.js'), { ready, toMake } = await import('../compass-maker/page/items.js'), out = path.join(process.argv[2], 'sprites'); fs.mkdirSync(out, { recursive: true });
// design, how far it is turned
for (const [id, yaw] of process.argv[3] ? process.argv.slice(3).map(k => [k, -18]) : [['trail-phone', 22], ['goldfish-bowl', 16], ['cuckoo-clock', -8], ['little-world', -20]]) {
  const w = 900, h = 1000, it = ready(id); it.params.density = 16; const t = thing(toMake(it)), mid = t.lo.map((v, k) => (v + t.hi[k]) / 2), high = Math.max(t.hi[1] - t.lo[1], (t.hi[0] - t.lo[0]) * h / w);
  fs.writeFileSync(path.join(out, `clock-${id}.${w}x${h}.rgba`), Buffer.from(draw(w, h, [{ quads: t.quads, m: X.chain(X.rot(t.stands ? 8 : 18, 0, 0), X.rot(0, yaw, 0), X.move(...mid.map(v => -v))) }], { view: X.id(), ortho: high * 1.25 }, { ss: 2, light: 'front' }).buffer));
}
