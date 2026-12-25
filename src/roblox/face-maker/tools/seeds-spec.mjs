// node seeds-spec.mjs out.json seed:family... : chosen seeds on four skins
import { randomFace, facePNG } from '../roblox-face.mjs'; import fs from 'fs'; const [,, out, ...a] = process.argv, K = ['#ffe0c8', '#c98a55', '#7b4a2e', '#4a2c1f'], L = [];
for (const [i, q] of a.entries()) { const [s, family, sk] = q.split(':'); L.push({ n: s, face: 'data:image/png;base64,' + Buffer.from(await facePNG(randomFace(+s, { family: family || undefined }))).toString('base64'), skin: K[sk ?? i % 4], shirt: '#8a8f9c', yaw: 0 }); }
fs.writeFileSync(out, JSON.stringify(L));
