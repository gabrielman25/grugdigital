// A horse, bare or in its armor, as a mesh in metres (16 pixels are one) for a scene: node steed.mjs out.json name=<horse>[,<armor>][,yaw][,pose] ... Read "Scenes" in README.md first.
// <horse>: an id of the horse maker, or plain. <armor>: an id of the horse armor maker, or none. pose: stand, or joints as in ../catalog/horse-figure.js, as JSON
import fs from 'node:fs'; import S from '../horse-armor-maker/gen/shared/horse-shape.js'; import A from '../horse-armor-maker/gen/horse-armor.js'; import { ready as suit } from '../horse-armor-maker/page/items.js';
const D = Math.PI / 180, out = {};
for (const a of process.argv.slice(3)) {
  const at0 = a.indexOf('='), name = a.slice(0, at0), v = a.slice(at0 + 1), [horse, armor, yaw = 35, ...how] = v.split(','), pose = how.join(',') || 'stand', coat = horse === 'plain' ? S.plain() : await (async () => { const { read, ready } = await import('../horse-maker/page/items.js'), { paint } = await import('../horse-maker/page/work.js'); return paint(ready(horse) || read(horse)); })();
  const layers = [coat, ...(armor && armor !== 'none' ? A.layers(A.make({ code: suit(armor), size: 16 })) : [])], P = S.POSES.stand, J = pose === 'stand' ? P : { ...P, ...JSON.parse(pose) }, c = Math.cos(yaw * D), s = Math.sin(yaw * D), parts = [], feet = {}; let head;
  // the horse's own space has y down and looks along -z. Here y is up and it looks at the viewer
  const turn = ([x, y, z]) => [c * x + s * z, y, -s * x + c * z], at = p => turn([p[0] / 16, (24 - p[1]) / 16, -p[2] / 16]);
  layers.forEach((T, n) => { const p = { px: Buffer.from(T.data).toString('base64'), S: T.width, pos: [], nrm: [], uv: [], idx: [] }; parts.push(p); for (const b of S.BOXES) { const j = J[b.at]; for (const F of S.faces(b, n ? Math.max(b.g, .09) : b.h)) {
    const i = p.pos.length / 3, [u, v, w, h] = F.r, N = S.turn(F.n, j[3]); [[0, 0], [1, 0], [1, 1], [0, 1]].forEach(([a, d]) => { p.pos.push(...at(S.place([0, 1, 2].map(k => F.p[k] + F.u[k] * a + F.v[k] * d), j)).map(v => +v.toFixed(5))); p.nrm.push(...turn([N[0], -N[1], -N[2]]).map(v => +v.toFixed(4))); p.uv.push((u + w * a) / 64, (v + h * d) / 64); }); p.idx.push(i, i + 1, i + 2, i, i + 2, i + 3);
    if (!n && b.id === 'leg' && F.f === 'bottom') feet[b.at] = at(S.place([b.o[0] + b.s[0] / 2, b.o[1] + b.s[1], b.o[2] + b.s[2] / 2], j)); } if (!n && b.id === 'head') head = at(S.place([0, -8.5, 1], j)); } });
  out[name] = { parts, feet: ['backR', 'backL', 'frontR', 'frontL'].map(k => feet[k]), head, az: yaw };
}
fs.writeFileSync(process.argv[2], JSON.stringify(out)); console.log(Object.keys(out).join(', '));
