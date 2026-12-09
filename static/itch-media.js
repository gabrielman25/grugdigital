/* GrugItchMedia · the pictures and files an itch.io pack page needs, made in the page (no server, no tools)
   Used by the accessory generator (/agents/accessories/) and the Avatar Studio's pack (GrugStudio.pack), so an agent
   gets the cover, the GIFs, the screenshots, the upload zips and the page's words from one call instead of making them
   by hand. The look is the one the owner asks for on his pack pages: each thing on its own vibrant colour, the Grug
   Digital logo on a white strip under the cover, and no words in the pictures.

     const kit = await GrugItchMedia.kit({ title, slug, what, items: [{ name, frames: [canvas…] }], models: [{ name, data }],
                                           free: 3, tags: [...], blurb: '...' })
     kit.files      [{ name, data }]: media/cover.png, media/cover.gif, media/all.gif, media/screenshot-N.png,
                    upload/<slug>-full.zip, upload/<slug>-free.zip, page.md
     kit.download() saves them as one file, <slug>-itch-kit.zip

   items[].frames are one turn of the thing on a clear background, all the same size (16 is plenty).
   Also here: gif(frames, { delay }), zip(files), png(canvas), download(name, bytes). */
(function () {
  'use strict';
  const VIBRANT = ['#ff5a5a', '#ff9f1c', '#ffd23f', '#9be338', '#2ec4b6', '#4fa8ff', '#8f6bff', '#ff6fb0'];
  const LOGO = '/static/grug/logo-lockup.svg';   // the brand kit's lockup: dark words, for the white strip
  const cnv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const png = c => new Promise(ok => c.toBlob(b => b.arrayBuffer().then(a => ok(new Uint8Array(a))), 'image/png'));
  const slugOf = s => String(s || 'pack').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'pack';
  const enc = s => new TextEncoder().encode(s);

  /* ---------- zip (stored, no compression: the big files inside are already compressed) ---------- */
  const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  const crc32 = b => { let c = 0xFFFFFFFF; for (let i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
  function zip(files) {
    const parts = [], cen = []; let off = 0;
    for (const f of files) {
      const name = enc(f.name), data = f.data instanceof Uint8Array ? f.data : enc(String(f.data)), crc = crc32(data), h = new Uint8Array(30 + name.length), d = new DataView(h.buffer);
      d.setUint32(0, 0x04034b50, true); d.setUint16(4, 20, true); d.setUint16(6, 0x800, true); d.setUint16(12, 0x21, true); d.setUint32(14, crc, true); d.setUint32(18, data.length, true); d.setUint32(22, data.length, true); d.setUint16(26, name.length, true); h.set(name, 30);
      const c = new Uint8Array(46 + name.length), e = new DataView(c.buffer);
      e.setUint32(0, 0x02014b50, true); e.setUint16(4, 20, true); e.setUint16(6, 20, true); e.setUint16(8, 0x800, true); e.setUint16(14, 0x21, true); e.setUint32(16, crc, true); e.setUint32(20, data.length, true); e.setUint32(24, data.length, true); e.setUint16(28, name.length, true); e.setUint32(42, off, true); c.set(name, 46);
      parts.push(h, data); cen.push(c); off += h.length + data.length;
    }
    const cl = cen.reduce((s, c) => s + c.length, 0), end = new Uint8Array(22), d = new DataView(end.buffer);
    d.setUint32(0, 0x06054b50, true); d.setUint16(8, files.length, true); d.setUint16(10, files.length, true); d.setUint32(12, cl, true); d.setUint32(16, off, true);
    const out = new Uint8Array(off + cl + 22); let o = 0; for (const p of parts.concat(cen, [end])) { out.set(p, o); o += p.length; } return out;
  }

  /* ---------- gif: one palette for the whole film (median cut), plain LZW ---------- */
  function palette(datas, max) {
    const px = []; let total = 0; for (const d of datas) total += d.length/4; const step = Math.max(1, Math.floor(total/60000));
    for (const d of datas) for (let i = 0; i < d.length; i += 4*step) px.push([d[i], d[i + 1], d[i + 2]]);
    let boxes = [px];
    while (boxes.length < max) {
      let bi = -1, br = 0, bc = 0;
      boxes.forEach((b, i) => { if (b.length < 2) return; for (let c = 0; c < 3; c++) { let lo = 255, hi = 0; for (const p of b) { if (p[c] < lo) lo = p[c]; if (p[c] > hi) hi = p[c]; } const r = (hi - lo)*Math.sqrt(b.length); if (r > br) { br = r; bi = i; bc = c; } } });
      if (bi < 0 || br === 0) break;
      const b = boxes[bi].sort((p, q) => p[bc] - q[bc]), m = b.length >> 1; boxes.splice(bi, 1, b.slice(0, m), b.slice(m));
    }
    return boxes.map(b => { const s = [0, 0, 0]; for (const p of b) { s[0] += p[0]; s[1] += p[1]; s[2] += p[2]; } return s.map(v => Math.round(v/Math.max(1, b.length))); });
  }
  function lzw(idx, out) {
    const MIN = 8, CLEAR = 256, END = 257; let size = MIN + 1, next = END + 1, cur = 0, bits = 0, dict = new Map(); const buf = [];
    const put = c => { cur |= c << bits; bits += size; while (bits >= 8) { buf.push(cur & 255); cur >>>= 8; bits -= 8; } };
    put(CLEAR); let pre = idx[0];
    for (let i = 1; i < idx.length; i++) { const k = idx[i], key = pre*256 + k, hit = dict.get(key);
      if (hit !== undefined) { pre = hit; continue; }
      put(pre); dict.set(key, next++);
      if (next > (1 << size) && size < 12) size++;
      if (next >= 4095) { put(CLEAR); dict = new Map(); size = MIN + 1; next = END + 1; }
      pre = k; }
    put(pre); put(END); if (bits > 0) buf.push(cur & 255);
    out.push(MIN); for (let i = 0; i < buf.length; i += 255) { const n = Math.min(255, buf.length - i); out.push(n); for (let j = 0; j < n; j++) out.push(buf[i + j]); } out.push(0);
  }
  // frames: canvases of one size (drawn on a solid background). delay in ms.
  function gif(frames, o) {
    o = o || {}; const w = frames[0].width, h = frames[0].height, delay = Math.max(2, Math.round((o.delay || 60)/10));
    const datas = frames.map(c => c.getContext('2d').getImageData(0, 0, w, h).data), pal = palette(datas, o.colors || 256);
    while (pal.length < 256) pal.push([0, 0, 0]);
    const cache = new Int16Array(32768).fill(-1), near = (r, g, b) => { const k = (r >> 3) << 10 | (g >> 3) << 5 | b >> 3; let v = cache[k]; if (v >= 0) return v; let bd = 1e9; for (let i = 0; i < 256; i++) { const p = pal[i], d = (p[0] - r)*(p[0] - r) + (p[1] - g)*(p[1] - g) + (p[2] - b)*(p[2] - b); if (d < bd) { bd = d; v = i; } } cache[k] = v; return v; };
    const out = []; const w16 = v => out.push(v & 255, v >> 8);
    out.push(...enc('GIF89a')); w16(w); w16(h); out.push(0xF7, 0, 0); for (const p of pal) out.push(p[0], p[1], p[2]);
    out.push(0x21, 0xFF, 11, ...enc('NETSCAPE2.0'), 3, 1, 0, 0, 0);
    for (const d of datas) { const idx = new Uint8Array(w*h); for (let i = 0, j = 0; i < d.length; i += 4, j++) idx[j] = near(d[i], d[i + 1], d[i + 2]);
      out.push(0x21, 0xF9, 4, 0); w16(delay); out.push(0, 0, 0x2C); w16(0); w16(0); w16(w); w16(h); out.push(0); lzw(idx, out); }
    out.push(0x3B); return Uint8Array.from(out);
  }

  /* ---------- the pictures ---------- */
  const fit = (x, src, cx, cy, cw, ch, pad) => { const k = Math.min((cw - 2*pad)/src.width, (ch - 2*pad)/src.height), w = src.width*k, h = src.height*k; x.drawImage(src, cx + (cw - w)/2, cy + (ch - h)/2, w, h); };
  // a grid of things, each on its own colour; f picks the frame of the turn
  function grid(items, f, o) {
    const c = cnv(o.w, o.h), x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.fillStyle = '#fff'; x.fillRect(0, 0, o.w, o.h);
    const cw = o.w/o.cols, ch = (o.h - (o.strip || 0))/o.rows;
    items.slice(0, o.cols*o.rows).forEach((it, i) => { const cx = (i % o.cols)*cw, cy = Math.floor(i/o.cols)*ch; x.fillStyle = VIBRANT[(i + (o.shift || 0)) % VIBRANT.length]; x.fillRect(Math.round(cx), Math.round(cy), Math.ceil(cw), Math.ceil(ch));
      fit(x, it.frames[f % it.frames.length], cx, cy, cw, ch, o.pad == null ? 6 : o.pad); });
    if (o.strip && o.logo) { const k = Math.min((o.strip - 36)/o.logo.height, (o.w - 60)/o.logo.width), w = o.logo.width*k, h = o.logo.height*k; x.drawImage(o.logo, (o.w - w)/2, o.h - o.strip + (o.strip - h)/2, w, h); }
    return c;
  }
  const loadImg = async src => { let url = src;
    if (/\.svg$/.test(src)) try { let t = await (await fetch(src)).text(); const vb = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(t); if (vb && !/<svg[^>]*\swidth=/.test(t)) t = t.replace('<svg ', `<svg width="${vb[1]}" height="${vb[2]}" `); url = URL.createObjectURL(new Blob([t], { type: 'image/svg+xml' })); } catch (e) {}   // a picture with a size of its own, so a canvas can draw it
    return new Promise(ok => { const im = new Image(); im.onload = () => ok(im); im.onerror = () => ok(null); im.src = url; }); };
  const colsFor = (n, wide) => { let best = 1, bs = -1; for (let c = 1; c <= n; c++) { const r = Math.ceil(n/c), fill = n/(c*r), ar = c/r, s = fill - Math.abs(Math.log(ar/wide))*.35; if (s > bs) { bs = s; best = c; } } return best; };

  function pageMd(o, n) {
    const tags = (o.tags || []).slice(0, 10), bullets = o.bullets || [`${n} ${o.what || 'models'} as .glb files`, 'One texture per model, ready for any engine', 'Use them in your own games, free or sold'];
    return `# ${o.title}\n\nThe words and settings for the itch.io page. Save it as a **Draft**: the owner publishes it himself.\n\n` +
      `## Settings\n\n- Kind of project: Assets\n- Classification: Game assets\n- Pricing: paid, $${o.price || '4.99'} minimum, with \`upload/${o.slug}-free.zip\` marked "This file is a demo"\n- Uploads: \`upload/${o.slug}-full.zip\`, \`upload/${o.slug}-free.zip\`\n- Cover image: \`media/cover.gif\` (630 x 500; \`media/cover.png\` if the GIF is refused)\n- Screenshots: every \`media/screenshot-N.png\`\n- AI generation disclosure: Yes (Graphics, Code)\n- Tags: ${tags.join(', ') || 'none given'}\n- Theme: background #ffffff, no background image\n- Visibility: Draft\n\n` +
      `## Description\n\nIn this order: the Grug Digital logo, \`media/all.gif\`, then:\n\n${o.blurb || `${n} ${o.what || 'models'} for your game.`}\n\n**What you get**\n\n${bullets.map(b => '- ' + b).join('\n')}\n\nThe free download has ${o.free} of them to try.\n\n` +
      `## What is in the pack\n\n${o.items.map((it, i) => `${i + 1}. ${it.name}${i < o.free ? ' (free)' : ''}`).join('\n')}\n`;
  }

  async function kit(o) {
    const items = o.items || []; if (!items.length) throw new Error('GrugItchMedia.kit needs items: [{ name, frames: [canvas…] }].');
    o.slug = slugOf(o.slug || o.title); o.free = Math.min(items.length, o.free == null ? 3 : o.free);
    const logo = await loadImg(o.logo || LOGO), T = items[0].frames.length, files = [], still = Math.round(T*.09);
    // the cover: up to six on a grid, the logo on a white strip; and the same, turning
    const nc = Math.min(6, items.length), cc = nc <= 3 ? nc : nc === 4 ? 2 : 3, cov = f => grid(items, f, { w: 630, h: 500, cols: cc, rows: Math.ceil(nc/cc), strip: 80, logo, pad: 4 });
    files.push({ name: 'media/cover.png', data: await png(cov(still)) });
    files.push({ name: 'media/cover.gif', data: gif(Array.from({ length: T }, (_, f) => cov(f)), { delay: o.delay || 70 }) });
    // everything in the pack, turning
    { const cols = Math.min(8, colsFor(items.length, 1.6)), rows = Math.ceil(items.length/cols), cell = Math.max(96, Math.min(200, Math.floor(960/cols)));
      files.push({ name: 'media/all.gif', data: gif(Array.from({ length: T }, (_, f) => grid(items, f, { w: cols*cell, h: rows*cell, cols, rows, pad: 4 })), { delay: o.delay || 70 }) }); }
    // screenshots: up to eight a picture, five pictures at most, each from a different side
    { const pages = Math.min(5, Math.ceil(items.length/8)), per = Math.min(8, Math.ceil(items.length/pages));   // spread evenly, so the last one isn't left with two
      for (let s = 0; s < pages; s++) { const part = items.slice(s*per, s*per + per); if (!part.length) break; const cols = part.length <= 3 ? part.length : Math.ceil(part.length/2), rows = Math.ceil(part.length/cols);
        files.push({ name: `media/screenshot-${s + 1}.png`, data: await png(grid(part, still + s*2, { w: 1280, h: 720, cols, rows, shift: s*3, pad: 14 })) }); } }
    const models = o.models || [];
    if (models.length) { const per = models.length/items.length, extra = o.extra || [];
      files.push({ name: `upload/${o.slug}-full.zip`, data: zip(models.concat(extra)) });
      if (o.free) files.push({ name: `upload/${o.slug}-free.zip`, data: zip(models.slice(0, Math.round(o.free*per)).concat(extra)) }); }
    files.push({ name: 'page.md', data: enc(pageMd(o, items.length)) });
    return { slug: o.slug, files, list: files.map(f => ({ name: f.name, kb: Math.round(f.data.length/1024) })), download() { download(o.slug + '-itch-kit.zip', zip(files)); return o.slug + '-itch-kit.zip'; } };
  }
  function download(name, bytes) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([bytes])); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000); }

  window.GrugItchMedia = { VIBRANT, kit, gif, zip, png, grid, download, slug: slugOf };
})();
