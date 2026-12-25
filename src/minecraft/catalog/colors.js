// The colors of a picture, for the filters and the card behind it. make.mjs uses it for the finished designs, and compass-maker/page/fresh.js for new ones in a visitor's browser.
/* the colors of a picture, by the names of the color filter: every name that covers a good part of it, the biggest first, and the middle
   color of that part, which picks the card's background (the asset studio's rule, in pack_shack.py and catalog.js) */
const hsl = (r, g, b) => { const x = Math.max(r, g, b) / 255, n = Math.min(r, g, b) / 255, l = x - n, a = (x + n) / 2, h = !l ? 0 : x === r / 255 ? ((g - b) / 255 / l + 6) % 6 : x === g / 255 ? (b - r) / 255 / l + 2 : (r - g) / 255 / l + 4; return [h * 60, l ? l / (1 - Math.abs(2 * a - 1)) * 100 : 0, a * 100]; };
const called = (r, g, b, gilt) => {   // gilt: dark yellow is gold in the shade, not green
  const [h, s, l] = hsl(r, g, b), c = Math.max(r, g, b) - Math.min(r, g, b);   // c: how much color there is, which s overstates in near-black and near-white
  if (l < 17 || (l < 24 && c < 26)) return 'black'; if (c < 26 || (s < 22 && l < 75) || (h > 190 && h < 260 && s < 22)) return l > 70 ? 'white' : 'gray';
  if (l > 72 && h > 20 && h < 75 && s < 60) return 'white';
  if (h < 12 || h >= 345) return l > 66 ? 'pink' : 'red'; if (h < 20) return s > 55 && l > 40 ? 'orange' : 'brown'; if (h < 38) return s > 72 && l > 45 ? 'orange' : 'brown';
  if (h < 66) return s > 45 && l > (gilt ? 24 : 40) ? 'yellow' : l > 34 && s < 45 ? 'brown' : 'green'; return h < 160 ? 'green' : h < 196 ? 'teal' : h < 248 ? 'blue' : h < 292 ? 'purple' : 'pink';
};
export const colors = (px, gilt) => {
  const by = {}; let all = 0;   // strong colors count for more than greys, and the lit side for more than the shade, as they do to the eye
  for (let i = 0; i < px.length; i += 4) if (px[i + 3] > 200) {
    const q = [px[i], px[i + 1], px[i + 2]], hi = Math.max(...q), w = (1 + (hi - Math.min(...q)) / 100) * (.3 + hi / 255), o = by[called(...q, gilt)] ??= [0, 0, 0, 0]; o[0] += w; for (const j of [0, 1, 2]) o[j + 1] += q[j] * w; all += w;
  }
  const l = Object.entries(by).sort((a, b) => b[1][0] - a[1][0]), m = l[0][1];
  return { hex: '#' + [1, 2, 3].map(j => Math.round(m[j] / m[0]).toString(16).padStart(2, '0')).join(''), colors: l.filter(([, o], i) => !i || o[0] / all > .17).map(x => x[0]) };
};
