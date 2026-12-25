// node tools/make.mjs skin.png sheet.pdf [letter|a4] [big|small] [thin|classic] [a pose] [a base] [R=sword:rune] [L=shield:oldoak]
import fs from 'node:fs'; import '../makers/node.mjs'; import { papercraft, POSES, BASES } from '../src/papercraft.js'; import { readPng } from './png.mjs';
const [, , file, out, ...words] = process.argv, has = w => words.includes(w);
const thing = async s => { const w = words.find(w => w.startsWith(s + '=')); if (!w) return; const M = await import('../makers/index.js'); return M.flat(M.ready(...w.slice(2).split(':'))); };
const r = await papercraft({ ...readPng(fs.readFileSync(file)), paper: has('a4') ? 'a4' : 'letter', scale: has('small') ? 'small' : 'big', pose: words.find(w => w in POSES), base: words.find(w => w in BASES), hold: { R: await thing('R'), L: await thing('L') }, slim: has('thin') ? true : has('classic') ? false : undefined });
fs.writeFileSync(out, r.pdf); console.log(`${out}: ${r.pages} pages, ${r.slim ? 'thin' : 'classic'} arms, raised piece: ${r.raised || 'none'}`);
