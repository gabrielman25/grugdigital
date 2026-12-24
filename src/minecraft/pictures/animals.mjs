// The animals on Pack Shack's pictures, by the pet maker's own renderer: node animals.mjs <work folder>. Read README.md first.
import W from '../pet-maker/page/art.js'; import fs from 'node:fs'; import path from 'node:path';
const pets = [['tiger', 'orange', 'classic'], ['panda', 'black', 'classic'], ['axolotl', 'pink', 'plain'], ['axolotl', 'blue', 'plain'], ['fox', 'red', 'classic'], ['redpanda', 'russet', 'classic'], ['zebra', 'black', 'classic'], ['frog', 'green', 'plain']];
const cats = { tabby: 'cat.orange.tabby.gold.7', siamese: 'cat.chocolate.points.blue.7', calico: 'cat.black.calico.gold.7' };
const armor = [['fox', 'red', 'samurai', 'crimson'], ['tiger', 'orange', 'plate', 'gold']];
const out = path.join(process.argv[2], 'sprites'); fs.mkdirSync(out, { recursive: true });
const pet = (animal, color, pattern = 'classic') => W.make(W.resolve({ animal, color, pattern, seed: 21, size: 16 }));
function draw(id, layers) { const w = 1120, h = 1000, r = W.render(layers, { width: w, height: h, yaw: 34, pitch: 14, pose: 'stand', scale: Math.min(w / 30, h / 27), y: h * .03 }); fs.writeFileSync(path.join(out, `${id}.${w}x${h}.rgba`), Buffer.from(r.data.buffer, r.data.byteOffset, r.data.byteLength)); }
for (const [a, c, p] of pets) draw(`${a}-${c}`, [pet(a, c, p)]);
for (const [n, code] of Object.entries(cats)) draw('cat-' + n, [W.cat(W.resolveCat({ code }))]);
for (const [a, c, design, color] of armor) draw('armor-' + a, [pet(a, c), W.armor({ code: W.resolveArmor({ design, color, pattern: 'trim', seed: 7 }).code, size: 16 }).base]);
