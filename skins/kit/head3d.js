/* 3D pictures of a head (or a neck, a back) for the catalog, many of them, fast: one small WebGL view draws them all, one after the other, and each
   is copied onto its card. The same picture as heads/render3d.js, which works square by square on the processor and is too slow for cards this big and
   this many: real blocks, the raised layer standing out half a unit, one flat color for every little square, a soft lamp up and to the left.

   pictures() → { draw(canvas, rgba, S, view) } or null when the browser has no WebGL (the catalog then asks render3d.js)
   view: { boxes: 'head' | 'neck' | 'back', yaw, pitch, zoom, at: [x, y, z] in units, dist } */
const BOX = {   // [u, v] of the skin, [u, v] of its raised layer, w, h, d, where it stands
  head: [[0, 0], [32, 0], 8, 8, 8, [-4, 0, -4]], body: [[16, 16], [16, 32], 8, 12, 4, [-4, -12, -2]], armR: [[40, 16], [40, 32], 4, 12, 4, [-8, -12, -2]], armL: [[32, 48], [48, 48], 4, 12, 4, [4, -12, -2]],
  legR: [[0, 16], [0, 32], 4, 12, 4, [-4, -24, -2]], legL: [[16, 48], [0, 48], 4, 12, 4, [0, -24, -2]],
};
export const SETS = { head: ['head'], neck: ['head', 'body', 'armR', 'armL'], back: ['head', 'body', 'armR', 'armL', 'legR', 'legL'] };
/* the sides: 0 -x, 1 +x, 2 -y, 3 +y, 4 -z, 5 +z (the front) */
const N = [[-1, 0, 0], [1, 0, 0], [0, -1, 0], [0, 1, 0], [0, 0, -1], [0, 0, 1]], SKY = [[0, 0], [.8, .15], [-.8, -.15], [-.15, .8], [.15, -.8], [.6, .6], [-.6, -.6]], FRONT = (([x, y, z]) => { const r = Math.hypot(x, y, z); return [x / r, y / r, z / r]; })([-8, 15, 20]), BEHIND = [-FRONT[0], FRONT[1], -FRONT[2]]; let LAMP = FRONT;   // a back is lit from behind
const UP = N.map(n => SKY.map(([s, t]) => { const d = n.slice(), u = n[0] ? 1 : 0, w = n[2] ? 1 : 2; d[u] += s; d[w] += t; const r = Math.hypot(...d); return [d[0] / r, d[1] / r, d[2] / r, .72 + .28 * d[1] / r]; }));
let pos = new Float32Array(0), col = new Uint8Array(0), used = 0;
function room(q) { if (pos.length >= q * 18) return; const p = new Float32Array(q * 27), c = new Uint8Array(q * 36); p.set(pos); c.set(col); pos = p; col = c; }
const cells = new Int32Array(18 * 26 * 18);

function box(rgba, S, name, see) {
  const [a, b, w, h, d, at] = BOX[name], W = 64 * S, nx = w * S, ny = h * S, nz = d * S, mx = nx + 2, my = ny + 2, mz = nz + 2, T = S / 2; cells.fill(-1, 0, mx * my * mz);
  const px = (o, f, x, y) => { const X = f === 0 ? 0 : f === 1 ? d + w : f === 2 ? d + w : f === 4 ? 2 * d + w : d, Y = f === 2 || f === 3 ? 0 : d; return (((o[1] + Y) * S + y) * W + (o[0] + X) * S + x) * 4; };
  const tex = (o, f, x, y, z) => f === 5 ? px(o, f, x, ny - 1 - y) : f === 4 ? px(o, f, nx - 1 - x, ny - 1 - y) : f === 0 ? px(o, f, z, ny - 1 - y) : f === 1 ? px(o, f, nz - 1 - z, ny - 1 - y) : px(o, f, x, z);
  const cl = (v, k) => v < 0 ? 0 : v > k ? k : v, id = (x, y, z) => (z * my + y) * mx + x;
  /* the raised layer. An edge or a corner is there when every side that meets in it is */
  for (let z = 0; z < mz; z++) for (let y = 0; y < my; y++) for (let x = 0; x < mx; x++) {
    if (x > 0 && x <= nx && y > 0 && y <= ny && z > 0 && z <= nz) { x = nx; continue; }
    const X = cl(x - 1, nx - 1), Y = cl(y - 1, ny - 1), Z = cl(z - 1, nz - 1); let hit = -1, all = true;
    for (const [on, f] of [[z > nz, 5], [x > nx, 1], [x < 1, 0], [y > ny, 3], [z < 1, 4], [y < 1, 2]]) if (on) { const p = tex(b, f, X, Y, Z); if (rgba[p + 3] < 128) { all = false; break; } if (hit < 0) hit = p; }
    if (all) cells[id(x, y, z)] = hit;
  }
  const line = (i, k) => i === 0 ? -T : i <= k + 1 ? i - 1 : k + T, full = (x, y, z) => x >= 0 && y >= 0 && z >= 0 && x < mx && y < my && z < mz && (x > 0 && x <= nx && y > 0 && y <= ny && z > 0 && z <= nz || cells[id(x, y, z)] >= 0);
  const lit = (f, x, y, z) => {   // how much light one little square gets
    const n = N[f]; x += n[0]; y += n[1]; z += n[2]; let sky = 0, key = LAMP[0] * n[0] + LAMP[1] * n[1] + LAMP[2] * n[2];
    for (const u of UP[f]) { let k = u[3]; for (let t = .6; t < 2.4 * S; t += .8) if (full(Math.round(x + u[0] * t), Math.round(y + u[1] * t), Math.round(z + u[2] * t))) { k *= .35; break; } sky += k; }
    if (key > 0) { for (let t = .7; t < 5 * S; t += .8) if (full(Math.round(x + LAMP[0] * t), Math.round(y + LAMP[1] * t), Math.round(z + LAMP[2] * t))) { key *= .12; break; } } else key = 0;
    const v = .74 * sky / 7 + .68 * key + .02; return v <= .92 ? v : .92 + (v - .92) * .45;
  };
  const quad = (f, x, y, z, p) => {
    const l = lit(f, x, y, z), k = f >> 1, o = [line(x, nx), line(y, ny), line(z, nz)], e = [line(x + 1, nx), line(y + 1, ny), line(z + 1, nz)], q = used++ * 18, r = q / 18 * 24; if (pos.length < q + 18) room(used + 2000);
    const c = [f & 1 ? e[k] : o[k]], u = (k + 1) % 3, v = (k + 2) % 3, P = (i, A, B) => { pos[q + i * 3 + k] = c[0] / S + at[k]; pos[q + i * 3 + u] = A / S + at[u]; pos[q + i * 3 + v] = B / S + at[v]; };
    P(0, o[u], o[v]); P(1, e[u], o[v]); P(2, e[u], e[v]); P(3, o[u], o[v]); P(4, e[u], e[v]); P(5, o[u], e[v]);
    const R = Math.min(255, rgba[p] * l), G = Math.min(255, rgba[p + 1] * l), B = Math.min(255, rgba[p + 2] * l); for (let i = 0; i < 24; i += 4) { col[r + i] = R; col[r + i + 1] = G; col[r + i + 2] = B; col[r + i + 3] = 255; }
  };
  for (let z = 0; z < mz; z++) for (let y = 0; y < my; y++) for (let x = 0; x < mx; x++) {
    if (x > 0 && x <= nx && y > 0 && y <= ny && z > 0 && z <= nz) { if (x === 1 && y > 1 && y < ny && z > 1 && z < nz && nx > 2) { base(0, x, y, z); x = nx - 1; continue; } for (let f = 0; f < 6; f++) base(f, x, y, z); continue; }
    const p = cells[id(x, y, z)]; if (p < 0) continue; for (let f = 0; f < 6; f++) if (see[f] && !full(x + N[f][0], y + N[f][1], z + N[f][2])) quad(f, x, y, z, p);
  }
  function base(f, x, y, z) { if (!see[f]) return; const X = x + N[f][0], Y = y + N[f][1], Z = z + N[f][2]; if (!full(X, Y, Z)) { const p = tex(a, f, x - 1, y - 1, z - 1); if (rgba[p + 3] > 127) quad(f, x, y, z, p); } }
}

export function pictures() {
  const c = document.createElement('canvas'); c.width = c.height = 8; let g = null; try { g = c.getContext('webgl', { alpha: true, antialias: true, depth: true, premultipliedAlpha: true, powerPreference: 'low-power' }); } catch (e) {} if (!g) return null;
  const sh = (t, s) => { const o = g.createShader(t); g.shaderSource(o, s); g.compileShader(o); return o; }; let P, M, bp, bc, lost = false;
  function begin() {
    P = g.createProgram(); g.attachShader(P, sh(g.VERTEX_SHADER, 'attribute vec3 p;attribute vec4 c;uniform mat4 m;varying vec4 v;void main(){v=c;gl_Position=m*vec4(p,1);}')); g.attachShader(P, sh(g.FRAGMENT_SHADER, 'precision mediump float;varying vec4 v;void main(){gl_FragColor=v;}'));
    g.bindAttribLocation(P, 0, 'p'); g.bindAttribLocation(P, 1, 'c'); g.linkProgram(P); if (!g.getProgramParameter(P, g.LINK_STATUS)) return false; g.useProgram(P); M = g.getUniformLocation(P, 'm'); bp = g.createBuffer(); bc = g.createBuffer(); g.enable(g.DEPTH_TEST); g.enableVertexAttribArray(0); g.enableVertexAttribArray(1); g.clearColor(0, 0, 0, 0); return true;
  }
  if (!begin()) return null;
  c.addEventListener('webglcontextlost', e => { e.preventDefault(); lost = true; }); c.addEventListener('webglcontextrestored', () => { lost = !begin(); });
  return {
    get lost() { return lost; },
    draw(to, rgba, S, { boxes = 'head', yaw = -.5, pitch = .2, zoom = 1, at = [0, 4, 0], dist = 34 } = {}) {
      if (lost) return false; const size = to.width, cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch), B = [-sy * cp, sp, cy * cp], R = [cy, 0, sy], U = [sy * sp, cp, -cy * sp], O = at.map((v, k) => v + B[k] * dist);
      const see = N.map(n => n[0] * B[0] + n[1] * B[1] + n[2] * B[2] > -.22); LAMP = cy < 0 ? BEHIND : FRONT; used = 0; for (const n of SETS[boxes]) box(rgba, S, n, see);
      const f = dist / (6.6 / zoom), near = dist * .3, far = dist * 2.2, dot = v => -(v[0] * O[0] + v[1] * O[1] + v[2] * O[2]), k = -(far + near) / (far - near), q = -2 * far * near / (far - near);
      if (c.width < size) c.width = c.height = size; g.viewport(0, c.height - size, size, size); g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT);
      g.uniformMatrix4fv(M, false, [R[0] * f, U[0] * f, B[0] * k, -B[0], R[1] * f, U[1] * f, B[1] * k, -B[1], R[2] * f, U[2] * f, B[2] * k, -B[2], dot(R) * f, dot(U) * f, dot(B) * k + q, -dot(B)]);
      g.bindBuffer(g.ARRAY_BUFFER, bp); g.bufferData(g.ARRAY_BUFFER, pos.subarray(0, used * 18), g.STREAM_DRAW); g.vertexAttribPointer(0, 3, g.FLOAT, false, 0, 0);
      g.bindBuffer(g.ARRAY_BUFFER, bc); g.bufferData(g.ARRAY_BUFFER, col.subarray(0, used * 24), g.STREAM_DRAW); g.vertexAttribPointer(1, 4, g.UNSIGNED_BYTE, true, 0, 0);
      g.drawArrays(g.TRIANGLES, 0, used * 6); const x = to.getContext('2d'); x.clearRect(0, 0, size, size); x.drawImage(c, 0, 0, size, size, 0, 0, size, size); return true;
    },
  };
}
