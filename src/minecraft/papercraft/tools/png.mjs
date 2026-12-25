// PNG files in Node, only for the tools here: a browser opens them by itself.
import zlib from 'node:zlib'; import { pngSize } from '../src/skin.js';
const crc = b => { let c, n = -1; for (const v of b) { c = (n ^ v) & 255; for (let k = 0; k < 8; k++) c = c & 1 ? (c >>> 1) ^ 0xedb88320 : c >>> 1; n = (n >>> 8) ^ c; } return (n ^ -1) >>> 0; };
export function writePng(px, w, h) {
  const chunk = (t, d) => { const b = Buffer.alloc(12 + d.length); b.writeUInt32BE(d.length); b.write(t, 4); Buffer.from(d).copy(b, 8); b.writeUInt32BE(crc(b.subarray(4, 8 + d.length)), 8 + d.length); return b; };
  const head = Buffer.alloc(13); head.writeUInt32BE(w); head.writeUInt32BE(h, 4); head.set([8, 6, 0, 0, 0], 8); const raw = Buffer.alloc(h * (w * 4 + 1)); for (let y = 0; y < h; y++) raw.set(px.subarray(y * w * 4, (y + 1) * w * 4), y * (w * 4 + 1) + 1);
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', head), chunk('IDAT', zlib.deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}
export function readPng(b) {
  const s = pngSize(b); if (!s) throw new Error('This is not a PNG file.'); const { width: w, height: h } = s, [depth, type, , , lace] = b.subarray(24); if (depth !== 8 || lace) throw new Error('Only plain 8 bit PNG files.');
  let i = 8, data = [], pal, tr; while (i < b.length) { const n = b.readUInt32BE(i), t = b.toString('latin1', i + 4, i + 8), d = b.subarray(i + 8, i + 8 + n); if (t === 'IDAT') data.push(d); if (t === 'PLTE') pal = d; if (t === 'tRNS') tr = d; if (t === 'IEND') break; i += 12 + n; }
  const N = { 0: 1, 2: 3, 3: 1, 4: 2, 6: 4 }[type], raw = zlib.inflateSync(Buffer.concat(data)), W = w * N, cur = new Uint8Array(h * W), out = new Uint8ClampedArray(w * h * 4);
  for (let y = 0; y < h; y++) { const f = raw[y * (W + 1)]; for (let x = 0; x < W; x++) { const a = x >= N ? cur[y * W + x - N] : 0, u = y ? cur[(y - 1) * W + x] : 0, c = x >= N && y ? cur[(y - 1) * W + x - N] : 0, p = a + u - c, pa = Math.abs(p - a), pb = Math.abs(p - u), pc = Math.abs(p - c); cur[y * W + x] = raw[y * (W + 1) + 1 + x] + [0, a, u, (a + u) >> 1, pa <= pb && pa <= pc ? a : pb <= pc ? u : c][f]; } }
  for (let k = 0; k < w * h; k++) { const v = cur.subarray(k * N, k * N + N); out.set(type === 6 ? v : type === 2 ? [...v, 255] : type === 3 ? [...pal.subarray(v[0] * 3, v[0] * 3 + 3), tr && v[0] < tr.length ? tr[v[0]] : 255] : [v[0], v[0], v[0], type === 4 ? v[1] : 255], k * 4); }
  return { pixels: out, width: w, height: h };
}
