// A picture somebody picks, drops or pastes: only normal kinds are taken, it is opened by the browser's own decoder, turned the right way up (phones save them sideways with a note) and drawn afresh,
// so nothing of the file itself stays: no place, no camera, no hidden parts. Its longest side becomes 1024 at most.
const MOST = 1024, BYTES = 40 * 2 ** 20; const KINDS = [[[0xff, 0xd8, 0xff], 'image/jpeg'], [[0x89, 0x50, 0x4e, 0x47], 'image/png'], [[0x47, 0x49, 0x46, 0x38], 'image/gif'], [[0x42, 0x4d], 'image/bmp']];
export class Not extends Error { }
const text = (b, a, n) => String.fromCharCode(...b.subarray(a, a + n));
/* what it is by its first bytes, not by its name */
const kindOf = b => KINDS.find(([m]) => m.every((v, i) => b[i] === v))?.[1] || (text(b, 0, 4) === 'RIFF' && text(b, 8, 4) === 'WEBP' ? 'image/webp' : text(b, 4, 4) === 'ftyp' ? /avi[fs]/.test(text(b, 8, 4)) ? 'image/avif' : /hei|hev|mif|msf/.test(text(b, 8, 4)) ? 'image/heic' : '' : '');
export const TAKES = 'image/png,image/jpeg,image/webp,image/gif,image/avif,image/bmp,image/heic,image/heif';
async function decode(blob) {
  if (self.createImageBitmap) try { return await createImageBitmap(blob, { imageOrientation: 'from-image' }); } catch { }   // sideways photos come upright
  const u = URL.createObjectURL(blob), i = new Image(); try { i.src = u; await i.decode(); return i; } finally { setTimeout(() => URL.revokeObjectURL(u), 1000); }
}
/* file -> { w, h, type, bytes } */
export async function photo(file) {
  if (!file || !file.size) throw new Not('That isn\'t a picture.'); if (file.size > BYTES) throw new Not('That picture is too big. Up to 40 MB works.');
  const kind = kindOf(new Uint8Array(await file.slice(0, 16).arrayBuffer())); if (!kind) throw new Not('That isn\'t a picture. PNG, JPG and WebP work.');
  let i; try { i = await decode(new Blob([file], { type: kind })); } catch { throw new Not(kind === 'image/heic' ? 'This browser can\'t open iPhone HEIC photos. Save it as JPG first.' : 'That picture won\'t open. Try another one.'); }
  const W = i.naturalWidth || i.width, H = i.naturalHeight || i.height; if (!W || !H) throw new Not('That picture won\'t open. Try another one.'); if (Math.max(W, H) / Math.min(W, H) > 20) throw new Not('That picture is too long and thin.');
  const k = Math.min(1, MOST / Math.max(W, H)), w = Math.max(1, Math.round(W * k)), h = Math.max(1, Math.round(H * k)); let from = i, cw = W, ch = H;
  while (cw > w * 2 && ch > h * 2) { cw = Math.ceil(cw / 2); ch = Math.ceil(ch / 2); const c = Object.assign(document.createElement('canvas'), { width: cw, height: ch }), g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(from, 0, 0, cw, ch); from = c; }   // halves first: a big photo shrunk in one go gets rough
  const c = Object.assign(document.createElement('canvas'), { width: w, height: h }), g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.fillStyle = '#f4f1ea'; g.fillRect(0, 0, w, h); g.drawImage(from, 0, 0, w, h); i.close?.(); return pack(c);
}
/* a canvas as it is kept. WebP where the browser can write it */
export async function pack(c) { const b = await new Promise(ok => c.toBlob(ok, 'image/webp', .9)) || await new Promise(ok => c.toBlob(ok, 'image/jpeg', .92)); return { w: c.width, h: c.height, type: b.type, bytes: await b.arrayBuffer() }; }
/* its pixels again: { w, h, px }. In a page or in a worker */
export async function pixels(blob) { const i = await createImageBitmap(blob), w = i.width, h = i.height, c = typeof document === 'undefined' ? new OffscreenCanvas(w, h) : Object.assign(document.createElement('canvas'), { width: w, height: h }), g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(i, 0, 0); i.close?.(); return { w, h, px: g.getImageData(0, 0, w, h).data }; }
