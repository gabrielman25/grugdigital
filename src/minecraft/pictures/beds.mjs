// The beds on Pack Shack's pictures, by the bed maker's own code: node beds.mjs <work folder>. Read README.md first.
import fs from 'node:fs'; import path from 'node:path'; import { registerHooks } from 'node:module';
registerHooks({ resolve: (s, c, next) => s === 'fflate' ? { shortCircuit: true, url: 'data:text/javascript,import z from "node:zlib"; export const unzlibSync = b => new Uint8Array(z.inflateSync(b)), zlibSync = (b, o) => new Uint8Array(z.deflateSync(b, o))' } : next(s, c) });
const { shoot, W, H } = await import('../catalog/bed-pose.js'), { ready } = await import('../bed-maker/page/items.js'), out = path.join(process.argv[2], 'sprites'); fs.mkdirSync(out, { recursive: true });
for (const [id, pose] of [['peacock', 0], ['captain', 1], ['cloud', 0], ['royal', 0], ['pirate', 1]]) { const Q = 2, px = shoot(ready(id), pose, { scale: Q, ground: false }); fs.writeFileSync(path.join(out, `bed-${id}.${W * Q}x${H * Q}.rgba`), px); console.log(id); }
