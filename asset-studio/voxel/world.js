// Asset Studio's geometry and GLBs are in meters. Only the camera fits an
// object to a frame. The cell pitch and world scale are shared by every item.
export const DEFAULT_DENSITY = 10,
  MIN_DENSITY = 1,
  MAX_DENSITY = 96;
export const DEFAULT_SCALE = 100,
  MIN_SCALE = 25,
  MAX_SCALE = 400;
export const MAX_AXIS = 256,
  MAX_CELLS = 96 ** 3;
const METERS_PER_STUD = 0.28;

function validDensity(n) {
  if (!Number.isInteger(n) || n < MIN_DENSITY || n > MAX_DENSITY)
    throw Error('Choose between ' + MIN_DENSITY + ' and ' + MAX_DENSITY + ' cells per meter.');
}
export function studsPerMeter(scale) {
  if (!Number.isFinite(scale) || scale < MIN_SCALE || scale > MAX_SCALE)
    throw Error('Choose a world scale from ' + MIN_SCALE + '% to ' + MAX_SCALE + '%.');
  return scale / 100 / METERS_PER_STUD;
}
export function cellStuds(density, scale) {
  validDensity(density);
  return studsPerMeter(scale) / density;
}
export function worldSize({ bounds, density }, scale) {
  const unit = cellStuds(density, scale);
  return { unit, pivot: bounds.pivot, size: bounds.span.map((n) => n * unit) };
}

// Cover every surface with whole cells. Padding is centered and strictly
// less than one cell per axis. A cutout may have a smaller occupied span.
// A bounded preview is allowed at a visibly coarser density. Export stays
// locked until the user explicitly chooses a density that fits.
export function worldGrid({ min, max }, requestedDensity) {
  validDensity(requestedDensity);
  const spans = min.map((v, a) => max[a] - v);
  if (spans.length !== 3 || spans.some((v) => !Number.isFinite(v) || v < 0) || !Math.max(...spans))
    throw Error('No usable model bounds.');
  const dimensions = (n) => spans.map((v) => Math.max(1, Math.ceil(v * n - 1e-6)));
  const requestedDims = dimensions(requestedDensity);
  for (let density = requestedDensity; density >= MIN_DENSITY; --density) {
    const dims = density === requestedDensity ? requestedDims : dimensions(density);
    const resolution = Math.max(...dims);
    if (resolution <= MAX_AXIS && dims[0] * dims[1] * dims[2] <= MAX_CELLS) {
      return {
        density,
        requestedDensity,
        requestedDims,
        dims,
        resolution,
        pitch: 1 / density,
        limited: density !== requestedDensity,
      };
    }
  }
  throw Error(
    'This asset exceeds the safe grid even at 1 cell per meter. Use Standard for its original size.'
  );
}
export const decimal = (n) => +n.toFixed(2);
export function labelSize(v) {
  return v.map(decimal).join(' × ') + ' studs';
}
export function densityLabel(n) {
  return n + (n === 1 ? ' cell/m' : ' cells/m');
}
