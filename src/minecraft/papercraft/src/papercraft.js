/* A Minecraft skin in, a PDF out that prints, cuts, folds and glues into the character. Runs in a browser and in Node. No page code, no server.

   const { pdf, pages } = await papercraft({ pixels, width, height, slim, paper: 'letter', scale: 'big' });

   pixels  RGBA, row by row, as canvas getImageData gives it      width, height  64 x 64, 128 x 128 (and 64 x 32, and up to 1024)
   slim    true: thin arms, false: classic, left out: read from the picture
   paper   'letter' or 'a4'      scale  'big': 16 cm tall on 2 pages, 'small': 11 cm on 1      extras  false: without the last page (raised hair or hat, ground)
   pose    a name from POSES ('stand', 'walk', 'point', 'zombie', 'wave', 'cheer', 'wings', 'dance') or { R, L }: the right and the left arm, each -90 to 180 degrees or 'out'
   base    what it stands on: a name from BASES, { id, seed } for another one of that kind, or null for none      hold  { R, L }: what the hands hold, flat pictures as makers/index.js gives them
   A picture that is no skin throws a SkinError with .code 'size', 'pixels' or 'empty'. */
import { readSkin, SkinError, pngSize, goodSize } from './skin.js';
import { shape } from './shell.js';
import { boxNet, shellNet, plateNet, baseNets } from './nets.js';
import { baseArt, readBase, PX, BASES, KINDS, anyBase } from './bases.js';
import { held } from './held.js';
import { middle as weight, steady } from './balance.js';
import { PAPER, Page, layout, draw } from './sheet.js';
import { pdf } from './pdf.js';
import { POSES, RANGE, readPose, glued, hits, inset, middle } from './pose.js';
import { fold, stand } from './fold.js';
export { SkinError, pngSize, goodSize, readSkin, PAPER, POSES, RANGE, readPose, BASES, KINDS, readBase, anyBase };

export const SCALE = { big: { u: 5, tab: 6, shellTab: 5 }, small: { u: 3.4, tab: 4, shellTab: 4 } };   // u: one skin pixel on paper, in mm

// everything but the PDF: the flat pieces and where they lie on the pages. The checks and the 3D picture use this too
export function plan({ paper = 'letter', scale = 'big', extras = true, pose = 'stand', base = 'grass', hold, ...input }) {
  if (!Object.hasOwn(PAPER, paper)) throw new RangeError('paper: letter or a4'); if (!Object.hasOwn(SCALE, scale)) throw new RangeError('scale: big or small');
  const skin = readSkin(input), { u, tab, shellTab } = SCALE[scale], pieces = ['head', 'body', 'armR', 'armL', 'legR', 'legL'].map(p => boxNet(skin, p, u, tab)), [head, body, armR, armL, legR, legL] = pieces;
  const n = (piece, panel, num, x, turn) => { const p = piece.panels.find(q => q.id === panel); piece.marks.push({ panel, n: num, x: p.w * (x ?? .5), y: p.h / 2, size: u * .8, turn }); };
  // the same number twice: these two sides are glued together, both numbers the same way up
  head.marks.push({ panel: 'D', rect: [0, 2 * u, 8 * u, 4 * u] }); n(head, 'D', 1, .5, Math.PI); n(body, 'T', 1);
  const grip = readPose(pose); arm(pieces, grip, 'R', 2, u); arm(pieces, grip, 'L', 3, u);
  body.marks.push({ panel: 'D', rect: [0, 0, 8 * u, 4 * u], split: true }); n(body, 'D', 4, .25, Math.PI); n(body, 'D', 5, .75, Math.PI); n(legR, 'T', 4); n(legL, 'T', 5);
  if (extras) {
    const s = shape(skin, Math.max(2, 10 / u));
    if (s) {   // beside a raised arm the hair lies flat on the head, everywhere else it stands away from it
      const far = s.kind === 'cap' ? .4 : .15, lift = s.kind === 'cap' ? 0 : .5, rows = f => s.to.slice(f, f + 16).map((t, i) => [f ? i / 2 - 4 : 3.5 - i / 2, s.from[f + i] / 2 - lift, t / 2]), off = { Z: far, R: hits(grip.R, rows(0)) ? NEAR : far, L: hits(grip.L, rows(32)) ? NEAR : far };
      const net = shellNet(skin, s, u, shellTab, off); pieces.push(net);
      if (s.kind === 'cap') { const T = net.panels.find(p => p.id === 'T').cells, c = [0, 1, 2].map(i => T.reduce((a, q) => a + q[i], 0) / T.length * .8); pieces.push(plateNet(net, u, c)); } }
  }
  // each thing on the end of its hand: the place, and a number that is on its sheet too
  if (hold?.R || hold?.L) for (const h of held(pieces, grip, hold, u, skin.slim)) { const a = pieces.find(p => p.id === 'arm' + h.hand), { panel, rect } = h.mark; h.n = h.hand === 'R' ? 6 : 7; a.marks.push({ panel, rect }, { panel, n: h.n, x: rect[0] + rect[2] / 2, y: rect[1] + rect[3] / 2, size: u * .8 }); pieces.push(h); }
  const heavy = weight(pieces, grip), b = extras && readBase(base);
  if (b) {   // the feet stand where the weight is over the middle of the base
    const nets = baseNets(baseArt(b), u, PX, tab), [g, low] = nets, [w, , d] = g.dims, room = [w / 2 - 4.5 * u, d / 2 - 2.5 * u], [sx, sz] = g.shift = [heavy[0], heavy[2]].map((v, i) => Math.max(-room[i], Math.min(room[i], Math.round(v / u * 2) / 2 * u)));
    g.marks.push({ panel: 'T', rect: [w / 2 - 4 * u - sx, d / 2 - 2 * u - sz, 8 * u, 4 * u], split: true }); if (low?.id === 'step') low.marks.push({ panel: 'T', rect: [(low.dims[0] - w) / 2 + 1, (low.dims[2] - d) / 2 + 1, w - 2, d - 2] }); pieces.push(...nets);
  }
  return { skin, u, pose: grip, base: b || null, steady: steady(heavy, u), size: PAPER[paper], pieces, pages: layout(pieces, u, scale === 'small', PAPER[paper], skin.slim, grip) };
}
// what an arm and the body need to be glued at the right angle: the outline of the other one on both, a little inside so that it is hidden, and the number
function arm(pieces, pose, s, num, u) {
  const by = Object.fromEntries(pieces.map(p => [p.id, p])), a = pose[s], out = a === 'out', w = by['arm' + s].dims[0] / u, P = glued(a, w), at = stand(pieces, pose), edge = (s === 'R' ? -1 : 1) * by.body.dims[0] / 2, neck = at.body.at[1], world = ([y, z]) => [edge, neck + y * u, z * u], line = inset(P, .6 / u), m = world(middle(P));
  for (const [id, panel] of [['body', s], ['arm' + s, out ? 'T' : s === 'R' ? 'L' : 'R']]) {
    const piece = by[id], p = piece.panels.find(q => q.id === panel), f = fold(piece).panels[panel], T = at[id], home = v => [0, 1, 2].map(i => T.turn[0][i] * v[0] + T.turn[1][i] * v[1] + T.turn[2][i] * v[2]), along = v => [f.X, f.Y].map(d => d[0] * v[0] + d[1] * v[1] + d[2] * v[2]);
    const paper = q => { const [x, y] = along(home(q.map((v, i) => v - T.at[i])).map((v, i) => v - f.o[i])); return [x - p.x, y - p.y]; }, [x, y] = paper(m), [dx, dy] = along(home([0, 1, 0]));
    if (a !== 0 && !(out && id !== 'body')) piece.marks.push({ panel, poly: line.map(q => paper(world(q))) }); piece.marks.push({ panel, n: num, x, y, size: u * .8, turn: Math.atan2(-dx, dy) });
  }
}
const NEAR = .06;
export async function papercraft(options) {
  const p = plan(options), pages = p.pages.map(q => { const pg = new Page(...p.size); for (const i of q.items) draw(pg, i.piece, i.x, i.y); q.notes(pg); return pg; });
  return { pdf: await pdf(pages, 'My papercraft'), pages: pages.length, slim: p.skin.slim, raised: p.pieces.find(q => q.id === 'shell')?.kind || null };
}
