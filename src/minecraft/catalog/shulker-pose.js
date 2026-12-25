// The shulker box cards: one box, as large as the picture allows. See Poses in README.md.
// Runs in Node for the finished designs (make.mjs), and in a worker for the new ones that come as long as somebody scrolls (shulker-maker/page/fresh.js).
import { boxQuads, make, view } from '../shulker-maker/gen/index.js';
export const W = 400, H = 320;
/* turn: from which side, 0 is the front itself. tilt: from how high. open: the lid is up, turned the way the game turns it */
export const POSES = [{ turn: 45, tilt: 30 }, { turn: 32, tilt: 25 }, { turn: 40, tilt: 34, open: 1 }, { turn: 52, tilt: 28 }, { turn: 38, tilt: 32 }, { turn: 45, tilt: 24 }];
const fit = new Map();
/* how large, and how high: worked out once for each pose, from the corners */
function frame(n) {
  if (fit.has(n)) return fit.get(n); const { turn, tilt, open = 0 } = POSES[n], a = turn * Math.PI / 180, b = tilt * Math.PI / 180, P = boxQuads(open).flatMap(q => q.p).map(([x, y, z]) => { x -= 8; y -= 8; z -= 8; return [x * Math.cos(a) + z * Math.sin(a), y * Math.cos(b) - (-x * Math.sin(a) + z * Math.cos(a)) * Math.sin(b)]; });
  const wide = 2 * Math.max(...P.map(p => Math.abs(p[0]))), t = Math.max(...P.map(p => p[1])), l = Math.min(...P.map(p => p[1])), f = { zoom: 16 * Math.min(W * .92 / wide, H * .92 / (t - l)), up: -(t + l) / 2 }; fit.set(n, f); return f;
}
/* a picture of W x H, see-through round the box. m: what gen's make() takes, n: which pose */
export function shoot(m, n = 0, mirror = false) { n %= POSES.length; const { turn, tilt, open = 0 } = POSES[n]; return view(make(m).box, { w: W, h: H, ss: 3, turn: mirror ? -turn : turn, tilt, open, ...frame(n) }).px; }
