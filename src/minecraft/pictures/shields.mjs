// The shields on Pack Shack's pictures, by the shield maker's own code: node shields.mjs <work folder>. Read README.md first.
import fs from 'node:fs'; import path from 'node:path'; import { registerHooks } from 'node:module';
registerHooks({ resolve: (s, c, next) => s === 'fflate' ? { shortCircuit: true, url: 'data:text/javascript,import z from "node:zlib"; export const unzlibSync = b => new Uint8Array(z.inflateSync(b)), zlibSync = (b, o) => new Uint8Array(z.deflateSync(b, o))' } : next(s, c) });
const { make, shieldQuads } = await import('../shield-maker/gen/index.js'), { draw, X } = await import('../shield-maker/gen/view.js'), out = path.join(process.argv[2], 'sprites'); fs.mkdirSync(out, { recursive: true });
// design, and how far it is turned: round, up and down
for (const [id, y, x] of [['fullstop', 24, 8], ['frostwall', 8, 6], ['breacher', -26, 8], ['crownguard', 22, 8], ['seawarden', -20, 8]]) {
  const w = 700, h = 1000, px = draw(w, h, [{ quads: shieldQuads(make({ id, style: id, seed: id, density: 8 }).plain), m: X.id() }], { view: X.rot(x, y, 0), ortho: 26 }, { ss: 2, light: 'front' });
  fs.writeFileSync(path.join(out, `shield-${id}.${w}x${h}.rgba`), Buffer.from(px.buffer, px.byteOffset, px.byteLength));
}
