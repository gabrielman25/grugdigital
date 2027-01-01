// Write the files an AI can save for free: every model on the Studio's free list that exports as one file.
//   cd src/phone && npm install && node ../asset-agent/free.mjs
// Run it after receipt.py, when a generator, the catalog or the stock changed. It makes, in agents/asset-studio/free/,
// one .glb a model, and the Roblox files packed tightly together (they are small once packed; the site has a limit of
// 20,000 files). free.json says what each one is. About half an hour on four cores.
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { MODULE } from './renderer.js';
import { direct } from './kinds.js';
const here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../..'), out = root + '/agents/asset-studio/free/';
const require = createRequire(root + '/src/phone/');
const { chromium } = require('playwright-core');
const { serve } = await import('../phone/serve.mjs');
const shelf = JSON.parse(fs.readFileSync(here + '/shelf.json')), table = JSON.parse(fs.readFileSync(here + '/search-index.json'));
const pack = new Map(table.rows.map((r) => [r[0], r[3]]));
let ids = shelf.free.filter((id) => direct(pack.get(id.split('-')[0])));
if (process.argv[2]) ids = ids.slice(0, +process.argv[2]);
const server = await serve(0), home = 'http://localhost:' + server.address().port;
const executablePath = process.env.CHROME || (await require('@sparticuz/chromium').default.executablePath());
const made = {}, roblox = {}, failed = [];
let next = 0;
async function one(page, id) {
  const [kind, seed] = id.split('-');
  const ask = async (formats) => {
    const input = JSON.stringify(formats.map((format) => ({ id, kind, seed, format })));
    await page.unroute('**/__free').catch(() => {});
    await page.route('**/__free', (r) =>
      r.fulfill({
        contentType: 'text/html',
        body: '<!doctype html><meta charset="utf-8"><body><div id="studio" hidden></div><script type="application/json" id="grug-input">' + input +
          '</script><script type="application/json" id="grug-release">' + JSON.stringify({ 'catalog.json': shelf.catalog, 'stock.json': shelf.stock }) +
          '</script><script src="/asset-studio/studio.js"></script><script type="module">' + MODULE + '</script>',
      })
    );
    await page.goto(home + '/__free');
    await page.waitForSelector('#grug-ready', { state: 'attached', timeout: 120000 });
    return JSON.parse(Buffer.from(await page.textContent('#grug-ready'), 'base64').toString());
  };
  let r = await ask(['glb', 'rbxmx']);
  if (r.failure) r = await ask(['glb']);   // too many Parts for a Roblox file: the .glb still works
  if (r.failure) return failed.push(id + ' ' + r.failure);
  for (const f of r.files) {
    const { title, format, ...meta } = f.meta, bytes = Buffer.from(f.packed, 'base64');
    (made[id] ||= { title })[format] = meta;
    if (format === 'glb') fs.writeFileSync(out + id + '.glb', zlib.gunzipSync(bytes));
    else roblox[id] = zlib.gzipSync(zlib.gunzipSync(bytes), { level: 9 });
  }
}
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
await Promise.all(
  Array.from({ length: +process.env.JOBS || 4 }, async () => {
    const browser = await chromium.launch({ executablePath, args: ['--no-sandbox', '--no-proxy-server'] });
    let page = await browser.newPage();
    while (next < ids.length) {
      const id = ids[next++];
      try {
        await one(page, id);
      } catch (e) {
        failed.push(id + ' ' + e.message.slice(0, 80));
        await page.close();
        page = await browser.newPage();
      }
      if (next % 25 === 0) console.log(next, 'of', ids.length);
    }
    await browser.close();
  })
);
server.close();
const files = {};
let shelfNo = 0, parts = [], size = 0;
const close = () => {
  if (parts.length) fs.writeFileSync(out + 'roblox-' + shelfNo++ + '.bin', Buffer.concat(parts));
  parts = [];
  size = 0;
};
for (const id of ids.filter((i) => made[i])) {
  const m = (files[id] = made[id]), b = roblox[id];
  if (!b) continue;
  if (size + b.length > 500000) close();
  m.rbxmx.at = [shelfNo, size, b.length];
  parts.push(b);
  size += b.length;
}
close();
fs.writeFileSync(here + '/free.json', JSON.stringify({ release: shelf.release, files }) + '\n');
console.log(Object.keys(files).length, 'models,', failed.length, 'left out', failed.join('; '));
