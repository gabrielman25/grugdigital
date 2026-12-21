/* Photo studio: a bright loft stage in the Grug game kit's look, for the character editor (scenes/studio.js).
   She stands on a white cyclorama (infinity cove) at the back of a big, tall stage; round the rest of the room are the lights on
   their stands, a cinema camera on a dolly track, a truss with hanging lamps, a makeup station, a clothes rack, paper rolls, a lounge
   corner, a roll-up door and tall windows with the kit's day sky outside.
   THE LOOK, from the kit (grug-game-template.html): every surface wears one of its block tiles ("Pixel Perfection" by XSSheep,
   CC BY-SA 4.0: kept here as 16 x 16 brightness maps, recoloured as the kit's RETINT does), and the edges of every box catch extra
   light the way the kit's SHINE does (a bent normal near each edge: brighter toward the key light, never darker), with its colour
   grade (GRADE) on top. The sky outside the windows is the kit's sky-day picture (studio/sky-day.webp).
   COST: everything that stands still is ONE mesh with one material (a tile array texture); the light pools are one more, the
   blinking REC lamp one more. Two point lights (a warm and a cool rim). Built in one pass, no files but the sky. */
export const info = { id: 'studio', label: 'Photo studio', camera: { target: [0, 0.95, 0] } };

const TILE_DATA = {"271":"tbVRUbW1tbW1tVFRtbW1tbVRUf+1tVFRUQAAUVFRUVG1tbW1tbW1UbW1tbW1UVH/tbW1tVFRUVG1tbW1UVH/tbW1tVFRUbX/UVFRUbW1tbW1tbW1tbW1tf+1tbW1tbW1UVG1tbW1tbW1UVG1tbW1AFG1tVFRUbW1tbVRtbUAAFFRtbVRUf+1tbW1tbW1tVFRtVEAALW1tVFRUbW1tbW1tbW1UVG1tbW1UbW1UbW1tbW1tVFRtVFRUVG1tbVRtbW1tbW1UVFR//9RUVFRUbW1tVG1tbW1/7W1tf9RUbW1UVFRUbW1tbW1tbW1tVFRUVFRtbW1tbW1tbW1tbVRUbVRtQ==","232":"pP//0NCkpKSk0P//0P//GaSk///Q0NDQ0NDQ////VQDQpND//9CkpKSk0NCkdAAApNCk/6R0dHR0pNDQ0KQAAND//6R0dHSkpKSk0NCkADXQ/6R0dHSkpKSkpKSkpABV0P+kpHSkdKR0pKSkpKQZVaT/pKSkpKSkpKSkpKR0GVWk/6SkpNCk0NDQpKR0dBlVpNCkpKSk0NDQpKSkdKQ1VdDQpNCk0KTQpKSkpKRVNVXQ/6SkpKSkpKSkpKRVGRkZ///Q0NDQpNDQpKR0dHQ1Nf+kpNDQ0NCk0NCkpKR0NRmkAAAAAAAZAFUZVTU1NTUZAAAAABkZGRkZVTVVNRkZGQ==","208":"2NjYt9i32NjY/1opc///2P//2P+32LfY/7cpKbe3//9zWnNac3Nzc3NzKSm3t3NaWnNac3OYc3NzmClamLdaWnNzc3OYc3NzmJhaKZi3c1pzWlqYc3NamJiYKVqYt3NzWlqYc5hamJiYc1pamLdzcykpKSkpKQAAAAAAAAApKSnYt7e3t3NaAP/Y2NjY2NjYc1pzmJhaWgD//5hzmHNzWnNzmJiYWlopt/9zmHNzc3NzWphzmFpaKbe3mHNzc3Nac3NzmHNacym3t3Nzc3Nzc5iYmJiYWnMpc7eYmJiYmJhaWlpaWlpaAFpaWlpaWlpaKSkpKSkAAAAAAAAAACkpKQ==","64":"N2c3lDdnN5SUlDdnN5RnlGeUlGdnlJSUyWdnlJRnyTc3yclnZ5SUyWdnZ5TJ/8kAlMlnZ2eUyWeUyZTJ/8lnN2eUlMnJlGeU/5TJ/2dnNwCUlJTJZ8nJ/8nJyclnN5Q3N5TJZ8lnycmUlMlnycmUAJT/lMlnZ5SUlJRnlJTJ/zdnycmUycmUlMmUlJTJ/2cAlGfJyZTJycmUycn//2dnZzeUlGeU//9nyZSU/8lnZwBnlGeU////yZSUlMnJyck3N2eU/8mUycmUlGdnlJTJAGdnyclnlMnJyWdnZ5SUlGc3lJRnN5SUyWdnZ8mUlP8AlGcANwA3ADdnlAA3ADeUNw==","278":"mZlMTJmZmZmZmUxMmZmZmZlMTP+ZmUxMTAAATExMTEyZmZmZmZmZTJmZmZmZTEz/mZmZmUxMTEyZmZmZTEz/mZmZmUxMTJn/TExMTJmZmZmZmZmZmZmZmf+ZmZmZmZmZTEyZmZmZmZmZTEyZmZmZAEyZmUxMTJmZmZlMmZkAAExMmZlMTP+ZmZmZmZmZmUxMmUwAAJmZmUxMTJmZmZmZmZmZTEyZmZmZTJmZTJmZmZmZmUxMmUxMTEyZmZlMmZmZmZmZTExM//9MTExMTJmZmUyZmZmZ/5mZmf9MTJmZTExMTJmZmZmZmZmZmUxMTExMmZmZmZmZmZmZmZlMTJlMmQ==","150":"WADS////////0tLS//810lg1qqqqqoKCgoKqqoKCNf+qAKqq0tLS0tLS0qqqqgD/qgAANTUAAAAAADU1AAAA/6oA///////S0v/S0v//Nf+CNYKqqqqCWFhYgqqqqjX/WDVYWKrS////////0oIA0lgAADU1NQAANTUAAAAAANJYNYKCgoKqqoKCgoKCWAD/ggCq0tL/////////0tI1/4IAgoKqqqqqqoKCqqqqNdKqAAAAAAAANTU1AAAANQDSqgDS///////S0v///9IA/6o1qqqqglhYWIKCqqqqNf+qNaqCWFiCqqqqqqqCWADSggAAAAA1NTU1NTU1AAAA0g==","149":"qqrd3f///////////93d3aqTk5OTk5OqqpOTk5OTk5Oq3d3//////////92q3d3dQUFoaKpoaKrd3apoaEFBQd2qqt3d3f/////////d3d2Tk2hoaEFBQUFoaGiTk5Oqk5OTk6qqqqqqqpOTk6qqqiUlJQAAJSUlAAAAAAAAACVoaGhBQUFBQUFoaGhoaGho///d3aqqaKrd3f///////5NoaGiq3WiTk6qqaGhoaJOqqqqTk92Tk5OTk5OTk5OT3d3d3d3dqt3d3d3d3d3d3WhoaGhoqpOTk5OqqqpoaGiqqpOTk5NoqqqTk5OTk5OTJSUlAAAAAAAAAAAlJSUlJQ==","151":"z88Ars/PACvPrnwr///PAM98AK6uzwArz898K/+urgDPrgDPrv8AK67PfCv/rq4Az64rz67/ACuuz3wAz67PK8+uK898zwBSrv98AM+uzyvPrivPfM8AUq7/fADPz88rz64r/3yuAFKu/3wArs//K8/PK/98rgBSrv+uAK6u/yvPzyv/fM8AUnz/rgCurv8rrs8r/3z/AFJ8/64rz3z/K67PK/+u/wBSfM+uK898zyt8zwD/rs8AK3zPriv/fK4rfM8A/67PAFKuz88r/3yuAHyuAP/PzwArrq7PK898fAB8fADPz64AUs+uzyvPfHwAfHwAz8+uACvPrq4rfFJSAA==","55":"///FxcXFxcXFxcXFxcXFXkD/////////xf//////xSNAXl6GhsWGhl5excVeXl4jI15eXobFxYaGXl7FxV5eQCNAAAAAAAAAAAAAACMjI0BAAAAAACMjIyMjQEBAQEBAXsXF////xV5e///FxcXFXiNehoaGXl5AXoaGhl5eXiMjXl6GhoZeQEBehoaGhl4jIwAAACMjIyMjAAAAIyMjI///xcXFhoaGhoaGhobFxcVe/////////////8XFxcVeI15excWGhl5ehoaGhl5eIyNeXl7FxYaGXl5ehoaGXiNAAAAAAAAAACMjIyMAAABAAAAjI0BAQEBAQEBAQCMAAA==","233":"VdDQ0HR0/////3R00NDQVTWkdKRVVdB0dNBVNaR0pDU1pHSkNVXQdHTQNVWkdHQ1NaR0pFU10KR00FU1pFWkNTWkdKQ1VdB0pNBVVaR0pDU1pHSkNTXQdHTQVVWkdKQ1NaR0pDU10HR00FU1pHSkNTWkVaQ1NdCkdNA1NaR0pDU1dFWkNTXQdKTQNTWkdKQ1NaRVpDU10KR00DU1pHSkNTV0dKRVNdCkpNA1VaRVdDU1dFWkNVXQpKTQVTWkdKQ1NaR0pFU10KSk0DVVpHR0NTWkVaQ1VdCkpNBVVaRVpDUApHSkNTXQpKTQVVWkVXQAAFVVdDU1dHR0dDU1dFVVAA==","251":"Jj09JiYUAAAAFCYmJj09JiauPRRycnIUFJBychQ9rhQmFABykK7UWD2QkHJyACYUJhRykNT//1hY1JCQcnIUFBRyctTU//+urtSQrpBychQUcpDU1NTUrq6ukK6ucnIUAHKu1NTUrq7U1JCQkJByAAAUWFjUrq7U1NSukFhYFAAAFD09rq6u1NSukHI9PRQAFHJykK6ukJCurnJycq5yABSQrtTUrpCQkJCQkNTUchQmcpDU1NSukJCQrtTUkHImJhSQrtTUrlg9rtTUrnIUJiYmAHKQkK49Pa6ucnIAJiYUkD0UcnJyFBRycnIUPZAmFD09JiYUFAAAABQUJj09FA==","231":"////pNCkpKSk0ND/0P//dHT///+kpNCk0ND/0P//0BnQdP//////////////0BkZpP90AAA1NVU1VRkZAAAZAKSk/zU1NTU1dDV0GRkAGTWkpP+kpKSk0NDQpNCkABlV0KTQpKSkpKTQ0NCk0AAZVaTQ0KSkpKSkpKSk0KQZGVXQpP+kpKSkpKSkpKTQGRlVpND/dKSkpKSkdKSkpBk1VdDQ/6R0pKSkpKR0dKQZGVXQ0P90pKSkpKR0pHR0GTUZ0NCkdHSkpKSkpHSkdAAZNdCkAAAAAABVABkZGRkAABmkABkZGRkZAFUZVTU1NQAZABkZGRkZGRkZVTVVNRkZAA=="};   // the kit's tiles as brightness, 0 to 255, rows top to bottom
const SHINE = { width: 0.07, bend: 1.5, edgeLight: 0.55, sheen: 0.07, shininess: 70, spec: 0.22 };   // metres / strengths, after the kit's SHINE and RIM
const GRADE = { sat: 1.08, vib: 0.35, con: 1.05, lift: 0.92, warm: 0.04 };   // a gentler copy of the kit's GRADE (it is tuned for an unlit engine)
const SUN = [0.55, 0.62, 0.56];   // the key: high, front right (the windows are on the right wall, so the sun patches agree)

export function build(THREE, { renderer } = {}) {
  const V = THREE.Vector3, lin = h => new THREE.Color(h);
  const group = new THREE.Group(); group.name = 'scene-studio';
  const trash = [];

  /* ---------------- tiles → one array texture ---------------- */
  const LAYERS = {
    flat: ['flat'],
    plaster: ['grey', 271, .9, 1], cyc: ['grey', 271, .955, 1], panel: ['grey', 232, .8, 1], brick: ['ramp', 208, '#cfcac4', '#e6e2dc', '#f3f0ec', '#fbfaf8'],
    wool: ['grey', 64, .86, 1], concrete: ['grey', 278, .86, 1], frame: ['grey', 231, .8, 1],
    wood: ['ramp', 150, '#c9a582', '#dcbf9f', '#eacfb2', '#f4e2cc'], walnut: ['ramp', 149, '#3f281a', '#5f3f29', '#7c5538', '#93694a'],
    slat: ['ramp', 151, '#5a3a26', '#7c5538', '#9a7050', '#b58a64'], oak: ['ramp', 150, '#8a5a36', '#a8744a', '#c08c5e', '#d4a676'],
    chrome: ['ramp', 55, '#8794a3', '#c3cdd8', '#e9eff5', '#ffffff'], flute: ['ramp', 233, '#9aa3ad', '#c7cfd8', '#e6ecf2', '#ffffff'],
    bulb: ['ramp', 251, '#f6c877', '#ffe1a0', '#fff1cb', '#fffbe9'], lampW: ['ramp', 251, '#e9e6ee', '#f6f4f8', '#ffffff', '#ffffff'],
    steel: ['grey', 278, .55, .75],
  };
  const LID = {}, names = Object.keys(LAYERS), texData = new Uint8Array(16 * 16 * 4 * names.length);
  const hex3 = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  names.forEach((name, li) => {
    LID[name] = li; const [how, src, ...a] = LAYERS[name];
    const lum = how === 'flat' ? null : Uint8Array.from(atob(TILE_DATA[src]), c => c.charCodeAt(0)), cols = how === 'ramp' ? a.map(hex3) : null;
    for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
      const k = lum ? lum[y * 16 + x] / 255 : 1, o = li * 1024 + ((15 - y) * 16 + x) * 4;   // row 0 of the tile is its top: v grows upward
      if (how === 'ramp') { const s = Math.min(k, 0.9999) * (cols.length - 1), n = Math.floor(s), t = s - n; for (let c = 0; c < 3; c++) texData[o + c] = Math.round(cols[n][c] + (cols[n + 1][c] - cols[n][c]) * t); }
      else { const v = how === 'flat' ? 255 : Math.round((a[0] + (a[1] - a[0]) * k) * 255); texData[o] = texData[o + 1] = texData[o + 2] = v; }
      texData[o + 3] = 255;
    }
  });
  const tiles = new THREE.DataArrayTexture(texData, 16, 16, names.length);
  Object.assign(tiles, { format: THREE.RGBAFormat, type: THREE.UnsignedByteType, magFilter: THREE.NearestFilter, minFilter: THREE.LinearMipmapLinearFilter,
    generateMipmaps: true, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, colorSpace: THREE.SRGBColorSpace });
  tiles.anisotropy = renderer && renderer.capabilities ? Math.min(8, renderer.capabilities.getMaxAnisotropy()) : 1;
  tiles.needsUpdate = true; trash.push(tiles);

  /* ---------------- the geometry builder: boxes and polygons into one buffer ---------------- */
  const P = [], N = [], TA = [], CO = [], E = [], A = [], I = [];
  const DEBUG = typeof location !== 'undefined' && /[?&]studiotags/.test(location.search), TG = [];   // debug only: which source line made each vertex
  let M = new THREE.Matrix4(); const stack = [];
  const _q = new THREE.Quaternion(), _e = new THREE.Euler(), ONE = new V(1, 1, 1);
  function push(x, y, z, ry = 0, rx = 0, rz = 0) { stack.push(M); _e.set(rx, ry, rz, 'YXZ'); M = M.clone().multiply(new THREE.Matrix4().compose(new V(x, y, z), _q.setFromEuler(_e), ONE)); }
  function pop() { M = stack.pop(); }
  const S = (layer, col, o = {}) => ({ layer: LID[layer], col: lin(col), mpt: o.mpt || 0.5, mask: o.mask ?? 15, spec: o.spec ?? 1, glow: o.glow || 0 });
  const _a = new V(), _b = new V(), _n = new V(), _t = new V(), _bb = new V(), _w = new V();
  /* a flat polygon (points in order, counter-clockwise seen from its front), or pass nrm for smooth normals per point */
  function poly(pts, st, o = {}) {
    _a.subVectors(pts[1], pts[0]); _b.subVectors(pts[pts.length - 1], pts[0]); _n.crossVectors(_a, _b).normalize();
    if (o.flip) _n.negate();
    _t.copy(_a).normalize(); _bb.crossVectors(_n, _t);
    const uv = pts.map(p => { _w.subVectors(p, pts[0]); return [_w.dot(_t), _w.dot(_bb)]; });
    let u0 = Infinity, v0 = Infinity, u1 = -Infinity, v1 = -Infinity; for (const [u, v] of uv) { u0 = Math.min(u0, u); v0 = Math.min(v0, v); u1 = Math.max(u1, u); v1 = Math.max(v1, v); }
    if (DEBUG) { const L = new Error().stack.split('\n').slice(2).find(l => !/at (poly|box|boxB|prism|prismZ|frustum|rod|text) /.test(l)) || ''; const m = L.match(/:(\d+):\d+\)?$/); const ln = m ? +m[1] : 0; for (let k = 0; k < pts.length; k++) TG.push(ln); }
    const base = P.length / 3, nW = _n.clone().transformDirection(M), tW = _t.clone().transformDirection(M);
    pts.forEach((p, i) => {
      _w.copy(p).applyMatrix4(M); P.push(_w.x, _w.y, _w.z);
      const nn = o.nrm ? o.nrm[i].clone().transformDirection(M) : nW; N.push(nn.x, nn.y, nn.z); TA.push(tW.x, tW.y, tW.z);
      const c = o.cols ? o.cols[i] : st.col; CO.push(c.r, c.g, c.b);
      const e = o.edge ? o.edge[i] : [uv[i][0] - u0, uv[i][1] - v0]; E.push(e[0], e[1], o.size ? o.size[0] : u1 - u0, o.size ? o.size[1] : v1 - v0);
      A.push(st.layer, st.mpt, st.mask + 16 * st.spec, st.glow);
    });
    for (let i = 1; i < pts.length - 1; i++) o.flip ? I.push(base, base + i + 1, base + i) : I.push(base, base + i, base + i + 1);
  }
  const FACES = [[1, 0, 0, 0, 0, -1], [-1, 0, 0, 0, 0, 1], [0, 1, 0, 1, 0, 0], [0, -1, 0, 1, 0, 0], [0, 0, 1, 1, 0, 0], [0, 0, -1, -1, 0, 0]];
  const TOP = 4, BOT = 8, PX = 1, NX = 2, PZ = 16, NZ = 32;
  /* a box by its middle and its size; skip: faces left out (bits: +x -x +y -y +z -z) */
  function box(x, y, z, sx, sy, sz, st, skip = 0) {
    const h = [sx / 2, sy / 2, sz / 2];
    for (let f = 0; f < 6; f++) {
      if (skip >> f & 1) continue;
      const F = FACES[f], n = new V(F[0], F[1], F[2]), t = new V(F[3], F[4], F[5]), b = new V().crossVectors(n, t);
      const dn = Math.abs(n.x) * h[0] + Math.abs(n.y) * h[1] + Math.abs(n.z) * h[2], dt = Math.abs(t.x) * h[0] + Math.abs(t.y) * h[1] + Math.abs(t.z) * h[2], db = Math.abs(b.x) * h[0] + Math.abs(b.y) * h[1] + Math.abs(b.z) * h[2];
      const c = new V(x, y, z).addScaledVector(n, dn);
      poly([[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => c.clone().addScaledVector(t, i * dt).addScaledVector(b, j * db)), st);
    }
  }
  const boxB = (x0, y0, z0, x1, y1, z1, st, skip) => box((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, Math.abs(x1 - x0), Math.abs(y1 - y0), Math.abs(z1 - z0), st, skip);
  /* an n-sided upright prism: middle (x, z), from y0 up h */
  function prism(x, y0, z, r, h, n, st, o = {}) {
    const ph = o.phase ?? Math.PI / n, r1 = o.r1 ?? r, pt = (a, rr, y) => new V(x + rr * Math.cos(a), y, z + rr * Math.sin(a));
    for (let i = 0; i < n; i++) { const a0 = ph + i * 2 * Math.PI / n, a1 = a0 + 2 * Math.PI / n; poly([pt(a1, r, y0), pt(a0, r, y0), pt(a0, r1, y0 + h), pt(a1, r1, y0 + h)], st); }
    if (!o.noTop) { const q = []; for (let i = n - 1; i >= 0; i--) q.push(pt(ph + i * 2 * Math.PI / n, r1, y0 + h)); poly(q, o.top || st); }
    if (o.bottom) { const q = []; for (let i = 0; i < n; i++) q.push(pt(ph + i * 2 * Math.PI / n, r, y0)); poly(q, st); }
  }
  /* the same along z (lamps, lenses, rolls along x use push with a turn) */
  function prismZ(x, y, z0, r, len, n, st, o = {}) { push(x, y, z0, 0, Math.PI / 2, 0); prism(0, 0, 0, r, len, n, st, o); pop(); }   // turned so its axis runs along +z
  /* a box tapering from w0 x h0 at z = 0 to w1 x h1 at z = -d (softboxes, matte boxes) */
  function frustum(w0, h0, w1, h1, d, st, front, o = {}) {
    const a = w0 / 2, b = h0 / 2, c = w1 / 2, e = h1 / 2, p = (x, y, z) => new V(x, y, z);
    if (front !== null) poly([p(-a, -b, 0), p(a, -b, 0), p(a, b, 0), p(-a, b, 0)], front || st);
    if (!o.noBack) poly([p(c, -e, -d), p(-c, -e, -d), p(-c, e, -d), p(c, e, -d)], st);
    poly([p(-a, b, 0), p(a, b, 0), p(c, e, -d), p(-c, e, -d)], st);
    poly([p(a, -b, 0), p(-a, -b, 0), p(-c, -e, -d), p(c, -e, -d)], st);
    poly([p(a, -b, 0), p(c, -e, -d), p(c, e, -d), p(a, b, 0)], st);
    poly([p(-c, -e, -d), p(-a, -b, 0), p(-a, b, 0), p(-c, e, -d)], st);
  }
  /* a thin rod between two points (legs, braces, cables in the air) */
  function rod(p0, p1, w, st, d = w) {
    const a = new V(...p0), b = new V(...p1), mid = a.clone().add(b).multiplyScalar(0.5), dir = b.clone().sub(a), len = dir.length();
    const yaw = Math.atan2(dir.x, dir.z), pitch = Math.atan2(-dir.y, Math.hypot(dir.x, dir.z));
    push(mid.x, mid.y, mid.z, yaw, pitch); box(0, 0, 0, w, d, len, st); pop();
  }
  /* a flat ring (annulus) from radius r0 to r1, facing +z, from z0 back to z1: one closed solid, so no faces lie on each other */
  function annulus(r0, r1, z0, z1, n, st, back = st) {
    const p = (r, a, z) => new V(r * Math.cos(a), r * Math.sin(a), z);
    for (let i = 0; i < n; i++) { const a0 = i / n * Math.PI * 2, a1 = (i + 1) / n * Math.PI * 2;
      poly([p(r0, a0, z0), p(r1, a0, z0), p(r1, a1, z0), p(r0, a1, z0)], st);
      poly([p(r0, a1, z1), p(r1, a1, z1), p(r1, a0, z1), p(r0, a0, z1)], back);
      poly([p(r1, a0, z0), p(r1, a0, z1), p(r1, a1, z1), p(r1, a1, z0)], back);
      poly([p(r0, a1, z0), p(r0, a1, z1), p(r0, a0, z1), p(r0, a0, z0)], back); }
  }
  /* blocky letters (5 x 7), each lit pixel a small soft box, facing +z, left end at x = 0, bottom at y = 0 */
  const FONT = { S: '01111100001000001110000010000111110', T: '11111001000010000100001000010000100', A: '01110100011000111111100011000110001', G: '01110100011000010111100011000101111',
    E: '11111100001000011110100001000011111', 3: '11110000010000101110000010000111110', O: '01110100011000110001100011000101110', N: '10001110011010110011100011000110001',
    I: '01110001000010000100001000010001110', R: '11110100011000111110101001001010001', ' ': '' };
  function text(str, px, depth, st) {
    let x = 0;
    for (const ch of str) { const g = FONT[ch]; if (!g) { x += 3 * px; continue; }
      for (let r = 0; r < 7; r++) { let c = 0; while (c < 5) { if (g[r * 5 + c] !== '1') { c++; continue; } let e = c; while (e < 5 && g[r * 5 + e] === '1') e++;
        box(x + (c + e) / 2 * px, (6.5 - r) * px, depth / 2, (e - c) * px, px, depth, st); c = e; } }
      x += 6 * px; }
    return x - px;
  }
  const textWidth = (str, px) => [...str].reduce((w, ch) => w + (FONT[ch] ? 6 : 3) * px, 0) - px;

  /* ---------------- colours ---------------- */
  const white = S('cyc', '#f3f1ef', { mpt: 1.4, spec: 0 }), cycEnd = S('plaster', '#f2f0ee', { mpt: 1.2, mask: 10 });
  const floorWood = S('wood', '#e6e0da', { mpt: 1.0, mask: 0 }), skirting = S('concrete', '#8d8b88', { mpt: 0.6 });
  const wall = S('brick', '#ffffff', { mpt: 0.6, mask: 0, spec: 0 }), wallHi = S('plaster', '#dcd6ee', { mpt: 0.9, mask: 0, spec: 0 }), ceil = S('plaster', '#f2f3fa', { mpt: 1.2, mask: 0, spec: 0 });
  const black = S('concrete', '#26272b', { mpt: 0.3 }), dark = S('concrete', '#3a3c42', { mpt: 0.3 }), graphite = S('steel', '#53565e', { mpt: 0.3 });
  const chrome = S('chrome', '#ffffff', { mpt: 0.25, spec: 3 }), steel = S('chrome', '#9aa1aa', { mpt: 0.3, spec: 2 });
  const silk = S('lampW', '#ffffff', { mpt: 0.5, glow: 0.9, spec: 0, mask: 0 }), warmGlow = S('bulb', '#ffffff', { mpt: 0.2, glow: 1.1, spec: 0, mask: 0 });
  const wood = S('oak', '#ffffff', { mpt: 0.35 }), walnut = S('walnut', '#ffffff', { mpt: 0.35 }), pale = S('wood', '#ffffff', { mpt: 0.4 });
  const wool = c => S('wool', c, { mpt: 0.5, spec: 0 }), panel = c => S('panel', c, { mpt: 1.2, spec: 0 }), paint = c => S('concrete', c, { mpt: 0.5 });
  const yellow = paint('#ffd54a'), red = S('flat', '#ff3b47', { glow: 0.9, spec: 0 });

  /* ---------------- the room: 23 m wide, 22.5 m deep, 11.5 m tall (the camera never reaches its walls) ---------------- */
  const RX = 11.5, RZ0 = -11.2, RZ1 = 11.5, RH = 11.5;
  const CYX = 7.5, CZ0 = 3.0, CZC = -8.4, CR = 2.4, CH = 7.6, CZW = CZC - CR, CZB = CZW - 0.35;   // the cyc: its floor from z 3 back to -8.4, the cove, its wall at -10.8 up to 7.6
  // the floor: pale planks round the cyc (its own floor is the cyc)
  boxB(-RX, -0.2, RZ0, -CYX, 0, RZ1, floorWood, BOT); boxB(CYX, -0.2, RZ0, RX, 0, RZ1, floorWood, BOT); boxB(-CYX, -0.2, CZ0, CYX, 0, RZ1, floorWood, BOT);
  // the cyclorama: floor, cove and wall as one smooth sheet, washed with a peach gel on the left and a lilac one on the right
  {
    const prof = [];   // [z, y, nz, ny, s] along the profile
    const nF = 8; for (let i = 0; i <= nF; i++) prof.push([CZ0 + (CZC - CZ0) * i / nF, 0, 0, 1]);
    const nC = 12; for (let i = 1; i <= nC; i++) { const a = i / nC * Math.PI / 2; prof.push([CZC - CR * Math.sin(a), CR - CR * Math.cos(a), Math.sin(a), Math.cos(a)]); }
    const nW = 6; for (let i = 1; i <= nW; i++) prof.push([CZW, CR + (CH - CR) * i / nW, 1, 0]);
    let s = 0; prof.forEach((p, i) => { if (i) s += Math.hypot(p[0] - prof[i - 1][0], p[1] - prof[i - 1][1]); p.push(s); });
    const total = s, nX = 24, peach = lin('#ffc7ae'), lilac = lin('#c9c2ff'), wcol = lin('#f6f4f2'), tmp = new THREE.Color();
    const colAt = (x, sp) => {   // white where she stands, the gels rising up the cove and wall on each side
      const up = Math.min(1, Math.max(0, (sp - 9) / 6)), side = Math.max(0, Math.abs(x) / CYX - 0.12) / 0.88, k = Math.pow(side, 1.3) * (0.35 + 0.65 * up);
      const fl = 0.74 + 0.26 * Math.min(1, Math.max(0, (sp - 9.5) / 3)); return tmp.copy(wcol).lerp(x < 0 ? peach : lilac, Math.min(1, k * 0.9)).multiplyScalar(fl).clone(); };
    for (let j = 0; j < prof.length - 1; j++) for (let i = 0; i < nX; i++) {
      const x0 = -CYX + 2 * CYX * i / nX, x1 = -CYX + 2 * CYX * (i + 1) / nX, a = prof[j], b = prof[j + 1];
      const pts = [new V(x0, a[1], a[0]), new V(x1, a[1], a[0]), new V(x1, b[1], b[0]), new V(x0, b[1], b[0])];
      const nrm = [new V(0, a[3], a[2]), new V(0, a[3], a[2]), new V(0, b[3], b[2]), new V(0, b[3], b[2])];
      // edge coordinates run over the whole sheet, so only its outer border is soft (u across x, v along the profile)
      const edge = [[x0 + CYX, total - a[4]], [x1 + CYX, total - a[4]], [x1 + CYX, total - b[4]], [x0 + CYX, total - b[4]]];
      poly(pts, Object.assign({}, white, { mask: 1 | 2 | 4 }), { nrm, edge, size: [2 * CYX, total], cols: [colAt(x0, a[4]), colAt(x1, a[4]), colAt(x1, b[4]), colAt(x0, b[4])] });
    }
    // its two ends, filled in to the back, and its top
    for (const sx of [-1, 1]) {
      const pts = [new V(sx * CYX, 0, CZB)]; for (let j = nF; j < prof.length; j++) pts.push(new V(sx * CYX, prof[j][1], prof[j][0])); pts.push(new V(sx * CYX, CH, CZB));
      poly(pts, cycEnd, { flip: sx > 0 });
    }
    boxB(-CYX, CH, CZB, CYX, CH + 0.12, CZW, cycEnd, BOT);
  }
  // walls (painted brick), a grey skirting, the ceiling
  boxB(-RX - 0.4, 0, RZ0, -RX, RH, RZ1, wall, PX ^ 63);   // only its inside face (+x)
  boxB(-RX, 0, RZ1, RX, RH, RZ1 + 0.4, wall, NZ ^ 63);
  boxB(-RX, 0, RZ0 - 0.4, RX, RH, RZ0, wall, PZ ^ 63);
  boxB(-RX, RH, RZ0, RX, RH + 0.4, RZ1, ceil, BOT ^ 63);
  // the right wall has five tall windows, 4 m up: built round the openings
  const WIN = { y0: 3.6, y1: 8.4, zs: [-5.2, -1.6, 2.0, 5.6, 9.2], w: 2.4 };
  {
    const wx0 = RX, wx1 = RX + 0.5, face = Object.assign({}, wall), reveal = S('plaster', '#f4f2ef', { mpt: 0.6 });
    boxB(wx0, 0, RZ0, wx1, WIN.y0, RZ1, face, NX ^ 63); boxB(wx0, WIN.y1, RZ0, wx1, RH, RZ1, face, NX ^ 63);
    let z = RZ0; for (const zc of WIN.zs) { boxB(wx0, WIN.y0, z, wx1, WIN.y1, zc - WIN.w / 2, face, NX ^ 63); z = zc + WIN.w / 2; } boxB(wx0, WIN.y0, z, wx1, WIN.y1, RZ1, face, NX ^ 63);
    for (const zc of WIN.zs) {
      const z0 = zc - WIN.w / 2, z1 = zc + WIN.w / 2;
      boxB(wx0 + 0.1, WIN.y0 - 0.02, z0, wx1, WIN.y0, z1, reveal, NX); boxB(wx0 - 0.25, WIN.y0 - 0.12, z0 - 0.05, wx0 + 0.1, WIN.y0, z1 + 0.05, reveal, PX);   // sill
      boxB(wx0, WIN.y1, z0, wx1, WIN.y1 + 0.02, z1, reveal, NX);
      boxB(wx0, WIN.y0, z0 - 0.02, wx1, WIN.y1, z0, reveal, NX); boxB(wx0, WIN.y0, z1, wx1, WIN.y1, z1 + 0.02, reveal, NX);
      // black steel frame: 3 x 4 panes
      const fr = S('steel', '#2c2f35', { mpt: 0.3, spec: 2 }), fx = wx0 + 0.3;
      for (let k = 0; k <= 3; k++) { const zm = Math.min(Math.max(z0 + k * (WIN.w / 3), z0 + 0.035), z1 - 0.035); boxB(fx - 0.03, WIN.y0, zm - 0.035, fx + 0.03, WIN.y1, zm + 0.035, fr); }   // uprights: full depth
      for (let k = 0; k <= 4; k++) { const ym = Math.min(Math.max(WIN.y0 + k * (WIN.y1 - WIN.y0) / 4, WIN.y0 + 0.04), WIN.y1 - 0.04); boxB(fx - 0.02, ym - 0.03, z0 + 0.01, fx + 0.02, ym + 0.03, z1 - 0.01, fr); }   // bars: 1 cm thinner each side
    }
  }
  // skirting all round
  boxB(-RX, 0, RZ0, -RX + 0.06, 0.22, RZ1, skirting, BOT); boxB(RX - 0.06, 0, RZ0, RX, 0.22, RZ1, skirting, BOT);
  // (the front wall's runs stop at the roll-up door's posts and at the side door's frame: see DOOR below)
  for (const [a, b] of [[-RX + 0.06, -7.62], [-1.78, 5.3], [6.7, RX - 0.06]]) boxB(a, 0, RZ1 - 0.06, b, 0.22, RZ1, skirting, BOT);
  boxB(-RX + 0.06, 0, RZ0, -CYX, 0.22, RZ0 + 0.06, skirting, BOT); boxB(CYX, 0, RZ0, RX - 0.06, 0.22, RZ0 + 0.06, skirting, BOT);
  // a soft lilac band high on the walls, under the ceiling
  boxB(-RX, 9.4, RZ0, -RX + 0.05, RH, RZ1, wallHi, BOT); boxB(-RX, 9.4, RZ1 - 0.05, RX, RH, RZ1, wallHi, BOT); boxB(-RX, 9.4, RZ0, RX, RH, RZ0 + 0.05, wallHi, BOT);
  boxB(RX - 0.05, 9.4, RZ0, RX, RH, RZ1, wallHi, BOT);

  /* acoustic panels: soft felt in the kit's pastels, framed */
  const FELT = ['#8fb3e0', '#f2a7bf', '#a9d8b5', '#c7b3ef', '#ffd08a', '#7f8fb8'];
  function panels(face, u0, v0, cols, rows, pw, ph, gap, seed) {   // face: 'L' left wall, 'B' back wall, 'F' front wall
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const col = FELT[(c * 7 + r * 3 + seed) % FELT.length], u = u0 + c * (pw + gap), v = v0 + r * (ph + gap);
      if (face === 'L') { boxB(-RX, v, u, -RX + 0.09, v + ph, u + pw, panel(col)); }
      else if (face === 'B') { boxB(u, v, RZ0, u + pw, v + ph, RZ0 + 0.09, panel(col)); }
      else { boxB(u, v, RZ1 - 0.09, u + pw, v + ph, RZ1, panel(col)); }
    }
  }
  panels('L', -10.6, 1.2, 4, 3, 1.4, 1.4, 0.18, 0); panels('B', -11.2, 1.2, 2, 3, 1.4, 1.4, 0.18, 2); panels('B', 8.3, 1.2, 2, 3, 1.4, 1.4, 0.18, 4);
  panels('F', 2.6, 6.4, 5, 1, 1.4, 1.4, 0.18, 1);
  // wooden slats between the panels on the left wall
  boxB(-RX, 0.5, -4.45, -RX + 0.05, 5.3, -0.35, S('wool', '#3a3f4f', { mpt: 0.5, spec: 0 })); for (let k = 0; k < 19; k++) boxB(-RX, 0.6, -4.3 + k * 0.205, -RX + 0.11, 5.2, -4.3 + k * 0.205 + 0.09, S('oak', '#ffffff', { mpt: 0.6 }));

  /* ---------------- the lights ---------------- */
  const aim = (x, y, z, tx = 0, ty = 1.0, tz = 0) => { const dx = tx - x, dy = ty - y, dz = tz - z; return [Math.atan2(dx, dz), Math.atan2(-dy, Math.hypot(dx, dz))]; };
  function legs(x, z, spread, h, st = black, turn = 0) {   // a tripod base: three legs out from a collar at height h
    for (let i = 0; i < 3; i++) { const a = turn + i * 2 * Math.PI / 3; rod([x, h, z], [x + Math.cos(a) * spread, 0.02, z + Math.sin(a) * spread], 0.035, st); box(x + Math.cos(a) * spread, 0.025, z + Math.sin(a) * spread, 0.07, 0.05, 0.07, dark); }
    prism(x, h - 0.06, z, 0.045, 0.12, 6, graphite);
  }
  function sandbag(x, z, a, col = '#c94f4f') { push(x, 0, z, a); box(0, 0.07, 0, 0.42, 0.14, 0.24, wool(col)); box(0, 0.15, 0, 0.06, 0.04, 0.26, black); pop(); }
  function stand(x, z, h, turn = 0) { legs(x, z, 0.55, 0.6, black, turn); prism(x, 0.6, z, 0.022, h - 0.6, 6, chrome); }
  function softbox(x, z, h, w, hh, glow = 0.95) {   // a big diffuser on a stand, aimed at her
    stand(x, z, h - 0.1, 0.4); sandbag(x + 0.45, z + 0.1, 0.7);
    const [ry, rx] = aim(x, h, z); push(x, h, z, ry, rx);
    frustum(w, hh, 0.22, 0.22, 0.62, black, S('lampW', '#ffffff', { mpt: 0.5, glow, spec: 0, mask: 0 }));
    boxB(-w / 2 - 0.03, -hh / 2 - 0.03, -0.04, w / 2 + 0.03, -hh / 2 + 0.02, 0.03, black); boxB(-w / 2 - 0.03, hh / 2 - 0.02, -0.04, w / 2 + 0.03, hh / 2 + 0.03, 0.03, black);
    boxB(-w / 2 - 0.02, -hh / 2 + 0.02, -0.03, -w / 2 + 0.02, hh / 2 - 0.02, 0.02, black); boxB(w / 2 - 0.02, -hh / 2 + 0.02, -0.03, w / 2 + 0.02, hh / 2 - 0.02, 0.02, black);
    box(0, 0, -0.75, 0.24, 0.24, 0.26, graphite); prismZ(0, 0, -0.9, 0.08, 0.06, 8, dark);
    box(0, -0.18, -0.68, 0.06, 0.2, 0.06, chrome);
    pop();
  }
  function umbrella(x, z, h) {   // a white shoot-through umbrella and its flash head
    stand(x, z, h - 0.12, 0.2); sandbag(x - 0.4, z + 0.2, -0.5, '#4f79c9');
    const [ry, rx] = aim(x, h, z); push(x, h, z, ry, rx);
    box(0, 0, -0.35, 0.2, 0.22, 0.34, S('concrete', '#f1f0ee', { mpt: 0.3 })); prismZ(0, 0, -0.18, 0.075, 0.1, 8, warmGlow);
    const n = 12, R = 0.75, depth = 0.32, ring = [], inner = S('lampW', '#ffffff', { mpt: 0.6, glow: 0.55, spec: 0, mask: 0 }), outer = S('wool', '#2d2e33', { mpt: 0.4, mask: 0, spec: 0 });
    for (let i = 0; i < n; i++) { const a = i * 2 * Math.PI / n; ring.push(new V(R * Math.cos(a), R * Math.sin(a), 0.05)); }
    const apex = new V(0, 0, -depth);
    for (let i = 0; i < n; i++) { const p = ring[i], q = ring[(i + 1) % n]; poly([apex, p, q], inner); poly([apex.clone().add(new V(0, 0, -0.012)), q.clone().add(new V(0, 0, -0.012)), p.clone().add(new V(0, 0, -0.012))], outer); }
    rod([0, 0, -depth - 0.05], [0, 0, -0.75], 0.018, chrome);
    for (let i = 0; i < n; i++) rod(new V(0, 0, -depth + 0.02).lerp(ring[i], 0.12).toArray(), ring[i].toArray(), 0.008, dark);   // from just off the middle, so the spokes don't overlap there
    pop();
  }
  function stripbox(x, z) { softbox(x, z, 1.35, 0.42, 1.55, 0.9); }
  function fresnel(x, y, z, tx = 0, ty = 1.0, tz = 0, col = '#ffffff') {   // a hanging lamp under the truss: yoke, body, lens, barn doors
    const [ry, rx] = aim(x, y - 0.35, z, tx, ty, tz);
    push(x, y, z, ry); box(0, -0.05, 0, 0.06, 0.1, 0.06, graphite); box(0, -0.12, 0, 0.44, 0.04, 0.05, graphite); box(-0.21, -0.27, 0, 0.04, 0.3, 0.065, graphite); box(0.21, -0.27, 0, 0.04, 0.3, 0.065, graphite);
    push(0, -0.38, 0, 0, rx);
    prismZ(0, 0, -0.26, 0.17, 0.42, 8, black, { noTop: true }); prismZ(0, 0, 0.13, 0.15, 0.04, 8, S('bulb', col, { mpt: 0.2, glow: 1.1, spec: 0, mask: 0 }), { noTop: false });
    box(0, 0, -0.3, 0.12, 0.12, 0.08, dark);
    box(0, 0.19, 0.24, 0.34, 0.012, 0.2, black); box(0, -0.19, 0.24, 0.34, 0.012, 0.2, black); box(0.19, 0, 0.22, 0.012, 0.3, 0.16, black); box(-0.19, 0, 0.22, 0.012, 0.3, 0.16, black);
    pop(); pop();
  }
  function cstand(x, z, h, armYaw, flagCol = '#202126') {   // a C-stand with a flag on its arm
    for (let i = 0; i < 3; i++) { const a = i * 2.1 + 0.3, hh = 0.05 + i * 0.1; rod([x, 0.45 - i * 0.08, z], [x + Math.cos(a) * 0.55, hh * 0.2 + 0.02, z + Math.sin(a) * 0.55], 0.03, chrome); }
    prism(x, 0, z, 0.03, h, 6, chrome); prism(x, h - 0.4, z, 0.019, 0.5, 6, chrome); box(x, h + 0.08, z, 0.1, 0.1, 0.1, graphite);
    push(x, h + 0.08, z, armYaw); rod([0, 0, 0], [0, -0.1, 1.1], 0.03, chrome); box(0, -0.1, 1.3, 0.016, 0.6, 0.45, S('wool', flagCol, { mpt: 0.4, spec: 0 })); box(0, -0.1, 1.3, 0.045, 0.63, 0.035, graphite); pop();
    sandbag(x + 0.2, z - 0.4, 1.1, '#e0a23a');
  }
  function reflector(x, z, h) {   // a round five-in-one disc, gold side out
    stand(x, z, h, 1.1); const [ry, rx] = aim(x, h, z); push(x, h, z, ry, rx * 0.4 + 0.25);
    prismZ(0, 0, -0.02, 0.55, 0.03, 14, S('flat', '#f3c96a', { spec: 3, glow: 0.12 }), {}); prismZ(0, 0, -0.035, 0.57, 0.016, 14, black);
    pop();
  }

  // key softbox front right, umbrella front left, two strip boxes on the cyc behind her, a reflector, two C-stands with flags
  softbox(4.3, 3.9, 2.35, 1.1, 1.45);
  umbrella(-5.0, 1.9, 2.3);
  stripbox(-3.3, -3.9); stripbox(3.4, -4.0);
  reflector(-4.6, -1.6, 1.25);
  cstand(9.2, -8.4, 1.6, -1.2, '#f1eee9'); cstand(-7.4, 5.6, 1.8, 2.6, '#3f424c');

  // a ring light on the cyc, behind her to the right
  { const x = 2.5, z = -5.3, h = 1.75; stand(x, z, h - 0.45, 0.9); sandbag(x - 0.3, z - 0.35, 0.4, '#e25a7a');
    const [ry] = aim(x, h, z); push(x, h, z, ry); const n = 20, R = 0.42;
    annulus(R - 0.0375, R + 0.0375, 0.025, -0.02, n, S('lampW', '#ffffff', { mpt: 0.3, glow: 1.0, spec: 0, mask: 0 }), S('lampW', '#ffffff', { mpt: 0.3, glow: 0.7, spec: 0, mask: 0 }));   // the diffuser
    annulus(R - 0.05, R + 0.05, -0.02, -0.055, n, black);   // its black housing, a little wider
    box(0, -R - 0.05, -0.04, 0.08, 0.1, 0.06, graphite); box(0, 0, -0.075, 0.03, 2 * R - 0.08, 0.02, dark); box(0, 0.02, 0.0, 0.1, 0.18, 0.02, black); pop(); }
  // framed prints on the front wall, between the doors
  { const z = RZ1 - 0.03, pics = [['#9fd0f0', '#7fca5c', '#ffd36b'], ['#ffd9e4', '#f28fb0', '#ffffff'], ['#c7b3ef', '#3d63b8', '#ffd08a'], ['#ffdcc2', '#e2805a', '#fff3c4'], ['#cdf0dd', '#4f9a63', '#f7a3bf']];
    pics.forEach(([sky, hill, sun], i) => { const cx = -0.7 + i * 1.25, cy = 2.5, w = 0.9, h = 1.1, f = 0.05;
      boxB(cx - w / 2, cy - h / 2, z - 0.05, cx + w / 2, cy + h / 2, z, S('wood', '#ffffff', { mpt: 0.3 }), PZ);
      boxB(cx - w / 2 + f, cy - h / 2 + f, z - 0.06, cx + w / 2 - f, cy + h / 2 - f, z - 0.05, S('flat', '#fbf8f3', { spec: 0, mask: 0 }), PZ);
      boxB(cx - w / 2 + 0.12, cy - h / 2 + 0.14, z - 0.07, cx + w / 2 - 0.12, cy + h / 2 - 0.14, z - 0.06, S('flat', sky, { spec: 0, mask: 0 }), PZ);
      boxB(cx - w / 2 + 0.12, cy - h / 2 + 0.14, z - 0.08, cx + w / 2 - 0.12, cy - 0.12, z - 0.07, S('flat', hill, { spec: 0, mask: 0 }), PZ);
      boxB(cx - 0.17 + (i % 2) * 0.22, cy + 0.08, z - 0.08, cx - 0.05 + (i % 2) * 0.22, cy + 0.2, z - 0.07, S('flat', sun, { spec: 0, mask: 0 }), PZ); }); }

  /* ---------------- the truss square overhead, its lamps, the ceiling pipes and two silk lanterns ---------------- */
  const TY = 7.4, TS = 4.6, TW = 0.34;
  {
    const tc = S('chrome', '#d9dde3', { mpt: 0.25, spec: 3 });
    const side = (x0, z0, x1, z1, k) => {   // a box truss: four chords and zig-zag webs on its four sides
      const len = Math.hypot(x1 - x0, z1 - z0), yaw = Math.atan2(x1 - x0, z1 - z0);
      push(x0, TY, z0, yaw);
      for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) box(a * TW / 2, b * TW / 2, len / 2, 0.045 + 0.008 * k, 0.045 + 0.008 * k, len - 0.2, tc);   // ends at the corner block
      const n = Math.round(len / 0.5);
      for (let i = 0; i < n; i++) { const z0_ = i * len / n, z1_ = (i + 1) * len / n, h = TW / 2;
        for (const [p, q] of [[[-h, -h], [-h, h]], [[h, -h], [h, h]], [[-h, -h], [h, -h]], [[-h, h], [h, h]]]) rod([p[0], p[1], i % 2 ? z0_ : z1_], [q[0], q[1], i % 2 ? z1_ : z0_], i % 2 ? 0.03 : 0.018, tc); }   // neighbours differ in width, so where two meet their faces don't lie on each other
      pop();
    };
    side(-TS, -TS, TS, -TS, 0); side(TS, -TS, TS, TS, 1); side(TS, TS, -TS, TS, 0); side(-TS, TS, -TS, -TS, 1);
    for (const [x, z] of [[-TS, -TS], [TS, -TS], [TS, TS], [-TS, TS]]) { box(x, TY, z, TW + 0.08, TW + 0.08, TW + 0.08, graphite); rod([x, TY + 0.2, z], [x, RH - 0.5, z], 0.03, dark); box(x, RH - 0.5, z, 0.12, 0.08, 0.12, dark); }
    // lamps hanging from it, all aimed at her (and two at the cyc wall)
    const L = (x, z, tx, ty, tz, c) => fresnel(x, TY - TW / 2, z, tx, ty, tz, c);
    L(-TS, -1.6, 0, 1.2, 0); L(-TS, 1.6, 0, 1.0, 0); L(TS, -1.6, 0, 1.2, 0); L(TS, 1.6, 0, 1.0, 0);
    L(-1.8, TS, 0, 1.3, 0); L(1.8, TS, 0, 1.3, 0); L(-2.4, -TS, -2.5, 3, CZW, '#ffd0b8'); L(2.4, -TS, 2.5, 3, CZW, '#d8d2ff'); L(0, -TS, 0, 1.6, 0);
    // the ceiling's pipe grid
    for (let k = -4; k <= 4; k++) { boxB(k * 2.5 - 0.04, RH - 0.55, RZ0, k * 2.5 + 0.04, RH - 0.47, RZ1, dark); boxB(-RX, RH - 0.65, k * 2.5 - 0.04, RX, RH - 0.57, k * 2.5 + 0.04, dark); }
    // big silk lanterns (space lights) off to the sides
    for (const [x, z] of [[-7.5, 6.5], [7.5, 6.5], [-8, -2], [8, -2.5]]) {
      rod([x, RH - 0.6, z], [x, 9.1, z], 0.02, dark); prism(x, 8.6, z, 0.55, 0.5, 10, silk); prism(x, 7.9, z, 0.6, 0.7, 10, S('wool', '#f0eef4', { mpt: 0.5, spec: 0 }), { noTop: true, bottom: false });
    }
  }

  /* ---------------- the camera crew's corner: dolly track, cinema camera, monitor cart, director's chairs ---------------- */
  {
    // track: two rails on sleepers, running across in front of her
    const tz = 6.4, tx0 = -4.8, tx1 = 1.6;
    for (let x = tx0; x <= tx1 + 0.01; x += 0.6) box(x, 0.03, tz, 0.12, 0.06, 0.9, walnut, BOT);
    for (const dz of [-0.3, 0.3]) boxB(tx0 - 0.2, 0.06, tz + dz - 0.025, tx1 + 0.2, 0.11, tz + dz + 0.025, chrome, BOT);
    // the dolly
    const dx = -1.4; boxB(dx - 0.55, 0.16, tz - 0.42, dx + 0.55, 0.3, tz + 0.42, S('concrete', '#5c6170', { mpt: 0.3 }));
    for (const [a, b] of [[-0.42, -0.3], [0.42, -0.3], [-0.42, 0.3], [0.42, 0.3]]) { push(dx + a, 0.14, tz + b, 0, 0, Math.PI / 2); prism(0, -0.04, 0, 0.065, 0.08, 8, dark); pop(); }
    rod([dx + 0.5, 0.3, tz + 0.4], [dx + 0.75, 1.0, tz + 0.7], 0.04, graphite); box(dx + 0.78, 1.04, tz + 0.72, 0.36, 0.04, 0.04, graphite);
    // tripod on the dolly, the camera on top aimed at her
    const cy = 1.42; for (let i = 0; i < 3; i++) { const a = i * 2 * Math.PI / 3 + 0.5; rod([dx, cy - 0.12, tz], [dx + Math.cos(a) * 0.38, 0.3, tz + Math.sin(a) * 0.38], 0.04, S('steel', '#33363d', { mpt: 0.3 })); }
    const [ry, rx] = aim(dx, cy + 0.2, tz, 0, 1.0, 0); push(dx, cy, tz, ry, rx * 0.7);
    box(0, -0.05, 0, 0.22, 0.1, 0.22, black);   // fluid head
    rod([0, -0.02, -0.08], [0.1, -0.12, -0.7], 0.03, graphite);   // pan bar
    box(0, 0.13, -0.02, 0.2, 0.24, 0.42, S('steel', '#3a3d45', { mpt: 0.2, spec: 2 }));   // body
    box(0.11, 0.13, 0.02, 0.01, 0.12, 0.2, S('flat', '#1d2a3a', { glow: 0.35, spec: 0 }));   // side screen
    prismZ(0, 0.13, 0.19, 0.085, 0.24, 10, black); prismZ(0, 0.13, 0.43, 0.095, 0.06, 10, graphite);   // lens
    push(0, 0.13, 0.64); frustum(0.3, 0.2, 0.17, 0.15, 0.16, black, null, { noBack: true }); pop();   // matte box
    box(0, 0.29, 0.0, 0.05, 0.05, 0.3, graphite); box(0, 0.27, -0.14, 0.036, 0.06, 0.036, graphite); box(0, 0.27, 0.14, 0.036, 0.06, 0.036, graphite);   // handle
    box(-0.15, 0.2, 0.08, 0.1, 0.13, 0.02, S('steel', '#2b2e35', { mpt: 0.2 })); box(-0.15, 0.2, 0.095, 0.085, 0.11, 0.006, S('flat', '#7fb0ff', { glow: 0.5, spec: 0 }));   // small monitor
    box(0.06, 0.1, -0.3, 0.12, 0.12, 0.2, graphite);   // battery
    box(-0.06, 0.2, -0.28, 0.06, 0.06, 0.18, black); prismZ(-0.06, 0.2, -0.4, 0.04, 0.06, 8, dark);   // viewfinder
    const recAt = new V(0.07, 0.27, 0.2).applyMatrix4(M);
    pop();
    // the monitor cart ("video village") and two director's chairs
    const mx = 2.7, mz = 7.6; push(mx, 0, mz, 0.3);
    for (const [a, b] of [[-0.4, -0.25], [0.4, -0.25], [-0.4, 0.25], [0.4, 0.25]]) { box(a, 0.48, b, 0.04, 0.84, 0.04, chrome); box(a, 0.05, b, 0.08, 0.1, 0.08, black); }
    box(0, 0.25, 0, 0.88, 0.04, 0.58, graphite); box(0, 0.9, 0, 0.88, 0.04, 0.58, graphite);
    box(-0.2, 0.33, 0, 0.3, 0.12, 0.4, black); box(0.2, 0.32, 0.05, 0.25, 0.1, 0.3, S('concrete', '#e8b04a', { mpt: 0.3 }));
    box(0, 0.96, 0, 0.1, 0.08, 0.1, graphite); box(0, 1.22, 0.02, 0.06, 0.44, 0.04, graphite);
    box(0, 1.33, 0.05, 0.72, 0.46, 0.06, S('steel', '#24262b', { mpt: 0.2 }));
    const scr = new THREE.Color();   // the screen: her on the white cyc, as the camera sees it
    { const p = (x, y) => new V(x, 1.33 + y, 0.088), w = 0.33, h = 0.2;   // 8 mm in front of the monitor, and what is on it 6 mm in front of that
      poly([p(-w, -h), p(w, -h), p(w, h), p(-w, h)], S('flat', '#ffffff', { glow: 0.55, spec: 0, mask: 0 }), { cols: [lin('#e9e4ec'), lin('#e5e0f2'), lin('#f8f2f7'), lin('#fbf3ef')] });
      box(0, 1.315, 0.094, 0.05, 0.13, 0.004, S('flat', '#7b4fd6', { glow: 0.5, spec: 0 })); box(0, 1.405, 0.094, 0.045, 0.045, 0.004, S('flat', '#ffaa60', { glow: 0.5, spec: 0 }));
      for (const [a, b, c, d] of [[-w + 0.02, h - 0.03, 0.05, 0.006], [-w + 0.02, h - 0.048, 0.006, 0.03], [w - 0.02, -h + 0.03, 0.05, 0.006], [w - 0.02, -h + 0.048, 0.006, 0.03]]) box(a + (a < 0 ? c / 2 : -c / 2), 1.33 + b, 0.094, c, d, 0.004, S('flat', '#ffffff', { glow: 0.9, spec: 0 }));
    }
    pop();
    function chair(x, z, a, col, label) {
      push(x, 0, z, a); const fr = wood;
      for (const s of [-1, 1]) { rod([s * 0.236, 0.02, -0.24], [s * 0.236, 0.82, 0.22], 0.024, fr); rod([s * 0.272, 0.02, 0.22], [s * 0.272, 0.82, -0.24], 0.024, fr); box(s * 0.27, 1.02, -0.26, 0.04, 0.95, 0.04, fr); box(s * 0.27, 0.72, 0.015, 0.06, 0.04, 0.54, fr); }
      box(0, 0.82, 0, 0.51, 0.03, 0.46, wool(col)); box(0, 1.22, -0.27, 0.5, 0.24, 0.03, wool(col)); box(0, 0.83, 0.22, 0.56, 0.04, 0.04, fr);
      if (label) { push(textWidth(label, 0.02) / 2, 1.16, -0.295, Math.PI); text(label, 0.02, 0.006, S('flat', '#ffffff', { spec: 0, mask: 0 })); pop(); }
      pop();
    }
    chair(3.8, 8.6, Math.PI + 0.55, '#3d63b8', 'GRUG'); chair(1.9, 8.9, Math.PI + 0.1, '#e25a7a');
    group.userData.recAt = recAt;
  }

  /* ---------------- apple boxes, a posing stool, cases, cables ---------------- */
  function appleBox(x, y, z, a, sx = 0.5, sy = 0.2, sz = 0.3) {
    push(x, y, z, a); box(0, sy / 2, 0, sx, sy, sz, S('oak', '#ffffff', { mpt: 0.3 })); for (const s of [-1, 1]) box(s * (sx / 2 + 0.003), sy * 0.6, 0, 0.01, 0.05, 0.12, black); pop();
  }
  appleBox(2.0, 0, -1.5, 0.3); appleBox(2.05, 0.2, -1.45, 0.15, 0.5, 0.1, 0.3); appleBox(-2.3, 0, 0.9, -0.5); appleBox(-2.1, 0, 1.4, -0.8, 0.5, 0.05, 0.3);
  appleBox(6.6, 0, 3.5, 1.2); appleBox(6.6, 0.2, 3.5, 1.0); appleBox(6.7, 0.4, 3.5, 1.3, 0.5, 0.1, 0.3);
  // a posing stool on the cyc
  { const x = -1.7, z = -2.3; prism(x, 0.7, z, 0.2, 0.06, 12, S('wool', '#f28fb0', { mpt: 0.4 })); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.4; rod([x + Math.cos(a) * 0.13, 0.7, z + Math.sin(a) * 0.13], [x + Math.cos(a) * 0.22, 0.01, z + Math.sin(a) * 0.22], 0.025, chrome); }
    prism(x, 0.28, z, 0.17, 0.025, 12, chrome, { bottom: true }); }
  // road cases with chrome corners
  function roadCase(x, z, a, sx, sy, sz, col = '#2a2c31', base = 0) {   // base: stood on something else (no castors)
    push(x, base, z, a); box(0, 0.06 + sy / 2, 0, sx, sy, sz, S('concrete', col, { mpt: 0.3 }));
    for (const i of [-1, 1]) for (const j of [-1, 1]) for (const k of [0, 1]) box(i * (sx / 2 - 0.03), 0.06 + k * sy + (k ? -0.03 : 0.03), j * (sz / 2 - 0.03), 0.075, 0.075, 0.075, chrome);
    box(0, 0.06 + sy / 2, sz / 2 + 0.005, sx - 0.08, 0.025, 0.012, chrome); box(0, 0.06 + sy * 0.62, sz / 2 + 0.02, 0.16, 0.04, 0.03, chrome);
    if (!base) for (const i of [-1, 1]) for (const j of [-1, 1]) prism(i * (sx / 2 - 0.08), 0, j * (sz / 2 - 0.08), 0.045, 0.06, 8, dark);
    pop();
  }
  roadCase(9.6, 7.8, -1.57, 1.1, 0.7, 0.62); roadCase(9.6, 7.8, -1.62, 0.9, 0.5, 0.55, '#2a2c31', 0.7075); roadCase(9.5, 9.6, -1.4, 0.8, 0.9, 0.6, '#3b4a6b');
  roadCase(-9.8, -7.6, 1.57, 1.2, 0.8, 0.7); roadCase(-8.6, -8.9, 0.2, 0.7, 0.55, 0.55, '#6b3b4a');
  // a power box by the back wall and cables to the lights, taped down
  boxB(-9.4, 0, -10.9, -8.6, 0.55, -10.5, S('concrete', '#f0c94c', { mpt: 0.3 }));
  const cable = S('concrete', '#1d1e22', { mpt: 0.2, spec: 2 }), tape = S('wool', '#55575e', { mpt: 0.2, spec: 0 });
  let wires = 0;
  function wire(pts) {
    const w0 = wires++;
    for (let i = 0; i < pts.length - 1; i++) { const [x0, z0] = pts[i], [x1, z1] = pts[i + 1], len = Math.hypot(x1 - x0, z1 - z0), yaw = Math.atan2(x1 - x0, z1 - z0);
      const odd = (i + w0) % 2, ch = odd ? 0.018 : 0.012, cw = odd ? 0.03 : 0.024;   // neighbouring runs differ, so their overlapping ends don't share faces
      push((x0 + x1) / 2, 0, (z0 + z1) / 2, yaw); box(0, ch / 2, 0, cw, ch, len + 0.03, cable, BOT);
      for (let s = -len / 2 + 0.6 + 0.45 * odd; s < len / 2 - 0.3; s += 1.6) box(0, (ch + 0.014) / 2, s, 0.16, ch + 0.014, 0.06, tape, BOT);   // a strip of tape over it: 1.4 cm above the cable's top
      pop(); }
  }
  wire([[-9.0, -10.5], [-8.2, -6.5], [-6.0, -4.6], [-3.45, -4.0]]);
  wire([[-8.9, -10.5], [-9.6, -2], [-8.0, 1.2], [-5.1, 1.9]]);
  wire([[8.0, -9.0], [6.8, -5.4], [3.6, -4.1]]);
  wire([[8.0, -9.0], [10.3, -6.8], [10.3, -1.9], [9.0, 1.5], [6.0, 3.0], [4.45, 3.95]]);   // round the paper sweep
  wire([[-1.3, 6.0], [-0.2, 7.4], [2.5, 7.4]]);

  /* ---------------- right wall: the paper backdrop stand with its rolls, a ladder ---------------- */
  {
    const x = 9.4, z0 = -5.6, z1 = -2.4, h = 3.0;
    for (const z of [z0, z1]) { legs(x, z, 0.5, 0.55, black, 0.3); prism(x, 0.55, z, 0.03, h - 0.55, 6, chrome); box(x, h + 0.02, z, 0.08, 0.08, 0.08, graphite); }
    push(x, h + 0.02, z0 - 0.1, 0, Math.PI / 2); prism(0, 0, 0, 0.022, z1 - z0 + 0.2, 6, chrome); pop();
    const rolls = [['#ff8fb4', 0], ['#ffd36b', 1], ['#6fd0c3', 2], ['#b3a2f0', 3]];
    for (const [c, i] of rolls) { const y = h - 0.15 - i * 0.09, xx = x - 0.12 - i * 0.18; push(xx, y, z0 + 0.05, 0, Math.PI / 2); prism(0, 0, 0, 0.075, z1 - z0 - 0.1, 10, S('wool', c, { mpt: 0.4, spec: 0 }), { bottom: true }); pop(); }
    // the pink one is pulled down into a sweep with a little stool on it
    const pk = S('wool', '#ff8fb4', { mpt: 0.8, spec: 0, mask: 2 | 8 });
    boxB(x - 0.2, 0.262, z0 + 0.08, x - 0.17, h - 0.15, z1 - 0.08, pk, PX);
    { const zz0 = z0 + 0.08, zz1 = z1 - 0.08, prof = []; for (let i = 0; i <= 6; i++) { const a = i / 6 * Math.PI / 2; prof.push([x - 0.2 - 0.25 * (1 - Math.cos(a)), 0.25 - 0.25 * Math.sin(a) + 0.012, Math.cos(a), Math.sin(a)]); }
      prof.push([CYX + 0.02, 0.012, 0, 1]);
      for (let j = 0; j < prof.length - 1; j++) { const a = prof[j], b = prof[j + 1];
        poly([new V(a[0], a[1], zz1), new V(a[0], a[1], zz0), new V(b[0], b[1], zz0), new V(b[0], b[1], zz1)], pk, { nrm: [new V(-a[2], a[3], 0), new V(-a[2], a[3], 0), new V(-b[2], b[3], 0), new V(-b[2], b[3], 0)] }); } }
    { const sx = x - 1.3, sz = (z0 + z1) / 2; box(sx, 0.43, sz, 0.42, 0.06, 0.42, S('wood', '#ffffff', { mpt: 0.4 })); for (const [a, b] of [[-0.17, -0.17], [0.17, -0.17], [-0.17, 0.17], [0.17, 0.17]]) box(sx + a, 0.2, sz + b, 0.04, 0.4, 0.04, S('wood', '#ffffff', { mpt: 0.4 })); }
    // V-flats leaning by the wall: two big boards each, white on the side that faces the room
    for (const [vz, ang] of [[0.4, 0.0], [-0.9, 0.12]]) { push(10.75, 0, vz, -Math.PI / 2 + ang);
      for (const s of [-1, 1]) { push(s * 0.02, 0, 0, s * Math.PI / 4); const hh = s < 0 ? 2.4 : 2.37; box(s * 0.6, hh / 2, 0.05, 1.2, hh, 0.04, S('plaster', '#fbfaf7', { mpt: 0.8 })); box(s * 0.6, hh / 2, 0.01, 1.2, hh, 0.04, black); pop(); }   // the two leaves differ in height, so their tops don't overlap at the hinge
      pop(); }
    // a gear shelf: chrome uprights, boards, gel rolls and cases
    { const x0 = 10.6, zc = 5.9; for (const [a, b] of [[-0.25, -0.9], [0.25, -0.9], [-0.25, 0.9], [0.25, 0.9]]) box(x0 + a, 1.0, zc + b, 0.04, 2.0, 0.04, chrome);
      for (let k = 0; k < 4; k++) box(x0, 0.12 + k * 0.6, zc, 0.5, 0.03, 1.8, steel);
      const gels = ['#ff6f91', '#ffd36b', '#6fd0c3', '#8fb3e0', '#c7b3ef', '#ff9a5a', '#a9d8b5'];
      gels.forEach((c, i) => { push(x0 + 0.05, 0.135 + 0.6 * 2, zc - 0.75 + i * 0.25, 0, 0, 0); prism(0, 0, 0, 0.07, 0.36, 8, S('wool', c, { mpt: 0.3, spec: 0 })); pop(); });
      box(x0, 0.135 + 0.16, zc - 0.4, 0.45, 0.3, 0.8, S('concrete', '#2a2c31', { mpt: 0.3 })); box(x0, 0.135 + 0.12, zc + 0.5, 0.4, 0.22, 0.5, S('concrete', '#d94f5f', { mpt: 0.3 })); box(x0, 0.135 + 0.6 + 0.14, zc + 0.4, 0.4, 0.28, 0.7, S('concrete', '#e8b04a', { mpt: 0.3 }));
      box(x0, 0.135 + 0.6 + 0.1, zc - 0.45, 0.45, 0.2, 0.6, S('wool', '#3d63b8', { mpt: 0.3, spec: 0 })); box(x0, 0.135 + 1.8 + 0.12, zc, 0.4, 0.24, 1.2, S('concrete', '#3a3c42', { mpt: 0.3 })); }
    // a step ladder against the wall
    const lx = 10.9, lz = 3.6; for (const s of [-1, 1]) { rod([lx - 0.55, 0.01, lz + s * 0.25], [lx - 0.05, 2.3, lz + s * 0.25], 0.05, yellow); }
    for (let k = 1; k <= 6; k++) { const t = k / 7; box(lx - 0.55 + 0.5 * t, 2.3 * t, lz, 0.14, 0.03, 0.5, steel); }
  }

  /* ---------------- left wall: makeup station with a bulb mirror, a clothes rack, a lounge corner ---------------- */
  {
    const x = -RX, z0 = 2.0;
    for (let k = 0; k < 2; k++) {
      const zc = z0 + k * 1.7;
      boxB(x, 0.0, zc - 0.75, x + 0.55, 0.78, zc + 0.75, S('plaster', '#f6f0ea', { mpt: 0.6 }));   // counter
      boxB(x, 0.78, zc - 0.8, x + 0.6, 0.82, zc + 0.8, pale);
      boxB(x + 0.555, 0.12, zc - 0.7, x + 0.56, 0.7, zc - 0.03, S('plaster', '#e8ded6', { mpt: 0.6 })); boxB(x + 0.555, 0.12, zc + 0.03, x + 0.56, 0.7, zc + 0.7, S('plaster', '#e8ded6', { mpt: 0.6 }));
      boxB(x + 0.01, 1.05, zc - 0.62, x + 0.05, 2.0, zc + 0.62, S('steel', '#30333a'));   // mirror frame
      poly([new V(x + 0.062, 1.1, zc + 0.57), new V(x + 0.062, 1.1, zc - 0.57), new V(x + 0.062, 1.95, zc - 0.57), new V(x + 0.062, 1.95, zc + 0.57)],
        S('flat', '#ffffff', { spec: 3, mask: 0, glow: 0.25 }), { cols: [lin('#bcd3ea'), lin('#dce9f5'), lin('#eef4fb'), lin('#a9c3df')] });
      for (let i = 0; i < 6; i++) { box(x + 0.08, 2.08, zc - 0.55 + i * 0.22, 0.07, 0.07, 0.07, warmGlow); }
      for (let i = 0; i < 4; i++) { box(x + 0.08, 1.22 + i * 0.24, zc - 0.7, 0.07, 0.07, 0.07, warmGlow); box(x + 0.08, 1.22 + i * 0.24, zc + 0.7, 0.07, 0.07, 0.07, warmGlow); }
      // bits on the counter
      const bits = [['#ff9ec0', 0.03, 0.12], ['#9fd8ff', 0.035, 0.18], ['#ffe08a', 0.04, 0.09], ['#c9b3ff', 0.025, 0.14]];
      bits.forEach(([c, r, h], i) => prism(x + 0.25 + (i % 2) * 0.12, 0.82, zc - 0.45 + i * 0.13, r, h, 8, S('flat', c, { spec: 3 }), { phase: 0.3 }));
      box(x + 0.32, 0.84, zc + 0.35, 0.22, 0.04, 0.3, S('wool', '#f5c0cf', { mpt: 0.3 }));
      // a stool
      prism(x + 1.15, 0.62, zc, 0.19, 0.08, 10, S('wool', k ? '#9fd0f0' : '#f7b2c7', { mpt: 0.3 })); prism(x + 1.15, 0.02, zc, 0.03, 0.6, 6, chrome); prism(x + 1.15, 0.0, zc, 0.22, 0.02, 10, chrome);
    }
    // rolling clothes rack, garments in pastels
    const rx = -8.6, rz0 = -1.6, rz1 = 0.6, rh = 1.7;
    for (const z of [rz0, rz1]) { box(rx, rh / 2 + 0.07, z, 0.04, rh - 0.02, 0.04, chrome); box(rx, 0.08, z, 0.5, 0.04, 0.06, chrome); for (const s of [-1, 1]) prism(rx + s * 0.23, 0.0, z, 0.035, 0.06, 8, dark); }
    boxB(rx - 0.014, rh + 0.04, rz0, rx + 0.014, rh + 0.08, rz1, chrome);
    const garm = ['#f7a3bf', '#ffffff', '#8fb3e0', '#ffd36b', '#2c3542', '#a9d8b5', '#c7b3ef', '#ff8a6b', '#f0e6d8'];
    for (let i = 0; i < 9; i++) { const z = rz0 + 0.18 + i * 0.235, c = garm[i], len = 0.75 + ((i * 37) % 5) * 0.08;
      push(rx, rh + 0.02, z, 0.08 * Math.sin(i * 2.3)); box(0, -0.06, 0, 0.012, 0.08, 0.012, chrome); box(0, -0.12, 0, 0.42, 0.03, 0.02, chrome);
      box(0, -0.12 - len / 2, 0, 0.46, len, 0.05, S('wool', c, { mpt: 0.4, spec: 0 })); pop(); }
    // the lounge: a sofa, a rug, a low table, a plant, a lamp
    const lx = -9.6, lz = 8.6;
    boxB(lx - 2.2, 0.001, lz - 1.6, lx + 1.6, 0.012, lz + 1.6, S('wool', '#f2c9b8', { mpt: 0.5, spec: 0, mask: 15 }), BOT);
    push(-RX + 0.55, 0, lz, Math.PI / 2);
    const sofa = S('wool', '#7fa3d6', { mpt: 0.4, spec: 0 });
    box(0, 0.22, 0, 2.18, 0.3, 0.9, sofa); box(0, 0.62, -0.36, 2.16, 0.55, 0.22, sofa); for (const s of [-1, 1]) box(s * 1.0, 0.5, 0.005, 0.24, 0.32, 0.92, sofa);
    for (const s of [-0.45, 0.45]) box(s, 0.43, 0.05, 0.86, 0.14, 0.72, S('wool', '#9dbbe4', { mpt: 0.4, spec: 0 }));
    box(-0.5, 0.62, -0.18, 0.36, 0.3, 0.12, S('wool', '#ffd36b', { mpt: 0.3, spec: 0 })); box(0.55, 0.62, -0.18, 0.36, 0.3, 0.12, S('wool', '#f7a3bf', { mpt: 0.3, spec: 0 }));
    for (const [a, b] of [[-1, -0.38], [1, -0.38], [-1, 0.38], [1, 0.38]]) box(a, 0.035, b, 0.06, 0.07, 0.06, walnut);
    pop();
    box(lx + 0.4, 0.38, lz, 0.7, 0.05, 1.1, pale); for (const [a, b] of [[-0.3, -0.5], [0.3, -0.5], [-0.3, 0.5], [0.3, 0.5]]) box(lx + 0.4 + a, 0.18, lz + b, 0.05, 0.36, 0.05, walnut);
    prism(lx + 0.45, 0.405, lz + 0.25, 0.05, 0.09, 8, S('plaster', '#ffffff', { mpt: 0.2 })); box(lx + 0.3, 0.42, lz - 0.2, 0.22, 0.03, 0.3, S('wool', '#e25a7a', { mpt: 0.2 }));
    // a plant: a pot and blocky leaves
    const px_ = -10.7, pz = 10.6; prism(px_, 0, pz, 0.3, 0.55, 8, S('plaster', '#f6f2ee', { mpt: 0.4 }));
    const leaf = c => S('wool', c, { mpt: 0.3, spec: 0 });
    for (let i = 0; i < 14; i++) { const a = i * 2.4, r = 0.12 + (i % 4) * 0.07, y = 0.6 + (i % 5) * 0.28 + i * 0.03;
      box(px_ + Math.cos(a) * r, y, pz + Math.sin(a) * r, 0.24, 0.24, 0.24, leaf(['#5aa84e', '#79c45a', '#4f9a63', '#98d45f'][i % 4])); }
    // a floor lamp
    const fx = -7.6, fz = 10.4; prism(fx, 0, fz, 0.2, 0.02, 10, dark); prism(fx, 0.02, fz, 0.02, 1.51, 6, chrome); prism(fx, 1.5, fz, 0.24, 0.32, 10, S('lampW', '#fff4e0', { glow: 0.8, spec: 0, mask: 0, mpt: 0.4 }), { r1: 0.17 });
  }

  /* ---------------- front wall: the roll-up door, a door with an ON AIR lamp, STAGE 3 in big blocks ---------------- */
  {
    const z = RZ1, dx0 = -7.4, dx1 = -2.0, dh = 5.4;
    boxB(dx0, 0, z - 0.06, dx1, dh, z - 0.02, S('flute', '#eef1f5', { mpt: 0.6, mask: 0 }), PZ);   // the slats
    for (let y = 0.6; y < dh; y += 0.6) boxB(dx0, y - 0.02, z - 0.08, dx1, y + 0.02, z - 0.06, S('chrome', '#c3c9d2', { mpt: 0.3 }), PZ);
    boxB(dx0 - 0.22, 0, z - 0.25, dx0, dh + 0.1, z, S('concrete', '#ffd54a', { mpt: 0.4 }), PZ); boxB(dx1, 0, z - 0.25, dx1 + 0.22, dh + 0.1, z, S('concrete', '#ffd54a', { mpt: 0.4 }), PZ);
    boxB(dx0 - 0.3, dh + 0.1, z - 0.7, dx1 + 0.3, dh + 0.8, z, S('steel', '#6c727d', { mpt: 0.4 }), PZ);   // the drum's housing
    boxB(dx0, 0.75, z - 0.11, dx0 + 1, 0.85, z - 0.06, black); boxB(dx1 - 1, 0.75, z - 0.11, dx1, 0.85, z - 0.06, black);   // handles
    // hazard posts
    for (const x of [dx0 - 0.6, dx1 + 0.6]) { prism(x, 0, z - 0.9, 0.09, 1.0, 8, yellow); for (let k = 0; k < 3; k++) prism(x, 0.15 + k * 0.3, z - 0.9, 0.105, 0.12, 8, black, { bottom: true }); }
    // floor marks: a yellow line in front of the door
    boxB(dx0 - 0.2, 0, z - 2.6, dx1 + 0.2, 0.012, z - 2.5, yellow, BOT);
    // STAGE 3 above it
    const px = 0.16, w = textWidth('STAGE 3', px); push((dx0 + dx1) / 2 + w / 2, 6.4, z - 0.02, Math.PI); text('STAGE 3', px, 0.08, S('concrete', '#3d4a73', { mpt: 0.3 })); pop();
    // an ordinary door with an ON AIR lamp over it
    const ox = 6.0; boxB(ox - 0.6, 0, z - 0.08, ox + 0.6, 2.4, z, S('wood', '#d8e2f2', { mpt: 0.5 }), PZ); boxB(ox - 0.7, 2.4, z - 0.1, ox + 0.7, 2.5, z, S('concrete', '#8d95a3', { mpt: 0.4 }), PZ);
    boxB(ox - 0.7, 0, z - 0.1, ox - 0.6, 2.4, z, S('concrete', '#8d95a3', { mpt: 0.4 }), PZ); boxB(ox + 0.6, 0, z - 0.1, ox + 0.7, 2.4, z, S('concrete', '#8d95a3', { mpt: 0.4 }), PZ);
    box(ox - 0.45, 1.1, z - 0.12, 0.16, 0.05, 0.06, chrome);
    boxB(ox - 0.62, 2.7, z - 0.18, ox + 0.62, 3.12, z, black, PZ);
    boxB(ox - 0.56, 2.74, z - 0.19, ox + 0.56, 3.08, z - 0.17, S('flat', '#c3202e', { glow: 0.7, spec: 0, mask: 0 }));
    const op = 0.034, ow = textWidth('ON AIR', op); push(ox + ow / 2, 2.79, z - 0.19, Math.PI); text('ON AIR', op, 0.012, S('flat', '#fff2f2', { glow: 1.2, spec: 0, mask: 0 })); pop();
  }

  /* ---------------- one mesh for all of it ---------------- */
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(CO, 3)); geo.setAttribute('aTan', new THREE.Float32BufferAttribute(TA, 3));
  geo.setAttribute('aEdge', new THREE.Float32BufferAttribute(E, 4)); geo.setAttribute('aTile', new THREE.Float32BufferAttribute(A, 4));
  geo.setIndex(P.length / 3 > 65535 ? new THREE.Uint32BufferAttribute(I, 1) : new THREE.Uint16BufferAttribute(I, 1));
  geo.computeBoundingSphere(); trash.push(geo); if (DEBUG) geo.userData.tags = TG;

  const sunW = new V(...SUN).normalize();
  const U = { uTiles: { value: tiles }, uSun: { value: new V() }, uDir: { value: 0.75 }, uInd: { value: 1.6 }, uGlow: { value: 1.0 } };
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true }); trash.push(mat);
  const g3 = v => v.toFixed(5);
  mat.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec4 aEdge; attribute vec4 aTile; attribute vec3 aTan;\nvarying vec4 vEdge; varying vec4 vTileA; varying vec3 vTanV;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvEdge = aEdge; vTileA = aTile; vTanV = normalize(normalMatrix * aTan);');
    const k = GRADE.con * GRADE.sat * (1 + GRADE.vib), k2 = GRADE.con * GRADE.sat * GRADE.vib * GRADE.sat;
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
uniform highp sampler2DArray uTiles; uniform vec3 uSun; uniform float uDir; uniform float uInd; uniform float uGlow;
varying vec4 vEdge; varying vec4 vTileA; varying vec3 vTanV;
vec3 gradeK(vec3 c){   // the kit's colour grade (saturation that spares bright colours, contrast, lift, a warm sun), on display values
  c = pow(max(c, 0.0), vec3(1.0 / 2.2));
  float l = dot(c, vec3(0.299, 0.587, 0.114)), s = max(c.r, max(c.g, c.b)) - min(c.r, min(c.g, c.b));
  c = (c - l) * (${g3(k)} - ${g3(k2)} * s) + (l * ${g3(GRADE.con)} + ${g3(0.5 - 0.5 * GRADE.con)});
  c = min(pow(clamp(c, 0.0, 1.0), vec3(${g3(GRADE.lift)})) * (1.0 + l * vec3(${g3(GRADE.warm)}, ${g3(GRADE.warm * 0.4)}, ${g3(-GRADE.warm * 0.6)})), 1.0);
  return pow(c, vec3(2.2)); }`)
      .replace('#include <map_fragment>', 'diffuseColor.rgb *= texture(uTiles, vec3(vEdge.xy / vTileA.y, vTileA.x)).rgb;')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * vTileA.w * uGlow;')
      .replace('#include <opaque_fragment>', `{
  int fl = int(vTileA.z + 0.5); vec3 Nn = normal, T = normalize(vTanV - Nn * dot(vTanV, Nn)), B = cross(Nn, T);
  vec2 e = vEdge.xy, sz = vEdge.zw, w = min(vec2(${g3(SHINE.width)}), sz * 0.3);
  vec4 t = clamp(1.0 - vec4(e.x, sz.x - e.x, e.y, sz.y - e.y) / w.xxyy, 0.0, 1.0) * vec4(float(fl & 1), float((fl >> 1) & 1), float((fl >> 2) & 1), float((fl >> 3) & 1));
  t *= t;
  vec3 nb = normalize(Nn + (T * (t.y - t.x) + B * (t.w - t.z)) * ${g3(SHINE.bend)});
  vec3 L = normalize(uSun), Vv = normalize(vViewPosition);
  float rim = max(max(t.x, t.y), max(t.z, t.w));
  float lift = max(max(dot(nb, L), 0.0) - max(dot(Nn, L), 0.0), 0.0) * ${g3(SHINE.edgeLight)} + rim * ${g3(SHINE.sheen)};
  float spec = pow(max(dot(nb, normalize(L + Vv)), 0.0), ${g3(SHINE.shininess)}) * ${g3(SHINE.spec)} * float(fl >> 4);
  vec3 lit = reflectedLight.directDiffuse * uDir + reflectedLight.indirectDiffuse * uInd;
  outgoingLight = gradeK(lit * (1.0 + lift) + spec * vec3(1.0, 0.97, 0.9)) + totalEmissiveRadiance;
}
#include <opaque_fragment>`);
  };
  mat.customProgramCacheKey = () => 'grug-studio-v1';
  const mesh = new THREE.Mesh(geo, mat); mesh.receiveShadow = true; mesh.castShadow = false; mesh.name = 'studio';
  mesh.onBeforeRender = (r, s, cam) => { U.uSun.value.copy(sunW).transformDirection(cam.matrixWorldInverse); };
  group.add(mesh);

  /* ---------------- light on the floor: soft pools under the lamps and sun patches from the windows (additive) ---------------- */
  {
    const cv = document.createElement('canvas'); cv.width = 256; cv.height = 128; const g = cv.getContext('2d');
    const rg = g.createRadialGradient(64, 64, 0, 64, 64, 62); rg.addColorStop(0, 'rgba(255,255,255,1)'); rg.addColorStop(0.45, 'rgba(255,255,255,0.55)'); rg.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = rg; g.fillRect(0, 0, 128, 128);
    { const im = g.createImageData(128, 128), ss = t => t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t);   // a soft-edged rectangle (no canvas filter: Safari lacks it)
      for (let y = 0; y < 128; y++) for (let x = 0; x < 128; x++) { const o = (y * 128 + x) * 4, k = ss(Math.min(x, 127 - x, y, 127 - y) / 26); im.data[o] = im.data[o + 1] = im.data[o + 2] = 255; im.data[o + 3] = Math.round(k * 255); }
      g.putImageData(im, 128, 0); }
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; trash.push(tex);
    const dp = [], dc = [], du = [], di = [];
    const quad = (pts, col, k, rect) => { const b = dp.length / 3, c = lin(col).multiplyScalar(k), u0 = rect ? 0.5 : 0, u1 = rect ? 1 : 0.5;
      pts.forEach(p => { dp.push(p[0], p[1], p[2]); dc.push(c.r, c.g, c.b); }); du.push(u0, 0, u1, 0, u1, 1, u0, 1); di.push(b, b + 1, b + 2, b, b + 2, b + 3); };
    const pool = (x, z, r, col, k, y = 0.043) => quad([[x - r, y, z + r], [x + r, y, z + r], [x + r, y, z - r], [x - r, y, z - r]], col, k);
    pool(0, 0, 2.6, '#fff3e6', 0.05);
    pool(-3.3, -3.6, 1.0, '#ffffff', 0.08); pool(3.4, -3.7, 1.0, '#ffffff', 0.08);
    pool(-9.9, 2.85, 1.5, '#ffc98a', 0.14); pool(-7.6, 10.2, 1.2, '#ffd9a0', 0.12);
    // sun through each window: the window's four corners carried down along the sun onto the floor
    const sd = new V(...SUN).normalize(); const onFloor = (y, z) => { const k = y / sd.y; return [RX - sd.x * k, 0.043, z - sd.z * k]; };
    for (const zc of WIN.zs) { const z0 = zc - WIN.w / 2, z1 = zc + WIN.w / 2;
      const pts = [onFloor(WIN.y0, z1), onFloor(WIN.y0, z0), onFloor(WIN.y1, z0), onFloor(WIN.y1, z1)];
      quad(pts, '#ffe9c4', 0.3, true); }
    const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.Float32BufferAttribute(dp, 3)); dg.setAttribute('color', new THREE.Float32BufferAttribute(dc, 3));
    dg.setAttribute('uv', new THREE.Float32BufferAttribute(du, 2)); dg.setIndex(di); trash.push(dg);
    const dm = new THREE.MeshBasicMaterial({ map: tex, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }); trash.push(dm);
    const d = new THREE.Mesh(dg, dm); d.renderOrder = 1; d.name = 'studio-light'; group.add(d);
  }

  /* ---------------- the camera's REC lamp, blinking ---------------- */
  const recGeo = new THREE.BoxGeometry(0.03, 0.03, 0.03), recMat = new THREE.MeshBasicMaterial({ color: '#ff2030' }); trash.push(recGeo, recMat);
  const rec = new THREE.Mesh(recGeo, recMat); rec.position.copy(group.userData.recAt); group.add(rec);

  /* ---------------- two rim lights: warm from behind left, cool from behind right ---------------- */
  const warm = new THREE.PointLight('#ffb48a', 9, 14, 1.6); warm.position.set(-3.2, 2.8, -3.4); group.add(warm);
  const cool = new THREE.PointLight('#a9b8ff', 9, 14, 1.6); cool.position.set(3.3, 2.8, -3.5); group.add(cool);

  /* ---------------- the sky outside the windows ---------------- */
  const sky = new THREE.TextureLoader().load(new URL('./studio/sky-day.webp', import.meta.url).href);
  sky.mapping = THREE.EquirectangularReflectionMapping; sky.colorSpace = THREE.SRGBColorSpace; trash.push(sky);

  return {
    group, background: sky, fog: null,
    light: { sun: { color: '#fff6ea', intensity: 2.0, dir: SUN.slice() }, hemi: { sky: '#ffffff', ground: '#b9a99a', intensity: 1.55 }, shadow: 2.2 },
    update(dt, t) { const on = (t % 1.2) < 0.7; rec.visible = on; },
    dispose() { for (const x of trash) x.dispose && x.dispose(); group.clear(); },
  };
}
