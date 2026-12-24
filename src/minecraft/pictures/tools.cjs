// The tools on Pack Shack's pictures, out of the swords and tools maker itself: NODE_PATH=<work folder>/node_modules node tools.cjs <work folder>. Read README.md first.
// It opens the maker's page in a headless browser, makes Random land on the seed below, and keeps the 3D view with nothing behind it.
const http = require('http'), fs = require('fs'), path = require('path'), { chromium } = require('playwright-core');
const TOOLS = [['axe', 'GRUAD'], ['sword', 'GRUHW'], ['sword', 'GRUSV'], ['pickaxe', 'GRULK'], ['pickaxe', 'GRUXY'], ['shovel', 'GRUHW'], ['mace', 'GRUVJ']];
const ROOT = path.join(__dirname, '../../..'), out = path.join(process.argv[2], 'sprites'), TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2' };
const server = http.createServer((q, s) => { let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html'; const f = path.join(ROOT, p); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { s.writeHead(404); return s.end(); } s.writeHead(200, { 'content-type': TYPE[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(s); });
const inPage = seed => {   // before the page's own scripts: Random draws five letters, and the view clears to nothing
  const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', g = crypto.getRandomValues.bind(crypto), get = HTMLCanvasElement.prototype.getContext;
  crypto.getRandomValues = a => { if (a.length !== 5) return g(a); for (let i = 0; i < 5; i++) a[i] = A.indexOf(seed[i]); return a; };
  HTMLCanvasElement.prototype.getContext = function (t, o) { const gl = /webgl/.test(t), x = get.call(this, t, gl ? { ...o, alpha: true, preserveDrawingBuffer: true, premultipliedAlpha: true } : o); if (gl && x && !x.seen) { x.seen = 1; const clear = x.clearColor.bind(x); x.clearColor = () => clear(0, 0, 0, 0); window.VIEW = this; } return x; };
};
(async () => {
  fs.mkdirSync(out, { recursive: true }); await new Promise(r => server.listen(0, r));
  const C = (await import(require.resolve('@sparticuz/chromium'))).default, b = await chromium.launch({ executablePath: await C.executablePath(), args: [...C.args, '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), left = TOOLS.slice();
  await Promise.all([1, 2, 3, 4].map(async () => { for (let t; (t = left.shift());) {
    const c = await b.newContext({ viewport: { width: 1500, height: 1500 }, deviceScaleFactor: 2 }); await c.addInitScript(inPage, t[1]); const p = await c.newPage();
    await p.goto(`http://localhost:${server.address().port}/pack-shack/held-items/swords-and-tools/?visitor#${t[0]}`); await p.waitForSelector('.tm-gl'); await p.waitForTimeout(1800);
    await p.locator('.tm-head button', { hasText: 'Random' }).click(); await p.waitForTimeout(3500);
    fs.writeFileSync(path.join(out, t.join('-') + '.png'), Buffer.from((await p.evaluate(() => window.VIEW.toDataURL('image/png'))).split(',')[1], 'base64')); await c.close();
  } })); await b.close(); server.close();
})();
