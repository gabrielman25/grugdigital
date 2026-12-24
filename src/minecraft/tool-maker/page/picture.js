// A small still picture of a tool, tilted as in an inventory slot, drawn without a graphics card
import { quads, draw, place, X } from '../gen/view.js'; import { fitted } from './gen.js'; import { order } from './order.js'; import { readPack, frameAt } from './pack.js';
export function picture(item, size = 96) {
  const r = fitted(order(item)), it = readPack({ [`assets/minecraft/models/item/${r.base}.json`]: new TextEncoder().encode(JSON.stringify({ parent: `tools_and_weapons:item/${r.base}` })), ...r.files })[0];
  const tex = Object.fromEntries(Object.entries(it.tex).map(([k, s]) => { const n = s.w * s.h * 4, f = frameAt(s, 20)[0]; return [k.slice(1), { S: s.w, px: s.px.subarray(f * n, f * n + n) }]; }));
  return draw(size, size, [{ quads: quads(it.model, tex), m: X.chain(X.scale(16), place(it.model.display.gui)) }], { view: X.id(), ortho: 16.6 }, { ss: size > 200 ? 2 : 3, light: 'front' });
}
