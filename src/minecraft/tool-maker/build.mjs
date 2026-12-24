// Builds static/pack-shack/tools/ from this folder: npm install && node build.mjs. Read README.md first.
//   worker.js    the pack code (gen/) and the finished downloads, in a worker
//   maker.js     the editor on /pack-shack/held-items/swords-and-tools/, with three.js for the 3D view
//   maker.css    how it looks, on top of the brand kit
//   player.png   the skin of our own player, for who has none yet
//   designs.webp one small picture of every design (only when the pack code changed; needs Python with Pillow)
import esbuild from 'esbuild'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { createHash } from 'node:crypto'; import { execFileSync } from 'node:child_process'; import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads'; import { fileURLToPath, pathToFileURL } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url));
if (!isMainThread) { const G = await import(workerData); parentPort.on('message', j => { const px = G.picture(j, 96); parentPort.postMessage([j, G.uses(j), px]); }); parentPort.postMessage(null); } else {
  const out = path.join(here, '../../../static/pack-shack/tools'), tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'tool-maker-')); fs.mkdirSync(out, { recursive: true });
  // colors tell when they are looked up, so used.js can see which settings a tool makes use of
  const listen = { name: 'listen', setup: b => b.onLoad({ filter: /gen[\\/]palette\.js$/ }, a => { const s = fs.readFileSync(a.path, 'utf8'), t = s.replace('export const mat = ', 'export const mat = (...a) => globalThis.onMat ? globalThis.onMat(ramp(...a)) : ramp(...a);\nconst ramp = '); if (s === t) throw new Error('mat() not found in palette.js'); return { contents: t, loader: 'js' }; }) };
  const common = { bundle: true, plugins: [listen], loader: { '.md': 'text' }, logLevel: 'error' };
  // which settings each design uses, and its picture, worked out once for each version of the pack code
  const key = createHash('sha1'); for (const f of fs.readdirSync(path.join(here, 'gen')).filter(f => f.endsWith('.js')).sort()) key.update(fs.readFileSync(path.join(here, 'gen', f))); for (const f of ['probe.js', 'designs.js', 'used.js', 'picture.js']) key.update(fs.readFileSync(path.join(here, 'page', f)));
  const stamp = key.digest('hex'), store = path.join(here, 'page/uses.json');
  if (!fs.existsSync(store) || JSON.parse(fs.readFileSync(store)).stamp !== stamp) {
    const probe = path.join(tmp, 'probe.mjs'); await esbuild.build({ ...common, entryPoints: [path.join(here, 'page/probe.js')], format: 'esm', platform: 'node', outfile: probe }); const all = (await import(pathToFileURL(probe))).jobs(), left = all.slice(), uses = {}, N = 96, raw = Buffer.alloc(N * N * 4 * all.length); let n = all.length; for (const { type, name } of all) (uses[type] ||= {})[name] = null;
    await new Promise((ok, no) => { for (let i = 0; i < os.cpus().length; i++) { const w = new Worker(fileURLToPath(import.meta.url), { workerData: pathToFileURL(probe).href }); w.on('error', no); w.on('message', m => { if (m) { const [{ type, name }, ids, px] = m; uses[type][name] = ids; raw.set(px, all.findIndex(j => j.type === type && j.name === name) * N * N * 4); if (!--n) ok(); } left.length ? w.postMessage(left.shift()) : w.terminate(); }); } });
    // one row for each kind, in the order of the designs
    fs.writeFileSync(path.join(tmp, 'raw'), raw); const rows = Object.values(uses).map(u => Object.keys(u).length);
    execFileSync('python3', ['-c', `import sys\nfrom PIL import Image\nN=${N};rows=${JSON.stringify(rows)};d=open(sys.argv[1],'rb').read();S=Image.new('RGBA',(N*max(rows),N*len(rows)));i=0\nfor y,n in enumerate(rows):\n  for x in range(n):\n    S.paste(Image.frombytes('RGBA',(N,N),d[i*N*N*4:(i+1)*N*N*4]),(x*N,y*N));i+=1\nS.save(sys.argv[2],'WEBP',quality=86,method=6)`, path.join(tmp, 'raw'), path.join(out, 'designs.webp')]);
    fs.writeFileSync(store, JSON.stringify({ stamp, uses }) + '\n');
  }
  const web = f => esbuild.build({ ...common, entryPoints: [path.join(here, 'page', f)], minify: true, format: 'iife', target: 'es2022', legalComments: 'none', banner: { js: '/* Written by src/minecraft/tool-maker/build.mjs: do not edit by hand.' + (f === 'maker.js' ? ' Holds three.js (MIT, threejs.org).' : '') + ' */' }, outfile: path.join(out, f) });
  await Promise.all([web('maker.js'), web('worker.js')]); for (const f of ['maker.css', 'player.png']) fs.copyFileSync(path.join(here, 'page', f), path.join(out, f)); fs.rmSync(tmp, { recursive: true });
  for (const f of fs.readdirSync(out)) console.log(f.padEnd(14), Math.round(fs.statSync(path.join(out, f)).size / 1024) + ' KB');
}
