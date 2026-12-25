// The painted horses on Pack Shack's pictures, by the horse maker's own code: node horses.mjs <work folder>. Read README.md first.
import fs from 'node:fs'; import path from 'node:path'; import S from '../horse-armor-maker/gen/shared/horse-shape.js'; import { ready } from '../horse-maker/page/items.js'; import { paint } from '../horse-maker/page/work.js';
const out = path.join(process.argv[2], 'sprites'); fs.mkdirSync(out, { recursive: true });
// horse, how far it is turned
for (const [id, yaw] of process.argv[3] ? process.argv.slice(3).map(k => [k, 48]) : [['nebula', 46], ['magma', -46]]) {
  const w = 1200, h = 1100, r = S.render([paint(ready(id))], { width: w, height: h, yaw, pitch: 14, soft: .25, scale: 26 });
  fs.writeFileSync(path.join(out, `coat-${id}.${w}x${h}.rgba`), Buffer.from(r.data.buffer, r.data.byteOffset, r.data.byteLength));
}
