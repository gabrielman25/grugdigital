// Skins from anywhere: a file, the one the converter left in this browser, one of ours. They are only read here and never sent anywhere.
import { goodSize, pngSize, SkinError } from '../src/papercraft.js';
const KEPT = 'grug.myskin.v1', DATA = /^data:image\/png;base64,([A-Za-z0-9+/]{40,4000000}={0,2})$/;
// a picture's own pixels. The size is looked up in the file's first bytes, before the browser opens it
export async function pixels(blob) {
  if (!blob || blob.size > 8e6) throw new SkinError('size', 'too big'); const s = pngSize(new Uint8Array(await blob.slice(0, 40).arrayBuffer())); if (!s) throw new SkinError('png', 'no PNG'); if (!goodSize(s.width, s.height)) throw new SkinError('size', `${s.width} x ${s.height}`);
  const url = URL.createObjectURL(blob); try { const i = new Image(); await new Promise((ok, no) => { i.onload = ok; i.onerror = () => no(new SkinError('pixels', 'broken')); i.src = url; }); const c = document.createElement('canvas'); c.width = s.width; c.height = s.height; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(i, 0, 0); return { pixels: g.getImageData(0, 0, s.width, s.height).data, width: s.width, height: s.height }; } finally { URL.revokeObjectURL(url); }
}
export const unpack = data => { const m = DATA.exec(data); if (!m) return null; const b = atob(m[1]), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return new Blob([u], { type: 'image/png' }); };
// the visitor's own character from the converter: { v: 1, png, slim, at, other }. Anything can change what a browser keeps, so all of it is looked at first
export async function kept() { try { const o = JSON.parse(localStorage.getItem(KEPT)); if (!o || o.v !== 1 || typeof o.png !== 'string') return null; const b = unpack(o.png); return b && { ...await pixels(b), slim: o.slim === true }; } catch { return null; } }
