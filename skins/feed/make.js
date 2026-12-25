/* The feed's skins: whole ones (head, shirt, pants, shoes), made from settings by the Minecraft skin generator. No page code here.
   outfit.js, tops.js, medieval.js, military.js, bottoms.js, kit.js, folds.js and clothes.js (its random.js) are that generator's body half, unchanged but for
   where they import from; its head half is ../experimental/heads/, so new hats, hair and faces there show up here by themselves.
   Runs in worker.js, so a slow phone doesn't notice; feed.js imports it itself where a browser has no module workers. */
import { randomOutfit } from './clothes.js';
import { makeSkin } from './outfit.js';
import { rng } from '../experimental/heads/color.js';
const RED = '#c2412f';
// a new one: its settings and its 64 x 64 picture
export function fresh(seed) {
  const o = randomOutfit(seed, { set: rng('kind-' + seed).weigh({ street: 8, medieval: 2 }) });
  if (o.head.iris === RED) o.head.iris = '#6b4022';
  return { o, px: makeSkin(o).rgba() };
}
/* the same one for the converter: the body in both sizes with both arms, in this skin tone. The page puts the head on it (and what belongs to
   the head: hair on the shoulders, a long beard, a necklace), so those can still be changed */
export function dress(o, tone) {
  const p = { ...o, head: { ...o.head, skin: tone || o.head.skin, hair: 'bald', beard: 'none' }, neck: { ...o.neck, neck: 'none' } }, out = [];
  for (const size of [64, 128]) for (const slim of [false, true]) out.push({ size, slim, px: makeSkin(p, { size, slim }).rgba() });
  return out;
}
