import puppeteer from 'puppeteer-core';
import fs from 'fs';
const [,, query, out, w = '1600', h = '900'] = process.argv;
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new',
  args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage(); await p.setViewport({ width: +w, height: +h });
p.on('console', m => console.log('console:', m.text()));
await p.goto(`http://127.0.0.1:8765/src/packs/render/render.html?w=${w}&h=${h}&${query}`);
await p.waitForFunction('window.done', { timeout: 120000 });
const err = await p.evaluate('window.err'); if (err) { console.error(err); process.exit(1); }
const d = await p.evaluate('window.shot');
fs.writeFileSync(out, Buffer.from(d.split(',')[1], 'base64')); console.log('wrote', out);
await b.close();
