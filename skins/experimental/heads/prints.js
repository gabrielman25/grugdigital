// Prints and badges, drawn once for 8x (key 1) and once for 16x (key 2). X is the print colour, one colour per object.
// Fixed colours: K dark, W white, L lime, Y yellow, O orange, P purple, B blue, T teal, R pink.
export const INKS = { K: '#26262c', W: '#f8f7f2', L: '#97e02c', Y: '#f8c62f', O: '#f4622b', P: '#5a2be0', B: '#2f4be0', T: '#35c9b4', R: '#f2609c' };
const icon = (name, a, b) => ({ name, 1: a, 2: b });
export const ICONS = {
  // Grug's own mark. 8x: a longer neck and a clear head, so it no longer looks like a letter
  grug: icon('Grug dino', ['.XXXX..', 'XX.XXX.', 'XXXXXX.', '....XX.', 'X...XXX', 'XX.XXXX', 'XXXXXXX', '.XX..XX'],
    ['....XXXX..', '...XXXXXX.', '...XXXXXXX', '....XXXXXX', '.......XXX', 'X......XXX', 'X.....XXXX', 'XX.XXXXXXX', 'XXXXXXXXXX', '.XXXXXXXXX', '.XXXXXXXX.', 'XXXX.XXXX.', 'XXX...XXX.']),
  prompt: icon('Prompt', ['XX....', '.XX...', '..XX..', '.XX...', 'XX.XXX'], ['XXX.........', '.XXX........', '..XXX.......', '...XXX......', '....XXX.....', '....XXX.....', '...XXX......', '..XXX.......', '.XXX..XXXXXX', 'XXX...XXXXXX']),
  heart: icon('Heart', ['XX..XX', 'XXXXXX', 'XXXXXX', '.XXXX.', '..XX..'], ['.XXX....XXX.', 'XXXXX..XXXXX', 'XXXXXXXXXXXX', 'XXXXXXXXXXXX', 'XXXXXXXXXXXX', '.XXXXXXXXXX.', '..XXXXXXXX..', '...XXXXXX...', '....XXXX....', '.....XX.....']),
  star: icon('Star', ['..XX..', '..XX..', 'XXXXXX', '.XXXX.', '.XXXX.', 'XX..XX'], ['.....XX.....', '.....XX.....', '....XXXX....', '....XXXX....', 'XXXXXXXXXXXX', '.XXXXXXXXXX.', '..XXXXXXXX..', '..XXXXXXXX..', '.XXXXXXXXXX.', '.XXXX..XXXX.', '.XX......XX.']),
  ghost: icon('Ghost', ['.XXXX.', 'XXXXXX', 'X.XX.X', 'XXXXXX', 'XXXXXX', 'X.XX.X'], ['...XXXX...', '.XXXXXXXX.', '.XXXXXXXX.', 'XXXXXXXXXX', 'XX..XX..XX', 'XX..XX..XX', 'XXXXXXXXXX', 'XXXX..XXXX', 'XXXX..XXXX', 'XXXXXXXXXX', 'XX.XXXX.XX', 'X...XX...X']),
  pad: icon('Game pad', ['.X..X.', 'XXXXXX', 'X.XX.X', 'XXXXXX', 'X....X'], ['..XX....XX..', '.XXXXXXXXXX.', 'XX.XXXXXX.XX', 'X...XXXX.X.X', 'XX.XXXXXX.XX', 'XXXXXXXXXXXX', 'XXXX....XXXX', 'XXX......XXX', '.X........X.']),
  bolt: icon('Bolt', ['..XX', '.XX.', 'XXXX', '..XX', '.XX.', '.X..'], ['.....XXX', '....XXX.', '...XXX..', '..XXX...', '.XXXXXXX', 'XXXXXXX.', '...XXX..', '..XXX...', '.XXX....', '.XX.....', '.X......']),
  flame: icon('Flame', ['..X...', '..XX..', '.XXXX.', 'XXXXXX', 'XX..XX', '.X..X.'], ['.....X....', '....XX....', '....XXX...', '..X.XXXX..', '.XX.XXXXX.', '.XXXXXXXX.', 'XXXXXXXXXX', 'XXXXX.XXXX', 'XXXX...XXX', 'XXX....XXX', '.XX....XX.', '..XX..XX..']),
  moon: icon('Moon', ['..XX..', '.XX...', 'XX....', 'XX...X', 'XXXXXX', '.XXXX.'], ['....XXX...', '..XXXX....', '.XXXX.....', '.XXX......', 'XXXX......', 'XXXX......', 'XXXXX.....', 'XXXXXX...X', '.XXXXXXXXX', '.XXXXXXXX.', '...XXXXX..']),
  gem: icon('Gem', ['.XXXX.', 'X.XX.X', '......', 'XXXXXX', '.XXXX.', '..XX..'], ['..XXX..XXX..', '.XXX.XX.XXX.', 'XXX.XXXX.XXX', '............', 'XXX.XXXX.XXX', '.XX.XXXX.XX.', '..XX.XX.XX..', '...X.XX.X...', '....XXXX....', '.....XX.....']),
  bulb: icon('Bulb', ['.XXXX.', 'XXXXXX', 'XXXXXX', '.XXXX.', '......', '..XX..'], ['..XXXXXX..', '.XXXXXXXX.', 'XXXXXXXXXX', 'XXXXXXXXXX', 'XXXXXXXXXX', '.XXX..XXX.', '..XX..XX..', '..XX..XX..', '..........', '...XXXX...', '....XX....']),
  lock: icon('Lock', ['.XXXX.', '.X..X.', 'XXXXXX', 'XX..XX', 'XXXXXX'], ['...XXXX...', '..XX..XX..', '..X....X..', '..X....X..', 'XXXXXXXXXX', 'XXXXXXXXXX', 'XXXX..XXXX', 'XXXX..XXXX', 'XXXXXXXXXX', 'XXXXXXXXXX']),
  disk: icon('Floppy', ['XXXXX.', 'X..XXX', 'XXXXXX', 'X....X', 'X....X'], ['XXXXXXXXX..', 'XX..XXXXXX.', 'XX..XXXXXXX', 'XXXXXXXXXXX', 'XXXXXXXXXXX', 'XX.......XX', 'XX.XXXXX.XX', 'XX.......XX', 'XX.XXXXX.XX', 'XX.......XX']),
  cog: icon('Cog', ['X.XX.X', '.XXXX.', 'XX..XX', 'XX..XX', '.XXXX.', 'X.XX.X'], ['.....XX.....', '.XX.XXXX.XX.', '.XXXXXXXXXX.', '..XXXXXXXX..', '.XXX....XXX.', 'XXXX....XXXX', 'XXXX....XXXX', '.XXX....XXX.', '..XXXXXXXX..', '.XXXXXXXXXX.', '.XX.XXXX.XX.', '.....XX.....']),
  bug: icon('Bug', ['X.XX.X', '.XXXX.', 'XX.XXX', '.X.XX.', 'XX.XXX', 'X.XX.X'], ['..X......X..', '...X.XX.X...', '....XXXX....', 'X..XXXXXX..X', '.XXXXX.XXXX.', '..XXXX.XXX..', 'XXXXXX.XXXXX', '..XXXX.XXX..', '.XXXXX.XXXX.', 'X..XXX.XX..X', '....XXXX....']),
  cube: icon('Cube', ['..XX..', 'XXXXXX', 'X.XX.X', 'XX..XX', 'XXX.XX', '..X...'], ['.....XX.....', '...XXXXXX...', '.XXXXXXXXXX.', 'X.XXXXXXXX.X', 'XXX.XXXX.XXX', 'XXXXX..XXXXX', 'XXXXX.XXXXXX', 'XXXXX.XXXXXX', '.XXXX.XXXXX.', '...XX.XXX...', '.....X......']),
  play: icon('Play', ['XX....', 'XXXX..', 'XXXXXX', 'XXXX..', 'XX....'], ['XX........', 'XXXX......', 'XXXXXX....', 'XXXXXXXX..', 'XXXXXXXXXX', 'XXXXXXXXXX', 'XXXXXXXX..', 'XXXXXX....', 'XXXX......', 'XX........']),
  swirl: icon('Swirl', ['.XXXX.', 'X....X', 'X.XX.X', 'X.X..X', 'X..XX.', '.X....'], ['...XXXXX...', '.XXX...XXX.', '.X.......X.', 'XX..XXX..XX', 'X..XX.XX..X', 'X..X...X..X', 'X..XX..X..X', 'XX..XXXX.XX', '.X......XX.', '.XXX...XX..', '...XXXXX...']),
  hammer: icon('Hammer', ['.XXXX.', 'XXXXX.', '..X...', '..X...', '..X...', '..X...'], ['..XXXXXXX...', '.XXXXXXXXXX.', 'XXXXXXXXXXX.', '.XXXXXXXXX..', '....XX......', '....XX......', '....XX......', '....XX......', '....XX......', '....XX......', '....XX......']),
  arrow: icon('Back arrow', ['.X....', 'XXXXX.', '.X...X', '.....X', '.XXXX.'], ['...XX.......', '..XXX.......', '.XXXXXXXX...', 'XXXXXXXXXXX.', '.XXXXXXXXXX.', '..XXX....XXX', '...XX.....XX', '..........XX', '.........XXX', '..XXXXXXXXX.', '..XXXXXXXX..']),
  flower: icon('Flower', ['.XXXX.', 'XX..XX', 'X....X', 'XX..XX', '.XXXX.'], ['....XXX....', '..X.XXX.X..', '.XXXXXXXXX.', '.XXXXXXXXX.', 'XXXX...XXXX', 'XXXX...XXXX', 'XXXX...XXXX', '.XXXXXXXXX.', '.XXXXXXXXX.', '..X.XXX.X..', '....XXX....']),
  sun: icon('Sun', ['X.XX.X', '.XXXX.', 'XXXXXX', 'XXXXXX', '.XXXX.', 'X.XX.X'], ['.....XX.....', '.X...XX...X.', '..X......X..', '....XXXX....', '...XXXXXX...', 'XX.XXXXXX.XX', 'XX.XXXXXX.XX', '...XXXXXX...', '....XXXX....', '..X......X..', '.X...XX...X.', '.....XX.....']),
};
// letters and digits: 3 x 5 for 8x, the same cut taller and thicker for 16x
const F3 = { 0: 'XXXX.XX.XX.XXXX', 1: '.X.XX..X..X.XXX', 2: 'XXX..XXXXX..XXX', 3: 'XXX..XXXX..XXXX', 4: 'X.XX.XXXX..X..X', 5: 'XXXX..XXX..XXXX', 6: 'XXXX..XXXX.XXXX', 7: 'XXX..X..X.X..X.', 8: 'XXXX.XXXXX.XXXX', 9: 'XXXX.XXXX..XXXX', G: 'XXXX..X.XX.XXXX', R: 'XX.X.XXX.X.XX.X', U: 'X.XX.XX.XX.XXXX', H: 'X.XX.XXXXX.XX.X', P: 'XXXX.XXXXX..X..', L: 'X..X..X..X..XXX', O: 'XXXX.XX.XX.XXXX', K: 'X.XX.XXX.X.XX.X' };
const F5 = { 0: ['.XXX.', 'XX.XX', 'XX.XX', 'XX.XX', 'XX.XX', 'XX.XX', 'XX.XX', '.XXX.'], 1: ['..XX.', '.XXX.', 'XXXX.', '..XX.', '..XX.', '..XX.', '..XX.', 'XXXXX'], 2: ['XXXX.', '...XX', '...XX', '..XX.', '.XX..', 'XX...', 'XX...', 'XXXXX'], 3: ['XXXX.', '...XX', '...XX', '.XXX.', '...XX', '...XX', '...XX', 'XXXX.'], 4: ['XX.XX', 'XX.XX', 'XX.XX', 'XX.XX', 'XXXXX', '...XX', '...XX', '...XX'], 5: ['XXXXX', 'XX...', 'XX...', 'XXXX.', '...XX', '...XX', '...XX', 'XXXX.'], 6: ['.XXXX', 'XX...', 'XX...', 'XXXX.', 'XX.XX', 'XX.XX', 'XX.XX', '.XXX.'], 7: ['XXXXX', '...XX', '...XX', '..XX.', '..XX.', '.XX..', '.XX..', '.XX..'], 8: ['.XXX.', 'XX.XX', 'XX.XX', '.XXX.', 'XX.XX', 'XX.XX', 'XX.XX', '.XXX.'], 9: ['.XXX.', 'XX.XX', 'XX.XX', '.XXXX', '...XX', '...XX', '...XX', 'XXXX.'] };
const rows3 = c => [0, 1, 2, 3, 4].map(y => F3[c].slice(y * 3, y * 3 + 3));
export const word = (t, gap = '.') => rows3(t[0]).map((_, y) => [...t].map(c => rows3(c)[y]).join(gap));
export const number = (n, S) => { const t = String(n).padStart(2, '0'); return S === 1 ? word(t) : F5[0].map((_, y) => [...t].map(c => F5[c][y]).join('..')); };
// designs with fixed colours
const art = (name, a, b, on) => ({ name, 1: a, 2: b, multi: true, on });
export const DESIGNS = {
  stack: art('Full stack', ['..KK..', '..YY..', '.OOOO.', '.PPPP.', 'KKKKKK'], ['....KKKK....', '....K..K....', '...YYYYYY...', '...YYYYYY...', '..OOOOOOOO..', '..OOOOOOOO..', '.PPPPPPPPPP.', '.PPPPPPPPPP.', 'KKKKKKKKKKKK', 'KKKKKKKKKKKK']),
  screen: art('Cave screen', ['.KK.', 'KPPK', 'KLLK'], ['..KKKKKK..', '.KPPPPPPK.', 'KPPPPPPPPK', 'KPWWWWWWPK', 'KPWLLLLWPK', 'KPWLLLLWPK', 'KPWWWWWWPK', 'KPPPWWPPPK']),
  tiles: art('Icon tiles', ['LLL.PPP', 'LLL.PWP', 'LLL.PPP', '.......', 'OOO.YYY', 'OWO.YYY', 'OOO.YYY'].map(r => r.slice(0, 3) + r.slice(4)).filter((r, y) => y !== 3), ['LLLLL.PPPPP', 'LLKKL.PWPWP', 'LLLKL.PWWWP', 'LKKKL.PWPWP', 'LKLKL.PPPPP', '...........', 'OOOOO.YYYYY', 'OWWWO.YYKYY', 'OWOWO.YKKKY', 'OWWWO.YYKYY', 'OOOOO.YYYYY']),
  window: art('Terminal', ['WWWWWW', 'KKKKKK', 'KLKKKK', 'KKLKKK', 'KLKWWK', 'KKKKKK'], ['WWWWWWWWWWWW', 'WOWYWLWWWWWW', 'WKKKKKKKKKKW', 'WKLKKKKKKKKW', 'WKKLKKKKKKKW', 'WKKKLKKKKKKW', 'WKKLKKKKKKKW', 'WKLKWWWWKKKW', 'WKKKKKKKKKKW', 'WWWWWWWWWWWW']),
  key: art('Grug key', ['LLLLLL', 'L.LL.L', 'LL..LL', 'L.LL.L', 'LLLLLL', 'KKKKKK'].map((r, y) => ['LLLLLL', 'LLKKLL', 'LLLKKL', 'LKKKKL', 'LKLLKL', 'KKKKKK'][y]), ['.LLLLLLLLLL.', 'LLLLLLLLLLLL', 'LLLLLKKKLLLL', 'LLLLLKKKKLLL', 'LLLLLLLKKLLL', 'LLKLLLLKKLLL', 'LLKKKKKKKLLL', 'LLLKKKKKKLLL', 'LLLKKLKKLLLL', 'LLLLLLLLLLLL', 'KLLLLLLLLLLK', 'KKKKKKKKKKKK', '.KKKKKKKKKK.']),
  rows: art('Server rows', ['OOOOOO', 'OYYOOO', 'BBBBBB', 'BTTBBB', 'PPPPPP', 'PLLPPP'], ['OOOOOOOOOOOO', 'OOYOOOOOOWWO', 'OYYYOOOOOOOO', 'OOYOOOOOOWWO', 'BBBBBBBBBBBB', 'BBTBBBBBBWWB', 'BTBTBBBBBBBB', 'BBTBBBBBBWWB', 'PPPPPPPPPPPP', 'PPLPPPPPPWWP', 'PPLPPPPPPPPP', 'PLPPPPPPPWWP']),
  rainbow: art('Rainbow', ['YYYYYYYY', 'OOOOOOOO', 'RRRRRRRR', 'PPPPPPPP'], ['YYYYYYYYYYYYYYYY', 'YYYYYYYYYYYYYYYY', 'OOOOOOOOOOOOOOOO', 'OOOOOOOOOOOOOOOO', 'RRRRRRRRRRRRRRRR', 'RRRRRRRRRRRRRRRR', 'PPPPPPPPPPPPPPPP', 'PPPPPPPPPPPPPPPP']),
  chip: art('Chip', ['.R.T.L.', 'TKKKKKO'.slice(0, 7), 'RKLLLKT', 'LKLLLKR', 'OKKKKKL', '.Y.R.T.'].map(r => r.slice(0, 7)), ['..R.T.L.Y...', '..R.T.L.Y...', 'TTKKKKKKKLL.', '..KKLLLKK...', 'RRKKKLLKKTT.', '..KLKKLKK...', 'LLKLLLLKKRR.', '..KKLKLKK...', 'YYKKKKKKKOO.', '..O.Y.T.R...', '..O.Y.T.R...']),
  layers: { name: 'Dino on paper', multi: true, 1: ['.XXXX...', 'XX.XXX..', 'XXXXXX..', '....XX..', 'XX.XXX..', '.XXXXX..', 'WWWWWW..', '.OOOOOO.', '..PPPPPP'], 2: null },
};
{ const big = ICONS.grug[2].filter((r, y) => y !== 4 && y !== 9), pad = r => r.padEnd(12, '.'); DESIGNS.layers[2] = [...big.map(pad), 'WWWWWWWWWW..', 'WWWWWWWWWW..', '.OOOOOOOOOO.', '.OOOOOOOOOO.', '..PPPPPPPPPP', '..PPPPPPPPPP']; }

export const WORDS = { GRUG: 1, UGH: 1, GG: 1 };
export const PRINTS = {
  none: { name: 'None' }, ...ICONS, ...DESIGNS,
  ugh: { name: 'UGH', 1: word('GG'), 2: word('UGH', '..').flatMap(r => [r]) }, word: { name: 'GRUG', 1: word('GG'), 2: word('GRUG') }, number: { name: 'Number' },
};
PRINTS.ugh.name = 'GG'; PRINTS.ugh[2] = word('GG', '..').flatMap(r => { const w = [...r].map(c => c + c).join(''); return [w, w]; }).map(r => r.slice(0, 16)); PRINTS.word[1] = ICONS.prompt[1];
export const artOf = (id, S, num) => id === 'number' ? number(num, S) : PRINTS[id]?.[S] || null;
// a print centred on a face; y is its first row
export function stamp(p, id, S, y, { num = 7, dx = 0, max = 99 } = {}) {
  const rows = artOf(id, S, num); if (!rows) return; const w = rows[0].length, x = Math.floor((8 * S - w) / 2) + dx, key = { X: 'ink' };
  for (const k in INKS) key[k] = 'k' + k; p.art(x, y + (rows.length > max ? 0 : 0), rows.slice(0, max), key);
}
// small patch for a sleeve, chest or leg: a tile with one mark
export const PATCHES = {
  none: null,
  star: { bg: 'Y', fg: 'K', 2: ['..X..', 'XXXXX', '.XXX.', 'XX.XX'] }, ghost: { bg: 'O', fg: 'W', 2: ['.XXX.', 'X.X.X', 'XXXXX', 'XXXXX', 'X.X.X'] }, heart: { bg: 'R', fg: 'K', 2: ['.X.X.', 'XXXXX', 'XXXXX', '.XXX.', '..X..'] },
  bolt: { bg: 'P', fg: 'Y', 2: ['..XX.', '.XX..', 'XXXX.', '..XX.', '.XX..'] }, cog: { bg: 'L', fg: 'K', 2: ['X.X.X', '.XXX.', 'XX.XX', '.XXX.', 'X.X.X'] }, pad: { bg: 'B', fg: 'W', 2: ['.X.X.', 'XXXXX', 'X.X.X', 'XXXXX', 'X...X'] }, gem: { bg: 'T', fg: 'K', 2: ['.XXX.', 'XXXXX', '.XXX.', '..X..'] },
};

// Badges for hats: one colour, at most 9 wide and 6 high, so they fit on the front of a crown. 8x has two rows of pixels
// there, too few for a drawing: a badge is a plain sewn-on label then
const badge = (name, words, art) => ({ name, words, art });
export const BADGES = {
  star: badge('Star', 'star', ['..X..', '.XXX.', 'XXXXX', '.XXX.', '.X.X.']), heart: badge('Heart', 'heart love', ['.X.X.', 'XXXXX', 'XXXXX', '.XXX.', '..X..']),
  bolt: badge('Bolt', 'lightning thunder', ['..XX', '.XX.', 'XXXX', '.XX.', 'XX..']), cog: badge('Cog', 'gear machine', ['.X.X.', 'XXXXX', '.X.X.', 'XXXXX', '.X.X.']),
  gem: badge('Gem', 'diamond jewel', ['.XXX.', 'XXXXX', '.XXX.', '..X..']), ghost: badge('Ghost', 'ghost spooky', ['.XXX.', 'X.X.X', 'XXXXX', 'XXXXX', 'X.X.X']),
  pad: badge('Game pad', 'controller gamer', ['.X...X.', 'XXXXXXX', 'X.XXX.X', 'XX...XX']), smile: badge('Smile', 'smiley happy face', ['.X.X.', '.X.X.', '.....', 'X...X', '.XXX.']),
  skull: badge('Skull', 'skull bones pirate', ['.XXX.', 'X.X.X', 'XXXXX', '.X.X.']), moon: badge('Moon', 'moon night', ['.XX.', 'XX..', 'XX..', 'XX.X', '.XX.']),
  sun: badge('Sun', 'sun summer', ['X.X.X', '.XXX.', 'XXXXX', '.XXX.', 'X.X.X']), flame: badge('Flame', 'fire hot', ['..X..', '.XX.X', 'XXXXX', 'XXXXX', '.XXX.']),
  leaf: badge('Leaf', 'leaf plant nature', ['..XXX', '.XXXX', '.XXX.', 'X....']), flower: badge('Flower', 'flower daisy', ['.X.X.', 'XX.XX', '.X.X.', 'XX.XX', '.X.X.']),
  paw: badge('Paw', 'paw dog cat bear', ['X.X.X', '.....', '.XXX.', 'XXXXX']), crown: badge('Crown', 'crown king queen', ['X.X.X', 'XXXXX', 'XXXXX']),
  drop: badge('Drop', 'water rain', ['..X..', '.XXX.', 'XXXXX', '.XXX.']), fish: badge('Fish', 'fish sea', ['X..XXX.', 'XXXXX.X', 'X..XXX.']), bone: badge('Bone', 'bone dog', ['X...X', 'XXXXX', 'X...X']),
  snow: badge('Snowflake', 'snow winter ice', ['X.X.X', '.XXX.', 'XX.XX', '.XXX.', 'X.X.X']), clover: badge('Clover', 'lucky clover', ['.X.X.', 'XXXXX', '.XXX.', '..X..']), tree: badge('Tree', 'pine tree forest camp', ['..X..', '.XXX.', '.XXX.', 'XXXXX', '..X..']),
  peak: badge('Mountain', 'mountain hike camp', ['...X...', '..XXX..', '.XX.XX.', 'XXXXXXX']), wave: badge('Wave', 'wave sea surf', ['.XX...X', 'X.XX.XX', 'XXXXXXX']), anchor: badge('Anchor', 'anchor sailor sea', ['..X..', '.XXX.', '..X..', 'X.X.X', '.XXX.']),
  note: badge('Music note', 'music song', ['..XXX', '..X.X', '..X.X', 'XXXXX', 'XX.XX']), sword: badge('Sword', 'sword blade', ['....XX', 'X..XX.', '.XXX..', '.XX...', 'X..X..']), pick: badge('Pickaxe', 'pickaxe mine miner', ['.XXXX.', 'X..XXX', '..XX.X', '.XX..X', 'XX....']),
  arrow: badge('Arrow', 'arrow up', ['..X..', '.XXX.', 'XXXXX', '..X..', '..X..']), target: badge('Ring', 'ring circle target', ['.XXX.', 'X...X', 'X.X.X', 'X...X', '.XXX.']), mush: badge('Mushroom', 'mushroom', ['.XXX.', 'X.X.X', 'XXXXX', '.XXX.']),
  cherry: badge('Cherry', 'cherry fruit', ['..XX.', '.X..X', 'XX.XX', 'XX.XX']), planet: badge('Planet', 'planet space', ['..XX.X', '.XXXX.', '.XXXX.', 'X.XX..']), cat: badge('Cat', 'cat kitty', ['X...X', 'XXXXX', 'X.X.X', 'XXXXX']),
  frog: badge('Frog', 'frog', ['XX.XX', 'XXXXX', 'X...X', 'XXXXX']), bee: badge('Bee', 'bee bug', ['.XX.X', 'X.X.X', 'X.X.X', '.XX..']), gg: badge('GG', 'gg letters gamer', ['XXX.XXX', 'X...X..', 'X.X.X.X', 'XXX.XXX']),
  plus: badge('Plus', 'plus sign', ['..X..', '..X..', 'XXXXX', '..X..', '..X..']), wing: badge('Wings', 'wings angel', ['XX.....XX', '.XXX.XXX.', '..XX.XX..']), eye: badge('Eye', 'eye', ['..XXX..', '.X.X.X.', '.XX.XX.', '..XXX..']),
};
const NUM = { 1: ['.X.', 'XX.', '.X.', '.X.', 'XXX'], 2: ['XXX', '..X', 'XXX', 'X..', 'XXX'], 3: ['XXX', '..X', '.XX', '..X', 'XXX'], 4: ['X.X', 'X.X', 'XXX', '..X', '..X'], 5: ['XXX', 'X..', 'XXX', '..X', 'XXX'], 6: ['XXX', 'X..', 'XXX', 'X.X', 'XXX'], 7: ['XXX', '..X', '.X.', '.X.', '.X.'], 8: ['XXX', 'X.X', 'XXX', 'X.X', 'XXX'], 9: ['XXX', 'X.X', 'XXX', '..X', 'XXX'], 0: ['XXX', 'X.X', 'X.X', 'X.X', 'XXX'] };
for (const n of ['7', '10', '99', '23', '64', '08', '3', '5', '42']) BADGES['n' + n] = badge('Number ' + n, 'number sport', NUM[0].map((_, y) => [...n].map(c => NUM[c][y]).join('.')));
