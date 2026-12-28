import { painted } from './paint.js';
import { MIN_DENSITY } from './world.js';
import { raster, rasterWorld, merge } from './raster.js';
import { MIN_RESOLUTION, MAX_PARTS } from './blocks.js';
import { modelFile } from './roblox.js';

let model, raw, result, lower;

// Measure a real alternative with the same source, fill and palette. Never
// replace preview or export data until the user explicitly selects it.
function measureLower(resolution, solid, limit) {
  const shared = result.density != null;
  const min = shared ? MIN_DENSITY : MIN_RESOLUTION;
  if (result.limited && result.partCount <= MAX_PARTS)
    return { density: result.density, partCount: result.partCount };
  let n = shared ? result.density : resolution;
  while (n > min) {
    // Start oversized models at the previous shared 10/m preset. An
    // alternative is always baked and counted before offering it.
    n = shared && result.partCount > MAX_PARTS && n > 10
      ? 10
      : Math.max(min, Math.round(n / 2));
    const sample = (shared ? rasterWorld : raster)(model, n, solid);
    const { partCount } = merge(sample, limit);
    if (partCount < result.partCount && partCount <= MAX_PARTS) {
      lower = sample;
      return shared ? { density: n, partCount } : { resolution: n, partCount };
    }
  }
  return null;
}

self.onmessage = ({ data }) => {
  const { action, source, density, resolution, solid, limit, settings, revision } = data;
  if (action === 'compare') {
    let alternative = null;
    try {
      alternative = measureLower(resolution, solid, limit);
    } catch {
      // A coarse grid may miss every opaque texel of a cutout. The original
      // selected result stays usable even if its comparison cannot be made.
    }
    self.postMessage({ alternative, revision });
    return;
  }
  try {
    if (action === 'save') {
      if (!result) throw Error('Refresh the preview before exporting.');
      self.postMessage({ revision, file: modelFile({ ...result, styles: painted(result.styles, data.finish) }, settings) });
      return;
    }
    if (source) {
      model = source;
      raw = lower = null;
    }
    result = null;
    const progress = (stage) => self.postMessage({ stage, revision });
    const start = performance.now();
    const matches = (r) =>
      r &&
      r.solid === solid &&
      (density != null
        ? r.requestedDensity === density
        : r.density == null && r.resolution === resolution);
    if (!matches(raw)) {
      raw = matches(lower) ? lower : null;
      lower = null;
      raw ??= density != null
        ? rasterWorld(model, density, solid, progress)
        : raster(model, resolution, solid, progress);
    }
    lower = null;
    progress('Merging matching blocks');
    result = merge(raw, limit, true);
    // Hand the resolved style-ID grid to the preview without copying it.
    // The worker retains the exact, lossless cuboids for .rbxmx serialization.
    self.postMessage({ revision, result, elapsed: performance.now() - start }, [result.grid.buffer]);
  } catch (error) {
    self.postMessage({ revision, error: error.message || 'Could not build this model.' });
  }
};
