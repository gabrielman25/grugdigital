// The site on this computer, with what functions/_middleware.js adds for phones. No legacy pages and no /api.
//   node src/phone/serve.mjs 8123
import http from 'http'; import fs from 'fs'; import path from 'path'; import crypto from 'crypto'; import { fileURLToPath } from 'url'; import APPS from '../../static/grug/store/apps.mjs';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const TYPE = { html: 'text/html; charset=utf-8', js: 'text/javascript', mjs: 'text/javascript', css: 'text/css', json: 'application/json', webmanifest: 'application/manifest+json', svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', webp: 'image/webp', gif: 'image/gif', woff2: 'font/woff2', wasm: 'application/wasm', mp3: 'audio/mpeg', mp4: 'video/mp4' };
function phone(html, url) {   // the same two changes as withPhone() in the middleware
  const src = fs.readFileSync(ROOT + '/functions/_middleware.js', 'utf8');
  const tag = (0, eval)('`' + /const PHONE = `([\s\S]*?)`;/.exec(src)[1] + '`');
  const policy = (0, eval)('(' + /function phonePolicy[\s\S]*?\n}/.exec(src)[0] + ')');
  if (/^\/restaurants\//.test(url)) return html;
  const hash = crypto.createHash('sha256').update(tag.slice(tag.indexOf('>') + 1, tag.lastIndexOf('</script>'))).digest('base64');
  const app = (0, eval)('(APPS => ' + /const APP = ([\s\S]*?\n?.*};)\n/.exec(src)[1].replace(/;$/, '') + ')')(APPS)(url.replace(/index\.html$/, ''));
  return html.replace(/<head[^>]*>/i, t => t + app).replace(/(http-equiv="Content-Security-Policy" content=")([^"]*)"/, (_, a, csp) => a + policy(csp, hash) + '"')
    .replace(/(<\/head>[\s\S]*?<body[^>]*>)/i, t => t + tag);
}
export function serve(port) {
  return new Promise(done => {
    const s = http.createServer((q, r) => {
      const url = decodeURIComponent(q.url.split('?')[0]); let f = path.join(ROOT, url);
      if (!f.startsWith(ROOT)) { r.writeHead(403); return r.end(); }
      if (fs.existsSync(f) && fs.statSync(f).isDirectory()) { if (!url.endsWith('/')) { r.writeHead(301, { location: url + '/' }); return r.end(); } f += '/index.html'; }
      else if (!fs.existsSync(f) && fs.existsSync(f + '.html')) f += '.html';
      fs.readFile(f, (e, d) => {
        if (e) { r.writeHead(404, { 'content-type': 'text/html' }); return r.end('<h1>404</h1>'); }
        const x = f.split('.').pop(); if (x === 'html') d = phone(d.toString(), url);
        r.writeHead(200, { 'content-type': TYPE[x] || 'application/octet-stream', 'cache-control': 'no-cache' }); r.end(d);
      });
    });
    s.listen(port, () => done(s));
  });
}
if (process.argv[1] === fileURLToPath(import.meta.url)) serve(+process.argv[2] || 8123).then(s => console.log('http://localhost:' + s.address().port + '/'));
