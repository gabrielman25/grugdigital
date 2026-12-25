// The headpieces on Pack Shack's pictures, by the headpiece maker's own code: node headpieces.mjs <work folder> [designs]. Read README.md first.
import fs from 'node:fs'; import path from 'node:path'; import { registerHooks } from 'node:module';
registerHooks({ resolve: (s, c, next) => s === 'fflate' ? { shortCircuit: true, url: 'data:text/javascript,import z from "node:zlib"; export const unzlibSync = b => new Uint8Array(z.inflateSync(b)), zlibSync = (b, o) => new Uint8Array(z.deflateSync(b, o))' } : next(s, c) });
const { headpiece } = await import('../catalog/head-pose.js'), { X, draw } = await import('../headpiece-maker/gen/view.js'), { ready, toMake } = await import('../headpiece-maker/page/items.js'), out = path.join(process.argv[2], 'sprites'); fs.mkdirSync(out, { recursive: true });
// design, how far it is turned
for (const [id, yaw] of process.argv[3] ? process.argv.slice(3).map(k => [k, 0]) : [['stargazer', 28], ['king', 24], ['emeralddragon', -30], ['shogun', -24], ['orbit', 26]]) {
  const w = 1000, h = 1000, t = headpiece(toMake(ready(id))), V = X.chain(X.rot(8, 0, 0), X.rot(0, yaw, 0)), P = t.quads.flatMap(q => q.p.map(v => X.pt(V, v))), lo = [0, 1].map(k => Math.min(...P.map(p => p[k]))), hi = [0, 1].map(k => Math.max(...P.map(p => p[k])));
  fs.writeFileSync(path.join(out, `head-${id}.${w}x${h}.rgba`), Buffer.from(draw(w, h, [{ quads: t.quads, m: X.mul(X.move(-(lo[0] + hi[0]) / 2, -(lo[1] + hi[1]) / 2, 0), V) }], { view: X.id(), ortho: Math.max(hi[0] - lo[0], hi[1] - lo[1]) * 1.04 }, { ss: 2, light: 'front' }).buffer));
}
