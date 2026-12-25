import { wearHat } from './hatkit.js';
// Faces. Left eye art is given; the right eye is its mirror with the light kept on the same side.
// l lash line, w white, W shaded white, d dark iris, i iris, I light iris, h glint, s shaded skin, S darker skin, e eye shadow, m brow colour
const KEY = { c: ['skin', -3],  l: ['brow', -3], w: ['eye', 0], W: ['eye', -1], d: ['iris', -3], i: ['iris', -1], I: ['iris', 1], h: ['eye', 2], s: ['skin', -1], S: ['skin', -2], p: ['pupil', 0], m: ['brow', 0], R: ['ruby', 0], r: ['ruby', 1], T: ['tear', 0], Y: ['gold', 1], y: ['gold', 0] };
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
  sparkle: { name: 'Sparkle', 1: ['....', '.hd.', '.Ih.'], 2: ['..llll..', '.lhhddl.', '.whhdhw.', '.wddddw.', '.wdIhIw.', '..wIIw..'] },
  doll: { name: 'Doll', 1: ['cc..', '.hd.', '.iI.'], 2: ['.l.l.l..', '..llll..', '.lhhddl.', '..hddi..', '..wiiw..', '...ss...'] },
  upturned: { name: 'Upturned', 1: ['c...', '.wd.'], 2: ['.l......', '..llll..', '..Whdl..', '..wiiw..', '...ss...', '........'] },
  downturned: { name: 'Soft and low', 1: ['....', '.wd.', 'cWI.'], 2: ['........', '...lll..', '..lWhdw.', '.l.wiiw.', '...ss...', '........'] },
  narrow: { name: 'Narrow', 1: ['....', '.cc.', '.wd.'], 2: ['........', '........', '.lllll..', '..whdw..', '..ssss..', '........'] },
  storybook: { name: 'Storybook', 1: ['.cc.', '.wd.', '.wI.'], 2: ['..llll..', '.lWddWl.', '..whdw..', '..wddw..', '..wIIw..', '..wIIw..'] },
  tired: { name: 'Tired', 1: ['....', '.wd.', '.SS.'], 2: ['........', '..ssss..', '..llll..', '..whdw..', '..wiiw..', '..SSSS..'] },
  tear: { name: 'Teary', 1: ['....', '.wd.', '.TI.'], 2: ['........', '..llll..', '..Whdw..', '..wiiw..', '..TIIw..', '..Ts.s..'] },
  smoky: { name: 'Smoky', 1: ['....', 'cwdc', '.cc.'], 2: ['........', '.llllll.', '.lWhdwl.', '..wiiw..', '..llll..', '...ss...'] },
  startled: { name: 'Startled', 1: ['....', '.ww.', '.wd.'], 2: ['..llll..', '.lwwwwl.', '.wwddww.', '.wwddww.', '..wwww..', '...ss...'] },
  stern: { name: 'Stern', 1: ['.c..', '.Wd.'], 2: ['........', '.ll.....', '..llll..', '..Whdw..', '..ssss..', '........'] },
  half: { name: 'Half open', 1: ['....', '.cc.', '.wI.'], 2: ['........', '........', '..llll..', '..wiiw..', '..wIIw..', '..ssss..'] },
  gentle: { name: 'Gentle', 1: ['....', '.SS.', '.wd.'], 2: ['........', '..SSSS..', '.lllll..', '..whdw..', '..wiiw..', '........'] },
  screens: { name: 'Robot', nobrow: true, 1: ['....', '.pI.', '.Ip.'], 2: ['........', '..pppp..', '..pIIp..', '..pIIp..', '..pppp..', '........'] },
  hearts: { name: 'Heart eyes', nobrow: true, 1: ['....', '.RR.', '..R.'], 2: ['........', '.RR.RR..', '.RrRRR..', '.RRRRR..', '..RRR...', '...R....'] },
  stars: { name: 'Star eyes', nobrow: true, 1: ['....', '.YY.', '.Y..'], 2: ['...Y....', '...Y....', '.YYYYY..', '..YYY...', '..Y.Y...', '........'] },
  crossed: { name: 'Knocked out', nobrow: true, 1: ['....', '.c..', '..c.', '.c..'], 2: ['........', '.l...l..', '..l.l...', '...l....', '..l.l...', '.l...l..'] },
  dizzy: { name: 'Dizzy', nobrow: true, 1: ['....', '.ii.', '.iI.'], 2: ['..iiii..', '.i....i.', '.i.ii.i.', '.i..i.i.', '..iii.i.', '......i.'] },
  lines: { name: 'Lines', nobrow: true, 1: ['....', '.cc.'], 2: ['........', '........', '.llllll.', '........', '........', '........'] },
};
export const BROWS = {
  none: { name: 'None' }, soft: { name: 'Soft', 1: [[1, 3, -1, 'skin'], [2, 3, -1, 'skin']], 2: ['..mmmm..'], y: 5 }, flat: { name: 'Flat', 1: [[1, 3], [2, 3]], 2: ['..mmmm..'], y: 5 }, thick: { name: 'Thick', 1: [[1, 3, -1], [2, 3, -1], [0, 3, 0]], 2: ['.mmmmm..', '..mmmmm.'], y: 4 },
  thin: { name: 'Thin', 1: [[1, 3], [2, 3, -2, 'skin']], 2: ['...mmm..'], y: 5 }, arched: { name: 'Arched', 1: [[1, 2], [2, 3]].map(([x, y]) => [x, y]), 2: ['..mmm...', '.m...m..'], y: 4 }, angry: { name: 'Angry', 1: [[1, 2], [2, 3, -1]], 2: ['.mm.....', '..mmm...', '....mm..'], y: 4 },
  worried: { name: 'Worried', 1: [[2, 2], [1, 3]], 2: ['....mm..', '..mmm...', '.mm.....'], y: 4 }, raised: { name: 'One raised', 1: [[1, 3], [2, 3]], other: 'arched', 2: ['..mmmm..'], y: 5 }, slit: { name: 'Slit', 1: [[1, 3, -1], [2, 3, -1]], cut: true, 2: ['.mm.mm..', '.mm.mmm.'], y: 4 }, one: { name: 'Unibrow', 1: [[1, 3], [2, 3], [3, 3, 1]], 2: ['..mmmmmm'], y: 5 },
  bushy: { name: 'Bushy', 1: [[0, 3, 1], [1, 3, -1], [2, 3, -1]], 2: ['.mm.mm..', 'mmmmmmm.', '..m.mm..'], y: 3 }, sharp: { name: 'Sharp', 1: [[0, 2], [1, 3], [2, 3, -1]], 2: ['m.......', '.mmm....', '...mmmm.'], y: 3 }, high: { name: 'High', 1: [[1, 2], [2, 2]], 2: ['..mmmm..'], y: 3 }, sad: { name: 'Sad', 1: [[2, 2], [1, 3], [0, 3]], 2: ['.....m..', '...mmm..', '.mmm....'], y: 3 }, short: { name: 'Short', 1: [[2, 3]], 2: ['...mm...', '...mm...'], y: 4 }, wing: { name: 'Winged', 1: [[0, 3], [1, 2], [2, 3]], 2: ['..mmm...', '.mmmmm..', 'm....mm.'], y: 3 }, double: { name: 'Two slits', 1: [[1, 3, -1], [2, 3, -1]], cut: true, 2: ['m.m.mm..', 'm.m.mmm.'], y: 4 },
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
  beam: { name: 'Beaming', 1: ['.tttt.'], 2: ['.kkkkkkkk.', '.kttttttk.', '.kttttttk.', '..kkkkkk..'] }, gap: { name: 'Gap teeth', 1: ['.tKKt.'], 2: ['.kkkkkkkk.', '.kttKKttk.', '..kttttk..', '...ssss...'] }, braces: { name: 'Braces', 1: ['.tbbt.'], 2: ['.kkkkkkkk.', '.ktbtbtbk.', '..kttttk..', '...ssss...'] },
  halfgrin: { name: 'Half grin', 1: ['..SStt'.slice(0, 5) + '.'], 2: ['.......kk.', '...kkkktk.', '....kttk..', '.....ss...'] }, blep: { name: 'Little tongue', 1: ['..SgS.'], 2: ['...SSSS...', '....gg....', '....gg....'] }, whistle: { name: 'Whistle', 1: ['...K..'], 2: ['....SS....', '...SKKS...', '....SS....'] }, wobbly: { name: 'Wobbly', 1: ['.S.S.S'], 2: ['..S...S...', '.S.S.S.S..', '....S...S.'] },
  gum: { name: 'Bubble gum', 1: ['..pp..'], 2: ['...pppp...', '..pPpppp..', '..pppppp..', '...pppp...'] }, glossy: { name: 'Glossy lips', 1: ['..LL..'], 2: ['...LlLL...', '..LLLLLL..', '...L*LL...'] }, toothpick: { name: 'Toothpick', 1: ['..SSf.'], 2: ['..........', '..SSSSSS..', '......ff..', '........f.'] }, stitched: { name: 'Stitched', 1: ['.SkSk.'], 2: ['..S..S..S.', '.kkkkkkkk.', '..S..S..S.'] }, chomp: { name: 'Big teeth', 1: ['.tKKt.'], 2: ['.kkkkkkkk.', '.ktktktkk.', '.kktktktk.', '..kkkkkk..'] },
};
MOUTHS.wide[1] = ['.kSSk.', '..ss..']; MOUTHS.cat[1] = ['.S.S..'.replace('.S.S..', '.SssS.')];
/* 8x, for the converter: a face is 8 pixels wide there, and black lids over a dark mouth look like a skull. So every open eye keeps white or
   iris, closed ones are a soft line in the skin's own color, and a mouth is one soft row */
{ const eyes = { sleepy: ['....', '.ss.', '.Id.'], closed: ['....', '....', '.cc.'], happy: ['....', '.c..', 'c.c.'], laugh: ['....', '.c..', '..c.', '.c..'], round: ['....', '.wI.', '.wd.'], dots: ['....', '..w.', '..d.'], buttons: ['....', '.hd.', '.dd.'], cat: ['....', '.Id.', '.wi.'], lashes: ['....', 'cwd.', '.WI.'] };
  const mouths = { calm: '..SS..', small: '..S...', smile: '.sSSs.', wide: '.SLLS.', grin: '.tttt.', laugh: '.tggt.', open: '..gg..', oh: '..KK..', smirk: '..SSS.', lips: '..LL..', pout: '.LLLL.', tongue: '..Sg..', teeth: 'SttttS', fangs: '.tSSt.', buck: '..tt..', cat: 'S.SS.S', flat: '.SSSS.' };
  for (const k in eyes) EYES[k][1] = eyes[k]; EYES.dots.bare = true; for (const k in mouths) MOUTHS[k][1] = [mouths[k]]; MOUTHS.frown[1] = ['......', '..SS..']; }
export const MARKS = { none: 'None', freckles: 'Freckles', blush: 'Blush', both: 'Freckles and blush', mole: 'Beauty mark', plaster: 'Plaster', stripes: 'War paint', paint: 'Eye stripe', stars: 'Star stickers', sun: 'Sunscreen', scar: 'Scar', cheekscar: 'Cheek scar', patches: 'Light patches', beauty: 'Two beauty marks', gems: 'Face gems', glitter: 'Glitter', hearts: 'Heart cheeks', whiskers: 'Whiskers', nosepaint: 'Animal nose', butterfly: 'Butterfly paint', tiger: 'Tiger paint', dots: 'Dot paint', cheekbolt: 'Bolt paint', flowerpaint: 'Flower paint', clown: 'Clown paint', sunburn: 'Sunburn', dirt: 'Dirt', tears: 'Tear tracks', moonpaint: 'Moon paint', band: 'Nose band' };
export const FACE_PAINT = ['stripes', 'paint', 'stars', 'hearts', 'butterfly', 'dots', 'cheekbolt', 'flowerpaint', 'clown', 'moonpaint', 'glitter'];
const TN = { '+': 1, '-': -1, '=': -2 };
// newer marks, drawn once for 16x and made smaller for 8x. P paint, p paint darker, F freckle, s S skin shadow, L skin light, w white, k dark, g gem, G gem light, b blush, d dirt, t tear, r red, y gold
const MK2 = { P: ['paint', 0], p: ['paint', -1], '+': ['paint', 1], F: ['freckle', -2], s: ['skin', -2], S: ['skin', -3], L: ['skin', 2], w: ['white', 0], k: ['night', 0], g: ['gem', 0], G: ['gem', 2], b: ['blush', 0], d: ['dirt', 0], D: ['dirt', 1], t: ['tear', 0], T: ['tear', 1], r: ['ruby', 0], y: ['gold', 1], n: ['pink', 0] };
export const PAINTS = {
  scar: k => k.frontH(10, 4, ['..L', '..L', '.L.', '.L.', '.L.', '.L.', 'L..', 'L..'], MK2), cheekscar: k => k.frontH(1, 10, ['L....', 'sL.L.', '.sL..', '..sL.'], MK2), beauty: k => k.frontH(3, 11, ['F.........', '..........', '.........F'], MK2),
  patches: k => { k.frontH(0, 3, ['LL..........', 'LLL.......LL', 'LL.........L'], MK2); k.frontH(9, 9, ['..LL...', '.LLLLL.', 'LLLLLL.', '.LLLL..', '...LL..'], MK2); k.frontH(1, 13, ['LLL', '.LL'], MK2); }, gems: k => k.frontH(1, 11, ['G............G', '.g..........g.', '...G......G...'], MK2),
  glitter: k => k.frontH(1, 10, ['+..P......P..+', '.P..........P.', 'P..+......+..P'], MK2), hearts: k => k.frontH(0, 11, ['P.P..........P.P', 'PPP..........PPP', '.P............P.'], MK2), whiskers: k => k.frontH(0, 10, ['kk.....kk.....kk', '..k....kk....k..', 'kk............kk', '..k..........k..'].map(r => r), MK2), nosepaint: k => { k.frontH(6, 10, ['kkkk', '.kk.'], MK2); k.frontH(1, 11, ['F.F........F.F', '.F..........F.'], MK2); },
  butterfly: k => k.frontH(0, 9, ['P.............+P'.replace('+P', '.P'), 'PP....+..+....PP', 'P+PPPP.PP.PPPP+P'.slice(0, 16), '.PPPPP....PPPPP.', '..PP........PP..'], MK2), tiger: k => { k.frontH(0, 9, ['kk............kk', '.kk..........kk.', '................', 'kkk..........kkk', '................', '.kk..........kk.'], MK2); k.frontH(6, 3, ['.kk.', 'k..k', '.kk.'], MK2); },
  dots: k => k.frontH(1, 5, ['', '', '', '', '', '', 'P............P', '..P........P..', '....P....P....'].map(r => r.padEnd(14, '.')), MK2), cheekbolt: k => k.frontH(11, 10, ['..P', '.P.', 'PPP', '.P.', 'P..'], MK2), flowerpaint: k => k.frontH(11, 10, ['.PP.', 'PyyP', 'PyyP', '.PP.'], MK2), moonpaint: k => k.frontH(11, 10, ['.PP.', 'PP..', 'PP..', '.PP.'], MK2),
  clown: k => { k.frontH(6, 9, ['.rr.', 'rrrr', '.rr.'], MK2); k.frontH(1, 11, ['PP..........PP', 'PP..........PP'], MK2); k.frontH(3, 4, ['P........P', 'P........P'], MK2); }, sunburn: k => k.frontH(1, 9, ['.....bbbb.....', '.bbb.bbbb.bbb.', 'bbbb......bbbb', '.bb........bb.'], MK2), dirt: k => { k.frontH(1, 11, ['dD.', '.dd'], MK2); k.frontH(11, 3, ['.dd', 'dD.'], MK2); k.frontH(12, 12, ['d.', 'dd'], MK2); }, tears: k => k.frontH(3, 11, ['t........t', 't........T', 'T........t', 't.........'], MK2),
  band: k => k.frontH(4, 9, ['.wwwwww.', 'wwnnnnww', '.wwwwww.'], { ...MK2, n: ['white', -2] }),
};
// the same at 8x, where two pixels have to say it
const both = (y, m, t, ...xs) => xs.flatMap(x => [[x, y, m, t], [7 - x, y, m, t]]), SMALL = { cheekscar: [[1, 6, 'skin', 2], [2, 6, 'skin', -2]], beauty: both(6, 'freckle', -2, 1), gems: both(6, 'gem', 1, 1), glitter: both(6, 'paint', 1, 0), dots: both(6, 'paint', 0, 1), hearts: both(6, 'paint', 0, 0), butterfly: [...both(5, 'paint', 1, 0), ...both(6, 'paint', 0, 1)],
  clown: [...both(5, 'ruby', 0, 3), ...both(6, 'paint', 0, 0)], nosepaint: both(5, 'night', 0, 3), whiskers: [...both(5, 'night', 0, 3), ...both(6, 'night', 0, 0)], tiger: [...both(5, 'night', 0, 0), ...both(6, 'night', 1, 0), ...both(7, 'night', 0, 1)], cheekbolt: [[6, 5, 'paint', 1], [5, 6, 'paint', 0]], flowerpaint: [[6, 6, 'paint', 1]], moonpaint: [[6, 6, 'paint', 1]], tears: both(6, 'tear', 0, 1), dirt: [[0, 6, 'dirt', 1], [6, 2, 'dirt', 1], [6, 7, 'dirt', 0]], sunburn: [...both(6, 'blush', 0, 0, 1), ...both(5, 'blush', 0, 3)], band: both(5, 'white', 0, 3, 2) };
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
  const m = MOUTHS[o.mouth] || MOUTHS.calm, MK = { s: ['skin', -1], S: ['skin', -3], k: ['mouth', -1], K: ['mouth', 0], t: ['tooth', 0], g: ['tongue', 0], L: ['lip', 0], l: ['lip', -2], '*': ['lip', 2], b: ['steel', -1], p: ['pink', 0], P: ['pink', 2], f: ['wood', 0] }; if (S === 1) Object.assign(MK, { S: ['skin', -2], K: ['lip', -1] });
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
  marks(s, F, mk); if (S === 1 && SMALL[mk]) SMALL[mk].forEach(([x, y, m, t = 0]) => F.set(x, y, m, t)); else if (PAINTS[mk]) wearHat(s, { art: PAINTS[mk] }, o);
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
export const BEARDS = { none: 'None', stubble: 'Stubble', moustache: 'Moustache', handlebar: 'Handlebar', goatee: 'Goatee', chin: 'Chin strap', short: 'Short beard', full: 'Full beard', long: 'Long beard', sideburns: 'Sideburns', pencil: 'Pencil moustache', walrus: 'Walrus moustache', soul: 'Soul patch', vandyke: 'Goatee and moustache', chops: 'Mutton chops', boxed: 'Trimmed beard', wizard: 'Wizard beard', forked: 'Forked beard', plait: 'Plaited beard', curly: 'Curly beard', shadow: 'Heavy stubble' };
// newer beards, drawn once for 16x. Lower letters on the skin, the rest on the raised layer
const BK = { h: ['beard', 0], H: ['beard', 1], '*': ['beard', 2], n: ['beard', -1], N: ['beard', -2], m: ['beard', -3], s: ['stub', 0], S: ['stub', -1], b: ['tie', 0], B: ['tie', 1] };
const jaw = (k, y, w = 4) => { for (const p of k.sideH) for (let j = y; j < 16; j++) for (let x = 16 - w + Math.max(0, 11 - j) * 0; x < 16; x++) p.set(x, j, 'beard', (x * 3 + j * 5) % 7 === 0 ? 1 : (x + j) % 4 === 0 ? -1 : 0); };
const FULL = ['hn............nh', 'hhn..........nhh', 'hhhhHHHHHHHHhhhh', 'hHhhnmmmmmmnhhHh', 'nhhHhhhhhhhhHhhn', 'nnhhhHhhhhHhhhnn'];
export const NEW_BEARDS = {
  pencil: k => k.frontH(4, 11, ['.hhh.hhh', 'h......h'.replace(/^h/, 'h')].map(r => r.slice(0, 8)), BK), walrus: k => { k.front(3, 11, ['.HHHhhHHH.', 'HhhhhhhhhH', 'hhhhnnhhhh', 'hn......nh'], BK); }, soul: k => k.frontH(7, 14, ['hh', 'hh'], BK),
  vandyke: k => { k.frontH(4, 11, ['.HHHHHH.', 'hh....hh'], BK); k.front(6, 14, ['hHHh', '.hh.'], BK); k.frontH(5, 14, ['h....h'], BK); }, chops: k => { k.frontH(0, 9, ['h..............h', 'hh............hh', 'hHhhHHHHHHHHhhHh', 'hhHhh......hhHhh', 'hhhh........hhhh', '.hh..........hh.'], BK); jaw(k, 7, 5); for (const p of k.side) k.art(p, 12, 10, ['.hHh', 'hHhh', 'hhHh', '.hhn'], BK); },
  boxed: k => { k.frontH(0, 10, FULL, BK); k.frontH(0, 10, ['n..............n'], BK); jaw(k, 8, 3); }, wizard: k => { k.frontH(0, 10, FULL, BK); jaw(k, 7, 6); k.front(0, 10, ['H..............H', 'Hh............hH', 'HhhHHhhhhhhHHhhn', 'HhhnN......NnhhH', 'hHhhnhHhhHhnhhhn', 'hhHhhnhHHhnhhHhn'], BK); for (const p of k.side) k.art(p, 9, 8, ['...hHhh', '..HhhHh', '.Hhhnhh', '.hhHhhn', 'HhhnhHh', 'hhHhhhh', 'nhhhHhn', '.nhhnhh'], BK); },
  forked: k => { k.frontH(0, 10, FULL, BK); jaw(k, 9, 4); k.front(1, 12, ['Hh..........hH', 'hhHhh....hhHhh', 'nhhhHh..hHhhhn', '.hhhhn..nhhhh.'], BK); }, plait: k => { k.frontH(0, 10, FULL, BK); jaw(k, 9, 4); k.front(0, 11, ['h..............h', 'hh............hh', 'nhh..........hhn', '.nhhhHhnNhHhhn..'.slice(0, 16), '..nhhnBBBBnhhn..'], BK); }, curly: k => { k.frontH(0, 10, FULL, BK); jaw(k, 7, 5); for (let y = 11; y < 16; y++) for (let x = 0; x < 16; x++) if (y > 13 || x < 3 || x > 12 || y === 11 && x > 3 && x < 12) k.o.F.set(x, y, 'beard', ['.+-.', '+.-.', '--.+', '..+-'][y & 3][x & 3] === '+' ? 2 : (x + y * 3) % 4 === 0 ? -2 : 0); for (const p of k.side) for (let y = 8; y < 16; y++) for (let x = 10; x < 16; x++) p.set(x, y, 'beard', ['.+-.', '+.-.', '--.+', '..+-'][y & 3][x & 3] === '+' ? 2 : (x + y * 3) % 4 === 0 ? -2 : 0); },
  shadow: k => { for (let y = 10; y < 16; y++) for (let x = 0; x < 16; x++) if (y > 13 || x < 3 || x > 12 || y === 11 && x > 3 && x < 12) k.h.F.set(x, y, 'stub', (x * 3 + y) % 4 === 0 ? -2 : -1); for (const p of k.sideH) for (let y = 9; y < 16; y++) for (let x = 11; x < 16; x++) p.set(x, y, 'stub', (x * 3 + y) % 4 === 0 ? -2 : -1); },
};
export function beard(s, h, o1, kind) {
  if (!kind || kind === 'none') return; if (NEW_BEARDS[kind]) return wearHat(s, { art: NEW_BEARDS[kind] }, {}); const S = s.S, F = h.F, O = o1.F, H = { h: ['beard', 0], H: ['beard', 1], d: ['beard', -1], m: ['beard', -3], s: ['stub', 0], S: ['stub', -1] };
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
export const RINGS = { none: 'None', stud: 'Stud', hoop: 'Hoop', drop: 'Drop', gem: 'Gem', cuffs: 'Three studs', bighoop: 'Big hoops', pearl: 'Pearls', star: 'Star', heart: 'Heart', moon: 'Moon', leaf: 'Leaf', chain: 'Long chain', bars: 'Bar', two: 'Hoop and stud', feather: 'Feather' };
export function ears(s, h, kind = 'round') {
  const S = s.S; for (const [p, m] of [[h.R, 0], [h.L, 1]]) { const X = x => m ? 8 * S - 1 - x : x;
    if (kind === 'none') continue;
    if (S === 1) { p.tone(X(3), 4, 1).tone(X(3), 5, -2); if (kind === 'round') p.tone(X(4), 4, -1).tone(X(4), 5, -2); }
    else { const w = kind === 'small' ? 2 : 3, x0 = 6; for (let y = 8; y < 12; y++) for (let x = x0; x < x0 + w; x++) p.set(X(x), y, 'skin', y === 8 ? 1 : y === 11 ? -2 : x === x0 + w - 1 ? -1 : 0); p.set(X(x0 + 1), 9, 'skin', -2).set(X(x0 + 1), 10, 'skin', -2); } }
}
export function pointedEars(s, o) { const S = s.S; for (const [p, m] of [[o.R, 0], [o.L, 1]]) { const X = x => m ? 8 * S - 1 - x : x; if (S === 1) { p.set(X(4), 5, 'skin', -1).set(X(3), 5, 'skin', 0).set(X(3), 4, 'skin', 1).set(X(2), 4, 'skin', 1).set(X(1), 3, 'skin', 1).set(X(2), 5, 'skin', -1); } else p.art(0, 0, [], {}) && [[1, 5, 2], [2, 5, 1], [2, 6, 1], [3, 6, 1], [4, 6, 1], [3, 7, 0], [4, 7, -1], [5, 7, 1], [6, 7, 1], [4, 8, 0], [5, 8, -2], [6, 8, -1], [7, 8, 0], [5, 9, 0], [6, 9, -2], [7, 9, 0], [5, 10, -1], [6, 10, 0], [7, 10, 0], [6, 11, -1], [7, 11, -1]].forEach(([x, y, t]) => p.set(X(x), y, 'skin', t)); } }
export function earring(s, o, kind) { if (!kind || kind === 'none') return; const S = s.S; for (const [p, m] of [[o.R, 0], [o.L, 1]]) { const X = x => m ? 8 * S - 1 - x : x; if (S === 1) { const t = kind === 'gem' ? 'gem' : 'jewel'; if (kind === 'cuffs') p.set(X(3), 4, 'jewel', 1).set(X(3), 6, 'jewel', 0); else p.set(X(3), 6, t, 1); if (['hoop', 'drop', 'bighoop', 'chain', 'leaf', 'feather', 'two', 'moon'].includes(kind)) p.set(X(3), 7, ['drop', 'chain', 'feather', 'leaf'].includes(kind) ? 'gem' : 'jewel', 0); } else { const f = { stud: [[7, 11, 2], [7, 12, 0]].slice(0, 1), hoop: [[7, 11, 1], [6, 12, 0], [8, 12, 0], [6, 13, 0], [8, 13, -1], [7, 14, -1]], drop: [[7, 11, 1], [7, 12, 0], [7, 13, 1, 'gem'], [7, 14, 0, 'gem'], [6, 14, 1, 'gem'], [8, 14, -1, 'gem']], gem: [[7, 11, 1], [6, 12, 2, 'gem'], [7, 12, 0, 'gem'], [6, 13, 0, 'gem'], [7, 13, -1, 'gem']], cuffs: [[5, 8, 1], [5, 10, 0], [7, 11, 1]], bighoop: [[7, 11, 2], [6, 11, 1], [8, 11, 1], [5, 12, 1], [9, 12, 0], [5, 13, 0], [9, 13, -1], [5, 14, 0], [9, 14, -1], [6, 15, 0], [7, 15, -1], [8, 15, -1]], pearl: [[7, 11, 2, 'white'], [6, 11, 1, 'white'], [7, 12, 0, 'white'], [6, 12, -1, 'white']], star: [[7, 11, 1], [6, 12, 1], [7, 12, 2], [8, 12, 0], [6, 13, 0], [8, 13, -1]], heart: [[6, 11, 2, 'gem'], [8, 11, 0, 'gem'], [6, 12, 0, 'gem'], [7, 12, 0, 'gem'], [8, 12, -1, 'gem'], [7, 13, -1, 'gem']], moon: [[7, 11, 1], [6, 12, 2], [6, 13, 1], [7, 14, 0], [8, 14, 0]], leaf: [[7, 11, 1], [7, 12, 1, 'gem'], [6, 13, 1, 'gem'], [7, 13, 0, 'gem'], [8, 13, -1, 'gem'], [7, 14, -1, 'gem']], chain: [[7, 11, 2], [7, 12, 0], [7, 13, 1], [7, 14, 0], [7, 15, 1, 'gem'], [6, 15, 0, 'gem']], bars: [[7, 11, 2], [7, 12, 1], [7, 13, 0], [7, 14, -1]], two: [[5, 9, 2], [7, 11, 1], [6, 12, 0], [8, 12, 0], [7, 13, -1]], feather: [[7, 11, 1], [6, 12, 1, 'gem'], [7, 12, 0, 'gem'], [6, 13, 1, 'gem'], [7, 13, -1, 'gem'], [6, 14, 0, 'gem'], [6, 15, -1, 'gem']] }[kind]; f.forEach(([x, y, t, mm = 'jewel']) => p.set(X(x), y, mm, t)); } } }
