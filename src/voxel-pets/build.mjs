// Writes /voxel-pet-maker/app.js from the files in this folder, in one piece, so the page and its code are never of different ages.
//   npm install --no-save esbuild && node src/voxel-pets/build.mjs && python3 src/brand/stamp.py
import { build } from 'esbuild'; import { fileURLToPath } from 'node:url';
const at=p=>fileURLToPath(new URL(p,import.meta.url));
await build({entryPoints:[at('app.js')],outfile:at('../../voxel-pet-maker/app.js'),bundle:true,format:'esm',target:'es2022',charset:'utf8',minifySyntax:true,minifyWhitespace:true,legalComments:'none',external:['/static/*'],banner:{js:'/* Written by src/voxel-pets/build.mjs. Change the files there, not this one. */'},logLevel:'warning'});
