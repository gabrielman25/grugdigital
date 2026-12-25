// A gun, a bow or a crossbow in the hands: one model for every step of its load, as the game has them, and the arms that go with it. The skin converter's part gives it (../../flow/weapon.js): the models, and how the
// game holds them (../../weapon-maker/gen/hold.js), so none of that is in here.
import { Prop } from './prop.js';
// in the game's ticks, 20 a second: a bow is drawn after 20, a crossbow loaded after 25. Then it is held for a moment, and rests
const TIME = { bow: 20, crossbow: 25 }, HOLD = 26;
export class Loaded {
  constructor(group) { this.group = group; this.group.visible = false; this.steps = []; this.props = []; this.on = false; this.i = 0; this.t = 0; this.clock = -1; }
  /* how: { steps: [{ groups, display, use, t, at }], the first at rest, kind: 'bow' or 'crossbow', arms(use, t), eyes(use, t) } */
  wear(how) {
    this.on = true; if (this.how === how) return; const rest = this.how?.steps[0] === how.steps[0]; this.how = how; if (!rest) { this.stop(); }
    how.steps.forEach((s, i) => { const p = this.props[i] ||= new Prop(1); if (!p.group.parent) this.group.add(p.group); p.wear(s); }); this.show();
  }
  get full() { return this.how?.steps.length > 1; }
  stop() { this.clock = -1; this.i = 0; this.t = 0; this.show(); }
  load() { if (this.full && this.clock < 0) this.clock = 0; }
  show() { this.props.forEach((p, i) => { p.group.visible = i === this.i; }); }
  // true: another step, or the arms went on. still: for people who asked for less motion it goes to the loaded one and stays there for the moment
  pass(dt, still) {
    if (!this.on || this.clock < 0) return false; const S = this.how.steps, D = TIME[this.how.kind], { i, t } = this; this.clock += dt / 50; if (this.clock >= D + HOLD) { this.stop(); return true; }
    if (this.clock >= D || still) { this.t = 1; this.i = S.length - 1; } else { this.t = this.clock / D; let k = 1; S.forEach((s, n) => { if (n && s.use !== 'aim' && this.t >= s.at) k = n; }); this.i = k; } this.show(); return i !== this.i || t !== this.t;
  }
  get step() { return this.how.steps[this.i]; } get display() { return this.step.display; } get use() { return this.step.use; }
  arms() { return this.use === 'rest' ? null : this.how.arms(this.use, this.t); }
  eyes() { return this.how.eyes(this.use, this.t); }
  at(m) { this.props[this.i].at(m); }
}
