// One world calibration from the original 20-cell Sea treasure chest (r5).
// Small props may sample more finely without changing the meter-to-stud ratio.
// The closed lid is 15 cells high, just under the 4-stud R6 neck. Changing
// world scale never changes the grid. The open lid naturally reaches higher.
export const CHEST_WIDTH_M = 0.7580939531326294;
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
  if (
    (n !== DEFAULT_DENSITY && n !== decimal(n)) ||
    n < MIN_DENSITY ||
    n > MAX_DENSITY ||
    !Number.isFinite(n)
  )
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
// density is always the user's shared setting, including in saved carts.
// pitch is the actual local cell size, in meters. Never infer a model's
// physical width from a count of cells sampled at a different pitch.
export function worldSize({ bounds, density, pitch = 1 / density }, scale) {
  validDensity(density);
  if (!(pitch > 0) || !Number.isFinite(pitch)) throw Error('Invalid cell size.');
  const unit = studsPerMeter(scale) * pitch;
  return { unit, pivot: bounds.pivot, size: bounds.span.map((n) => n * unit) };
}

// The same slider explicitly changes detail for large and small items.
// At the default, every small item gets 20 cells on its longest axis.
const cells = (n) => Math.max(1, Math.ceil(n - 1e-6));
export function minimumCells(density) {
  validDensity(density);
  return cells(CHEST_WIDTH_M * density);
}

// Whole cells cover the visible mesh. The padding is centered. Dense work
// keeps its original budget. Large sparse grids have separate hard limits on
// occupancy and work. Any coarser preview stays locked until explicitly chosen.
export function worldGrid({ min, max }, requestedDensity, denseOnly = false) {
  validDensity(requestedDensity);
  const spans = min.map((v, a) => max[a] - v);
  if (spans.length !== 3 || spans.some((v) => !Number.isFinite(v) || v < 0) || !Math.max(...spans))
    throw Error('No usable model bounds.');
  const longest = Math.max(...spans);
  if (longest < CHEST_WIDTH_M - 1e-7) {
    const resolution = minimumCells(requestedDensity);
    const pitch = longest / resolution;
    const dims = spans.map((v) => Math.min(resolution, cells(v / pitch)));
    // At MAX_DENSITY this branch is at most 73 cubed, inside the dense
    // budget. Keep that invariant explicit if the settings ever change.
    if (resolution > MAX_AXIS || dims[0] * dims[1] * dims[2] > DENSE_CELLS)
      throw Error('Reduce the resolution to fit the small-model grid.');
    return {
      density: requestedDensity,
      requestedDensity,
      requestedDims: dims,
      dims,
      pitch,
      resolution,
      adaptive: true,
      limited: false,
      sparse: false,
    };
  }
  const dimensions = (n) => spans.map((v) => cells(v * n));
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
