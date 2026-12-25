// Something that stands on the ground beside the player: a shulker box whose lid opens, a bed to lie down in. The skin converter's parts give it (../../flow/shulker.js, ../../flow/bed.js): its parts, where it stands and how its parts move,
// so nothing about boxes and beds is in here.
import { X } from '../gen/view.js'; import { Prop } from './prop.js';
const SLOW = 900;   // milliseconds from shut to open, slow at both ends
export class Stand {
  constructor(group) { this.group = group; this.group.visible = false; this.props = []; this.on = false; this.to = 0; this.k = 0; }
  /* how: { parts: [groups as prop.js takes them], at: [x, z, turned by], size: [wide, high, deep] for its shadow, moves(open): where each part is, in blocks, lie: where a player lies in it, or nothing } */
  wear(how) { this.on = true; if (this.how === how) return; this.how = how; how.parts.forEach((groups, i) => { const p = this.props[i] ||= new Prop(0, true); if (!p.group.parent) this.group.add(p.group); p.group.visible = true; p.wear(p.of?.[0] === groups ? p.last : (p.of = [groups], { groups })); }); this.props.slice(how.parts.length).forEach(p => { p.group.visible = false; }); }
  open(y) { this.to = y ? 1 : 0; }
  get lies() { return this.on && this.to === 1 && this.how?.lie || null; }
  pass(dt, still) { if (!this.on || this.k === this.to) return false; const d = still ? 1 : dt / SLOW; this.k = this.to > this.k ? Math.min(1, this.k + d) : Math.max(0, this.k - d); return true; }
  /* turned: how the player and all around it are turned. Gives back where its own corner is */
  put(turned) { const [x, z, a] = this.how.at, W = X.chain(turned, X.move(x, 0, z), X.rot(0, a, 0)), M = this.how.moves(this.k * this.k * (3 - 2 * this.k)); this.props.forEach((p, i) => { if (M[i]) p.at(X.chain(W, M[i])); }); return W; }
}
