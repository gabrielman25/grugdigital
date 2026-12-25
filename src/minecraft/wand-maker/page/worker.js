// Draws the wands and makes their files off the page's thread.
/* asks: { n, item }   { n, photo: item, view, skin, yaw, w, h } for places without 3D   { n, pic: item, size }   { n, face: a head }   { n, bit: a setting, look }   { n, job: 'pack' | 'part' | 'models', list, name, format, version, more }
   answers: { n, wand: { groups, display, ... } }   { n, w, h, px }   { n, step } ... { n, zip } or { n, part }   or { n, err } */
import { clean } from './items.js'; import { models, pack, part, picture, zip } from './packs.js'; import { bit, face, photo, solid } from './views.js';
self.onmessage = e => { const { n, item, pic, size, job } = e.data, say = (m, t) => self.postMessage({ n, ...m }, t || []), step = i => say({ step: i }), show = p => say(p, [p.px.buffer]); try {
  if (job === 'part') return say({ part: part(e.data, step) });
  if (job) { const z = zip((job === 'models' ? models : pack)(e.data, step)); return say({ zip: z }, [z.buffer]); }
  if (pic) return show({ w: size, h: size, px: picture(pic, size) });
  if (e.data.bit) return show(bit(e.data));
  if (e.data.face) return show(face(e.data.face));
  if (e.data.photo) return show(photo({ ...e.data, photo: clean(e.data.photo) }));
  const wand = solid(clean(item)); say({ wand }, wand.groups.flatMap(g => [g.data.buffer, ...(g.px.byteLength === g.px.buffer.byteLength ? [g.px.buffer] : [])])); } catch (err) { say({ err: String(err?.stack || err) }); } };
