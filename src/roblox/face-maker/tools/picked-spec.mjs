// the 12 faces of the first sheet: 8 expressive, then 4 with the ready-made parts (seeds picked by eye), black and white with a pink tongue, on the plain head
import { randomFace, facePNG } from '../roblox-face.mjs'; import fs from 'fs'; const [,, out] = process.argv, L = [], D = 'drawn', C = 'classic';
const T = [[203, '#d9a070', '#7a56b8', D], [209, '#e0b084', '#4a6fa5', D], [304, '#7a4b33', '#e58ab2', D], [225, '#a4683f', '#e08a2e', D], [252, '#ffe0c8', '#2fa3a8', D], [262, '#f7cfa6', '#3f7fd0', D], [328, '#6b4230', '#d9534a', D], [261, '#eab07c', '#8a8f9c', D], [58, '#8a5232', '#3a9d6e', C], [74, '#eab07c', '#e0a52c', C], [82, '#b87848', '#5a6f9e', C], [87, '#f7cfa6', '#d9534a', C]];
for (const [i, [s, skin, shirt, family]] of T.entries()) L.push({ n: i + 1, seed: s, face: 'data:image/png;base64,' + Buffer.from(await facePNG(randomFace(s, { family }))).toString('base64'), skin, shirt, yaw: i % 2 ? .20 : -.20 });
fs.writeFileSync(out, JSON.stringify(L));
