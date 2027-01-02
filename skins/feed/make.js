/* The feed's skins: whole ones (head, shirt, pants, shoes), made from settings by the Minecraft skin generator. No page code here.
   outfit.js, tops.js, medieval.js, military.js, bottoms.js, kit.js, folds.js and clothes.js (its random.js) are that generator's body half, unchanged but for
   where they import from; its head half is ../experimental/heads/, so new hats, hair and faces there show up here by themselves.
   Runs in worker.js, so a slow phone doesn't notice; feed.js imports it itself where a browser has no module workers. */
import { randomOutfit } from './clothes.js';
import { makeSkin } from './outfit.js';
import { Skin } from '../experimental/heads/core.js';
import { drawHead, drawNeck } from '../experimental/heads/head/index.js';
import { rng } from '../experimental/heads/color.js';
const RED = '#c2412f';
// a new one: its settings and its 128 x 128 picture (16x, as the converter starts with). like: { set, tops } for one of a kind, which the
// daily skin asks for (../../my-skins/days.js): the first of this seed's outfits with such a top
export function fresh(seed, like) {
  let o = randomOutfit(seed, { set: like ? like.set : rng('kind-' + seed).weigh({ street: 8, medieval: 2 }) });
  for (let i = 1; like && i < 150 && !like.tops.includes(o.top.kind); i++) o = randomOutfit(seed + '-' + i, { set: like.set });
  if (o.head.iris === RED) o.head.iris = '#6b4022';
  if (o.head.beard === 'long') o.head.beard = 'full';   // it hangs down on the shirt, which the converter's catalog can't do
  // put together as the converter does it, so what is shown is what they get: the body, the head on it, and what hangs down from the neck only where nothing is raised
  const px = bare(o, 128, false), s = new Skin(2); drawHead(s, o.head); drawNeck(s, o.head, o.neck); const h = s.rgba(), top = 32 * 128 * 4;
  px.set(h.subarray(0, top)); for (let i = top; i < h.length; i += 4) if (h[i + 3] && !px[i + 3]) px.set(h.subarray(i, i + 4), i);
  return { o, px };
}
const bare = (o, size, slim, skin = o.head.skin) => makeSkin({ ...o, head: { ...o.head, skin, hair: 'bald', beard: 'none' }, neck: { ...o.neck, neck: 'none', pack: 'none' } }, { size, slim }).rgba();
/* the same one for the converter: the body in both sizes with both arms, in this skin tone. The page puts the head on it, and all that is the
   catalog's (parts(), in feed.js): hair on the shoulders, a necklace, a bag. So each of them is a part there, to change or take off */
export const dress = (o, tone) => [64, 128].flatMap(size => [false, true].map(slim => ({ size, slim, px: bare(o, size, slim, tone || undefined) })));
