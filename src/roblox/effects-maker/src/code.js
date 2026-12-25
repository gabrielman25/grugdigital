// The short code that makes exactly the same effect again, also the end of its link:
//   slash-frost-1042                          family, element, seed
//   slash-frost-1042~reach5.2~tempo1.2~cd94f8f   plus whatever was set by hand (c and a color, or c- and a palette)
'use strict';
const { clean, FAMILIES, THEMES, RANGE, isColor } = require('./catalog.js');
const slug = s => s.toLowerCase().replace(/ /g, ''), num = v => String(+v.toFixed(3));
function encode(o) {
  o = clean(o); let c = `${o.family}-${slug(o.theme)}-${o.seed}`;
  if (o.colors) c += isColor(o.colors) ? '~c' + o.colors.slice(1) : '~c-' + slug(o.colors);
  for (const [k, v] of Object.entries(o.settings || {})) c += `~${k}${num(v)}`;
  for (const k of Object.keys(RANGE)) if (o[k] !== undefined) c += `~${k}${num(o[k])}`;
  return c;
}
function decode(text) {
  const [head, ...rest] = String(text).trim().replace(/^.*#/, '').slice(0, 400).split('~'), m = /^([a-z]+)-([a-z]+)-(\d{1,7})$/.exec(head); // a whole link works too
  if (!m || !Object.prototype.hasOwnProperty.call(FAMILIES, m[1])) return null;
  const theme = THEMES.find(t => slug(t[0]) === m[2]); if (!theme) return null;
  const o = { family: m[1], theme: theme[0], seed: +m[3], settings: {} };
  for (const x of rest) {
    let q; if ((q = /^c([0-9a-f]{6})$/.exec(x))) o.colors = '#' + q[1];
    else if ((q = /^c-([a-z]+)$/.exec(x))) { const t = THEMES.find(t => slug(t[0]) === q[1]); if (t) o.colors = t[0]; }
    else if ((q = /^([a-z]+)(-?\d+(?:\.\d+)?)$/.exec(x))) { if (q[1] in RANGE) o[q[1]] = +q[2]; else o.settings[q[1]] = +q[2]; }
  }
  return clean(o);
}
module.exports = { encode, decode };
