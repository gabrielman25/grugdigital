// What the wolf, the wolf armor and the cat parts share: the animals' pictures, their boxes for the 3D view and the small pictures, on Pack Shack's own pet drawings (../pet-maker/art/).
import W from '../pet-maker/page/art.js'; import { clean } from '../pet-maker/page/items.js';
export { W, clean }; export const IN = W.inside, SUIT = 'wolf-armor/wolf_armor';
export const newSeed = () => 1 + Math.floor(Math.random() * 99999), read = (host, k) => { const it = host.items()[k]; return it && clean(it)?.params; };
const kept = new Map(), red = IN.paint.hex(IN.dye.DYES[5][1]);
export const tex = p => { const k = p.size + p.code; if (!kept.has(k)) { if (kept.size > 90) kept.clear(); kept.set(k, p.code.startsWith('cat.') ? W.cat(p) : W.make(p)); } return kept.get(k); };
export const worn = (list, size) => { const t = IN.dye.layer(list, size / 8); return { width: t.w, height: t.h, data: t.px, tint: red }; }, armor = (code, size) => W.armor({ code, size }).base, band = (id, size) => ({ ...W.catCollar(id, { size }), tint: red });
const dyed = t => { if (!t.tint) return t.data; const d = new Uint8Array(t.data); for (let i = 0; i < d.length; i += 4) for (let k = 0; k < 3; k++) d[i + k] = d[i + k] * t.tint[k] / 255; return d; };
/* the pictures over each other -> what ../tool-maker/page/pet.js draws. cat: on the cat's boxes */
export function scene(L, cat) { const B = cat ? IN.cats.MODEL.BOXES : IN.model.BOXES; return { layers: L.map((t, i) => ({ width: t.width, height: t.height, data: dyed(t), boxes: B.map(b => ({ at: b.at, faces: IN.model.faces(b, t.grow || i * .01) })) })), poses: (cat ? IN.cats.MODEL : IN.model).POSES }; }
export function photo(L, view = { yaw: 38, pitch: 16, scale: 3.5, x: -3, y: 2 }, w = 96, h = 96) { const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').putImageData(new ImageData(W.render(L, { width: w, height: h, ...view }).data, w, h), 0, 0); return c; }
// without a graphics card: a large one
export const flat = (L, cat) => photo(L, cat ? { yaw: 36, pitch: 16, scale: 13, x: 0, y: 0 } : { yaw: 38, pitch: 16, scale: 14, x: -12, y: 8 }, 384, 384);
/* its voice, made here too. play(kinds, group, voice) */
let ac = null, at = 0, singing = null; export function sing(kind, voice) { const G = kind.GROUPS, g = G[at++ % G.length][1]; ac ||= new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); const d = kind.make(voice, g[0]), b = ac.createBuffer(1, d.length, kind.RATE || IN.sound.RATE), s = ac.createBufferSource(), v = ac.createGain(); b.getChannelData(0).set(d); s.buffer = b; v.gain.value = .3; s.connect(v); v.connect(ac.destination); try { singing?.stop(); } catch { } singing = s; s.start(); }
