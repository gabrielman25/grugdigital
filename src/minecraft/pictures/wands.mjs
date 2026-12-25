// The fire wands on Pack Shack's pictures, by the wand maker's own code: node wands.mjs <work folder> [designs]. Read README.md first.
import fs from 'node:fs'; import path from 'node:path'; import { registerHooks } from 'node:module';
registerHooks({ resolve: (s, c, next) => s === 'fflate' ? { shortCircuit: true, url: 'data:text/javascript,import z from "node:zlib"; export const unzlibSync = b => new Uint8Array(z.inflateSync(b)), zlibSync = (b, o) => new Uint8Array(z.deflateSync(b, o))' } : next(s, c) });
const { wand } = await import('../catalog/wand-pose.js'), { X, draw } = await import('../wand-maker/gen/view.js'), { ready, toMake } = await import('../wand-maker/page/items.js'), out = path.join(process.argv[2], 'sprites'); fs.mkdirSync(out, { recursive: true });
// design, how far it is turned
for (const [id, yaw] of process.argv[3] ? process.argv.slice(3).map(k => [k, -24]) : [['candlestaff', -24], ['dragonclaw', -24], ['phoenix', -24], ['soulskull', -24], ['firelotus', -24]]) {
  const w = 600, h = 1200, t = wand(toMake(ready(id))), ys = t.solid.map(p => p[1]), lo = Math.min(...ys), hi = Math.max(...ys);
  fs.writeFileSync(path.join(out, `wand-${id}.${w}x${h}.rgba`), Buffer.from(draw(w, h, [{ quads: t.quads, m: X.chain(X.rot(10, 0, 0), X.rot(0, yaw, 0), X.move(-8, -(lo + hi) / 2, -8)) }], { view: X.id(), ortho: (hi - lo) * 1.15 }, { ss: 2, light: 'front' }).buffer));
}
