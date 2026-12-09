import puppeteer from 'puppeteer-core';
import fs from 'fs';
const [,, query, outdir, w, h] = process.argv;
fs.mkdirSync(outdir, { recursive: true });
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', protocolTimeout: 600000,
  args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage(); await p.setViewport({ width: +w, height: +h });
await p.goto(`http://127.0.0.1:8765/src/packs/render/render.html?w=${w}&h=${h}&${query}`);
await p.waitForFunction('window.done', { timeout: 600000 });
const err = await p.evaluate('window.err'); if (err) { console.error(err); process.exit(1); }
const n = await p.evaluate('window.shots.length');
for (let i = 0; i < n; i++) { const d = await p.evaluate(i => window.shots[i], i); fs.writeFileSync(`${outdir}/f${String(i).padStart(3,'0')}.png`, Buffer.from(d.split(',')[1], 'base64')); }
console.log('frames', n); await b.close();
