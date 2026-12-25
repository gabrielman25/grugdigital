// The players in armor on Pack Shack's pictures, by the armor maker's own code: node armor.mjs <work folder>. Read README.md first.
import fs from 'node:fs'; import path from 'node:path'; import { registerHooks } from 'node:module';
registerHooks({ resolve: (s, c, next) => s === 'fflate' ? { shortCircuit: true, url: 'data:text/javascript,import z from "node:zlib"; export const unzlibSync = b => new Uint8Array(z.inflateSync(b)), zlibSync = (b, o) => new Uint8Array(z.deflateSync(b, o))' } : next(s, c) });
const { make } = await import('../armor-maker/gen/index.js'), { ready, toMake } = await import('../armor-maker/page/items.js'), { POSES, shoot } = await import('../catalog/armor-pose.js'), out = path.join(process.argv[2], 'sprites'); fs.mkdirSync(out, { recursive: true });
const WHO = [63, 160, 42];   // whoever wears it is one color, as on the cards
// design, pose, turned the other way
for (const [id, n, m] of process.argv[3] ? process.argv.slice(3).map((k, i) => [k, i % 8, false]) : [['crimsonshogun', 1, false], ['plumduke', 6, false], ['tigercomet', 0, true]]) {
  const w = 800, h = 1000, { tool, figure } = shoot(make(toMake(ready('armor', id))), n, m, { w, h, ss: 2, pose: { ...POSES[n] } }), px = new Uint8Array(w * h * 4);
  for (let i = 0; i < px.length; i += 4) { const a = tool[i + 3] / 255, b = Math.min(1, figure[i + 3] / 209) * (1 - a), o = a + b; if (!o) continue; for (const k of [0, 1, 2]) px[i + k] = (tool[i + k] * a + WHO[k] * (.78 + .22 * figure[i + 3] / 209) * b) / o; px[i + 3] = 255 * o; }
  fs.writeFileSync(path.join(out, `armor-${id}.${w}x${h}.rgba`), Buffer.from(px.buffer));
}
