// A Roblox finish is a non-destructive color change, applied after merging.
// The seed, generator's params, material IDs, transparency and topology stay
// intact. Store a non-~ recipe field, so native cost()/checkout correctly
// recognize a customization even on a normally free stock item.
const hex = (s) => typeof s === 'string' && /^#[0-9a-f]{6}$/i.test(s);
const rgb = (s) => parseInt(s.slice(1), 16);
const swatch = (v) => '#' + v.toString(16).padStart(6, '0');
const channels = (v) => [v >> 16, (v >> 8) & 255, v & 255];
const valid = (v) => Number.isInteger(v) && v >= 0 && v <= 0xffffff;
function tone(v) {
  const p = channels(v),
    hi = Math.max(...p),
    lo = Math.min(...p);
  const spread = hi - lo;
  const hue = !spread
    ? 0
    : hi === p[0]
      ? (p[1] - p[2]) / spread
      : hi === p[1]
        ? 2 + (p[2] - p[0]) / spread
        : 4 + (p[0] - p[1]) / spread;
  return { p, value: hi, saturation: hi ? spread / hi : 0, hue: (hue + 6) % 6 };
}
function distance(a, b) {
  const delta = Math.abs(a.hue - b.hue);
  const neutral = Math.min(a.saturation, b.saturation) < 0.19;
  return (
    (neutral ? 0 : Math.min(delta, 6 - delta)) +
    Math.abs(a.saturation - b.saturation) * 1.4 +
    Math.abs(a.value - b.value) / 1100
  );
}
// A palette is an ordered ramp. Assign the exact post-merge source colors
// in brightness order, so user edits affect a known set of blocks. No change
// to source materials, transparency, occupancy, grouping or Part budget.
export function brightness(v) {
  const [r,g,b] = channels(v);
  return r * .2126 + g * .7152 + b * .0722;
}
export function ramp(styles) {
  return [...new Set(styles.slice(1).map(s => s.rgb))].sort((a,b) => brightness(a)-brightness(b) || a-b);
}
export function remap(styles, palette) {
  if (!Array.isArray(palette) || palette.length < 1 || palette.length > 32 || !palette.every(valid))
    throw Error('Choose 1 to 32 valid palette colors.');
  const shades = ramp(styles);
  const colors = new Map();
  if (shades.length === 1) {
    const lum = brightness(shades[0]);
    colors.set(shades[0],palette.reduce((a,b) => Math.abs(brightness(a)-lum) <= Math.abs(brightness(b)-lum) ? a : b));
  } else {
    for (const [i,key] of shades.entries())
      colors.set(key, palette[Math.round(i*(palette.length-1)/(shades.length-1))]);
  }
  return styles.map((s,i)=>i ? {...s,rgb:colors.get(s.rgb)} : s);
}
// Match related shades, leaving differently colored details alone. Use the
// sampled brightness ramp around the selected shade to keep texture contrast.
export function painted(styles, finish) {
  if (finish == null) return styles;
  if (finish.palette != null) return remap(styles,finish.palette);
  const { from, to } = finish;
  if (!valid(from) || !valid(to) || from === to)
    throw Error('Invalid Roblox colors. Choose Original or another swatch.');
  const base = tone(from),
    target = channels(to);
  const map = new Map();
  const convert = (v) => {
    if (v === from) return to;
    const color = tone(v);
    if (distance(base, color) > 0.65) return v;
    const m = color.value - base.value;
    // Preserve depth in painted shadows and specular highlights.
    return target.reduce((sum, c) => {
      const x =
        m < 0
          ? (c * color.value) / Math.max(1, base.value)
          : c + ((255 - c) * m) / Math.max(1, 255 - base.value);
      return (sum << 8) | Math.min(255, Math.max(0, Math.round(x)));
    }, 0);
  };
  return styles.map((s, i) => {
    if (!i) return s;
    if (!map.has(s.rgb)) map.set(s.rgb, convert(s.rgb));
    const rgb = map.get(s.rgb);
    return rgb === s.rgb ? s : { ...s, rgb };
  });
}
export function sourceItem(it) {
  if (!it?.p?.robloxPaint) return it;
  const { robloxPaint, ...p } = it.p;
  return { ...it, p };
}
export function paletteFor(app, it, result, styles) {
  const kind = app.S.by[it.k];
  const weights = new Map(),
    parts = result.parts;
  for (let j = 0; j < parts.length; j += 7) {
    const v = styles[parts[j + 6]].rgb;
    weights.set(v, (weights.get(v) || 0) + parts[j + 3] * parts[j + 4] * parts[j + 5]);
  }
  const popular = Array.from(weights.keys())
    .sort((a, b) => weights.get(b) - weights.get(a))
    .slice(0, 32);
  const options = new Map();
  let from = popular[0],
    label = 'Part colors';
  const add = (v, name) => {
    if (v !== from && !options.has(v)) options.set(v, { v, hex: swatch(v), name });
  };
  // Read the active kind's original color families. Never infer a Grug
  // preset from a display title or synthesize a second copy of the catalog.
  for (const field of kind.color || []) {
    const c = kind.ctl?.[field],
      value = it.p[field];
    if (c?.type !== 'color' || !hex(c.options?.[value]) || value === 'none') continue;
    if (kind.show?.[field] && Object.entries(kind.show[field]).some(([k, a]) => !a.includes(it.p[k])))
      continue;
    const base = tone(rgb(c.options[value]));
    const score = (v) => distance(base, tone(v)) + 0.25 * (1 - weights.get(v) / weights.get(popular[0]));
    const nearest = popular.reduce((a, b) => (score(a) <= score(b) ? a : b));
    if (score(nearest) > 0.85) continue;
    from = nearest;
    label = (c.label || 'Part') + ' colors';
    for (const [name, s] of Object.entries(c.options))
      if (hex(s) && name !== value && name !== 'none') add(rgb(s), name);
    if (options.size) break;
  }
  // Some generators expose baked textures only. Use actual sampled colors
  // in that model, never colors borrowed from a different catalog item.
  if (!options.size) {
    from = popular[0];
    label = 'Part colors';
    for (const v of popular.slice(1, 17)) add(v, swatch(v));
  }
  return { from, label, options: Array.from(options.values()) };
}
