// What the horse and the horse armor parts share: the horse in the pack, its picture, its boxes for the 3D view and the small pictures, on the shape both makers use (../horse-armor-maker/gen/shared/horse-shape.js).
import S from '../horse-armor-maker/gen/shared/horse-shape.js'; import { KEYS, clean } from '../horse-maker/page/items.js'; import { hand, canvas } from './work.js';
export const slot = k => 'horses/' + k, painter = hand('/static/pack-shack/horses/worker.js');   // off the page's thread
const kept = new Map(), PLAIN = Object.assign(S.plain(), { id: '' });
/* the picture the game puts on a horse. A promise of { width, height, data, kind: 'horse', id: another one for every look } */
export function coat(code, size) { const id = code + ' ' + size; if (!kept.has(id)) { if (kept.size > 40) kept.clear(); const p = painter.ask({ job: { what: { code, size, tex: true } } }).then(d => ({ ...d.r, kind: 'horse', id })); kept.set(id, p); p.catch(() => kept.delete(id)); } return kept.get(id); }
/* the first horse in the pack, or null */
export const horse = host => { for (const k of KEYS) { const c = clean(host.items()[slot(k)]); if (c) return { key: k, ...c.params }; } return null; };
/* what stands there: the visitor's own horse, or a light gray one when that part was skipped */
export const under = host => { const h = horse(host); return h ? coat(h.code, h.size).catch(() => PLAIN) : Promise.resolve(PLAIN); };
/* pictures over each other -> what ../tool-maker/page/pet.js draws. An armor that lies exactly on the coat stands out a hair more */
export const scene = L => ({ layers: L.map(t => { const own = t.kind !== 'horse'; return { width: t.width, height: t.height, data: t.data, boxes: S.BOXES.map(b => ({ at: b.at, faces: S.faces(b, own ? b.g + (b.g === b.h && b.g > 0 ? .03 : 0) : b.h) })) }; }), poses: S.POSES, pose: 'stand' });
/* a square picture, see-through round the horse */
export function photo(L, n) { const Q = 2, N = n * Q, r = S.render(L, { width: N, height: N, yaw: 52, pitch: 14, soft: .35, scale: N / 41, x: 0, y: N * .015 }), big = canvas({ w: N, h: N, px: r.data }), c = document.createElement('canvas'); c.width = c.height = n; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(big, 0, 0, n, n); return c; }
