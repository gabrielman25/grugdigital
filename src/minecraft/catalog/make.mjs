// The finished designs people pick from before a maker opens: their pictures, and the settings the maker starts with. Read README.md first.
//   node make.mjs        writes catalog.json here, and static/pack-shack/catalog/. Needs Python with Pillow, and nothing to install.
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { execFileSync } from 'node:child_process'; import { registerHooks } from 'node:module'; import { Worker, isMainThread, parentPort } from 'node:worker_threads'; import { fileURLToPath } from 'node:url';
// the makers' own code, run as it is: their one library here is an unzipper, and Node has one
registerHooks({ resolve: (s, c, next) => s === 'fflate' ? { shortCircuit: true, url: 'data:text/javascript,import z from "node:zlib"; export const unzlibSync = b => new Uint8Array(z.inflateSync(b)), zlibSync = (b, o) => new Uint8Array(z.deflateSync(b, o))' } : next(s, c), load: (u, c, next) => next(u, u.endsWith('.json') ? { ...c, importAttributes: { type: 'json' } } : c) });
const N = 320, H = 280 /* the animals' pictures are wide */, here = path.dirname(fileURLToPath(import.meta.url)), slug = s => s.toLowerCase().replace(/'/g, '').replace(/[^a-z0-9]+/g, '-');

// a second look for each animal, next to its first one. [color, pattern]
const SECOND = { tiger: ['white', 'classic'], lion: ['white', 'full-mane'], hyena: ['rust', 'striped'], bear: ['polar', 'plain'], redpanda: ['honey', 'pale-face'], raccoon: ['blond', 'classic'], snowleopard: ['slate', 'clouds'], cow: ['red', 'belted'], pig: ['black', 'saddle'], goat: ['black', 'two-tone'], panda: ['brown', 'classic'], capybara: ['golden', 'spotted'], fox: ['arctic', 'classic'], zebra: ['golden', 'classic'], skunk: ['cream', 'swirled'], badger: ['sandy', 'honey'], leopard: ['black', 'rosettes'], cheetah: ['snow', 'king'], sheep: ['black', 'dark-face'], deer: ['brown', 'reindeer'], giraffe: ['white', 'patches'], elephant: ['brown', 'painted'], koala: ['brown', 'white-chest'], crocodile: ['white', 'banded'], axolotl: ['blue', 'plain'], frog: ['blue', 'dart'] };
const SUITS = { plate: ['iron.trim', 'gold.emblem', 'crimson.stripe'], scale: ['jade.trim', 'copper.bands', 'obsidian.trim'], chain: ['steel.trim', 'gold.half', 'frost.checks'], leather: ['copper.trim', 'leaf.stripe', 'bone.bands'], samurai: ['crimson.trim', 'obsidian.emblem', 'jade.half'], barding: ['gold.trim', 'frost.emblem', 'crimson.checks'], tech: ['frost.bands', 'obsidian.stripe', 'copper.trim'], bone: ['bone.trim', 'crimson.flames', 'leaf.trim'] };

if (!isMainThread) {
  const { picture } = await import('../tool-maker/page/picture.js'), { LOOK, clean } = await import('../tool-maker/page/items.js');
  parentPort.on('message', ({ id, t, start }) => { const px = picture(clean({ t, name: '', ...start, look: { ...LOOK } }), N); parentPort.postMessage({ id, px }); }); parentPort.postMessage(null);
} else {
  const out = path.join(here, '../../../static/pack-shack/catalog'), tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'catalog-')), put = (f, px) => fs.writeFileSync(path.join(tmp, f + '.rgba'), Buffer.from(px.buffer, px.byteOffset, px.byteLength));
  const LIST = {}, START = {};

  // swords and tools: every design, just as the maker's Design tab makes it
  const { KINDS } = await import('../tool-maker/page/kinds.js'), { designs, full } = await import('../tool-maker/page/designs.js'), { defaults } = await import('../tool-maker/gen/index.js'), jobs = [];
  LIST.tools = { groups: KINDS.map(k => [k.id, k.name + 's']), items: [] };
  for (const k of KINDS) for (const [style, d] of Object.entries(designs(k.id))) {
    const id = `${k.id}.${slug(d.name)}`, base = defaults(k.id), all = full(k.id, style), start = { seed: d.name, made: 'A1', style, params: Object.fromEntries(Object.entries(all).filter(([q, v]) => JSON.stringify(v) !== JSON.stringify(base[q]))), effect: { strength: 1, time: 2, color: null, ...d.effect } };
    LIST.tools.items.push({ id, name: d.name, g: k.id }); START[id] = { t: k.id, ...start }; jobs.push({ id: 'tools/' + id, t: k.id, start });
  }
  const left = jobs.slice(); let n = jobs.length;
  await new Promise((ok, no) => { for (let i = 0; i < os.cpus().length; i++) { const w = new Worker(fileURLToPath(import.meta.url)); w.on('error', no); w.on('message', m => { if (m) { put(m.id.replace('/', '__'), m.px); if (!--n) ok(); } left.length ? w.postMessage(left.shift()) : w.terminate(); }); } });

  // animals, cats and wolf armor
  const { default: W } = await import('../pet-maker/page/art.js'), { petName, armorName } = await import('../pet-maker/page/items.js'), A = W.animals(), size = 16;
  const shot = (maker, id, layers, view) => { const r = W.render(layers, { width: N, height: H, yaw: 36, pitch: 15, pose: 'stand', scale: 14.4, x: -8, y: 9, ...view }); put(`${maker}__${id}`, r.data); };
  const pets = [0, 1].flatMap(i => W.groups.flatMap(g => g.animals.map(a => { const q = A.find(x => x.id === a), [color, pattern] = i ? SECOND[a] : [q.colors[0].id, q.patterns[0].id], p = W.resolve({ animal: a, color, pattern, seed: 21, size }); shot('pets', p.code, [W.make(p)], {}); return { id: p.code, name: petName(p.code), g: g.id }; })));
  LIST.pets = { groups: W.groups.map(g => [g.id, g.name]), items: pets };
  LIST.cats = { groups: [], items: W.cats().coats.map(c => { shot('cats', c.code, [W.cat(W.resolveCat({ code: c.code, size }))], { scale: 12.6, x: 0, y: 0 }); return { id: c.code, name: c.name, coat: c.id }; }) };
  const model = W.make(W.resolve({ animal: 'tiger', color: 'orange', pattern: 'classic', seed: 21, size }));   // the pet the maker shows too
  LIST['wolf-armor'] = { groups: [], items: [0, 1, 2].flatMap(i => Object.entries(SUITS).map(([design, l]) => { const [color, pattern] = l[i].split('.'), a = W.resolveArmor({ design, color, pattern, seed: 7 }); shot('wolf-armor', a.code, [model, W.armor({ code: a.code, size }).base], {}); return { id: a.code, name: armorName(a.code) }; })) };

  fs.writeFileSync(path.join(here, 'catalog.json'), JSON.stringify(LIST, null, 1) + '\n');
  fs.rmSync(out, { recursive: true, force: true }); for (const k of Object.keys(LIST)) fs.mkdirSync(path.join(out, k), { recursive: true });
  fs.writeFileSync(path.join(out, 'tools.js'), '/* Written by src/minecraft/catalog/make.mjs: do not edit by hand. The settings each finished tool starts with. */\nvar START_TOOLS = ' + JSON.stringify(START) + ';\n');
  execFileSync('python3', ['-c', `import sys,os\nfrom PIL import Image\ns,o,N,H=sys.argv[1],sys.argv[2],${N},${H}\nfor f in sorted(os.listdir(s)):\n  k,i=f[:-5].split('__')\n  Image.frombytes('RGBA',(N,N if k=='tools' else H),open(os.path.join(s,f),'rb').read()).save(os.path.join(o,k,i+'.webp'),quality=80,method=6,alpha_quality=80)`, tmp, out]);
  fs.rmSync(tmp, { recursive: true }); for (const [k, l] of Object.entries(LIST)) console.log(k, l.items.length, Math.round(fs.readdirSync(path.join(out, k)).reduce((s, f) => s + fs.statSync(path.join(out, k, f)).size, 0) / 1024) + ' KB');
}
