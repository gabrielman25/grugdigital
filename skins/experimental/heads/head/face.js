// Faces. Left eye art is given; the right eye is its mirror with the light kept on the same side.
// l lash line, w white, W shaded white, d dark iris, i iris, I light iris, h glint, s shaded skin, S darker skin, e eye shadow, m brow colour
const KEY = { c: ['skin', -3],  l: ['brow', -3], w: ['eye', 0], W: ['eye', -1], d: ['iris', -3], i: ['iris', -1], I: ['iris', 1], h: ['eye', 2], s: ['skin', -1], S: ['skin', -2], p: ['pupil', 0], m: ['brow', 0] };
// 8x: 4 wide from column 0, first row is 3. 16x: 8 wide from column 0, first row is 6
export const EYES = {
  tall: { name: 'Tall', 1: ['....', '.wd.', '.WI.'], 2: ['........', '..llll..', '..Whdw..', '..wiiw..', '..wIIw..', '..ssss..'] },
  classic: { name: 'Classic', 1: ['....', '.wd.'], 2: ['........', '........', '..llll..', '..Whdw..', '..wiiw..'] },
  big: { name: 'Big', 1: ['....', '.hd.', '.iI.'], 2: ['..llll..', '.lhhddl.', '.whhddw.', '.wdddiw.', '.wiiIIw.', '..wIIw..'] },
  round: { name: 'Round', 1: ['....', '.wd.', '.WW.'], 2: ['...ll...', '..lWWl..', '..whdw..', '..wddw..', '..wwww..', '...ss...'] },
  almond: { name: 'Almond', 1: ['.ll.', '.wd.'], 2: ['........', '.lllll..', 'l.Whddl.', '..wiiw..', '...ss...'] },
  cat: { name: 'Cat', 1: ['l...', '.id.', '.Ii.'], 2: ['.l......', '.lllll..', '..Iipi..', '..Iipi..', '...IpI..', '....ss..'] },
  lashes: { name: 'Lashes', 1: ['ll..', '.wd.', '.WI.'], 2: ['.l......', 'l.llll..', '.lWhdwl.', '..wddw..', '..wIIw..', '...ss...'] },
  calm: { name: 'Calm', 1: ['....', '.SS.', '.wd.'], 2: ['........', '..ssss..', '..llll..', '..whdw..', '..wIiw..', '........'] },
  sleepy: { name: 'Sleepy', 1: ['....', '.SS.', '.ll.'], 2: ['........', '..ssss..', '..ssss..', '..llll..', '..WdiW..', '..ssss..'] },
  fierce: { name: 'Fierce', 1: ['..l.', '.wd.'], 2: ['........', '..ll....', '..Wlll..', '..whdl..', '..Wiiw..', '...ss...'] },
  dots: { name: 'Dots', 1: ['....', '..p.', '..p.'], 2: ['........', '........', '...hp...', '...pp...', '...pp...', '...pp...'] },
  buttons: { name: 'Buttons', 1: ['....', '.hp.', '.pp.'], 2: ['........', '...pp...', '..hhpp..', '..hppp..', '..pppp..', '...pp...'] },
  side: { name: 'Side glance', 1: ['....', '.dw.', '.IW.'], same: true, 2: ['........', '..llll..', '..hdWW..', '..ddww..', '..iIww..', '..ssss..'] },
  glow: { name: 'Glow', 1: ['....', '.II.', '.II.'], 2: ['........', '..iiii..', '..IIII..', '..IIII..', '..IIII..', '..iiii..'], glow: true },
  closed: { name: 'Closed', 1: ['....', '....', '.ll.'], 2: ['........', '........', '........', '..l..l..', '..llll..', '........'] },
  happy: { name: 'Happy', nobrow: true, 1: ['....', '.l..', 'l.l.'], 2: ['........', '........', '...ll...', '..l..l..', '.l....l.', '........'] },
  laugh: { name: 'Laughing', nobrow: true, 1: ['....', '.l..', '..l.', '.l..'], 2: ['........', '..l.....', '...ll...', '.....l..', '...ll...', '..l.....'] },
  wink: { name: 'Wink', like: 'tall', other: 'closed' },
  patch: null,
};
delete EYES.patch;
export const BROWS = {
  none: { name: 'None' }, soft: { name: 'Soft', 1: [[1, 3, -1, 'skin'], [2, 3, -1, 'skin']], 2: ['..mmmm..'], y: 5 }, flat: { name: 'Flat', 1: [[1, 3], [2, 3]], 2: ['..mmmm..'], y: 5 }, thick: { name: 'Thick', 1: [[1, 3, -1], [2, 3, -1], [0, 3, 0]], 2: ['.mmmmm..', '..mmmmm.'], y: 4 },
  thin: { name: 'Thin', 1: [[1, 3], [2, 3, -2, 'skin']], 2: ['...mmm..'], y: 5 }, arched: { name: 'Arched', 1: [[1, 2], [2, 3]].map(([x, y]) => [x, y]), 2: ['..mmm...', '.m...m..'], y: 4 }, angry: { name: 'Angry', 1: [[1, 2], [2, 3, -1]], 2: ['.mm.....', '..mmm...', '....mm..'], y: 4 },
  worried: { name: 'Worried', 1: [[2, 2], [1, 3]], 2: ['....mm..', '..mmm...', '.mm.....'], y: 4 }, raised: { name: 'One raised', 1: [[1, 3], [2, 3]], other: 'arched', 2: ['..mmmm..'], y: 5 }, slit: { name: 'Slit', 1: [[1, 3, -1], [2, 3, -1]], cut: true, 2: ['.mm.mm..', '.mm.mmm.'], y: 4 }, one: { name: 'Unibrow', 1: [[1, 3], [2, 3], [3, 3, 1]], 2: ['..mmmmmm'], y: 5 },
};
// noses: tones on skin, 8x from column 2 row 4 (4 wide), 16x from column 4 row 8 (8 wide)
export const NOSES = {
  none: { name: 'None', 1: [], 2: [] }, soft: { name: 'Soft', 1: ['....', '.++.'], 2: ['........', '...+....', '...+....', '...--...'] }, button: { name: 'Button', 1: ['....', '.--.'], 2: ['........', '...++...', '...++...', '...==...'] }, small: { name: 'Small', 1: ['....', '.-..'], 2: ['........', '........', '...+....', '...=-...'] },
  straight: { name: 'Straight', 1: ['.+..', '.+-.'], 2: ['...+-...', '...+-...', '...+-...', '...==...'] }, wide: { name: 'Wide', 1: ['....', '.==.'], 2: ['...++...', '...++...', '..-++-..', '..=--=..'] }, long: { name: 'Long', 1: ['.+-.', '.+-.', '.-=.'].slice(0, 2), 2: ['...+-...', '...+-...', '...+-...', '..-+--..', '...==...'] }, pointy: { name: 'Pointy', 1: ['.+..', '.+=.'], 2: ['...+....', '...+-...', '..++-...', '...==...'] }, rosy: { name: 'Rosy', 1: ['....', '.rr.'], 2: ['...++...', '...rr...', '...rr...', '...--...'] },
};
// mouths: k dark, K inside, t teeth, g tongue, L lip, l lip dark, s S skin tones. 8x from column 1 row 6 (6 wide), 16x from column 3 row 12 (10 wide)
export const MOUTHS = {
  calm: { name: 'Calm', 1: ['..SS..'], 2: ['..s....s..', '...SSSS...', '....ss....'] }, small: { name: 'Small', 1: ['..S...'], 2: ['..........', '....SS....', '....ss....'] }, smile: { name: 'Smile', 1: ['.S..S.', '..SS..'], 2: ['..S....S..', '...SSSS...', '....ss....'] }, wide: { name: 'Big smile', 1: ['.S..S.', '..SS..'].map(r => r), 2: ['.S......S.', '..SkkkkS..', '...ssss...'] },
  grin: { name: 'Grin', 1: ['.kttk.'], 2: ['.kkkkkkkk.', '.kttttttk.', '..kttttk..', '...ssss...'] }, laugh: { name: 'Open smile', 1: ['.kttk.', '..gg..'], 2: ['.kttttttk.', '.kKKKKKKk.', '..kKggKk..', '...kkkk...'] }, open: { name: 'Open', 1: ['..KK..', '..gg..'], 2: ['...kkkk...', '...KKKK...', '...KggK...', '....kk....'] }, oh: { name: 'Oh', 1: ['..KK..'], 2: ['....kk....', '...kKKk...', '...kKKk...', '....kk....'] },
  frown: { name: 'Frown', 1: ['..SS..', '.S..S.'], 2: ['...SSSS...', '..S....S..'], dy: 1 }, smirk: { name: 'Smirk', 1: ['..SSS.'], 2: ['.......S..', '...SSSS...', '....ss....'] }, lips: { name: 'Lips', 1: ['..LL..'], 2: ['...lLLl...', '..lLLLLl..', '...LLLL...'] }, pout: { name: 'Full lips', 1: ['..LL..', '..ll..'], 2: ['...LLLL...', '..llllll..', '...LLLL...'] },
  tongue: { name: 'Tongue out', 1: ['.SSSS.', '...g..'], 2: ['..kkkkkk..', '.....gg...', '.....gg...'] }, teeth: { name: 'Gritted', 1: ['.kttk.', '..kk..'], 2: ['..kkkkkk..', '..tktktk..'.replace('tktktk', 'ktkttk'), '..kkkkkk..'] }, fangs: { name: 'Fangs', 1: ['.SSSS.', '.t..t.'], 2: ['..kkkkkk..', '..t....t..', '..t....t..'] }, buck: { name: 'Front teeth', 1: ['.SttS.'], 2: ['..kkkkkk..', '....tt....', '....tt....'] }, cat: { name: 'Cat smile', 1: ['.S..S.', '..SS..'].reverse(), 2: ['....SS....', '.S.S..S.S.', '..S....S..'] }, flat: { name: 'Flat', 1: ['.SSSS.'], 2: ['..........', '..SSSSSS..'] },
};
MOUTHS.wide[1] = ['.kSSk.', '..ss..']; MOUTHS.cat[1] = ['.S.S..'.replace('.S.S..', '.SssS.')];
/* 8x, for the converter: a face is 8 pixels wide there, and black lids over a dark mouth look like a skull. So every open eye keeps white or
   iris, closed ones are a soft line in the skin's own color, and a mouth is one soft row */
{ const eyes = { sleepy: ['....', '.ss.', '.Id.'], closed: ['....', '....', '.cc.'], happy: ['....', '.c..', 'c.c.'], laugh: ['....', '.c..', '..c.', '.c..'], round: ['....', '.wI.', '.wd.'], dots: ['....', '..w.', '..d.'], buttons: ['....', '.hd.', '.dd.'], cat: ['....', '.Id.', '.wi.'], lashes: ['....', 'cwd.', '.WI.'] };
  const mouths = { calm: '..SS..', small: '..S...', smile: '.sSSs.', wide: '.SLLS.', grin: '.tttt.', laugh: '.tggt.', open: '..gg..', oh: '..KK..', smirk: '..SSS.', lips: '..LL..', pout: '.LLLL.', tongue: '..Sg..', teeth: 'SttttS', fangs: '.tSSt.', buck: '..tt..', cat: 'S.SS.S', flat: '.SSSS.' };
  for (const k in eyes) EYES[k][1] = eyes[k]; EYES.dots.bare = true; for (const k in mouths) MOUTHS[k][1] = [mouths[k]]; MOUTHS.frown[1] = ['......', '..SS..']; }
export const MARKS = { none: 'None', freckles: 'Freckles', blush: 'Blush', both: 'Freckles and blush', mole: 'Beauty mark', plaster: 'Plaster', stripes: 'War paint', paint: 'Eye stripe', stars: 'Star stickers', sun: 'Sunscreen' };
const TN = { '+': 1, '-': -1, '=': -2 };
export function face(s, h, o) {
  const S = s.S, F = h.F; for (const f of 'RFLBTD') h[f].fill('skin'); h.D.fill('skin', -2);
  // light: forehead and cheeks up, jaw and edges down
  if (S === 1) { F.shade(0, 7, 8, 1, -1); for (const p of [h.R, h.L, h.B]) p.shade(0, 7, 8, 1, -1); }
  else { F.shade(0, 15, 16, 1, -1).tone(0, 14, -1).tone(15, 14, -1); for (const p of [h.R, h.L, h.B]) p.shade(0, 15, 16, 1, -1); F.shade(7, 14, 2, 1, -1); }
  // cheeks and marks under the features
  const mk = o.mark || 'none', bl = mk === 'blush' || mk === 'both', fr = mk === 'freckles' || mk === 'both';
  if (bl) S === 1 ? mirror(F, [[0, 6], [1, 6]], 'blush', 0) : [[1, 11], [2, 11], [3, 11], [1, 12], [2, 12], [3, 12]].forEach(([x, y]) => { F.set(x, y, 'blush', y === 11 ? 1 : 0); F.set(15 - x, y, 'blush', y === 11 ? 1 : 0); });
  // nose
  const n = NOSES[o.nose] || NOSES.soft; (n[S] || []).forEach((r, j) => [...r].forEach((c, i) => { const x = (S === 1 ? 2 : 4) + i, y = (S === 1 ? 4 : 8) + j; if (TN[c]) F.tone(x, y, S === 1 ? Math.max(-1, TN[c]) : TN[c]); else if (c === 'r') F.set(x, y, 'blush', 0); }));
  if (fr) S === 1 ? (F.tone(3, 5, -1), F.set(1, 6, 'freckle', 0), F.set(6, 6, 'freckle', 0)) : [[2, 11], [4, 12], [6, 10], [3, 13], [9, 10], [13, 11], [11, 12], [12, 13]].forEach(([x, y]) => F.set(x, y, 'freckle', 0));
  // mouth
  const m = MOUTHS[o.mouth] || MOUTHS.calm, MK = { s: ['skin', -1], S: ['skin', -3], k: ['mouth', -1], K: ['mouth', 0], t: ['tooth', 0], g: ['tongue', 0], L: ['lip', 0], l: ['lip', -2] }; if (S === 1) Object.assign(MK, { S: ['skin', -2], K: ['lip', -1] });
  m[S].forEach((r, j) => [...r].forEach((c, i) => { if (MK[c]) F.set((S === 1 ? 1 : 3) + i, (S === 1 ? 6 : 12) + j + (S === 2 ? m.dy || 0 : 0), ...MK[c]); }));
  // eyes
  const def = EYES[o.eyes] || EYES.tall, one = side => { const d = def.other ? EYES[side && def.other ? def.other : def.like] : def; return d; };
  for (const side of [0, 1]) { const d = one(side), rows = d[S], w = 4 * S, y0 = S === 1 ? 3 : 6, iris = side && o.iris2 ? 'iris2' : 'iris';
    rows.forEach((r, j) => { let q = r; if (side && !d.same) q = [...r].reverse().join('').replace(/dh/g, 'hd').replace(/ddhh/g, 'hhdd'); [...q].forEach((c, i) => { let k = KEY[c]; if (!k) return; if (k[0] === 'iris') k = [iris, k[1]]; F.set((side ? w : 0) + i, y0 + j, ...k); }); }); }
  if (o.makeup === 'shadow' || o.makeup === 'both') for (const side of [0, 1]) if (S === 1) { for (const x of [1, 2]) F.set(side ? 7 - x : x, 3, 'shadow', 0); } else for (let x = 2; x < 6; x++) F.set(side ? 15 - x : x, 6, 'shadow', x < 4 ? 0 : 1);
  if (o.makeup === 'liner' || o.makeup === 'both') for (const side of [0, 1]) if (S === 1) F.set(side ? 7 : 0, 4, 'brow', -3); else F.set(side ? 14 : 1, 7, 'brow', -3).set(side ? 15 : 0, 6, 'brow', -3).set(side ? 14 : 1, 8, 'brow', -3);
  // brows
  const b = def.nobrow || S === 1 && def.bare ? BROWS.none : BROWS[o.brows] || BROWS.flat; for (const side of [0, 1]) { const q = side && b.other ? BROWS[b.other] : b; if (S === 1) (q[1] || []).forEach(([x, y, t = 0, m = 'brow']) => { if (q.cut && side && x === 1) return; F.set(side ? 7 - x : x, y, m, t); }); else (q[2] || []).forEach((r, j) => [...r].forEach((c, i) => { if (c === 'm') { if (q.cut && !side) { } F.set(side ? 15 - i : i, q.y + j, 'brow', o.brows === 'soft' ? 1 : 0); } })); }
  if (b.cut && S === 2) { F.set(3, 4, 'brow', 0).set(3, 5, 'brow', 0); }
  marks(s, F, mk);
}
const mirror = (F, list, m, t) => list.forEach(([x, y]) => F.set(x, y, m, t).set(F.w - 1 - x, y, m, t));
function marks(s, F, mk) {
  const S = s.S; if (mk === 'mole') S === 1 ? F.set(6, 6, 'freckle', -2) : F.set(12, 12, 'freckle', -3);
  if (mk === 'plaster') S === 1 ? F.set(5, 6, 'plaster', 1).set(6, 6, 'plaster', 0) : F.art(10, 11, ['.PPPP', 'PPDPP', 'PPPP.'], { P: ['plaster', 0], D: ['plaster', 2] }).tone(10, 13, -1).tone(11, 13, -1);
  if (mk === 'stripes') S === 1 ? mirror(F, [[1, 6], [0, 6]], 'paint', 0) : mirror(F, [[1, 11], [2, 11], [3, 11], [4, 11], [1, 13], [2, 13], [3, 13]], 'paint', 0);
  if (mk === 'paint') S === 1 ? (F.set(5, 3, 'paint', 0), F.set(5, 6, 'paint', 0), F.set(5, 7, 'paint', 0)) : [4, 5, 6, 11, 12, 13].forEach(y => F.set(11, y, 'paint', 0).set(12, y, 'paint', y % 2 ? 0 : 1));
  if (mk === 'stars') S === 1 ? F.set(6, 6, 'paint', 1).set(1, 6, 'paint', 1) : F.art(1, 11, ['.X.', 'XXX', '.X.'], { X: ['paint', 1] }).art(12, 11, ['.X.', 'XXX', '.X.'], { X: ['paint', 1] });
  if (mk === 'sun') S === 1 ? F.set(3, 5, 'white', 0).set(4, 5, 'white', 0) : F.rect(6, 10, 4, 2, 'white', (x, y) => y === 10 ? 1 : 0);
}
// ---- facial hair, base and outer
export const BEARDS = { none: 'None', stubble: 'Stubble', moustache: 'Moustache', handlebar: 'Handlebar', goatee: 'Goatee', chin: 'Chin strap', short: 'Short beard', full: 'Full beard', long: 'Long beard', sideburns: 'Sideburns' };
export function beard(s, h, o1, kind) {
  if (!kind || kind === 'none') return; const S = s.S, F = h.F, O = o1.F, H = { h: ['beard', 0], H: ['beard', 1], d: ['beard', -1], m: ['beard', -3], s: ['stub', 0], S: ['stub', -1] };
  const sides = (y0, mat, t = 0) => { for (const [p, m] of [[h.R, 0], [h.L, 1]]) for (let y = y0; y < 8 * S; y++) for (let x = 6 * S; x < 8 * S; x++) if (x - 6 * S >= 0 && y > y0 - 1 + 0) p.set(m ? 8 * S - 1 - x : x, y, mat, t + (S === 2 && (x + y) % 3 === 0 ? 1 : 0)); };
  if (kind === 'stubble') { if (S === 1) F.art(0, 6, ['s.ssss.s', 'ssssssss'], H); else for (let y = 11; y < 16; y++) for (let x = 0; x < 16; x++) if (y > 13 || x < 2 || x > 13 || y === 12 && x > 4 && x < 11) F.set(x, y, 'stub', (x * 3 + y) % 5 === 0 ? 1 : 0); if (S === 1) F.set(3, 6, 'skin', -3).set(4, 6, 'skin', -3); sides(S === 1 ? 6 : 12, 'stub'); }
  if (kind === 'moustache') { if (S === 1) F.art(2, 6, ['hHHh'], H); else { F.art(4, 11, ['.hHHHHh.', 'hhhhhhhh', 'd......d'], H); s.with('over', () => F.art(4, 11, ['.hHHHHh.', 'hhhhhhhh'], H)); } if (S === 1) F.set(3, 7, 'skin', -2).set(4, 7, 'skin', -2); }
  if (kind === 'handlebar') { if (S === 1) F.art(1, 5, ['h....h', '.HHHH.'], H).tone(3, 7, -1).tone(4, 7, -1); else s.with('over', () => F.art(2, 10, ['h..........h', 'h..hHHHHh..h', '.hhhhhhhhhh.'], H)); }
  if (kind === 'goatee') { if (S === 1) F.art(2, 6, ['h..h', 'hHHh'], H); else F.art(4, 12, ['hhhhhhhh', 'hh....hh', 'hhHHHHhh', '.hhhhhh.'].map((r, y) => y === 0 ? '........' : r), H).art(5, 11, ['hhhhhh'], H); }
  if (kind === 'chin') { if (S === 1) F.art(0, 6, ['h......h', 'hhhHHhhh'], H); else F.art(0, 11, ['h..............h', 'hh............hh', 'hh............hh', 'hhhh........hhhh', '.hhhhHHHHHHhhhh.'], H); sides(S === 1 ? 6 : 11, 'beard'); }
  if (kind === 'sideburns') { if (S === 1) mirror(F, [[0, 5], [0, 6]], 'beard', 0); else mirror(F, [[0, 9], [0, 10], [0, 11], [1, 10], [1, 11], [0, 12]], 'beard', 0); sides(S === 1 ? 5 : 9, 'beard'); }
  if (kind === 'short' || kind === 'full' || kind === 'long') {
    if (S === 1) { F.art(0, 5, ['h......h', 'hhHHHHhh', 'hHhhhhHh'], H).set(3, 6, 'beard', -2).set(4, 6, 'beard', -2); if (kind !== 'short') O.art(0, 6, ['h......h', 'hHhhHhhd'], H); }
    else { F.art(0, 10, ['hd............dh', 'hhd....hh....dhh', 'hhhhHHHHHHHHhhhh', 'hhHhhmmmmmmhhHhh', 'hHhhHhhhhhhHhhHh', 'dhhHhhhHHhhhHhhd'], H); if (kind !== 'short') O.art(0, 11, ['h..............h', 'hh............hh', 'hHh..........hHh', 'hHhhHhhhhhHhhhHh', '.dhhhHhHHhHhhhd.'], H); }
    sides(S === 1 ? 5 : 10, 'beard'); if (kind !== 'short') for (const [p, m] of [[o1.R, 0], [o1.L, 1]]) for (let y = 5 * S; y < 8 * S; y++) for (let x = 5 * S; x < 8 * S; x++) p.set(m ? 8 * S - 1 - x : x, y, 'beard', (x + (y >> 1)) % 3 === 0 ? 1 : (x + y) % 4 === 0 ? -1 : 0);
  }
}
// ---- ears and earrings
export const EARS = { round: 'Round', small: 'Small', pointed: 'Pointed', none: 'None' };
export const RINGS = { none: 'None', stud: 'Stud', hoop: 'Hoop', drop: 'Drop', gem: 'Gem', cuffs: 'Three studs' };
export function ears(s, h, kind = 'round') {
  const S = s.S; for (const [p, m] of [[h.R, 0], [h.L, 1]]) { const X = x => m ? 8 * S - 1 - x : x;
    if (kind === 'none') continue;
    if (S === 1) { p.tone(X(3), 4, 1).tone(X(3), 5, -2); if (kind === 'round') p.tone(X(4), 4, -1).tone(X(4), 5, -2); }
    else { const w = kind === 'small' ? 2 : 3, x0 = 6; for (let y = 8; y < 12; y++) for (let x = x0; x < x0 + w; x++) p.set(X(x), y, 'skin', y === 8 ? 1 : y === 11 ? -2 : x === x0 + w - 1 ? -1 : 0); p.set(X(x0 + 1), 9, 'skin', -2).set(X(x0 + 1), 10, 'skin', -2); } }
}
export function pointedEars(s, o) { const S = s.S; for (const [p, m] of [[o.R, 0], [o.L, 1]]) { const X = x => m ? 8 * S - 1 - x : x; if (S === 1) { p.set(X(4), 5, 'skin', -1).set(X(3), 5, 'skin', 0).set(X(3), 4, 'skin', 1).set(X(2), 4, 'skin', 1).set(X(1), 3, 'skin', 1).set(X(2), 5, 'skin', -1); } else p.art(0, 0, [], {}) && [[1, 5, 2], [2, 5, 1], [2, 6, 1], [3, 6, 1], [4, 6, 1], [3, 7, 0], [4, 7, -1], [5, 7, 1], [6, 7, 1], [4, 8, 0], [5, 8, -2], [6, 8, -1], [7, 8, 0], [5, 9, 0], [6, 9, -2], [7, 9, 0], [5, 10, -1], [6, 10, 0], [7, 10, 0], [6, 11, -1], [7, 11, -1]].forEach(([x, y, t]) => p.set(X(x), y, 'skin', t)); } }
export function earring(s, o, kind) { if (!kind || kind === 'none') return; const S = s.S; for (const [p, m] of [[o.R, 0], [o.L, 1]]) { const X = x => m ? 8 * S - 1 - x : x; if (S === 1) { const t = kind === 'gem' ? 'gem' : 'jewel'; if (kind === 'cuffs') p.set(X(3), 4, 'jewel', 1).set(X(3), 6, 'jewel', 0); else p.set(X(3), 6, t, 1); if (kind === 'hoop' || kind === 'drop') p.set(X(3), 7, kind === 'drop' ? 'gem' : 'jewel', 0); } else { const f = { stud: [[7, 11, 2], [7, 12, 0]].slice(0, 1), hoop: [[7, 11, 1], [6, 12, 0], [8, 12, 0], [6, 13, 0], [8, 13, -1], [7, 14, -1]], drop: [[7, 11, 1], [7, 12, 0], [7, 13, 1, 'gem'], [7, 14, 0, 'gem'], [6, 14, 1, 'gem'], [8, 14, -1, 'gem']], gem: [[7, 11, 1], [6, 12, 2, 'gem'], [7, 12, 0, 'gem'], [6, 13, 0, 'gem'], [7, 13, -1, 'gem']], cuffs: [[5, 8, 1], [5, 10, 0], [7, 11, 1]] }[kind]; f.forEach(([x, y, t, mm = 'jewel']) => p.set(X(x), y, mm, t)); } } }
