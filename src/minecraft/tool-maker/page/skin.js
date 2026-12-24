// The visitor's own skin, as the skin converter (/skins/) leaves it in this browser: localStorage 'grug.myskin.v1' = { v: 1, png: a data address, slim, at }.
// It is only read here, never changed and never sent anywhere. Anything can change what a browser keeps, so it is looked at first.
const KEY = 'grug.myskin.v1', DATA = /^data:image\/png;base64,([A-Za-z0-9+/]{40,4000000}={0,2})$/;
const raw = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
// a square PNG, 64 to 1024 across. Its size and its end are looked up in the file before the browser opens it
function good(png) { const m = typeof png === 'string' && DATA.exec(png); if (!m) return 0; try { const h = atob(m[1].slice(0, 32)), n = i => ((h.charCodeAt(i) << 24) | (h.charCodeAt(i + 1) << 16) | (h.charCodeAt(i + 2) << 8) | h.charCodeAt(i + 3)) >>> 0; return h.startsWith('\x89PNG\r\n\x1a\n') && atob(png.slice(-24)).includes('IEND') && n(16) === n(20) && [64, 128, 256, 512, 1024].includes(n(16)) ? n(16) : 0; } catch { return 0; } }
async function pixels(src, slim, mine) {
  const i = new Image(); i.src = src; await i.decode(); const size = i.naturalWidth, c = document.createElement('canvas'); c.width = c.height = size; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(i, 0, 0); const px = g.getImageData(0, 0, size, size).data;
  let seen = 0; for (let k = 3; k < px.length; k += 4) if (px[k]) seen++; if (seen < px.length / 40) throw new Error('an empty skin');   // a real one fills far more
  return { px, size, slim, mine };
}
let from;
/* { px, size, slim, mine }: the visitor's, or ours when there is none or it is broken. null when it is the same as the last time */
export async function skin(ours) {
  const t = raw(); if (t === from) return null; from = t; let o = null; try { o = JSON.parse(t); } catch { }
  if (o && o.v === 1 && good(o.png)) try { return await pixels(o.png, o.slim === true, true); } catch { }
  return pixels(ours, false, false);
}
