// A still picture of a bed on a square that is see-through, with its soft shadow: for My pack, the pack's own icon, the choices, and the big view where there is no WebGL.
import { make } from '../gen/index.js'; import { solid } from './quads.js'; import { TALL, VIEW, photo } from './photo.js';
export const still = (item, w, h, rays = 12) => { const r = make(item, { rays }); return photo(solid(r), { S: r.sheet.S, px: r.sheet.px }, w, h, r.it.params.over === 'none' ? VIEW : TALL); };
