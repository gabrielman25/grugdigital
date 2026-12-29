// Grug native skin renderer, copied with local rigid-block pose support for this catalog only.
/* 3D pictures of a head (or of any of a skin's boxes), without WebGL: one small ray caster for every picture on the page, so there is no extra
   3D view per tile and it looks the same everywhere. The head is a real block of pixels; the raised layer (hair, hats, frames) is blocks of its
   own standing out of it, half a unit thick, as in the game. Every little square keeps one flat color. The light is soft: a big lamp up and to
   the left, light from the sky, and darker where the hair or a brim hangs over.

   block(rgba, S, base, over, w, h, d, pos)  one box of a skin: base and over are [u, v] in the 64 grid, sizes in units, pos where it stands
   a block with ghost set throws no shadow
   render(canvas, blocks, view)              view: { yaw, pitch, zoom, at: [x, y, z] in units, size } */
const FACE = { R: 0, L: 1, D: 2, T: 3, B: 4, F: 5 };   // by side: -x +x -y +y -z +z. The head looks along +z; +x is on the right in the picture
export function block(rgba, S, base, over, w, h, d, pos = [0, 0, 0]) {
  const W = 64 * S, n = [w * S, h * S, d * S], [nx, ny, nz] = n, m = [nx + 2, ny + 2, nz + 2], cells = new Int32Array(m[0] * m[1] * m[2]).fill(-1), T = S / 2;
  const uv = ([u, v]) => ({ T: [u + d, v], D: [u + d + w, v], R: [u, v + d], F: [u + d, v + d], L: [u + d + w, v + d], B: [u + 2 * d + w, v + d] });
  const a = uv(base), b = over && uv(over), px = (o, x, y) => (((o[1] * S) + y) * W + o[0] * S + x) * 4, id = (x, y, z) => (z * m[1] + y) * m[0] + x;
  // where a cell on a side is in that side's picture
  const tex = { F: (x, y) => [x, ny - 1 - y], B: (x, y) => [nx - 1 - x, ny - 1 - y], R: (x, y, z) => [z, ny - 1 - y], L: (x, y, z) => [nz - 1 - z, ny - 1 - y], T: (x, y, z) => [x, z], D: (x, y, z) => [x, z] };
  const cl = (v, k) => v < 0 ? 0 : v > k ? k : v;
  // the raised layer; an edge or a corner is there when every side that meets in it is
  if (b) for (let z = 0; z < m[2]; z++) for (let y = 0; y < m[1]; y++) for (let x = 0; x < m[0]; x++) {
    const X = x - 1, Y = y - 1, Z = z - 1; let hit = -1, all = true, any = false;
    const side = (f) => { any = true; const [i, j] = tex[f](cl(X, nx - 1), cl(Y, ny - 1), cl(Z, nz - 1)), p = px(b[f], i, j); if (rgba[p + 3] < 128) all = false; else if (hit < 0) hit = p; };
    if (Z === nz) side('F'); if (X === nx) side('L'); if (X < 0) side('R'); if (Y === ny) side('T'); if (Z < 0) side('B'); if (Y < 0) side('D');
    if (any && all) cells[id(x, y, z)] = hit;
  }
  const lines = n.map(k => { const l = new Float32Array(k + 3); l[0] = -T; for (let i = 1; i <= k + 1; i++) l[i] = i - 1; l[k + 2] = k + T; return l; });
  const side = ['R', 'L', 'D', 'T', 'B', 'F'];
  return { S, n, m, cells, lines, T, pos: pos.map(v => v * S), light: new Float32Array(cells.length * 6), rgba,
    color(c, f) { if (cells[c] >= 0) return cells[c]; const x = c % m[0] - 1, y = (c / m[0] | 0) % m[1] - 1, z = (c / (m[0] * m[1]) | 0) - 1, [i, j] = tex[side[f]](x, y, z); return px(a[side[f]], i, j); } };
}
/* one ray through one block: the cell it meets first and the side it comes in by, as cell * 6 + side, or -1. far: how far to look. dist: where */
let dist = 0; const E = 1e-5;
function cast(b, ox, oy, oz, dx, dy, dz, far) {
  const { n, m, cells, lines, T } = b; let t0 = 0, t1 = far, ax = -1;
  if (dx > -E && dx < E) dx = E; if (dy > -E && dy < E) dy = E; if (dz > -E && dz < E) dz = E;
  const ix = 1 / dx, iy = 1 / dy, iz = 1 / dz; let p, q;
  p = (-T - ox) * ix; q = (n[0] + T - ox) * ix; if (p > q) { const s = p; p = q; q = s; } if (p > t0) { t0 = p; ax = 0; } if (q < t1) t1 = q;
  p = (-T - oy) * iy; q = (n[1] + T - oy) * iy; if (p > q) { const s = p; p = q; q = s; } if (p > t0) { t0 = p; ax = 1; } if (q < t1) t1 = q;
  p = (-T - oz) * iz; q = (n[2] + T - oz) * iz; if (p > q) { const s = p; p = q; q = s; } if (p > t0) { t0 = p; ax = 2; } if (q < t1) t1 = q;
  if (t0 >= t1) return -1;
  const t = t0 + E, cell = (v, k) => v < 0 ? 0 : v >= k ? k + 1 : (v | 0) + 1; let x = cell(ox + dx * t, n[0]), y = cell(oy + dy * t, n[1]), z = cell(oz + dz * t, n[2]);
  const sx = dx > 0 ? 1 : 0, sy = dy > 0 ? 1 : 0, sz = dz > 0 ? 1 : 0, LX = lines[0], LY = lines[1], LZ = lines[2], mx = m[0], my = m[1]; let at = t0;
  let tx = (LX[x + sx] - ox) * ix, ty = (LY[y + sy] - oy) * iy, tz = (LZ[z + sz] - oz) * iz;
  for (;;) {
    const c = (z * my + y) * mx + x;
    if (ax >= 0 && (cells[c] >= 0 || x > 0 && x <= n[0] && y > 0 && y <= n[1] && z > 0 && z <= n[2])) { dist = at; return c * 6 + (ax === 0 ? 1 - sx : ax === 1 ? 3 - sy : 5 - sz); }
    if (tx < ty && tx < tz) { at = tx; ax = 0; x += sx ? 1 : -1; if (x < 0 || x >= mx) return -1; tx = (LX[x + sx] - ox) * ix; }
    else if (ty < tz) { at = ty; ax = 1; y += sy ? 1 : -1; if (y < 0 || y >= my) return -1; ty = (LY[y + sy] - oy) * iy; }
    else { at = tz; ax = 2; z += sz ? 1 : -1; if (z < 0 || z >= m[2]) return -1; tz = (LZ[z + sz] - oz) * iz; }
    if (at > far) return -1;
  }
}
// Convert world rays to an individual rigid block's original local axes.
const transform=(a,m)=>[m[0]*a[0]+m[1]*a[1]+m[2]*a[2],m[3]*a[0]+m[4]*a[1]+m[5]*a[2],m[6]*a[0]+m[7]*a[1]+m[8]*a[2]];
function castWorld(b,x,y,z,dx,dy,dz,far){
 if(!b.pose)return cast(b,x-b.pos[0],y-b.pos[1],z-b.pos[2],dx,dy,dz,far);
 const {pivot,inv:m}=b.pose,ax=x-pivot[0],ay=y-pivot[1],az=z-pivot[2];
 return cast(b,m[0]*ax+m[1]*ay+m[2]*az+pivot[0]-b.pos[0],m[3]*ax+m[4]*ay+m[5]*az+pivot[1]-b.pos[1],m[6]*ax+m[7]*ay+m[8]*az+pivot[2]-b.pos[2],m[0]*dx+m[1]*dy+m[2]*dz,m[3]*dx+m[4]*dy+m[5]*dz,m[6]*dx+m[7]*dy+m[8]*dz,far);
}
function worldPoint(b,p){if(!b.pose)return p;const {pivot,mat}=b.pose;return transform(p.map((v,i)=>v-pivot[i]),mat).map((v,i)=>v+pivot[i])}
function worldDir(b,p){return b.pose?transform(p,b.pose.mat):p}
export function poseBody(blocks,seed){
 const ps=[[.04,.04,0,0,-.055,.055],[.26,-.18,-.25,.24,-.13,.06],[-.18,.26,.25,-.18,-.06,.13],[.04,.20,-.13,.18,-.26,.055],[-.26,.04,.2,-.15,-.055,.25],[.17,-.22,-.2,.18,-.145,.15]];let h=2166136261;for(const c of String(seed))h=Math.imul(h^c.charCodeAt(0),16777619);const p=ps[(h>>>0)%ps.length];
 for(let i=2;i<6;i++){const b=blocks[i],a=p[i-2],z=i<4?p[i+2]:0,cx=Math.cos(a),sx=Math.sin(a),cz=Math.cos(z),sz=Math.sin(z),mat=[cz,-sz*cx,sz*sx,sz,cz*cx,-cz*sx,0,sx,cx],inv=[mat[0],mat[3],mat[6],mat[1],mat[4],mat[7],mat[2],mat[5],mat[8]];b.pose={pivot:[b.pos[0]+b.n[0]/2,b.pos[1]+b.n[1]-.45*b.S,b.pos[2]+b.n[2]/2],mat,inv}}
 return blocks;
}

const NORMAL = [[-1, 0, 0], [1, 0, 0], [0, -1, 0], [0, 1, 0], [0, 0, -1], [0, 0, 1]];
/* directions over a side for the light of the sky, and points on the lamp (in units from the middle of the head) */
const SKY = [[.0, .0], [.8, .15], [-.8, -.15], [-.15, .8], [.15, -.8], [.6, .6], [-.6, -.6]], LAMP = [[-9, 18, 20], [-13, 15, 18], [-7, 13, 23], [-4, 18, 20]];
const blocked = (blocks, x, y, z, dx, dy, dz, far) => { for (const b of blocks) if (!b.ghost && castWorld(b,x,y,z,dx,dy,dz,far) >= 0) return true; return false; };
function light(blocks, b, c, f) {   // one little square: once per picture, then kept
  const { m, lines, S } = b, i = [c % m[0], (c / m[0] | 0) % m[1], c / (m[0] * m[1]) | 0], N = NORMAL[f], p = i.map((v, k) => N[k] ? (N[k] > 0 ? lines[k][v + 1] : lines[k][v]) + N[k] * .02 : (lines[k][v] + lines[k][v + 1]) / 2).map((v, k) => v + b.pos[k]);
  const P=worldPoint(b,p),NN=worldDir(b,N); let sky = 0; const u = N[0] ? 1 : 0, w = N[2] ? 1 : 2;
  for (const [s, t] of SKY) { const d = [N[0], N[1], N[2]]; d[u] += s; d[w] += t; const v=worldDir(b,d),up = .72 + .28 * v[1] / Math.hypot(...v); if (!blocked(blocks, P[0], P[1], P[2], v[0], v[1], v[2], 2.6 * S)) sky += up; else sky += up * .35; }
  let key = 0; for (const l of LAMP) { const d = l.map((v, k) => v * S - P[k]), r = Math.hypot(...d), k = (d[0] * NN[0] + d[1] * NN[1] + d[2] * NN[2]) / r; if (k > 0 && !blocked(blocks, P[0], P[1], P[2], d[0] / r, d[1] / r, d[2] / r, 40 * S)) key += k * Math.max(.95, Math.min(1.25, 27 * S / r)); }
  return .74 * sky / SKY.length + .62 * key / LAMP.length + .02;
}
const eased = v => v <= .92 ? v : .92 + (v - .92) * .45;   // the brightest squares keep their color
export function render(c, blocks, { yaw = -.5, pitch = .2, zoom = 1, at = [0, 4, 0], size = 120, dist: away = 34 } = {}) {
  const S = blocks[0].S, cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch), D = away * S, K = 2;
  // the camera goes round the head: right, up, towards the camera
  const R = [cy, 0, sy], B = [-sy * cp, sp, cy * cp], U = [sy * sp, cp, -cy * sp], O = at.map((v, k) => v * S + B[k] * D), half = 6.6 * S / zoom, n = size * K, hit = new Int32Array(n * n).fill(-1), who = new Uint8Array(n * n);
  blocks.forEach((b, q) => { b.light.fill(0); if (q > 254) throw 0; });
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const a = ((x + .5) / n * 2 - 1) * half, e = (1 - (y + .5) / n * 2) * half; let dx = R[0] * a + U[0] * e - B[0] * D, dy = U[1] * e - B[1] * D, dz = R[2] * a + U[2] * e - B[2] * D; const r = Math.sqrt(dx * dx + dy * dy + dz * dz); dx /= r; dy /= r; dz /= r;
    let far = 1e9; for (let q = 0; q < blocks.length; q++) { const b = blocks[q], h = castWorld(b,O[0],O[1],O[2],dx,dy,dz,far); if (h >= 0) { far = dist; hit[y * n + x] = h; who[y * n + x] = q; } }
  }
  c.width = c.height = size; const g = c.getContext('2d'), im = g.createImageData(size, size), d = im.data;
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    let r = 0, G = 0, bl = 0, k = 0;
    for (let j = 0; j < K; j++) for (let i = 0; i < K; i++) { const o = (y * K + j) * n + x * K + i, h = hit[o]; if (h < 0) continue; const b = blocks[who[o]], s = h / 6 | 0, f = h % 6, l = b.light[h] || (b.light[h] = eased(light(blocks, b, s, f))), p = b.color(s, f); r += b.rgba[p] * l; G += b.rgba[p + 1] * l; bl += b.rgba[p + 2] * l; k++; }
    if (k) { const o = (y * size + x) * 4; d[o] = r / k; d[o + 1] = G / k; d[o + 2] = bl / k; d[o + 3] = k * 255 / (K * K); }
  }
  g.putImageData(im, 0, 0); return c;
}
export const head = (rgba, S) => block(rgba, S, [0, 0], [32, 0], 8, 8, 8, [-4, 0, -4]);
/* the whole skin, the head's chin at height 0 */
export const body = (rgba, S, thin) => { const a = thin ? 3 : 4; return [head(rgba, S), block(rgba, S, [16, 16], [16, 32], 8, 12, 4, [-4, -12, -2]), block(rgba, S, [40, 16], [40, 32], a, 12, 4, [-4 - a, -12, -2]), block(rgba, S, [32, 48], [48, 48], a, 12, 4, [4, -12, -2]),
  block(rgba, S, [0, 16], [0, 32], 4, 12, 4, [-4, -24, -2]), block(rgba, S, [16, 48], [0, 48], 4, 12, 4, [0, -24, -2])]; };
