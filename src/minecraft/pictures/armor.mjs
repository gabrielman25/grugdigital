// The players in armor on Pack Shack's pictures, by the armor maker's own code: node armor.mjs <work folder>. Read README.md first.
import fs from 'node:fs'; import path from 'node:path'; import { registerHooks } from 'node:module';
registerHooks({ resolve: (s, c, next) => s === 'fflate' ? { shortCircuit: true, url: 'data:text/javascript,import z from "node:zlib"; export const unzlibSync = b => new Uint8Array(z.inflateSync(b)), zlibSync = (b, o) => new Uint8Array(z.deflateSync(b, o))' } : next(s, c) });
const { make, makeTrim, paintTrim, showTrim, TRIM_STYLES } = await import('../armor-maker/gen/index.js'), { ready, toMake } = await import('../armor-maker/page/items.js'), { POSES, shoot, over } = await import('../catalog/armor-pose.js'), out = path.join(process.argv[2], 'sprites'); fs.mkdirSync(out, { recursive: true });
const worn = id => { const t = id.startsWith('trim:') && id.slice(5); if (!t) return make(toMake(ready('armor', id))); const s = showTrim(Object.keys(TRIM_STYLES).indexOf(t)); return over(make(s.item), paintTrim(makeTrim(toMake(ready('trim', t))), s.color)); };
// design, pose, turned the other way. trim:<id>, by hand only: a finished trim on its armor (pics/makers/trims.webp, the list's picture in the store)
for (const [id, n, m] of process.argv[3] ? process.argv.slice(3).map((k, i) => [k.split('@')[0], +(k.split('@')[1] ?? i % 8), false]) : [['crimsonshogun', 1, false], ['plumduke', 6, false], ['tigercomet', 0, true]]) {
  const w = 800, h = 1000, px = shoot(worn(id), n, m, { w, h, ss: 2, pose: { ...POSES[n] } });
  fs.writeFileSync(path.join(out, `armor-${id.replace(':', '-')}.${w}x${h}.rgba`), Buffer.from(px.buffer));
}
