// Compact occupancy for large grids. Only visible or deliberately filled cells
// consume storage. A separate work cap also bounds heavily overlapping meshes.
export const MAX_OCCUPIED = 196608;
export class GridBudget extends Error {}

// A key is an X-fastest offset in the virtual volume. Zero marks an empty
// table slot, so the stored value is the index into the packed arrays plus one.
// Size the table to keep the maximum load below 1/2.
export function lookup(keys, insert = false) {
  const bits = Math.ceil(Math.log2(Math.max(2, keys.length * 2)));
  const table = new Uint32Array(1 << bits);
  const mask = table.length - 1;
  const hash = (k) => Math.imul(k, 2654435761) >>> (32 - bits);
  let length = insert ? 0 : keys.length;
  if (!insert)
    for (let i = 0; i < length; ++i) {
      let slot = hash(keys[i]);
      while (table[slot]) slot = (slot + 1) & mask;
      table[slot] = i + 1;
    }
  return {
    get length() { return length; },
    at(k) {
      let slot = hash(k);
      while (table[slot]) {
        const i = table[slot] - 1;
        if (keys[i] === k) return i;
        slot = (slot + 1) & mask;
      }
      if (!insert) return -1;
      if (length === keys.length) throw new GridBudget();
      keys[length] = k;
      table[slot] = length + 1;
      return length++;
    },
  };
}

export function sparseCells() {
  const keys = new Uint32Array(MAX_OCCUPIED);
  const index = lookup(keys, true);
  return {
    at: index.at,
    // Match a dense scan exactly, including tie breaks in the color
    // histogram and the order in which greedy cuboids claim their cells.
    ordered(colors, materials) {
      const indices = keys.slice(0, index.length).sort();
      const paint = new Uint32Array(indices.length);
      const ids = new Uint16Array(indices.length);
      for (let i = 0; i < indices.length; ++i) {
        const j = index.at(indices[i]);
        paint[i] = colors[j];
        ids[i] = materials[j];
      }
      return { indices, colors: paint, materials: ids };
    },
  };
}
