// Flat sides as numbers for the 3D picture (../tool-maker/page/prop.js: 16 to a corner), and an icon out of a maker's list as a small sign.
/* L: [{ p: four corners, n: which way it looks, uv: four places in the picture from 0 to 1 }] */
export function corners(L) {
  const o = new Float32Array(L.length * 64), E = 1e-5; let i = 0;
  for (const { p, n, uv } of L) { const U = uv.map(t => t[0]), V = uv.map(t => t[1]), box = [Math.min(...U) + E, Math.min(...V) + E, Math.max(...U) - E, Math.max(...V) - E]; for (let k = 0; k < 4; k++) { o.set([...p[k], ...n, ...uv[k], ...box], i); i += 16; } } return o;
}
export function sign({ p, e }) { const t = document.createElement('template'); t.innerHTML = `<svg class="g-icon" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" ${e ? 'fill-rule="evenodd" ' : ''}d="${p.map(L => { let d = ''; for (let i = 0; i < L.length; i += 2) d += (i ? 'L' : 'M') + L[i] + ' ' + L[i + 1]; return d + 'Z'; }).join('')}"/></svg>`; return t.content.firstChild; }
