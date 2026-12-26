// A Minecraft skin as pictures of its sides. No page code, no canvas: pixels in, colours out.
// Every size in "u" is one pixel of a 64 x 64 skin. k is how many real pixels there are in one u (1 at 64, 2 at 128 ...).

// width, height, depth and where the two layers sit in the picture
export const PARTS = {
  head: { w: 8, h: 8, d: 8, uv: [[0, 0], [32, 0]] },
  body: { w: 8, h: 12, d: 4, uv: [[16, 16], [16, 32]] },
  armR: { w: 4, h: 12, d: 4, uv: [[40, 16], [40, 32]] },
  armL: { w: 4, h: 12, d: 4, uv: [[32, 48], [48, 48]] },
  legR: { w: 4, h: 12, d: 4, uv: [[0, 16], [0, 32]] },
  legL: { w: 4, h: 12, d: 4, uv: [[16, 48], [0, 48]] },
};
export const size = (part, slim) => ({ ...PARTS[part], w: slim && part.startsWith('arm') ? 3 : PARTS[part].w });
// The boxes to fold. The body and both legs are one tall box
export const PIECES = ['head', 'body', 'armR', 'armL'], box = (piece, slim) => piece === 'body' ? { w: 8, h: 24, d: 4 } : size(piece, slim);

// Where each side is, as [x, y, w, h] in u. R and L are the character's own right and left. T and D: first row is the back, last row the front.
export function faces(part, layer, slim) {
  const { w, h, d, uv } = size(part, slim), [u, v] = uv[layer];
  return { T: [u + d, v, w, d], D: [u + d + w, v, w, d], R: [u, v + d, d, h], F: [u + d, v + d, w, h], L: [u + d + w, v + d, d, h], B: [u + 2 * d + w, v + d, w, h] };
}

export class SkinError extends Error { constructor(code, words) { super(words); this.name = 'SkinError'; this.code = code; } }

// The size written in a PNG file's first bytes, or null when it is no PNG. For looking at a file before the browser opens it.
export function pngSize(b) {
  if (!b || b.length < 33 || ![137, 80, 78, 71, 13, 10, 26, 10].every((n, i) => b[i] === n) || String.fromCharCode(b[12], b[13], b[14], b[15]) !== 'IHDR') return null;
  const n = i => ((b[i] << 24) | (b[i + 1] << 16) | (b[i + 2] << 8) | b[i + 3]) >>> 0;
  return { width: n(16), height: n(20) };
}
// 64, 128, 256, 512 or 1024 across, and square, or half as high (the layout from before 2014)
export const goodSize = (w, h) => [64, 128, 256, 512, 1024].includes(w) && (h === w || h * 2 === w);

// Pixels (RGBA, row by row) to a skin. slim: true, false, or left out: then it is read from the picture. Throws a SkinError for anything that is no skin.
export function readSkin({ pixels, width, height = width, slim }) {
  if (!goodSize(width, height)) throw new SkinError('size', `A skin is 64 x 64, 64 x 32, or a bigger one of the same shape. This is ${width} x ${height}.`);
  if (!pixels || pixels.length !== width * height * 4) throw new SkinError('pixels', 'The picture is not complete.');
  const k = width / 64, old = height !== width; let px = pixels, seen = 0;
  for (let i = 3; i < px.length; i += 4) if (px[i]) seen++;
  if (seen < px.length / 4 / 10) throw new SkinError('empty', 'The picture is almost empty.');
  if (old) px = fromOld(px, k);
  return { px, size: width, k, slim: old ? false : typeof slim === 'boolean' ? slim : looksSlim(px, k), old };
}

// The old layout has one arm and one leg: the left ones are the right ones in a mirror.
function fromOld(src, k) {
  const W = 64 * k, px = new Uint8ClampedArray(W * W * 4); px.set(src);
  // hats of that time could be a solid block that nobody was meant to see: the game hides an outer layer with no see-through pixel in it
  let solid = true; for (let y = 0; y < 32 * k && solid; y++) for (let x = 32 * k; x < 64 * k; x++) if (px[(y * W + x) * 4 + 3] < 128) { solid = false; break; }
  if (solid) for (let y = 0; y < 16 * k; y++) px.fill(0, (y * W + 32 * k) * 4, (y * W + 64 * k) * 4);
  for (const limb of ['arm', 'leg']) {
    const a = faces(limb + 'R', 0, false), b = faces(limb + 'L', 0, false);
    for (const [to, from] of [['T', 'T'], ['D', 'D'], ['F', 'F'], ['B', 'B'], ['R', 'L'], ['L', 'R']]) {
      const [ax, ay, w, h] = a[from].map(n => n * k), [bx, by] = b[to].map(n => n * k);
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = ((ay + y) * W + ax + w - 1 - x) * 4, j = ((by + y) * W + bx + x) * 4; for (let c = 0; c < 4; c++) px[j + c] = src[i + c]; }
    }
  }
  return px;
}

// Thin arms leave the last 2 columns of an arm's picture unused. Unused is see-through, or one flat black or white.
export function looksSlim(px, k) {
  const W = 64 * k, spots = [[50, 16, 2, 4], [54, 20, 2, 12], [42, 48, 2, 4], [46, 52, 2, 12]];
  const all = test => spots.every(([x, y, w, h]) => { for (let j = y * k; j < (y + h) * k; j++) for (let i = x * k; i < (x + w) * k; i++) if (!test((j * W + i) * 4)) return false; return true; });
  return all(i => px[i + 3] === 0) || all(i => px[i + 3] === 255 && !px[i] && !px[i + 1] && !px[i + 2]) || all(i => px[i + 3] === 255 && px[i] === 255 && px[i + 1] === 255 && px[i + 2] === 255);
}

// One side of one part: what is seen of it, the outer layer (hair, a hat, a jacket) painted on the inner one.
export function side(skin, part, f) {
  const { px, size: W, k, slim } = skin, [ax, ay, w, h] = faces(part, 0, slim)[f].map(n => n * k), [bx, by] = faces(part, 1, slim)[f].map(n => n * k);
  const flat = [];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = ((ay + y) * W + ax + x) * 4, j = ((by + y) * W + bx + x) * 4, a = px[j + 3] / 255;   // the inner layer is always solid in the game, whatever the file says
    flat.push([0, 1, 2].map(c => Math.round(px[j + c] * a + px[i + c] * (1 - a))));
  }
  return { cols: w, rows: h, flat };
}
// One side of a box to fold. Below the body come the legs: seen from the front the character's right one is on the left, from behind on the right
export function picture(skin, piece, f) {
  if (piece !== 'body' || f === 'T') return side(skin, piece, f);
  const beside = (a, b) => ({ cols: a.cols + b.cols, rows: a.rows, flat: Array.from({ length: a.rows }, (_, y) => [...a.flat.slice(y * a.cols, (y + 1) * a.cols), ...b.flat.slice(y * b.cols, (y + 1) * b.cols)]).flat() });
  const legs = f === 'R' || f === 'L' ? side(skin, 'leg' + f, f) : f === 'B' ? beside(side(skin, 'legL', f), side(skin, 'legR', f)) : beside(side(skin, 'legR', f), side(skin, 'legL', f)); if (f === 'D') return legs;
  const top = side(skin, 'body', f); return { cols: top.cols, rows: top.rows + legs.rows, flat: [...top.flat, ...legs.flat] };
}
