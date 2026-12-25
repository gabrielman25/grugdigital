// The totems on Pack Shack's pictures, by the totem maker's own code: node totem.mjs <work folder> [designs]. Read README.md first.
import fs from 'node:fs'; import path from 'node:path'; import { registerHooks } from 'node:module';
registerHooks({ resolve: (s, c, next) => s === 'fflate' ? { shortCircuit: true, url: 'data:text/javascript,import z from "node:zlib"; export const unzlibSync = b => new Uint8Array(z.inflateSync(b)), zlibSync = (b, o) => new Uint8Array(z.deflateSync(b, o))' } : next(s, c) });
const { build } = await import('../totem-maker/gen/index.js'), { portrait } = await import('../totem-maker/gen/scene.js'), { readPng } = await import('../totem-maker/gen/readpng.js'), { ready, toMake } = await import('../totem-maker/page/items.js'), out = path.join(process.argv[2], 'sprites'), here = path.dirname(new URL(import.meta.url).pathname); fs.mkdirSync(out, { recursive: true });
// design, who it is made of, how far it is turned
for (const [id, who, yaw] of process.argv[3] ? process.argv.slice(3).map(k => [k, '', 26]) : [['idol-1', 'ida', 20], ['globe-1', 'dee', 24], ['jack-1', 'ash', -30]]) {
  const d = ready(id), w = 900, h = 1000, px = portrait(build({ skin: { ...readPng(fs.readFileSync(path.join(here, `../totem-maker/people/${who || d.who}.png`))), slim: false }, ...toMake(d) }), w, h, { yaw, pitch: 11, ss: 2, room: 1.04 });
  fs.writeFileSync(path.join(out, `totem-${id}.${w}x${h}.rgba`), Buffer.from(px.buffer, px.byteOffset, px.byteLength));
}
