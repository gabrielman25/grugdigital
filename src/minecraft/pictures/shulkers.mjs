// The shulker boxes on Pack Shack's pictures, by the shulker box maker's own code: node shulkers.mjs <work folder> [designs]. Read README.md first.
import fs from 'node:fs'; import path from 'node:path'; import { registerHooks } from 'node:module';
registerHooks({ resolve: (s, c, next) => s === 'fflate' ? { shortCircuit: true, url: 'data:text/javascript,import z from "node:zlib"; export const unzlibSync = b => new Uint8Array(z.inflateSync(b)), zlibSync = (b, o) => new Uint8Array(z.deflateSync(b, o))' } : next(s, c) });
const { make, view } = await import('../shulker-maker/gen/index.js'), { ready, toMake } = await import('../shulker-maker/page/items.js'), out = path.join(process.argv[2], 'sprites'); fs.mkdirSync(out, { recursive: true });
// design, how far it is turned, how far its lid is open
for (const [id, turn, open = 0] of process.argv[3] ? process.argv.slice(3).map(k => [k, 40]) : [['treasure', 38, 1], ['glazedcake', -36], ['mintradio', 34], ['stripedholidaypresent', 36], ['winterbarrel', -38], ['gildeddragonchest', -34]]) {
  const d = toMake(ready(id), 8), w = 1000, h = 1300, r = view(make(d).box, { w, h, zoom: 640, turn, tilt: 27, open, up: open ? -4 : 0, ss: 2 }); fs.writeFileSync(path.join(out, `shulker-${id}.${w}x${h}.rgba`), Buffer.from(r.px.buffer));
}
