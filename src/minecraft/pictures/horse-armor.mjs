// The horses on Pack Shack's pictures, by the horse armor maker's own code: node horse-armor.mjs <work folder>. Read README.md first.
import fs from 'node:fs'; import path from 'node:path'; import A from '../horse-armor-maker/gen/horse-armor.js'; import S from '../horse-armor-maker/gen/shared/horse-shape.js'; import { ready } from '../horse-armor-maker/page/items.js';
const out = path.join(process.argv[2], 'sprites'); fs.mkdirSync(out, { recursive: true });
// design, how far it is turned
for (const [id, yaw] of process.argv[3] ? process.argv.slice(3).map(k => [k, 48]) : [['ember-wyrm', 46], ['gilded-herald', -46]]) {
  const w = 1200, h = 1100, r = S.render([S.plain(), ...A.layers(A.make({ code: ready(id), size: 16 }))], { width: w, height: h, yaw, pitch: 14, soft: .35, scale: 26 });
  fs.writeFileSync(path.join(out, `horse-${id}.${w}x${h}.rgba`), Buffer.from(r.data.buffer, r.data.byteOffset, r.data.byteLength));
}
