// A small private session LRU for exact selected-item geometry. Camera and
// physics changes never affect rasterization. Validate the actual captured
// pose, materials, textures and indices byte-for-byte before reusing a grid.
// No files, licenses, product IDs or payment state are stored here.
function description(source) {
  const arrays = [];
  // Only the rasterizer's inputs matter here. Pose is represented by every
  // transformed vertex and normal, including changes too small to see.
  const { parts, materials, textures, min, max, span } = source;
  const description = JSON.stringify(
    { parts, materials, textures, min, max, span },
    (key, value) => {
      if (ArrayBuffer.isView(value)) {
        arrays.push(value);
        return { kind: value.constructor.name, length: value.length };
      }
      return value;
    }
  );
  const held = new Set(arrays.map((a) => a.buffer));
  const bytes = [...held].reduce((n, b) => n + b.byteLength, 2 * description.length);
  return { description, arrays, bytes };
}
function sameView(a, b) {
  if (a.byteLength !== b.byteLength || a.constructor !== b.constructor) return false;
  const useWords = !((a.byteOffset | b.byteOffset | a.byteLength) & 3);
  const Type = useWords ? Uint32Array : Uint8Array;
  const x = new Type(a.buffer, a.byteOffset, a.byteLength / Type.BYTES_PER_ELEMENT);
  const y = new Type(b.buffer, b.byteOffset, b.byteLength / Type.BYTES_PER_ELEMENT);
  for (let i = 0; i < x.length; i++) if (x[i] !== y[i]) return false;
  return true;
}
function matches(a, b) {
  return (
    a.description === b.description &&
    a.arrays.length === b.arrays.length &&
    a.arrays.every((v, i) => sameView(v, b.arrays[i]))
  );
}

export function convertedModels(mobile) {
  const capacity = (mobile ? 6 : 24) * 1024 * 1024;
  const held = new Map();
  let used = 0,
    closed = false;
  function remove(key) {
    const entry = held.get(key);
    if (entry) used -= entry.bytes;
    held.delete(key);
  }
  return {
    probe(recipe, source, config) {
      if (closed || !recipe || !source) return null;
      const key = JSON.stringify([recipe, config.density, config.limit, config.solid]);
      const exact = description(source);
      if (exact.bytes > capacity / 2) return null;
      const hit = held.get(key);
      if (hit && matches(hit.exact, exact)) {
        held.delete(key);
        held.set(key, hit);
        return { result: hit.result };
      }
      // The main thread keeps the captured arrays intact while the native
      // worker receives a structured clone. The viewer replaces styles on
      // repaint, so never keep its mutable top-level object.
      return {
        save(result) {
          if (closed || result.limited || !result.grid?.byteLength) return;
          const bytes =
            exact.bytes +
            result.parts.byteLength +
            result.grid.byteLength +
            (result.indices?.byteLength || 0) +
            result.styles.length * 80 +
            key.length * 2 +
            1024;
          if (bytes > capacity / 2) return;
          remove(key);
          while (held.size && (used + bytes > capacity || held.size >= 20))
            remove(held.keys().next().value);
          held.set(key, { bytes, exact, result: { ...result } });
          used += bytes;
        },
      };
    },
    dispose() {
      closed = true;
      held.clear();
      used = 0;
    },
  };
}
