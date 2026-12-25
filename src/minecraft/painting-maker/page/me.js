// The visitor's own Roblox character as the first picture. The skin converter (/skins/) keeps the character's picture in this browser when it makes a skin of it; here it is stood in a landscape, so that it is a
// painting at once. Nothing of it is sent anywhere, and the player's name is not kept with it.
/* localStorage 'grug.myavatar.v1' = { v: 1, png: a data URL of the character cut out, 420 pixels high or so, at: when it was made }. skins/index.html writes it, this file reads it. No name in it, on purpose.
   The picture made of it is kept like any other one of the visitor's own (store.js), as kind 'me' with the id me<at><which backdrop>: a character that is converted later is another picture, and the paintings with the
   earlier one stay as they are. */
import * as store from './store.js'; import { pack } from './photo.js'; import { source, draw } from './packs.js'; import { clean } from './items.js'; import { ready as styled } from '../gen/spec.js';
export const KEY = 'grug.myavatar.v1', NAME = 'My Roblox character', CANVAS = 'pointer', FRAME = 'museum';
const ART = '/static/pack-shack/paintings/art/', SIZE = 1024, BACK = ['woods', 'crystals', 'ridge', 'valley'];   // the ready-made landscapes it can stand in, the first one first
/* what the converter left: { png: bytes, at }, or null. It is somebody else's place to write, so nothing in it is taken for granted */
let known = ['', null]; function left() { let s = ''; try { s = localStorage.getItem(KEY) || ''; } catch { } if (known[0] === s) return known[1]; let me = null;
  try { const o = JSON.parse(s), m = /^data:image\/png;base64,([A-Za-z0-9+/]{100,1400000}={0,2})$/.exec(o?.png), at = o?.at; if (m && Number.isInteger(at) && at > 1e12 && at < 1e14) { const b = Uint8Array.from(atob(m[1]), c => c.charCodeAt(0)), v = new DataView(b.buffer), w = v.getUint32(16), h = v.getUint32(20); if (v.getUint32(0) === 0x89504e47 && w > 15 && h > 15 && w <= 1024 && h <= 1024) me = { b, at }; } } catch { }
  known = [s, me]; return me; }
const idOf = (me, i) => 'me' + me.at.toString(36) + 'abcdefgh'[i];
/* its pictures, one for each backdrop: ['own:me...', ...]. Empty when there is no character */
export const pics = () => { const me = left(); return me ? BACK.map((_, i) => 'own:' + idOf(me, i)) : []; };
const image = async src => { const i = new Image(); i.src = src; await i.decode(); return i; }, canvas = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h });
/* the lines of a face are a few pixels wide and would be gone at x16, so on the head every dark spot grows a little into what is around it */
function faces(c, x, y, w, h) { const q = canvas(c.width, c.height), g = q.getContext('2d'), n = Math.max(1, Math.round(h * .006)), top = h > w * .9 ? h * .34 : h * .8; g.drawImage(c, 0, 0); g.globalCompositeOperation = 'darken'; for (const [a, b] of [[-n, 0], [n, 0], [0, n]]) g.drawImage(c, a, b); g.globalCompositeOperation = 'destination-in'; g.drawImage(c, 0, 0); const d = c.getContext('2d'); d.drawImage(q, x, y, w, top, x, y, w, top); }
let cut = null; const figure = me => { if (cut?.me === me) return cut.p; const p = (async () => { const u = URL.createObjectURL(new Blob([me.b], { type: 'image/png' })); try { const i = await image(u), c = canvas(i.naturalWidth, i.naturalHeight), g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(i, 0, 0);
  // what is drawn of it, and whether it is a whole figure or one cut off at the bottom (a head and shoulders)
  const { width: w, height: h } = c, a = g.getImageData(0, 0, w, h).data; let x0 = w, x1 = -1, y0 = h, y1 = -1; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (a[(y * w + x) * 4 + 3] > 24) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } if (x1 < x0) throw new Error('empty');
  faces(c, x0, y0, x1 - x0 + 1, y1 - y0 + 1); let foot = 0; for (let x = x0; x <= x1; x++) if (a[(Math.max(y0, y1 - 2) * w + x) * 4 + 3] > 24) foot++; return { c, x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1, bust: foot > (x1 - x0) * .62 && (x1 - x0) > (y1 - y0) * .7 }; } finally { URL.revokeObjectURL(u); } })(); cut = { me, p }; p.catch(() => { cut = null; }); return p; };
/* the picture: size x size. A whole figure stands from .29 to .85 of its height; focus('me') in gen/picture.js knows that */
async function scene(me, i, size) { const f = await figure(me), land = await image(ART + BACK[i] + '.webp'), c = canvas(size, size), g = c.getContext('2d'), s = Math.min(land.naturalWidth, land.naturalHeight); g.imageSmoothingQuality = 'high'; g.drawImage(land, (land.naturalWidth - s) / 2, (land.naturalHeight - s) / 2, s, s, 0, 0, size, size);
  const H = f.bust ? .71 : .56, k = Math.min(size * H / f.h, size * .8 / f.w), w = f.w * k, h = f.h * k, x = (size - w) / 2, y = size * (f.bust ? 1 : .85) - h;
  if (!f.bust) { g.save(); g.translate(size / 2, y + h - size * .008); g.scale(1, .2); const r = w * .62, q = g.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, 'rgba(20,16,30,.6)'); q.addColorStop(.6, 'rgba(20,16,30,.42)'); q.addColorStop(1, 'rgba(20,16,30,0)'); g.fillStyle = q; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); }
  g.drawImage(f.c, f.x, f.y, f.w, f.h, x, y, w, h); return c; }
/* the pixels behind any pic, like source() in packs.js. A character's picture that isn't kept yet is made and kept first */
export async function load(pic) { const s = await source(pic); if (s) return s; const i = pics().indexOf(pic); if (i < 0) return null; const c = await scene(left(), i, SIZE), p = await pack(c); await store.keep({ id: pic.slice(4), kind: 'me', name: '', at: left().at, ...p }); return source(pic); }
/* a small one to pick from: a data URL */
export const thumb = async (i, n = 200) => { const me = left(), b = await scene(me, i, 512), c = canvas(n, n), g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(b, 512 * .13, 512 * .24, 512 * .74, 512 * .74, 0, 0, n, n); return c.toDataURL('image/jpeg', .86); };
/* its colors all stay: among a few, a light face takes on some of the landscape's. Another picture goes back to 'some' */
export const colors = (kind, p) => kind === 'me' ? 'all' : p.kind === 'me' ? 'some' : p.colors;
/* the finished painting it starts as, like ready() in items.js */
export const ready = (i = 0) => { const pic = pics()[i]; return pic ? { canvas: CANVAS, item: clean({ t: 'painting', name: NAME, params: { pic, kind: 'me', seed: 'me', density: 16, at: null, colors: 'all', frame: styled(FRAME) } }) } : null; };
/* that painting on its card, as cards.mjs draws the others: a canvas of 400 x 320, for the card in the catalog (static/pack-shack/catalog.js loads this file as window.GrugMe when there is a character) */
export async function card() { const r = ready(); if (!r) return null; const b = await scene(left(), 0, 512), g = b.getContext('2d'), p = draw(r.item, { w: 512, h: 512, px: g.getImageData(0, 0, 512, 512).data }, r.canvas), c = canvas(p.w, p.h), o = canvas(400, 320), q = o.getContext('2d'), k = Math.floor(Math.min(330 / p.w, 266 / p.h)), w = p.w * k, h = p.h * k; c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(p.px), p.w, p.h), 0, 0);
  q.imageSmoothingEnabled = false; q.shadowColor = 'rgba(31,26,23,.36)'; q.shadowBlur = 14; q.shadowOffsetX = 3; q.shadowOffsetY = 9; q.drawImage(c, (400 - w) / 2, (320 - h) / 2, w, h); return o; }
/* taken out of this browser, for good: what the converter kept, and all pictures made of it */
export async function forget() { const L = pics(); try { localStorage.removeItem(KEY); } catch { } for (const p of L) await store.drop(p.slice(4)); }
