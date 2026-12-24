// Builds skins/kit/pet.js, the pet part of the skin converter's way through: node build.mjs (needs ../tool-maker's npm install, for esbuild).
import path from 'node:path'; import { createRequire } from 'node:module'; import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), esbuild = createRequire(path.join(here, '../tool-maker/build.mjs'))('esbuild');
await esbuild.build({ entryPoints: [path.join(here, 'pet.js')], outfile: path.join(here, '../../../skins/kit/pet.js'), bundle: true, minify: true, format: 'iife', globalName: 'GrugFlowPet', target: 'es2022', legalComments: 'none', logLevel: 'error', banner: { js: '/* Written by src/minecraft/flow/build.mjs: do not edit by hand. */' } });
