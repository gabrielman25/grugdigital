/* Blocky Pets exporters, written by src/blockpets/build.py: Blockwear's (/allumeria-skin-creator/export.js: zip, OBJ,
   the FBX writer) with float and int64 FBX arrays added, plus the rigged, animated pets (src/blockpets/page/rig-export.js). */
/* Blockwear exporters: a hat (or any textured quad mesh) as OBJ (+ MTL + PNG, in a zip), glTF binary (.glb) and
   binary FBX 7.4, plus a small zip writer. No dependencies; works in the page and in Node (for tests).

   mesh = { name, quads: [[TL, TR, BR, BL] positions], uvs: [[TL, TR, BR, BL] as [u, v] with v down (0 = top)],
            png: Uint8Array (the texture) }
   Quads face outward with corners clockwise as seen from outside (TL, TR, BR, BL), like the page's quads. */
(function (root) {
  'use strict';
  const enc = new TextEncoder();

  /* ---------- shared: triangles, normals ---------- */
  const TRI = [0, 3, 2, 0, 2, 1];                 // counter-clockwise from outside
  function normalOf(q) {
    const a = q[1].map((v, i) => v - q[0][i]), b = q[3].map((v, i) => v - q[0][i]);
    const n = [b[1] * a[2] - b[2] * a[1], b[2] * a[0] - b[0] * a[2], b[0] * a[1] - b[1] * a[0]], l = Math.hypot(...n) || 1;
    return n.map(v => v / l);
  }

  /* ---------- zip (stored, no compression) ---------- */
  const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  const crc32 = d => { let c = 0xffffffff; for (let i = 0; i < d.length; i++) c = CRC[(c ^ d[i]) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
  function zip(files) {                           // files: [{ name, data: Uint8Array | string }]
    const parts = [], central = []; let off = 0;
    for (const f of files) {
      const data = typeof f.data === 'string' ? enc.encode(f.data) : f.data, name = enc.encode(f.name), crc = crc32(data);
      const h = new DataView(new ArrayBuffer(30));
      h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(8, 0, true); h.setUint16(10, 0, true); h.setUint16(12, 0x21, true);
      h.setUint32(14, crc, true); h.setUint32(18, data.length, true); h.setUint32(22, data.length, true); h.setUint16(26, name.length, true);
      parts.push(new Uint8Array(h.buffer), name, data);
      const c = new DataView(new ArrayBuffer(46));
      c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(14, 0x21, true);
      c.setUint32(16, crc, true); c.setUint32(20, data.length, true); c.setUint32(24, data.length, true); c.setUint16(28, name.length, true); c.setUint32(42, off, true);
      central.push(new Uint8Array(c.buffer), name);
      off += 30 + name.length + data.length;
    }
    const csize = central.reduce((s, a) => s + a.length, 0), e = new DataView(new ArrayBuffer(22));
    e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true); e.setUint32(12, csize, true); e.setUint32(16, off, true);
    return concat([...parts, ...central, new Uint8Array(e.buffer)]);
  }
  function concat(arrs) { const n = arrs.reduce((s, a) => s + a.length, 0), o = new Uint8Array(n); let k = 0; for (const a of arrs) { o.set(a, k); k += a.length; } return o; }

  /* ---------- OBJ + MTL ---------- */
  function objFiles(m) {
    const L = [`# ${m.name}`, `mtllib ${m.name}.mtl`, `o ${m.name}`], V = [], T = [], N = [], F = [];
    m.quads.forEach((q, k) => {
      const n = normalOf(q);
      q.forEach(p => V.push(`v ${p.map(x => +x.toFixed(5)).join(' ')}`));
      m.uvs[k].forEach(([u, v]) => T.push(`vt ${+u.toFixed(6)} ${+(1 - v).toFixed(6)}`));
      N.push(`vn ${n.map(x => +x.toFixed(5)).join(' ')}`);
      const b = k * 4 + 1, ni = k + 1, i = j => `${b + j}/${b + j}/${ni}`;
      F.push(`f ${i(0)} ${i(3)} ${i(2)}`, `f ${i(0)} ${i(2)} ${i(1)}`);
    });
    const objText = [...L, ...V, ...T, ...N, `usemtl ${m.name}`, 's off', ...F, ''].join('\n');
    const mtl = [`newmtl ${m.name}`, 'Ka 1 1 1', 'Kd 1 1 1', 'Ks 0 0 0', 'd 1', 'illum 1', `map_Kd ${m.name}.png`, `map_d ${m.name}.png`, ''].join('\n');
    return [{ name: m.name + '.obj', data: objText }, { name: m.name + '.mtl', data: mtl }, { name: m.name + '.png', data: m.png }];
  }
  const obj = m => zip(objFiles(m));

  /* ---------- glTF binary ---------- */
  function glb(m) {
    const n = m.quads.length * 4, P = new Float32Array(n * 3), Nn = new Float32Array(n * 3), UV = new Float32Array(n * 2);
    const I = n > 65535 ? new Uint32Array(m.quads.length * 6) : new Uint16Array(m.quads.length * 6);
    const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
    m.quads.forEach((q, k) => {
      const nn = normalOf(q);
      q.forEach((p, j) => { const o = k * 4 + j; P.set(p, o * 3); Nn.set(nn, o * 3); UV.set(m.uvs[k][j], o * 2);
        for (let a = 0; a < 3; a++) { lo[a] = Math.min(lo[a], p[a]); hi[a] = Math.max(hi[a], p[a]); } });
      TRI.forEach((c, j) => { I[k * 6 + j] = k * 4 + c; });
    });
    const chunks = [], views = []; let len = 0;
    const add = (bytes, target) => { const pad = (4 - (len % 4)) % 4; if (pad) { chunks.push(new Uint8Array(pad)); len += pad; }
      views.push(Object.assign({ buffer: 0, byteOffset: len, byteLength: bytes.byteLength }, target ? { target } : {}));
      chunks.push(new Uint8Array(bytes.buffer, bytes.byteOffset, bytes.byteLength)); len += bytes.byteLength; return views.length - 1; };
    const vP = add(P, 34962), vN = add(Nn, 34962), vT = add(UV, 34962), vI = add(I, 34963), vImg = add(m.png);
    const json = {
      asset: { version: '2.0', generator: 'Blockwear (grugdigital.com)' }, scene: 0, scenes: [{ nodes: [0] }], nodes: [{ name: m.name, mesh: 0 }],
      meshes: [{ name: m.name, primitives: [{ attributes: { POSITION: 0, NORMAL: 1, TEXCOORD_0: 2 }, indices: 3, material: 0 }] }],
      materials: [{ name: m.name, pbrMetallicRoughness: { baseColorTexture: { index: 0 }, metallicFactor: 0, roughnessFactor: 1 }, alphaMode: 'MASK', alphaCutoff: 0.5 }],
      textures: [{ sampler: 0, source: 0 }], images: [{ bufferView: vImg, mimeType: 'image/png', name: m.name }],
      samplers: [{ magFilter: 9728, minFilter: 9728, wrapS: 33071, wrapT: 33071 }],
      accessors: [{ bufferView: vP, componentType: 5126, count: n, type: 'VEC3', min: lo, max: hi }, { bufferView: vN, componentType: 5126, count: n, type: 'VEC3' },
        { bufferView: vT, componentType: 5126, count: n, type: 'VEC2' }, { bufferView: vI, componentType: I instanceof Uint32Array ? 5125 : 5123, count: I.length, type: 'SCALAR' }],
      bufferViews: views, buffers: [{ byteLength: 0 }] };
    const pad = (4 - (len % 4)) % 4; if (pad) { chunks.push(new Uint8Array(pad)); len += pad; }
    json.buffers[0].byteLength = len;
    let js = enc.encode(JSON.stringify(json)); const jp = (4 - (js.length % 4)) % 4; js = concat([js, new Uint8Array(jp).fill(32)]);
    const head = new DataView(new ArrayBuffer(20));
    head.setUint32(0, 0x46546c67, true); head.setUint32(4, 2, true); head.setUint32(8, 12 + 8 + js.length + 8 + len, true);
    head.setUint32(12, js.length, true); head.setUint32(16, 0x4e4f534a, true);
    const binHead = new DataView(new ArrayBuffer(8)); binHead.setUint32(0, len, true); binHead.setUint32(4, 0x004e4942, true);
    return concat([new Uint8Array(head.buffer), js, new Uint8Array(binHead.buffer), ...chunks]);
  }

  /* ---------- FBX 7.4 binary ---------- */
  // A node is [name, [properties], [children]]; a property is [typeChar, value].
  const P = { I: v => ['I', v], L: v => ['L', v], D: v => ['D', v], S: v => ['S', v], R: v => ['R', v], C: v => ['C', v], d: v => ['d', v], i: v => ['i', v], f: v => ['f', v], l: v => ['l', v] };
  function fbxBytes(top) {
    const out = []; let pos = 27;
    const u32 = v => { const b = new DataView(new ArrayBuffer(4)); b.setUint32(0, v >>> 0, true); return new Uint8Array(b.buffer); };
    function prop([t, v]) {
      if (t === 'I') { const b = new DataView(new ArrayBuffer(5)); b.setUint8(0, 73); b.setInt32(1, v, true); return new Uint8Array(b.buffer); }
      if (t === 'C') return new Uint8Array([67, v ? 1 : 0]);
      if (t === 'D') { const b = new DataView(new ArrayBuffer(9)); b.setUint8(0, 68); b.setFloat64(1, v, true); return new Uint8Array(b.buffer); }
      if (t === 'L') { const b = new DataView(new ArrayBuffer(9)); b.setUint8(0, 76); b.setBigInt64(1, BigInt(v), true); return new Uint8Array(b.buffer); }
      if (t === 'S' || t === 'R') { const d = t === 'S' ? enc.encode(v) : v; return concat([new Uint8Array([t.charCodeAt(0)]), u32(d.length), d]); }
      if (t === 'd' || t === 'i' || t === 'f' || t === 'l') {
        const n = v.length, size = t === 'd' || t === 'l' ? 8 : 4, b = new DataView(new ArrayBuffer(13 + n * size));
        b.setUint8(0, t.charCodeAt(0)); b.setUint32(1, n, true); b.setUint32(5, 0, true); b.setUint32(9, n * size, true);
        for (let k = 0; k < n; k++) t === 'd' ? b.setFloat64(13 + k * 8, v[k], true) : t === 'f' ? b.setFloat32(13 + k * 4, v[k], true)
          : t === 'l' ? b.setBigInt64(13 + k * 8, BigInt(v[k]), true) : b.setInt32(13 + k * 4, v[k], true);
        return new Uint8Array(b.buffer);
      }
      throw new Error('fbx prop ' + t);
    }
    function node([name, props, kids]) {
      const nm = enc.encode(name), ps = props.map(prop), plen = ps.reduce((s, a) => s + a.length, 0);
      const start = pos, headLen = 13 + nm.length; pos += headLen + plen;
      const head = new Uint8Array(headLen), hv = new DataView(head.buffer);
      out.push(head, ...ps);
      if (kids && kids.length) { kids.forEach(node); out.push(new Uint8Array(13)); pos += 13; }
      hv.setUint32(0, pos, true); hv.setUint32(4, props.length, true); hv.setUint32(8, plen, true); hv.setUint8(12, nm.length); head.set(nm, 13);
      void start;
    }
    top.forEach(node);
    out.push(new Uint8Array(13)); pos += 13;
    const magic = concat([enc.encode('Kaydara FBX Binary  '), new Uint8Array([0, 0x1a, 0]), u32(7400)]);
    const foot1 = new Uint8Array([0xfa, 0xbc, 0xab, 0x09, 0xd0, 0xc8, 0xd4, 0x66, 0xb1, 0x76, 0xfb, 0x83, 0x1c, 0xf7, 0x26, 0x7e]);
    const pad = (16 - ((pos + 16 + 4) % 16)) % 16;
    const foot2 = new Uint8Array([0xf8, 0x5a, 0x8c, 0x6a, 0xde, 0xf5, 0xd9, 0x7e, 0xec, 0xe9, 0x0c, 0xe3, 0x75, 0x8f, 0x29, 0x0b]);
    return concat([magic, ...out, foot1, new Uint8Array(4 + pad), u32(7400), new Uint8Array(120), foot2]);
  }
  const p70 = (...rows) => ['Properties70', [], rows.map(r => ['P', r.map(v => typeof v === 'number' ? (Number.isInteger(v) && r[1] === 'int' ? P.I(v) : P.D(v)) : P.S(v)), []])];
  function fbx(m) {
    const verts = [], poly = [], uvs = [], uvi = [], norms = [];
    m.quads.forEach((q, k) => {
      const n = normalOf(q);
      q.forEach(p => verts.push(...p));
      [0, 3, 2, 1].forEach((c, j) => {                // one quad, counter-clockwise from outside; last index is ~i
        const idx = k * 4 + c; poly.push(j === 3 ? ~idx : idx);
        uvs.push(m.uvs[k][c][0], 1 - m.uvs[k][c][1]); uvi.push(uvi.length); norms.push(...n);
      });
    });
    const G = 1000001, M = 1000002, MAT = 1000003, TEX = 1000004, VID = 1000005, nm = s => `${m.name}\x00\x01${s}`, file = m.name + '.png';
    const top = [
      ['FBXHeaderExtension', [], [['FBXHeaderVersion', [P.I(1003)], []], ['FBXVersion', [P.I(7400)], []], ['Creator', [P.S('Blockwear (grugdigital.com)')], []]]],
      ['GlobalSettings', [], [['Version', [P.I(1000)], []], p70(
        ['UpAxis', 'int', 'Integer', '', 1], ['UpAxisSign', 'int', 'Integer', '', 1], ['FrontAxis', 'int', 'Integer', '', 2], ['FrontAxisSign', 'int', 'Integer', '', 1],
        ['CoordAxis', 'int', 'Integer', '', 0], ['CoordAxisSign', 'int', 'Integer', '', 1], ['OriginalUpAxis', 'int', 'Integer', '', 1], ['OriginalUpAxisSign', 'int', 'Integer', '', 1],
        ['UnitScaleFactor', 'double', 'Number', '', 1.0], ['OriginalUnitScaleFactor', 'double', 'Number', '', 1.0])]],
      ['Documents', [], [['Count', [P.I(1)], []], ['Document', [P.L(1000000), P.S(''), P.S('Scene')], [p70(), ['RootNode', [P.L(0)], []]]]]],
      ['References', [], []],
      ['Definitions', [], [['Version', [P.I(100)], []], ['Count', [P.I(6)], []],
        ['ObjectType', [P.S('GlobalSettings')], [['Count', [P.I(1)], []]]], ['ObjectType', [P.S('Geometry')], [['Count', [P.I(1)], []]]],
        ['ObjectType', [P.S('Model')], [['Count', [P.I(1)], []]]], ['ObjectType', [P.S('Material')], [['Count', [P.I(1)], []]]],
        ['ObjectType', [P.S('Texture')], [['Count', [P.I(1)], []]]], ['ObjectType', [P.S('Video')], [['Count', [P.I(1)], []]]]]],
      ['Objects', [], [
        ['Geometry', [P.L(G), P.S(nm('Geometry')), P.S('Mesh')], [
          ['Vertices', [P.d(verts)], []], ['PolygonVertexIndex', [P.i(poly)], []], ['GeometryVersion', [P.I(124)], []],
          ['LayerElementNormal', [P.I(0)], [['Version', [P.I(101)], []], ['Name', [P.S('')], []], ['MappingInformationType', [P.S('ByPolygonVertex')], []],
            ['ReferenceInformationType', [P.S('Direct')], []], ['Normals', [P.d(norms)], []]]],
          ['LayerElementUV', [P.I(0)], [['Version', [P.I(101)], []], ['Name', [P.S('map1')], []], ['MappingInformationType', [P.S('ByPolygonVertex')], []],
            ['ReferenceInformationType', [P.S('IndexToDirect')], []], ['UV', [P.d(uvs)], []], ['UVIndex', [P.i(uvi)], []]]],
          ['LayerElementMaterial', [P.I(0)], [['Version', [P.I(101)], []], ['Name', [P.S('')], []], ['MappingInformationType', [P.S('AllSame')], []],
            ['ReferenceInformationType', [P.S('IndexToDirect')], []], ['Materials', [P.i([0])], []]]],
          ['Layer', [P.I(0)], [['Version', [P.I(100)], []],
            ['LayerElement', [], [['Type', [P.S('LayerElementNormal')], []], ['TypedIndex', [P.I(0)], []]]],
            ['LayerElement', [], [['Type', [P.S('LayerElementMaterial')], []], ['TypedIndex', [P.I(0)], []]]],
            ['LayerElement', [], [['Type', [P.S('LayerElementUV')], []], ['TypedIndex', [P.I(0)], []]]]]]]],
        ['Model', [P.L(M), P.S(nm('Model')), P.S('Mesh')], [['Version', [P.I(232)], []], p70(), ['Shading', [P.C(1)], []], ['Culling', [P.S('CullingOff')], []]]],
        ['Material', [P.L(MAT), P.S(nm('Material')), P.S('')], [['Version', [P.I(102)], []], ['ShadingModel', [P.S('lambert')], []], ['MultiLayer', [P.I(0)], []],
          p70(['DiffuseColor', 'Color', '', 'A', 1, 1, 1])]],
        ['Texture', [P.L(TEX), P.S(nm('Texture')), P.S('')], [['Type', [P.S('TextureVideoClip')], []], ['Version', [P.I(202)], []],
          ['TextureName', [P.S(nm('Texture'))], []], ['Media', [P.S(nm('Video'))], []], ['FileName', [P.S(file)], []], ['RelativeFilename', [P.S(file)], []],
          ['ModelUVTranslation', [P.D(0), P.D(0)], []], ['ModelUVScaling', [P.D(1), P.D(1)], []], ['Texture_Alpha_Source', [P.S('None')], []], ['Cropping', [P.I(0), P.I(0), P.I(0), P.I(0)], []]]],
        ['Video', [P.L(VID), P.S(nm('Video')), P.S('Clip')], [['Type', [P.S('Clip')], []], p70(['Path', 'KString', 'XRefUrl', '', file]),
          ['UseMipMap', [P.I(0)], []], ['Filename', [P.S(file)], []], ['RelativeFilename', [P.S(file)], []], ['Content', [P.R(m.png)], []]]]]],
      ['Connections', [], [
        ['C', [P.S('OO'), P.L(M), P.L(0)], []], ['C', [P.S('OO'), P.L(G), P.L(M)], []], ['C', [P.S('OO'), P.L(MAT), P.L(M)], []],
        ['C', [P.S('OP'), P.L(TEX), P.L(MAT), P.S('DiffuseColor')], []], ['C', [P.S('OO'), P.L(VID), P.L(TEX)], []]]],
    ];
    return fbxBytes(top);
  }

  /* ---------- Blocky Pets: rigged, animated pets (added to a copy of Blockwear's exporters by src/blockpets/build.py) ----------
     rig = { name, png, parts: [{ name, piv: [x, y, z], par: index of the parent part or -1, quads, uvs }],
             clips: [{ name, T, times: [s...], tracks: [{ part, euler: [[x, y, z] degrees...] | null, ty: [y...] | null }] }] }
     Quads are in the pet's rest pose (absolute positions); each part is a node at its pivot (relative to its parent's), its
     quads moved to be relative to it. A part turns Z * Y * X (x first) about its pivot and rises by ty. */
  const D2R = Math.PI / 180;
  function quat([x, y, z]) {                      // q = qz * qy * qx, angles in degrees
    const [cx, sx] = [Math.cos(x * D2R / 2), Math.sin(x * D2R / 2)], [cy, sy] = [Math.cos(y * D2R / 2), Math.sin(y * D2R / 2)], [cz, sz] = [Math.cos(z * D2R / 2), Math.sin(z * D2R / 2)];
    return [sx * cy * cz - cx * sy * sz, cx * sy * cz + sx * cy * sz, cx * cy * sz - sx * sy * cz, cx * cy * cz + sx * sy * sz];
  }
  const local = (rig, p) => { const q = rig.parts[p], par = q.par >= 0 ? rig.parts[q.par].piv : [0, 0, 0]; return q.piv.map((v, i) => v - par[i]); };

  function glbRig(rig) {
    const chunks = [], views = [], acc = []; let len = 0;
    const add = (bytes, target) => { const pad = (4 - (len % 4)) % 4; if (pad) { chunks.push(new Uint8Array(pad)); len += pad; }
      views.push(Object.assign({ buffer: 0, byteOffset: len, byteLength: bytes.byteLength }, target ? { target } : {}));
      chunks.push(new Uint8Array(bytes.buffer, bytes.byteOffset, bytes.byteLength)); len += bytes.byteLength; return views.length - 1; };
    const accessor = (arr, type, target, extra) => { acc.push(Object.assign({ bufferView: add(arr, target), componentType: arr instanceof Float32Array ? 5126 : arr instanceof Uint32Array ? 5125 : 5123,
      count: arr.length / { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 }[type], type }, extra || {})); return acc.length - 1; };
    const meshes = [], nodes = [{ name: rig.name, children: [] }];
    rig.parts.forEach((pt, i) => {
      const n = pt.quads.length * 4, Pp = new Float32Array(n * 3), Nn = new Float32Array(n * 3), UV = new Float32Array(n * 2);
      const I = n > 65535 ? new Uint32Array(pt.quads.length * 6) : new Uint16Array(pt.quads.length * 6);
      const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
      pt.quads.forEach((q, k) => { const nn = normalOf(q);
        q.forEach((p, j) => { const o = k * 4 + j, r = p.map((v, a) => v - pt.piv[a]); Pp.set(r, o * 3); Nn.set(nn, o * 3); UV.set(pt.uvs[k][j], o * 2);
          for (let a = 0; a < 3; a++) { lo[a] = Math.min(lo[a], r[a]); hi[a] = Math.max(hi[a], r[a]); } });
        TRI.forEach((c, j) => { I[k * 6 + j] = k * 4 + c; }); });
      const node = { name: pt.name, translation: local(rig, i), children: [] };
      if (n) { meshes.push({ name: pt.name, primitives: [{ attributes: { POSITION: accessor(Pp, 'VEC3', 34962, { min: lo, max: hi }), NORMAL: accessor(Nn, 'VEC3', 34962),
        TEXCOORD_0: accessor(UV, 'VEC2', 34962) }, indices: accessor(I, 'SCALAR', 34963), material: 0 }] }); node.mesh = meshes.length - 1; }
      nodes.push(node);
    });
    rig.parts.forEach((pt, i) => (pt.par >= 0 ? nodes[pt.par + 1] : nodes[0]).children.push(i + 1));
    nodes.forEach(n => { if (!n.children.length) delete n.children; });
    const animations = rig.clips.map(c => {
      const input = accessor(new Float32Array(c.times), 'SCALAR', 0, { min: [c.times[0]], max: [c.times[c.times.length - 1]] }), samplers = [], channels = [];
      for (const tk of c.tracks) {
        const base = local(rig, tk.part);
        if (tk.euler) { samplers.push({ input, output: accessor(new Float32Array(tk.euler.flatMap(quat)), 'VEC4'), interpolation: 'LINEAR' });
          channels.push({ sampler: samplers.length - 1, target: { node: tk.part + 1, path: 'rotation' } }); }
        if (tk.ty) { samplers.push({ input, output: accessor(new Float32Array(tk.ty.flatMap(y => [base[0], base[1] + y, base[2]])), 'VEC3'), interpolation: 'LINEAR' });
          channels.push({ sampler: samplers.length - 1, target: { node: tk.part + 1, path: 'translation' } }); }
      }
      return { name: c.name, samplers, channels };
    });
    const vImg = add(rig.png);
    const json = {
      asset: { version: '2.0', generator: 'Blocky Pets (grugdigital.com)' }, scene: 0, scenes: [{ name: rig.name, nodes: [0] }], nodes, meshes, animations,
      materials: [{ name: rig.name, pbrMetallicRoughness: { baseColorTexture: { index: 0 }, metallicFactor: 0, roughnessFactor: 1 }, alphaMode: 'MASK', alphaCutoff: 0.5, doubleSided: true }],
      textures: [{ sampler: 0, source: 0 }], images: [{ bufferView: vImg, mimeType: 'image/png', name: rig.name }],
      samplers: [{ magFilter: 9728, minFilter: 9728, wrapS: 33071, wrapT: 33071 }], accessors: acc, bufferViews: views, buffers: [{ byteLength: 0 }] };
    const pad = (4 - (len % 4)) % 4; if (pad) { chunks.push(new Uint8Array(pad)); len += pad; }
    json.buffers[0].byteLength = len;
    let js = enc.encode(JSON.stringify(json)); const jp = (4 - (js.length % 4)) % 4; js = concat([js, new Uint8Array(jp).fill(32)]);
    const head = new DataView(new ArrayBuffer(20));
    head.setUint32(0, 0x46546c67, true); head.setUint32(4, 2, true); head.setUint32(8, 12 + 8 + js.length + 8 + len, true);
    head.setUint32(12, js.length, true); head.setUint32(16, 0x4e4f534a, true);
    const binHead = new DataView(new ArrayBuffer(8)); binHead.setUint32(0, len, true); binHead.setUint32(4, 0x004e4942, true);
    return concat([new Uint8Array(head.buffer), js, new Uint8Array(binHead.buffer), ...chunks]);
  }

  /* FBX 7.4: one mesh model per part, parented like the parts, with the clips as animation stacks (Lcl Rotation in degrees,
     Lcl Translation for the rises). Units: 1 = 1 m (UnitScaleFactor 100). Time in FBX ticks (46186158000 a second). */
  const TICK = 46186158000;
  function fbxRig(rig) {
    let id = 2000000; const nid = () => ++id, nm = (s, k) => `${s}\x00\x01${k}`, file = rig.name + '.png';
    const objs = [], conns = [], cnt = { Model: 0, Geometry: 0, AnimationStack: 0, AnimationLayer: 0, AnimationCurveNode: 0, AnimationCurve: 0 };
    const MAT = nid(), TEX = nid(), VID = nid(), models = [];
    rig.parts.forEach((pt, i) => {
      const verts = [], poly = [], uvs = [], uvi = [], norms = [];
      pt.quads.forEach((q, k) => { const n = normalOf(q);
        q.forEach(p => verts.push(...p.map((v, a) => v - pt.piv[a])));
        [0, 3, 2, 1].forEach((c, j) => { const idx = k * 4 + c; poly.push(j === 3 ? ~idx : idx);
          uvs.push(pt.uvs[k][c][0], 1 - pt.uvs[k][c][1]); uvi.push(uvi.length); norms.push(...n); }); });
      const G = nid(), M = nid(), t = local(rig, i); models.push(M);
      objs.push(['Geometry', [P.L(G), P.S(nm(pt.name, 'Geometry')), P.S('Mesh')], [
        ['Vertices', [P.d(verts)], []], ['PolygonVertexIndex', [P.i(poly)], []], ['GeometryVersion', [P.I(124)], []],
        ['LayerElementNormal', [P.I(0)], [['Version', [P.I(101)], []], ['Name', [P.S('')], []], ['MappingInformationType', [P.S('ByPolygonVertex')], []],
          ['ReferenceInformationType', [P.S('Direct')], []], ['Normals', [P.d(norms)], []]]],
        ['LayerElementUV', [P.I(0)], [['Version', [P.I(101)], []], ['Name', [P.S('map1')], []], ['MappingInformationType', [P.S('ByPolygonVertex')], []],
          ['ReferenceInformationType', [P.S('IndexToDirect')], []], ['UV', [P.d(uvs)], []], ['UVIndex', [P.i(uvi)], []]]],
        ['LayerElementMaterial', [P.I(0)], [['Version', [P.I(101)], []], ['Name', [P.S('')], []], ['MappingInformationType', [P.S('AllSame')], []],
          ['ReferenceInformationType', [P.S('IndexToDirect')], []], ['Materials', [P.i([0])], []]]],
        ['Layer', [P.I(0)], [['Version', [P.I(100)], []],
          ['LayerElement', [], [['Type', [P.S('LayerElementNormal')], []], ['TypedIndex', [P.I(0)], []]]],
          ['LayerElement', [], [['Type', [P.S('LayerElementMaterial')], []], ['TypedIndex', [P.I(0)], []]]],
          ['LayerElement', [], [['Type', [P.S('LayerElementUV')], []], ['TypedIndex', [P.I(0)], []]]]]]]]);
      objs.push(['Model', [P.L(M), P.S(nm(pt.name, 'Model')), P.S('Mesh')], [['Version', [P.I(232)], []],
        ['Properties70', [], [['P', [P.S('RotationOrder'), P.S('enum'), P.S(''), P.S(''), P.I(0)], []], ['P', [P.S('InheritType'), P.S('enum'), P.S(''), P.S(''), P.I(1)], []],
          ['P', [P.S('Lcl Translation'), P.S('Lcl Translation'), P.S(''), P.S('A'), P.D(t[0]), P.D(t[1]), P.D(t[2])], []]]],
        ['Shading', [P.C(1)], []], ['Culling', [P.S('CullingOff')], []]]]);
      conns.push(['C', [P.S('OO'), P.L(G), P.L(M)], []], ['C', [P.S('OO'), P.L(MAT), P.L(M)], []]);
      cnt.Model++; cnt.Geometry++;
    });
    rig.parts.forEach((pt, i) => conns.push(['C', [P.S('OO'), P.L(models[i]), P.L(pt.par >= 0 ? models[pt.par] : 0)], []]));
    const kt = s => Math.round(s * TICK);
    const curve = (vals, times) => { const C = nid(); cnt.AnimationCurve++;
      objs.push(['AnimationCurve', [P.L(C), P.S(nm('', 'AnimCurve')), P.S('')], [['Default', [P.D(vals[0])], []], ['KeyVer', [P.I(4008)], []],
        ['KeyTime', [P.l(times.map(kt))], []], ['KeyValueFloat', [P.f(vals)], []], ['KeyAttrFlags', [P.i([8452])], []],
        ['KeyAttrDataFloat', [P.f([0, 0, 0, 0])], []], ['KeyAttrRefCount', [P.i([times.length])], []]]]); return C; };
    for (const c of rig.clips) {
      const S = nid(), L = nid(), end = kt(c.times[c.times.length - 1]); cnt.AnimationStack++; cnt.AnimationLayer++;
      objs.push(['AnimationStack', [P.L(S), P.S(nm(c.name, 'AnimStack')), P.S('')], [['Properties70', [], [
        ['P', [P.S('LocalStart'), P.S('KTime'), P.S('Time'), P.S(''), P.L(0)], []], ['P', [P.S('LocalStop'), P.S('KTime'), P.S('Time'), P.S(''), P.L(end)], []],
        ['P', [P.S('ReferenceStart'), P.S('KTime'), P.S('Time'), P.S(''), P.L(0)], []], ['P', [P.S('ReferenceStop'), P.S('KTime'), P.S('Time'), P.S(''), P.L(end)], []]]]]]);
      objs.push(['AnimationLayer', [P.L(L), P.S(nm(c.name, 'AnimLayer')), P.S('')], [p70()]]);
      conns.push(['C', [P.S('OO'), P.L(L), P.L(S)], []]);
      for (const tk of c.tracks) {
        const M = models[tk.part], base = local(rig, tk.part);
        const node = (kind, prop, cols) => { const N = nid(); cnt.AnimationCurveNode++;
          objs.push(['AnimationCurveNode', [P.L(N), P.S(nm(kind, 'AnimCurveNode')), P.S('')], [['Properties70', [], ['X', 'Y', 'Z'].map((a, k) =>
            ['P', [P.S('d|' + a), P.S('Number'), P.S(''), P.S('A'), P.D(cols[k][0])], []])]]]);
          conns.push(['C', [P.S('OO'), P.L(N), P.L(L)], []], ['C', [P.S('OP'), P.L(N), P.L(M), P.S(prop)], []]);
          ['X', 'Y', 'Z'].forEach((a, k) => conns.push(['C', [P.S('OP'), P.L(curve(cols[k], c.times)), P.L(N), P.S('d|' + a)], []])); };
        if (tk.euler) node('R', 'Lcl Rotation', [0, 1, 2].map(k => tk.euler.map(e => e[k])));
        if (tk.ty) node('T', 'Lcl Translation', [tk.ty.map(() => base[0]), tk.ty.map(y => base[1] + y), tk.ty.map(() => base[2])]);
      }
    }
    objs.push(['Material', [P.L(MAT), P.S(nm(rig.name, 'Material')), P.S('')], [['Version', [P.I(102)], []], ['ShadingModel', [P.S('lambert')], []], ['MultiLayer', [P.I(0)], []],
      p70(['DiffuseColor', 'Color', '', 'A', 1, 1, 1])]]);
    objs.push(['Texture', [P.L(TEX), P.S(nm(rig.name, 'Texture')), P.S('')], [['Type', [P.S('TextureVideoClip')], []], ['Version', [P.I(202)], []],
      ['TextureName', [P.S(nm(rig.name, 'Texture'))], []], ['Media', [P.S(nm(rig.name, 'Video'))], []], ['FileName', [P.S(file)], []], ['RelativeFilename', [P.S(file)], []],
      ['ModelUVTranslation', [P.D(0), P.D(0)], []], ['ModelUVScaling', [P.D(1), P.D(1)], []], ['Texture_Alpha_Source', [P.S('None')], []], ['Cropping', [P.I(0), P.I(0), P.I(0), P.I(0)], []]]]);
    objs.push(['Video', [P.L(VID), P.S(nm(rig.name, 'Video')), P.S('Clip')], [['Type', [P.S('Clip')], []], p70(['Path', 'KString', 'XRefUrl', '', file]),
      ['UseMipMap', [P.I(0)], []], ['Filename', [P.S(file)], []], ['RelativeFilename', [P.S(file)], []], ['Content', [P.R(rig.png)], []]]]);
    conns.push(['C', [P.S('OP'), P.L(TEX), P.L(MAT), P.S('DiffuseColor')], []], ['C', [P.S('OO'), P.L(VID), P.L(TEX)], []]);
    const types = Object.entries(Object.assign({ GlobalSettings: 1, Material: 1, Texture: 1, Video: 1 }, cnt)).filter(([, n]) => n);
    const top = [
      ['FBXHeaderExtension', [], [['FBXHeaderVersion', [P.I(1003)], []], ['FBXVersion', [P.I(7400)], []], ['Creator', [P.S('Blocky Pets (grugdigital.com)')], []]]],
      ['GlobalSettings', [], [['Version', [P.I(1000)], []], ['Properties70', [], [
        ...[['UpAxis', 1], ['UpAxisSign', 1], ['FrontAxis', 2], ['FrontAxisSign', 1], ['CoordAxis', 0], ['CoordAxisSign', 1], ['OriginalUpAxis', 1], ['OriginalUpAxisSign', 1], ['TimeMode', 11]]
          .map(([k, v]) => ['P', [P.S(k), P.S(k === 'TimeMode' ? 'enum' : 'int'), P.S(k === 'TimeMode' ? '' : 'Integer'), P.S(''), P.I(v)], []]),
        ['P', [P.S('UnitScaleFactor'), P.S('double'), P.S('Number'), P.S(''), P.D(100)], []], ['P', [P.S('OriginalUnitScaleFactor'), P.S('double'), P.S('Number'), P.S(''), P.D(100)], []],
        ['P', [P.S('CustomFrameRate'), P.S('double'), P.S('Number'), P.S(''), P.D(24)], []],
        ['P', [P.S('TimeSpanStart'), P.S('KTime'), P.S('Time'), P.S(''), P.L(0)], []],
        ['P', [P.S('TimeSpanStop'), P.S('KTime'), P.S('Time'), P.S(''), P.L(kt(Math.max(...rig.clips.map(c => c.T))))], []]]]]],
      ['Documents', [], [['Count', [P.I(1)], []], ['Document', [P.L(1000000), P.S(''), P.S('Scene')], [p70(), ['RootNode', [P.L(0)], []]]]]],
      ['References', [], []],
      ['Definitions', [], [['Version', [P.I(100)], []], ['Count', [P.I(types.reduce((s, [, n]) => s + n, 0))], []],
        ...types.map(([k, n]) => ['ObjectType', [P.S(k)], [['Count', [P.I(n)], []]]])]],
      ['Objects', [], objs], ['Connections', [], conns],
      ['Takes', [], [['Current', [P.S(rig.clips[0] ? rig.clips[0].name : '')], []], ...rig.clips.map(c => ['Take', [P.S(c.name)], [['FileName', [P.S(c.name + '.tak')], []],
        ['LocalTime', [P.L(0), P.L(kt(c.T))], []], ['ReferenceTime', [P.L(0), P.L(kt(c.T))], []]]])]],
    ];
    return fbxBytes(top);
  }

  root.BlockyPetsExport = { zip, objFiles, glbRig, fbxRig, crc32 };
})(typeof window !== 'undefined' ? window : globalThis);
