// The totem cards: the totem by itself, a little from above, as large as the card allows. Nobody holds it: it is a character already, and in a hand its face would be a few pixels wide. See Poses in README.md.
// Runs in Node for the finished designs (make.mjs), and in a worker for the new ones and for the visitor's own character (totem-maker/page/worker.js).
import { portrait } from '../totem-maker/gen/scene.js';
export const W = 400, H = 320;
/* b: what the generator's build() gives. The sides it is seen from take turns by its name, so a page of them doesn't look like one row of soldiers */
export function card(b, w = W, h = H, ss = 2) { return portrait(b, w, h, { yaw: 26, pitch: 11, ss, room: 1.08 }); }
