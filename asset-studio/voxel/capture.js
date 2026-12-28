// Adapter for the mounted Grug Studio. Snapshot the live, fully posed scene.
// Never transfer generator-owned buffers, evaluate generator code or bake a
// screenshot. No dependence on minified symbol names or a second asset list.
const MAX_PIXELS = 24 * 1024 * 1024,
  MAX_TRIS = 400000;
const vec = (v, fallback) => v?.toArray?.() || fallback;

function readImage(image) {
  const { width, height } = image;
  if (image.data) {
    if (
      !(image.data instanceof Uint8Array || image.data instanceof Uint8ClampedArray) ||
      image.data.length !== width * height * 4
    )
      throw Error('Unsupported color texture.');
    return new Uint8Array(image.data);
  }
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(image, 0, 0);
  const pixels = new Uint8Array(ctx.getImageData(0, 0, width, height).data.buffer);
  canvas.width = canvas.height = 1;
  return pixels;
}

export function capture(meshes, meta) {
  const images = new Map(),
    ids = new Map(),
    textures = [],
    materials = [],
    parts = [];
  let pixels = 0,
    triangles = 0;
  const min = [Infinity, Infinity, Infinity],
    max = min.map((n) => -n);

  function describe(mat) {
    if (ids.has(mat)) return ids.get(mat);
    const u = mat.uniforms || {},
      map = u.map?.value || mat.map,
      image = map?.image;
    if (image && !images.has(image)) {
      const { width, height } = image;
      if (!width || !height || (pixels += width * height) > MAX_PIXELS)
        throw Error('This texture set is too large to copy safely.');
      images.set(image, textures.length);
      textures.push({ width, height, data: readImage(image) });
    }
    // Cartoony's inverted hull is an ink effect. Keep it in Original only.
    const outline = Boolean(meta.toon && !map);
    const face = !!(u.from && u.to && u.k),
      film = !!(u.box && u.shift);
    const tone = vec(
      u.tone?.value,
      outline ? [0.122, 0.102, 0.09, 1] : [...vec(mat.color, [1, 1, 1]), mat.opacity ?? 1]
    );
    const transparent = !!mat.transparent && !u.solid?.value;
    const data = {
      texture: images.get(image) ?? -1,
      tone,
      linearTone: !!(u.tone || mat.color),
      cut: u.cut?.value ?? (meta.toon && !transparent && !face && !outline ? 0.5 : mat.alphaTest || 0),
      solid: u.solid ? !!u.solid.value : !transparent,
      side: mat.side || 0,
      outline,
      face,
      film,
      from: vec(u.from?.value, [0, 0]),
      to: vec(u.to?.value, [0, 0]),
      blend: u.k?.value || 0,
      shift: vec(u.shift?.value, [0, 0]),
      crop: vec(u.box?.value, null),
      // Studio's low-poly shader resolves a texel at a time. Other shaders
      // (faces, detailed people and smooth pets) use linear filtering.
      smooth: map?.magFilter !== 1003 && !meta.ps1 && (!u.size || film || meta.smooth),
      sharp: map?.magFilter === 1006 && ((!!u.size && !meta.smooth) || meta.ps1),
      flip: !!map?.flipY && !(typeof ImageBitmap !== 'undefined' && image instanceof ImageBitmap),
      wrap: [map?.wrapS || 1001, map?.wrapT || 1001],
      light: vec(u.lit?.value, [0.78, 0.32]),
      sun: vec(u.sun?.value, [-0.412, 0.788, 0.457]),
    };
    const id = materials.length;
    materials.push(data);
    ids.set(mat, id);
    return id;
  }

  for (const mesh of meshes) {
    const geometry = mesh.geometry,
      attr = geometry.attributes;
    const count = attr.position?.count || 0;
    if (!count || !mesh.visible || mesh.isInstancedMesh) {
      if (mesh.isInstancedMesh)
        throw Error('This scene uses instanced geometry. Open an individual model.');
      continue;
    }
    const index = geometry.index,
      len = index ? index.count : count;
    triangles += Math.floor(len / 3);
    if (triangles > MAX_TRIS || count > MAX_TRIS * 3)
      throw Error('This model has too many triangles for a safe preview.');
    const pos = new Float32Array(count * 3),
      nrm = new Float32Array(count * 3),
      uv = new Float32Array(count * 2);
    const v = mesh.position.clone(),
      normal = mesh.normalMatrix.clone().getNormalMatrix(mesh.matrixWorld);
    for (let i = 0; i < count; i++) {
      mesh
        .getVertexPosition(i, v)
        .applyMatrix4(mesh.matrixWorld)
        .toArray(pos, i * 3);
      if (attr.normal)
        mesh
          .getVertexAttribute('normal', i, v)
          .applyNormalMatrix(normal)
          .toArray(nrm, i * 3);
      if (attr.uv) {
        uv[2 * i] = attr.uv.getX(i);
        uv[2 * i + 1] = attr.uv.getY(i);
      }
    }
    const groups = Array.isArray(mesh.material)
      ? geometry.groups
      : [{ start: 0, count: len, materialIndex: 0 }];
    const draw = geometry.drawRange || { start: 0, count: len };
    for (const group of groups) {
      const mat = Array.isArray(mesh.material) ? mesh.material[group.materialIndex] : mesh.material;
      if (!mat || mat.visible === false || mat.colorWrite === false) continue;
      const first = Math.max(draw.start, group.start),
        end = Math.min(len, draw.start + draw.count, group.start + group.count);
      if (end - first < 3) continue;
      const material = describe(mat),
        idx = new Uint32Array(3 * Math.floor((end - first) / 3));
      const reversed = mesh.matrixWorld.determinant() < 0;
      for (let i = 0; i < idx.length; i++) {
        const j = first + i,
          at = index ? index.getX(j) : j;
        idx[reversed && i % 3 ? i + (i % 3 === 1 ? 1 : -1) : i] = at;
        if (!materials[material].outline)
          for (let axis = 0; axis < 3; axis++) {
            const x = pos[3 * at + axis];
            if (!Number.isFinite(x)) throw Error('The selected model has invalid positions.');
            min[axis] = Math.min(min[axis], x);
            max[axis] = Math.max(max[axis], x);
          }
      }
      parts.push({ pos, nrm, uv, idx, material });
    }
  }
  const span = Math.max(...max.map((x, i) => x - min[i]));
  if (!(span > 0)) throw Error('This model has no visible surface.');
  return { parts, materials, textures, min, max, span, triangles, ...meta };
}

// The separate People viewer keeps its actor inside a private scene. Observe
// ONE requested frame of this mounted renderer, then restore it immediately.
// The view's frame counter distinguishes the actual actor from cached portraits.
// Only its dressed meshes are included, never its stage, sky or shadow pass.
function personFrame(app, cur, view, meta) {
  return new Promise((resolve, reject) => {
    const renderer = app.draw.r,
      original = renderer.render;
    let seen = false;
    const timer = setTimeout(() => finish(new Error('The character is still loading. Try again.')), 5000);
    function finish(error, meshes) {
      clearTimeout(timer);
      if (renderer.render === observe) renderer.render = original;
      if (error) return reject(error);
      try {
        resolve(capture(meshes, meta));
      } catch (e) {
        reject(e);
      }
    }
    function observe(scene, camera) {
      const before = view.dataset.frames;
      const result = original.apply(this, arguments);
      if (!seen && camera.fov === 38 && app.cur === cur) {
        const meshes = [];
        scene.traverseVisible((m) => {
          if (m.isMesh && m.lit && m.material === m.lit && m.lit.uniforms?.tone) meshes.push(m);
        });
        if (meshes.length)
          queueMicrotask(() => {
            if (seen || renderer.render !== observe || before === view.dataset.frames || app.cur !== cur)
              return;
            seen = true;
            meta.az = (Math.atan2(camera.position.x, camera.position.z) * 180) / Math.PI;
            finish(null, meshes);
          });
      }
      return result;
    }
    renderer.render = observe;
    try {
      cur.redraw();
    } catch (e) {
      finish(e);
    }
  });
}

export function selected(app) {
  const cur = app.cur,
    it = cur.it,
    kind = app.S.by[it.k],
    view = app.main.querySelector('.view');
  const meta = {
    name: app.main.querySelector('h1').textContent,
    kind: it.k,
    seed: it.seed,
    credit: kind.credit || '',
    group: kind.group,
    toon: !!cur.g?.toon,
    animated: !!(kind.moves || kind.opens || cur.g?.reel || kind.scene === 'people'),
    pose: view.querySelector('[data-move][aria-pressed=true]')?.textContent || '',
    ps1: kind.scene === 'people' && view.dataset.style === 'ps1',
    smooth: !!cur.m?.petFinish && !cur.m.petFinish.nearest,
    az: (cur.g?.az ?? -32) + (cur.yaw || 0),
    el: (cur.g?.el ?? 10) + (cur.pitch || 0),
  };
  if (kind.scene === 'people') return personFrame(app, cur, view, meta);
  if (!cur.m || !cur.g?.root || !view.dataset.done)
    throw Error('Wait for the full model to finish loading.');
  const meshes = [];
  cur.g.root.updateMatrixWorld(true);
  cur.g.root.traverseVisible((mesh) => {
    if (mesh.isMesh) meshes.push(mesh);
  });
  return capture(meshes, meta);
}
