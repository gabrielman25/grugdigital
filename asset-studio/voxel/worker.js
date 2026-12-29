import { exportInfo } from './collision.js';
import { painted } from './paint.js';
import { MIN_DENSITY } from './world.js';
import { raster, rasterWorld, merge } from './raster.js';
import { MIN_RESOLUTION, MAX_PARTS } from './blocks.js';
import { modelFile } from './roblox.js';

let model, raw, result, lower;

// Measure a real alternative with the same source, fill and palette. Never
// replace preview or export data until the user explicitly selects it.
function measureLower(resolution, solid, limit, settings) {
  const shared = result.density != null;
  const min = shared ? MIN_DENSITY : MIN_RESOLUTION;
  const initial = shared ? exportInfo(result, settings).total : result.partCount;
  if (result.limited && initial <= MAX_PARTS)
    return { density: result.density, partCount: initial };
  let n = shared ? result.density : resolution;
  while (n > min) {
    // Start oversized models at the previous shared 10/m preset. An
    // alternative is always baked and counted before offering it.
    n = shared && initial > MAX_PARTS && n > 10 ? 10 : Math.max(min, Math.round(n / 2));
    const sample = (shared ? rasterWorld : raster)(model, n, solid);
    const merged = merge(sample, limit);
    const info = shared ? exportInfo(merged, settings) : { total: merged.partCount };
    const partCount = info.total;
    if (!info.invalid && !merged.limited && partCount < initial && partCount <= MAX_PARTS) {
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
      alternative = measureLower(resolution, solid, limit, data);
    } catch {
      // A coarse grid may miss every opaque texel of a cutout. The original
      // selected result stays usable even if its comparison cannot be made.
    }
    self.postMessage({ alternative, revision, collision: data.collision, scale: data.scale });
    return;
  }
  try {
    if (action === 'cardFile') {
      if (!data.result?.density || !settings?.readme) throw Error('Open the item to download.');
      self.postMessage({ file: modelFile(data.result,settings) });
      return;
    }
    if (action === 'save' || action === 'stage') {
      if (!result) throw Error('Refresh the preview before exporting.');
      self.postMessage({
        revision,
        dragId: data.dragId,
        file: modelFile({ ...result, styles: painted(result.styles, data.finish) }, settings),
      });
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
    if (
      source &&
      density != null &&
      data.cached &&
      matches(data.cached) &&
      data.cached.grid?.byteLength
    ) {
      result = data.cached;
      self.postMessage(
        {
          revision,
          result,
          cached: true,
          elapsed: performance.now() - start,
          timings: { raster: 0, merge: 0 },
        },
        [result.grid.buffer]
      );
      return;
    }
    if (!matches(raw)) {
      raw = matches(lower) ? lower : null;
      lower = null;
      raw ??=
        density != null
          ? rasterWorld(model, density, solid, progress)
          : raster(model, resolution, solid, progress);
    }
    lower = null;
    const sampled = performance.now();
    progress('Merging matching blocks');
    result = merge(raw, limit, true);
    // Narrow style IDs only when every value fits. Positions, materials,
    // RGB and alpha are unmodified. Sparse indices stay full precision.
    if (density != null && result.styles.length <= 256) result.grid = new Uint8Array(result.grid);
    else if (density != null && result.styles.length <= 65536)
      result.grid = new Uint16Array(result.grid);
    const timings = { raster: sampled - start, merge: performance.now() - sampled };
    // Hand the resolved style-ID grid to the preview without copying it.
    // The worker retains the exact, lossless cuboids for .rbxmx serialization.
    self.postMessage({ revision, result, timings, elapsed: performance.now() - start }, [
      result.grid.buffer,
    ]);
  } catch (error) {
    self.postMessage({
      revision,
      dragId: data.dragId,
      error: error.message || 'Could not build this model.',
    });
  }
};
