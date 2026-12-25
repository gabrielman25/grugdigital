// The horse armor cards: the same light gray horse on every card (body.js), in the armor, as large as the picture allows. How it stands: horse-figure.js.
// Runs in Node for the finished designs (make.mjs), and in a worker for the new ones that come as long as somebody scrolls (horse-armor-maker/page/fresh.js).
import A from '../horse-armor-maker/gen/horse-armor.js'; import S from '../horse-armor-maker/gen/shared/horse-shape.js'; import { BODY } from './body.js'; import { H, POSES, W, shootLayers } from './horse-figure.js';
export { H, POSES, W }; const horse = S.plain(BODY);
/* code: the armor's, n: which pose */
export const shoot = (code, n = 0, mirror = false) => shootLayers([horse, ...A.layers(A.make({ code, size: 16 }))], n, mirror);
