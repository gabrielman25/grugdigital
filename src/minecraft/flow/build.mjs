// Builds skins/kit/pet.js, shield.js and armor.js, three parts of the skin converter's way through: node build.mjs (needs ../tool-maker's npm install, for esbuild).
import path from 'node:path'; import { createRequire } from 'node:module'; import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), esbuild = createRequire(path.join(here, '../tool-maker/build.mjs'))('esbuild');
for (const [name, global] of [['pet', 'GrugFlowPet'], ['shield', 'GrugFlowShield'], ['armor', 'GrugFlowArmor']])
  await esbuild.build({ entryPoints: [path.join(here, name + '.js')], outfile: path.join(here, '../../../skins/kit', name + '.js'), bundle: true, minify: true, format: 'iife', nodePaths: [path.join(here, '../tool-maker/node_modules')], globalName: global, target: 'es2022', legalComments: 'none', logLevel: 'error', banner: { js: '/* Written by src/minecraft/flow/build.mjs: do not edit by hand. */' } });
