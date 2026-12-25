// Our own characters for the pictures, made by the site's own skin generator (node tools/samples.mjs)
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath, pathToFileURL } from 'node:url'; import { writePng } from './png.mjs';
const site = fileURLToPath(new URL('../../../../', import.meta.url)), here = new URL('../samples/', import.meta.url), from = f => import(pathToFileURL(path.join(site, 'skins/feed', f)));
const { randomOutfit } = await from('clothes.js'), { makeSkin } = await from('outfit.js');
for (const [name, seed, size, slim] of [['king', 'p38', 128, false], ['coder', 'p25', 128, true], ['varsity', 'p12', 64, false], ['knight', 'p54', 128, false], ['fan', 'p32', 128, true], ['ranger', 'p31', 128, false], ['hoodie', 'p8', 128, true]]) fs.writeFileSync(new URL(`${name}-${slim ? 'thin' : 'classic'}-${size}.png`, here), writePng(makeSkin(randomOutfit(seed), { size, slim }).rgba(), size, size));
