// The shields' pictures: the same one-color figure (pose.js), with a shield on its arm. The shield is the game's own model, at the size it has in a player's hand.
import { X } from '../tool-maker/gen/view.js'; import { W, H, body, figure, frame, eye } from './pose.js'; import { shieldQuads, HOLD } from '../shield-maker/gen/index.js';
const add = (a, b, k = 1) => a.map((v, i) => v + b[i] * k), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], unit = a => { const l = Math.hypot(...a) || 1; return a.map(v => v / l); }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const SHOULDER = [5.5, 10, 0], FIST = 8.5, SIZE = 1 / .9375 /* a player is drawn at 15/16, what it holds isn't */, GRIP = [0, 0, -2.4] /* the middle of the handle */, R = Math.PI / 180;
/* p: lean, turn, tilt, legs, head: as in pose.js. arm: where the left arm, the one with the shield, points; free: the right one. face: where the front looks.
   roll: how far the shield leans over to the side, in degrees. cam: [round the figure, up]. mirror: the same, on the other arm */
export function stage(p, tex) {
  const at = add(body(p).at(SHOULDER), unit(p.arm), FIST), z = unit(p.face), y0 = unit(add([0, 1, 0], z, -z[1])), x0 = cross(y0, z), r = (p.roll || 0) * R, y = add(y0.map(v => v * Math.cos(r)), x0, Math.sin(r)), x = cross(y, z);
  const flip = p.mirror ? X.scale(-1, 1, 1) : X.id(), f = p.mirror ? v => [-v[0], v[1], v[2]] : v => v;
  // on the other arm everything is turned round, but never the picture on the shield: words stay readable
  const m = X.chain(frame(f(at), p.mirror ? x.map((v, i) => i ? -v : v) : x, f(y), f(z)), X.scale(SIZE), X.move(...GRIP.map(v => -v))), Q = shieldQuads(tex);
  const F = figure(p.mirror ? { ...p, arms: [f(p.arm), f(p.free)], legs: [p.legs[1], p.legs[0]], turn: -(p.turn || 0), tilt: -(p.tilt || 0), head: p.head && [p.head[0], -p.head[1], -(p.head[2] || 0)] } : { ...p, arms: [p.free, p.arm] });
  const cam = { az: p.mirror ? -p.cam[0] : p.cam[0], up: p.cam[1] ?? 8, at: [0, 0, 0], tall: 1 }, V = eye(cam), lo = [1e9, 1e9], hi = [-1e9, -1e9];
  for (const q of Q) for (const v of q.p) { const c = X.pt(V, X.pt(m, v)); for (const k of [0, 1]) { lo[k] = Math.min(lo[k], c[k]); hi[k] = Math.max(hi[k], c[k]); } }
  cam.tall = Math.max((hi[1] - lo[1]) * 1.07, (hi[0] - lo[0]) * 1.07 / W * H); cam.mid = [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2]; 
  return { figure: F, tool: { quads: Q, m }, cam };
}
