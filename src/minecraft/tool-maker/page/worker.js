// Everything heavy, off the page's thread: tools for the 3D view, small pictures, the resource pack and the game files.
/* asks: { n, item, ask, draft }  { n, pic: item, size }  { n, job: 'pack' | 'part' | 'models', list, name, format, version, more }
   answers: { n, files, unit, ms, draft? }, then { n, uses } when asked   { n, px, size }   { n, step, of } ... { n, zip } or { n, part }   or { n, err } */
import { fitted } from './gen.js'; import { order } from './order.js'; import { clean } from './items.js'; import { used } from './used.js'; import { picture } from './picture.js'; import { pack, part, models, zip } from './packs.js';
const files = r => ({ files: { [`assets/minecraft/models/item/${r.base}.json`]: new TextEncoder().encode(JSON.stringify({ parent: `tools_and_weapons:item/${r.base}` })), ...r.files }, unit: r.unit || 1 });
self.onmessage = e => { const { n, item, ask, draft, pic, size, job } = e.data, say = (m, t) => self.postMessage({ n, ...m }, t || []); try {
  if (pic) { const px = picture(clean(pic), size); return say({ px, size }, [px.buffer]); }
  if (job === 'part') { const p = part(e.data, i => say({ step: i })); return say({ part: p }, Object.values(p.files).map(f => f.buffer).filter((b, i, a) => a.indexOf(b) === i)); }
  if (job) { const z = zip((job === 'pack' ? pack : models)(e.data, i => say({ step: i, of: e.data.list.length }))); return say({ zip: z }, [z.buffer]); }
  const it = clean(item), q = order(it); if (draft) say({ draft: true, ...files(fitted({ ...q, finish: false, effect: false })) }); // the unshaded tool first, on a slow device
  const t = performance.now(), r = files(fitted(q)); say({ ...r, ms: performance.now() - t }); if (ask) say({ uses: used(it.t, it.params) }); } catch (err) { say({ err: String(err?.stack || err) }); } };
