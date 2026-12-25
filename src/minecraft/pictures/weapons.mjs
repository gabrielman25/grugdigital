// The guns, bows and crossbows on Pack Shack's pictures, by the weapon maker's own code: node weapons.mjs <work folder> [designs]. Read README.md first.
import fs from 'node:fs'; import path from 'node:path'; import { registerHooks } from 'node:module';
registerHooks({ resolve: (s, c, next) => s === 'fflate' ? { shortCircuit: true, url: 'data:text/javascript,import z from "node:zlib"; export const unzlibSync = b => new Uint8Array(z.inflateSync(b)), zlibSync = (b, o) => new Uint8Array(z.deflateSync(b, o))' } : next(s, c) });
const { weapon } = await import('../catalog/weapon-pose.js'), { X, draw } = await import('../weapon-maker/gen/view.js'), { ready, toMake } = await import('../weapon-maker/page/items.js'), out = path.join(process.argv[2], 'sprites'); fs.mkdirSync(out, { recursive: true });
// design, how far it is turned (0: from its side, pointing right), seen from above, leaning, and how far it is loaded
for (const [id, yaw, up, lean, step = ''] of process.argv[3] ? process.argv.slice(3).map(k => [k, -28, 14, 14]) : [['emberjaw', -30, 14, 20], ['goldrush', -28, 14, 22], ['redhawk', -30, 6, 0, '_draw_7'], ['polaris', -150, 14, -18], ['arcline', -40, 40, 30, '_draw_7']]) {
  const w = 1100, h = 1100, t = weapon(toMake(ready(id)), step), V = X.chain(X.rot(0, 0, lean), X.rot(up, 0, 0), X.rot(0, yaw, 0)), P = t.quads.flatMap(q => q.p.map(v => X.pt(V, v))), lo = [0, 1].map(k => Math.min(...P.map(p => p[k]))), hi = [0, 1].map(k => Math.max(...P.map(p => p[k])));
  fs.writeFileSync(path.join(out, `weapon-${id}.${w}x${h}.rgba`), Buffer.from(draw(w, h, [{ quads: t.quads, m: X.mul(X.move(-(lo[0] + hi[0]) / 2, -(lo[1] + hi[1]) / 2, 0), V) }], { view: X.id(), ortho: Math.max(hi[0] - lo[0], hi[1] - lo[1]) * 1.04 }, { ss: 2, light: 'front' }).buffer));
}
