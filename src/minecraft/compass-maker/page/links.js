// Links to one exact compass or clock: #trail-phone-compass (a finished one), #K7QX2-clock (the Random one of that seed), #K7QX2.phone-compass (of that kind)
// or #~seed.code-clock (every setting). -x16 before the last part: at x16. The endless part of the catalog links here too.
import { clean as settings } from '../gen/index.js'; import { clean, fields, fromSeed, ready } from './items.js';
const same = (a, b) => a.kind === b.kind && fields(a).every(k => a[k] === b[k]), safe = s => btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''), back = s => atob(s.replace(/-/g, '+').replace(/_/g, '/'));
/* what a link says: a compass or a clock, or null when it isn't one */
export function read(hash) {
  let h; try { h = decodeURIComponent(hash); } catch { return null; } const m = h.match(/^(.+?)(-x16)?-(compass|clock)$/); if (!m) return null; const id = m[1], t = m[3]; let it = null;
  try { if (id[0] === '~') { const [seed, c] = id.slice(1).split('.'); it = clean({ t, name: '', params: { seed: back(seed), look: JSON.parse(back(c)) } }); } else it = ready(id) || fromSeed(id, t); } catch { }
  if (!it || it.t !== t) return null; if (m[2]) it.params.density = 16; return it;
}
/* the shortest link that gives the same one again */
export function link({ t, params: { seed, density, look } }) {
  const p = settings(look), is = it => it && it.t === t && same(p, it.params.look), s = /^[A-Z0-9]{3,12}$/.test(seed) && seed, plain = settings({ kind: p.kind });
  return '#' + (is(ready(seed)) ? seed : s && is(fromSeed(s, t)) ? s : s && is(fromSeed(s + '.' + p.kind, t)) ? s + '.' + p.kind : '~' + safe(seed.replace(/[^\x20-\x7e]/g, '')) + '.' + safe(JSON.stringify(Object.fromEntries(fields(p).filter(k => k === 'kind' || p[k] !== plain[k]).map(k => [k, p[k]]))))) + (density === 16 ? '-x16' : '') + '-' + t;
}
