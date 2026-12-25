// The visitor's own pet, sitting, for the portrait with their Roblox character (me.js). A file of its own (window.GrugPetPicture), because the pet maker's art is big and only needed by those who made a pet.
// The pictures, the pose and the way it is drawn are the pet maker's (../../pet-maker/art/, unchanged): every animal is a wolf's or a cat's shape, and the game has both of them sit.
import W from '../../pet-maker/page/art.js'; const IN = W.inside, VIEW = { width: 460, height: 460, yaw: 24, pitch: 9, pose: 'sit', scale: 16 };
/* p: what me.js found in My pack: { code, size, wear: [...], plate } or { cat, size, collar }. Gives { c: a canvas, x, y, w, h: the part with the pet on it, unit: pixels to a sixteenth of a block } */
export function sitting(p) {
  const size = p.size === 8 ? 8 : 16; let L;
  if (p.cat) L = [W.cat({ code: p.cat, size }), W.catCollar(p.collar, { size, dye: 'red' })]; else { const list = Object.values(IN.dye.worn((Array.isArray(p.wear) ? p.wear : ['collar']).filter(w => IN.dye.WEAR.includes(w)))), t = IN.dye.layer(list, size / 8); L = [W.make({ code: p.code, size }), { width: t.w, height: t.h, data: t.px, tint: IN.paint.hex(IN.dye.DYES[5][1]) }]; if (p.plate) L.push(W.armor({ code: p.plate, size }).base); }
  const r = W.render(L, VIEW), w = r.width, h = r.height, c = Object.assign(document.createElement('canvas'), { width: w, height: h }); c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(r.data), w, h), 0, 0);
  let x0 = w, x1 = -1, y0 = h, y1 = -1; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (r.data[(y * w + x) * 4 + 3] > 24) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } if (x1 < x0) throw new Error('no pet'); return { c, x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1, unit: VIEW.scale / (p.cat ? .8 : 1) };
}
