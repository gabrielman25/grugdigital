// What a painting in My pack is made of, and how it is kept: small and plain. The worker, the editor and the checks all use it.
/* item: { t: 'painting', name, params: { pic, kind, seed, density: 8 | 16 | 32, at: { x, y, zoom } | null, flip, look, light, colors, frame: { every setting in gen/spec.js } } }, kept as paintings/<the game's painting>
   pic: 'art:<a ready-made one>' or 'own:<a picture in this browser>' (store.js). kind: one of KINDS, or of ME
   and { t: 'back', name, params: { surface, color } }, kept as paintings/back: the game has one back for all of them */
import { SPEC, clean as frame, ready as styled } from '../gen/spec.js'; import { LOOKS, COLORS_OF } from '../gen/picture.js'; import { CANVASES, DENSITY } from '../gen/canvases.js'; import { SURFACES } from '../gen/frame.js'; import { COLORS } from '../../shield-maker/gen/colors.js'; import { ART } from '../gen/gallery.js';
const word = (v, n) => typeof v === 'string' ? v.slice(0, n) : '', num = (v, a, b, d) => typeof v === 'number' && Number.isFinite(v) ? Math.min(b, Math.max(a, v)) : d; export const KINDS = { own: 'Mine', land: 'Lands', place: 'Places', face: 'People', thing: 'Things' }, ME = ['me', 'me2', 'me3', 'me4'], tabOf = kind => ME.includes(kind) ? 'own' : kind;   // ME: the visitor's Roblox character (me.js), among their own
const pic = v => typeof v === 'string' && (/^own:[a-z0-9]{6,20}$/.test(v) || v.startsWith('art:') && Object.hasOwn(ART, v.slice(4))) ? v : null;
export function clean(it) {
  const p = it && it.t === 'painting' && it.params; if (!p || typeof p !== 'object' || !pic(p.pic)) return null; const a = p.at && typeof p.at === 'object' ? p.at : null;
  return { t: 'painting', name: word(it.name, 40), params: { pic: p.pic, kind: ME.includes(p.kind) || Object.hasOwn(KINDS, p.kind) ? p.kind : 'own', seed: word(p.seed, 24) || 'A1', density: DENSITY.includes(p.density) ? p.density : 16, at: a ? { x: +num(a.x, 0, 1, .5).toFixed(4), y: +num(a.y, 0, 1, .5).toFixed(4), zoom: +num(a.zoom, 1, 12, 1).toFixed(3) } : null, flip: p.flip === true, look: Object.hasOwn(LOOKS, p.look) ? p.look : 'plain', light: Math.round(num(p.light, -3, 3, 0)), colors: Object.hasOwn(COLORS_OF, p.colors) ? p.colors : 'some', frame: frame(p.frame) } };
}
export const cleanBack = it => { const p = it && it.t === 'back' && it.params; return p && Object.hasOwn(SURFACES, p.surface) && Object.hasOwn(COLORS, p.color) ? { t: 'back', name: 'Back and sides', params: { surface: p.surface, color: p.color } } : null; };
export const isCanvas = k => Object.hasOwn(CANVASES, k);
/* the same text for the same painting, whatever it is called */
export const sig = it => { const c = clean(it); if (!c) return null; const p = c.params; return JSON.stringify([p.pic, p.seed, p.density, p.at, p.flip, p.look, p.light, p.colors, SPEC.map(s => p.frame[s.id])]); };
/* a finished one from the catalog: what it is, and the canvas it goes on */
export const ready = id => { const a = Object.hasOwn(ART, id) && ART[id]; return a ? { canvas: a.canvas, item: clean({ t: 'painting', name: a.name, params: { pic: 'art:' + id, kind: a.kind, seed: id, density: 16, at: null, frame: styled(a.frame) } }) } : null; };
