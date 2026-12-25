import { zlibSync } from 'fflate';
const T = new Uint32Array(256).map((_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ n >>> 1 : n >>> 1; return n >>> 0; });
const crc = (b, s, e) => { let c = -1; for (let i = s; i < e; i++) c = T[(c ^ b[i]) & 255] ^ c >>> 8; return (c ^ -1) >>> 0; };
// ch: 1 grey, 3 rgb, 4 rgba. Same bytes on every device
export function png(px, w, h, ch, level = 6) {
  const R = w * ch, raw = new Uint8Array((R + 1) * h), cand = [new Uint8Array(R), new Uint8Array(R), new Uint8Array(R)], ty = [1, 2, 4];
  for (let y = 0; y < h; y++) { const o = y * R, sc = [0, 0, 0]; for (let i = 0; i < R; i++) { const v = px[o + i], a = i >= ch ? px[o + i - ch] : 0, b = y ? px[o + i - R] : 0, c = i >= ch && y ? px[o + i - R - ch] : 0, p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c), e = pa <= pb && pa <= pc ? a : pb <= pc ? b : c, x = v - a & 255, z = v - b & 255, q = v - e & 255; cand[0][i] = x; cand[1][i] = z; cand[2][i] = q; sc[0] += x < 128 ? x : 256 - x; sc[1] += z < 128 ? z : 256 - z; sc[2] += q < 128 ? q : 256 - q; } const k = sc[0] <= sc[1] && sc[0] <= sc[2] ? 0 : sc[2] <= sc[1] ? 2 : 1; raw[y * (R + 1)] = ty[k]; raw.set(cand[k], y * (R + 1) + 1); }
  const z = zlibSync(raw, { level }), out = new Uint8Array(57 + z.length), D = new DataView(out.buffer); out.set([137, 80, 78, 71, 13, 10, 26, 10]); let p = 8;
  const chunk = (t, d) => { D.setUint32(p, d.length); for (let i = 0; i < 4; i++) out[p + 4 + i] = t.charCodeAt(i); out.set(d, p + 8); D.setUint32(p + 8 + d.length, crc(out, p + 4, p + 8 + d.length)); p += 12 + d.length; };
  const I = new Uint8Array(13), V = new DataView(I.buffer); V.setUint32(0, w); V.setUint32(4, h); I[8] = 8; I[9] = ch === 1 ? 0 : ch === 3 ? 2 : 6; chunk('IHDR', I); chunk('IDAT', z); chunk('IEND', new Uint8Array(0)); return out;
}
// halve a texture (used for the 1K and 2K versions of a 4K bake). normal: renormalise
export function halve(px, S, ch, normal) { const h = S >> 1, o = new Uint8Array(h * h * ch); for (let y = 0; y < h; y++) for (let x = 0; x < h; x++) { const i = (y * 2 * S + x * 2) * ch, j = i + S * ch, q = (y * h + x) * ch; for (let c = 0; c < ch; c++) o[q + c] = (px[i + c] + px[i + ch + c] + px[j + c] + px[j + ch + c] + 2) >> 2; if (normal) { const a = o[q] - 127.5, b = o[q + 1] - 127.5, c = o[q + 2] - 127.5, l = 127.5 / Math.hypot(a, b, c); o[q] = 127.5 + a * l + .5; o[q + 1] = 127.5 + b * l + .5; o[q + 2] = 127.5 + c * l + .5; } } return o; }
