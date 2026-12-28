// Sizes come from the occupied blocks, in world studs. Sort rows for packing
// only. The original cart order, axes and bottom-center pivots are preserved.
export const MAX_MODELS = 100;
export const MAX_EDGE = 2048;

export function uniqueNames(names) {
  const used = new Set(['Baseplate']);
  return names.map((name) => {
    const stem = String(name || 'Model').trim() || 'Model';
    let next = stem,
      n = 1;
    while (used.has(next)) next = stem + ' (' + ++n + ')';
    used.add(next);
    return next;
  });
}

export function layout(sizes, { width, depth, gap = 2 } = {}) {
  const custom = width != null || depth != null;
  if (!sizes.length || sizes.length > MAX_MODELS) throw Error('Choose 1 to ' + MAX_MODELS + ' models.');
  if (!Number.isInteger(gap) || gap < 1 || gap > 32) throw Error('Set spacing between 1 and 32 studs.');
  if (custom && [width, depth].some((n) => !Number.isInteger(n) || n < 1 || n > MAX_EDGE))
    throw Error('Set both baseplate sides between 1 and ' + MAX_EDGE + ' studs.');
  if (sizes.some((v) => v.length !== 3 || v.some((n) => !Number.isFinite(n) || n <= 0 || n > MAX_EDGE)))
    throw Error('A model is too large for a single baseplate. Reduce world scale.');
  let best;
  // A shelf extends along either X or Z. Try both directions without
  // rotating any of the contents or compromising the requested spacing.
  for (const across of [0, 2]) {
    const down = 2 - across;
    const items = sizes
      .map((v, i) => ({ i, w: v[across], d: v[down] }))
      .sort((a, b) => b.d - a.d || b.w - a.w || a.i - b.i);
    const limit = custom ? (across === 0 ? width : depth) : MAX_EDGE;
    const height = custom ? (across === 0 ? depth : width) : MAX_EDGE;
    const widths = new Set([limit]);
    let sum = gap;
    for (const item of items) {
      sum += gap + item.w;
      const w = Math.ceil(sum);
      if (w > limit) break;
      widths.add(w);
    }
    const min = Math.ceil(Math.max(...items.map((v) => v.w)) + gap * 2);
    for (let w = min; w < limit; w = Math.ceil(w * 1.12)) widths.add(w);
    for (const max of widths) {
      if (max < min) continue;
      const shelves = [];
      let taken = gap;
      for (const item of items) {
        let shelf = shelves.find((s) => s.w + item.w + gap <= max);
        if (!shelf) {
          shelf = { members: [], w: gap, d: item.d };
          shelves.push(shelf);
          taken += item.d + gap;
        }
        shelf.members.push(item);
        shelf.w += item.w + gap;
      }
      const w = Math.ceil(Math.max(...shelves.map((s) => s.w))),
        d = Math.ceil(taken);
      if (d > height || w > max) continue;
      const score = w * d + 0.22 * Math.max(w, d) ** 2;
      if (best && score >= best.score) continue;
      let z = -(taken - gap * 2) / 2;
      const positions = [];
      for (const s of shelves) {
        let x = -(s.w - gap * 2) / 2;
        for (const m of s.members) {
          const p = (positions[m.i] = [0, 1, 0]);
          p[across] = x + m.w / 2;
          p[down] = z + s.d / 2;
          x += m.w + gap;
        }
        z += s.d + gap;
      }
      best = {
        score,
        positions,
        width: custom ? width : across === 0 ? w : d,
        depth: custom ? depth : across === 0 ? d : w,
      };
    }
  }
  if (!best)
    throw Error(
      custom
        ? 'These models do not fit this layout. Choose Auto fit, increase the plate size or reduce spacing.'
        : 'The plate would exceed 2,048 studs. Split the cart or reduce world scale.'
    );
  const { score, ...result } = best;
  return result;
}
