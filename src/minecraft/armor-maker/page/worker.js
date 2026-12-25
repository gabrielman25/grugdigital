// Draws the armor and makes its files off the page's thread.
/* asks: { n, worn: { armor, trim, color } }   { n, photo: the same, skin, who, yaw, w, h } for places without 3D   { n, icon: a key, item, size }   { n, chip: trim, color }   { n, look: a part, armor | trim, color }   { n, flat: armor, under }   { n, job: 'pack' | 'part', list, name, format, version, more }
   answers: { n, outer, inner }   { n, w, h, px }   { n, step } ... { n, zip } or { n, part }   or { n, err } */
import { chip, icon, pack, part, picture, worn, zip } from './packs.js'; import { draw, wear } from '../gen/view3d.js'; import { flat, look } from './views.js';
self.onmessage = e => { const { n, job, size } = e.data, say = (m, t) => self.postMessage({ n, ...m }, t || []), step = i => say({ step: i }), pic = p => say({ w: p.w, h: p.h, px: p.px }, [p.px.buffer]); try {
  if (job === 'part') return say({ part: part(e.data, step) });
  if (job) { const z = zip(pack(e.data, step)); return say({ zip: z }, [z.buffer]); }
  if (e.data.worn) { const r = worn(e.data.worn), pick = S => ({ w: S.w, h: S.h, px: S.px.slice() }); return say({ outer: pick(r.outer), inner: pick(r.inner) }); }
  if (e.data.photo) return pic(draw(e.data.w, e.data.h, wear(e.data.skin, [worn(e.data.photo)]), { yaw: e.data.yaw, ss: 2 }));
  if (e.data.look) return pic(look(e.data));
  if (e.data.flat) return pic(flat(e.data));
  if (e.data.chip) return pic(chip(e.data.chip, e.data.color));
  if (size) return pic({ w: size, h: size, px: picture(e.data.icon, e.data.item, size) });
  pic(icon(e.data.icon, e.data.item)); } catch (err) { say({ err: String(err?.stack || err) }); } };
