// node random-spec.mjs from count spec.json : unpicked random faces, each with a skin and shirt color
import { randomFace, facePNG } from '../roblox-face.mjs'; import fs from 'fs'; const [,, a, n, out] = process.argv, L = [], SK = ['#f7cfa6', '#7b4a2e', '#ffe0c8', '#c98a55', '#5f3a28', '#eab07c', '#f3bf95', '#a86b42'], SH = ['#3f7fd0', '#d9534a', '#3a9d6e', '#e0a52c', '#7a56b8', '#4a6fa5', '#2fa3a8', '#d97aa6'];
for (let i = 0; i < +n; i++) { const s = +a + i, skin = SK[(i * 5 + (i >> 3)) % 8]; L.push({ n: i + 1, seed: s, face: 'data:image/png;base64,' + Buffer.from(await facePNG(randomFace(s))).toString('base64'), skin, shirt: SH[(i * 3 + 1) % 8], yaw: i % 2 ? .2 : -.2 }); }
fs.writeFileSync(out, JSON.stringify(L));
