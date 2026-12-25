// What the worker does for the editor. The page does it itself where a browser allows no worker.
import { make } from '../gen/index.js'; import { bounds, mesh, painted, solid } from './quads.js'; import { still } from './still.js';
export const jobs = {
  bed({ item, quick }) { const r = make(item, quick ? { shade: false } : {}), Q = solid(r); return { solid: mesh(Q), box: bounds(Q), S: r.sheet.S, px: r.sheet.px, painted: mesh(painted()), flatS: r.flat.w, flat: r.flat.px }; },
  photo({ item, w, h }) { return still(item, w, h); }
};
