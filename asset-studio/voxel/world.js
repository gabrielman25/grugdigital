// One world grid, calibrated once from Asset Studio's original 20-cell
// Sea treasure chest (r5). Share its pitch with every source and every pose.
// The closed lid is 15 cells high, just under the 4-stud R6 neck. Changing
// world scale never changes the grid. The open lid naturally reaches higher.
const CHEST_WIDTH_M = 0.7580939531326294;
export const DEFAULT_DENSITY = 20 / CHEST_WIDTH_M,
  MIN_DENSITY = 1,
  MAX_DENSITY = 96;
export const DEFAULT_SCALE = 100,
  MIN_SCALE = 25,
  MAX_SCALE = 400;
export const MAX_AXIS = 512,
  DENSE_CELLS = 96 ** 3,
  MAX_CELLS = 256 ** 3; // virtual addresses only, never a dense allocation
const STUDS_PER_METER = DEFAULT_DENSITY * (3.9 / 15);

export const decimal = (n) => +n.toFixed(2);
export const densityValue = (n) => (n === decimal(DEFAULT_DENSITY) ? DEFAULT_DENSITY : n);
function validDensity(n) {
  if ((n !== DEFAULT_DENSITY && n !== decimal(n)) || n < MIN_DENSITY || n > MAX_DENSITY || !Number.isFinite(n))
    throw Error('Choose between ' + MIN_DENSITY + ' and ' + MAX_DENSITY + ' cells per meter.');
}
export function studsPerMeter(scale) {
  if (!Number.isFinite(scale) || scale < MIN_SCALE || scale > MAX_SCALE)
    throw Error('Choose a world scale from ' + MIN_SCALE + '% to ' + MAX_SCALE + '%.');
  return (scale / 100) * STUDS_PER_METER;
}
export function cellStuds(density, scale) {
  validDensity(density);
  return studsPerMeter(scale) / density;
}
export function worldSize({ bounds, density }, scale) {
  const unit = cellStuds(density, scale);
  return { unit, pivot: bounds.pivot, size: bounds.span.map((n) => n * unit) };
}

// Whole cells cover the visible mesh. The padding is centered. Dense work
// keeps its original budget. Large sparse grids have separate hard limits on
// occupancy and work. Any coarser preview stays locked until explicitly chosen.
export function worldGrid({ min, max }, requestedDensity, denseOnly = false) {
  validDensity(requestedDensity);
  const spans = min.map((v, a) => max[a] - v);
  if (spans.length !== 3 || spans.some((v) => !Number.isFinite(v) || v < 0) || !Math.max(...spans))
    throw Error('No usable model bounds.');
  const dimensions = (n) => spans.map((v) => Math.max(1, Math.ceil(v * n - 1e-6)));
  const requestedDims = dimensions(requestedDensity);
  for (let density = requestedDensity; density >= MIN_DENSITY; density = Math.ceil(density) - 1) {
    const dims = density === requestedDensity ? requestedDims : dimensions(density);
    const resolution = Math.max(...dims);
    const volume = dims[0] * dims[1] * dims[2];
    if (resolution <= MAX_AXIS && volume <= (denseOnly ? DENSE_CELLS : MAX_CELLS)) {
      return {
        density,
        requestedDensity,
        requestedDims,
        dims,
        resolution,
        pitch: 1 / density,
        sparse: volume > DENSE_CELLS,
        limited: density !== requestedDensity,
      };
    }
  }
  throw Error(
    'This asset exceeds the safe grid even at 1 cell per meter. Use Standard for its original size.'
  );
}
export function labelSize(v) {
  return v.map(decimal).join(' × ') + ' studs';
}
export function densityLabel(n) {
  return decimal(n) + (n === 1 ? ' cell/m' : ' cells/m');
}
