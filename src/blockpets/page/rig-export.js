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

