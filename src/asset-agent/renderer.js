// Executed only inside a short-lived, authorized Browser Run document.
// Keep imports in this constant module native to the deployed Studio. No user
// scripts, source URLs, renderer selectors or executable recipe data.
export const MODULE = String.raw`
import { mountRoblox } from '/asset-studio/voxel/startup.js';
import { readSettings } from '/asset-studio/voxel/mode.js';
import { fileActions } from '/asset-studio/voxel/entry.js';
import { merge, rasterWorld } from '/asset-studio/voxel/raster.js';
import { exportInfo } from '/asset-studio/voxel/collision.js';
import { worldGrid, worldSize } from '/asset-studio/voxel/world.js';
import { modelFile, filename } from '/asset-studio/voxel/roblox.js';

const base = new URL('/asset-studio/', location.href).href;
const fail = (code) => {
  throw Object.assign(new Error('Generation stopped'), { reason: code });
};
const hex = (bytes) => Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, '0')).join('');
function b64(bytes) {
  let s = '';
  for (let i = 0; i < bytes.length; i += 16384) s += String.fromCharCode(...bytes.subarray(i, i + 16384));
  return btoa(s);
}
function show(value) {
  const output = document.createElement('pre');
  output.id = 'grug-ready';
  output.textContent = b64(new TextEncoder().encode(JSON.stringify(value)));
  document.body.replaceChildren(output);
}
async function make(app, recipe, withFile) {
  const kind = app.S.by[recipe.kind];
  if (!kind?.pack || !kind.prop || kind.scene || kind.opens) fail('studio_only');
  let it;
  if (recipe.id) {
    it = (await app.library(kind.id)).find((o) => o.seed === recipe.seed);
    if (!it || recipe.id !== kind.id + '-' + it.seed) fail('unknown_asset');
  } else {
    it = { k: kind.id, seed: recipe.seed, p: null };
    const locks = { ...app.S.locks({ k: kind, rules: [] }, it.seed), ...recipe.constraints, ...kind.fix };
    it.p = await app.work(it, 'roll', { wide: true, prio: 20, q: { locks } }).done;
    // Match the Studio customization path if the randomizer leaves a lock unset.
    for (const [key, value] of Object.entries(recipe.constraints)) {
      if (it.p[key] !== value) {
        it.p = { ...it.p, [key]: value };
        it.p = await app.work(it, 'adapt', { prio: 20, q: { changed: key } }).done;
      }
    }
    if (Object.entries({ ...kind.fix, ...recipe.constraints }).some(([key, value]) => it.p[key] !== value))
      fail('unsupported_combination');
  }
  const title = app.S.title(kind, it.p) || kind.name;
  const data = await app.work(it, 'make', { wide: true, prio: 20, q: { file: withFile, quick: false } }).done;
  return { data, it, kind, title };
}

// The generator's initial, unposed mesh packet is the standing pose used
// by the cart. Browser Run Quick Actions have no WebGL. Reproduce the
// source data that Studio passes to rasterWorld without creating a canvas
// renderer. Unsupported materials/sidecars stay in Studio.
function source({ data, it }) {
  const { prims, nodes, px, S } = data;
  if (
    data.toon ||
    data.door ||
    data.petFinish ||
    data.films?.some((f) => f.sheet) ||
    !prims?.length ||
    !nodes?.root ||
    !Number.isInteger(S) ||
    S <= 0 ||
    S > 4096 ||
    !(px instanceof Uint8Array || px instanceof Uint8ClampedArray) ||
    px.length !== S * S * 4
  )
    fail('studio_only');
  const parts = [],
    materials = [],
    groups = new Map(),
    styles = new Map();
  const min = [Infinity, Infinity, Infinity],
    max = min.map(() => -Infinity);
  let triangles = 0;
  // Studio attaches each primitive to its node. Child translations are
  // pivot minus parent pivot. The world offset is the node's own pivot.
  // Preserve the native depth-first order for equal-distance face ties.
  function group(name, depth = 0) {
    if (groups.has(name)) return groups.get(name);
    const node = nodes[name];
    if (depth > 64 || node?.pivot?.length !== 3 || !node.pivot.every(Number.isFinite)) fail('studio_only');
    const parent = name === 'root' ? null : group(node.parent, depth + 1);
    const item = { children: [], pivot: node.pivot };
    parent?.children.push(item);
    groups.set(name, item);
    return item;
  }
  for (const prim of prims) group(prim.node).children.push({ prim });
  function visit(node) {
    for (const { prim, ...child } of node.children) {
      if (!prim) {
        visit(child);
        continue;
      }
      const { set, uv, idx } = prim;
      const cut = { low: 0.02, low_cut: 0.5, low_glass: 0.004 }[set];
      if (typeof cut !== 'number') fail('studio_only');
      if (!styles.has(set)) {
        styles.set(set, materials.length);
        materials.push({
          texture: 0,
          tone: [1, 1, 1, 1],
          from: [0, 0],
          cut,
          solid: set !== 'low_glass',
          wrap: [1001, 1001],
          flip: false,
          smooth: false,
          outline: false,
        });
      }
      const material = styles.get(set);
      if ((triangles += idx.length / 3) > 400000 || prim.pos.length > 3600000) fail('too_complex');
      const pos = new Float32Array(prim.pos),
        nrm = new Float32Array(prim.nrm);
      if (!pos.length || pos.length !== nrm.length || pos.length * 2 !== uv.length * 3 || idx.length % 3)
        fail('studio_only');
      for (let i = 0; i < pos.length; i += 3) {
        const d = Math.sqrt(nrm[i] ** 2 + nrm[i + 1] ** 2 + nrm[i + 2] ** 2) || 1;
        for (let a = 0; a < 3; a++) {
          pos[i + a] += node.pivot[a];
          nrm[i + a] /= d;
        }
      }
      for (const i of idx)
        for (let a = 0; a < 3; a++) {
          const v = pos[i * 3 + a];
          if (!Number.isFinite(v)) fail('studio_only');
          min[a] = Math.min(min[a], v);
          max[a] = Math.max(max[a], v);
        }
      parts.push({ pos, nrm, uv, idx: new Uint32Array(idx), material });
    }
  }
  visit(group('root'));
  const span = Math.max(...max.map((v, i) => v - min[i]));
  if (!(span > 0)) fail('studio_only');
  return {
    min,
    max,
    parts,
    materials,
    span,
    triangles,
    textures: [{ width: S, height: S, data: px }],
    kind: it.k,
    seed: it.seed,
  };
}
async function record(app, model, recipe) {
  const { data, kind, title } = model;
  const meta = { title, format: recipe.format };
  let raw;
  if (recipe.format === 'glb') {
    if (!data.glb?.file || data.glb.more?.length) fail('studio_only');
    raw = new Uint8Array(await app.stamp(data.glb.file));
    const view = new DataView(raw.buffer, raw.byteOffset, raw.byteLength);
    if (
      view.getUint32(0, true) !== 0x46546c67 ||
      view.getUint32(4, true) !== 2 ||
      view.getUint32(8, true) !== raw.length
    )
      fail('bad_asset');
    const doc = JSON.parse(new TextDecoder().decode(raw.subarray(20, 20 + view.getUint32(12, true))));
    if ([...doc.buffers, ...(doc.images || [])].some((v) => v.uri)) fail('studio_only');
    const triangles = doc.meshes.reduce(
      (sum, m) =>
        sum +
        m.primitives.reduce((n, p) => n + doc.accessors[p.indices ?? p.attributes.POSITION].count / 3, 0),
      0
    );
    Object.assign(meta, {
      triangles,
      animations: doc.animations?.length || 0,
      images: doc.images?.length || 0,
      name: data.glb.name.replace(/[^A-Za-z0-9_-]/g, '-').slice(0, 118) + '.glb',
    });
  } else {
    const url = new URL(base);
    if (recipe.roblox) {
      const { density, scalePercent, colors, collision } = recipe.roblox;
      for (const [k, v] of Object.entries({ density, scale: scalePercent, colors, collision }))
        url.searchParams.set(k, v);
    }
    const settings = readSettings(url),
      src = source(model);
    // Studio can show a coarser preview at the budget limit. A download
    // must fail before doing that extra work or returning the wrong grid.
    if (worldGrid(src, settings.density).limited) fail('too_complex');
    const cells = rasterWorld(src, settings.density, settings.solid, () => {});
    if (cells.limited) fail('too_complex');
    const result = merge(cells, settings.limit),
      info = exportInfo(result, settings);
    if (info.invalid || info.total > 6500) fail('too_complex');
    const readme = await fileActions(app, () => true, { credit: kind.credit }).readme('commercial');
    raw = new Uint8Array(
      await modelFile(result, {
        name: title,
        readme,
        scale: settings.scale,
        collision: settings.collision,
      }).arrayBuffer()
    );
    Object.assign(meta, {
      parts: info.total,
      collisionParts: info.boxes.length,
      colors: result.styles.length - 1,
      studs: worldSize(result, settings.scale).size.map((v) => Number(v.toFixed(6))),
      staticPose: true,
      name: filename(title, result.resolution, info.total),
    });
  }
  if (!raw.length || raw.length > 6000000) fail('too_complex');
  meta.bytes = raw.length;
  meta.sha256 = hex(await crypto.subtle.digest('SHA-256', raw));
  const zipped = await new Response(
    new Blob([raw]).stream().pipeThrough(new CompressionStream('gzip'))
  ).arrayBuffer();
  if (zipped.byteLength > 970000) fail('too_complex');
  return { meta, packed: b64(new Uint8Array(zipped)) };
}
async function run() {
  const recipes = JSON.parse(document.getElementById('grug-input').textContent);
  if (!Array.isArray(recipes) || recipes.length < 1 || recipes.length > 3) fail('input');
  const hashes = JSON.parse(document.getElementById('grug-release').textContent);
  // Only the catalog and optional stock rows are required by a renderer.
  // Studio itself was loaded with subresource integrity. Feed the same verified
  // bytes to its native loader instead of downloading and parsing them twice.
  if (!globalThis.GrugStudio?.mount) fail('stale_catalog');
  const inputs = new Map();
  await Promise.all(
    Object.entries(hashes).map(async ([path, sha]) => {
      if (path === 'stock.json' && !recipes.some((r) => r.id)) return;
      const r = await fetch(new URL(path, base), {
        cache: 'force-cache',
        redirect: 'error',
        credentials: 'omit',
      });
      if (!r.ok) fail('stale_catalog');
      const bytes = await r.arrayBuffer();
      if (hex(await crypto.subtle.digest('SHA-256', bytes)) !== sha) fail('stale_catalog');
      inputs.set(path, JSON.parse(new TextDecoder().decode(bytes)));
    })
  );
  // The theme vocabulary builds the interactive text search. This page only
  // receives prevalidated IDs. Keep every kind, native control and stock row.
  const catalog = inputs.get('catalog.json');
  const options = {
    base,
    hash: true,
    threads: 4,
    license: '/static/pack-shack/',
    async files(path, type) {
      if (path === 'catalog.json' && type === 'json') return { ...catalog, themes: {} };
      const url = new URL(path, base);
      if (type === 'url') return url.href;
      const response = await fetch(url);
      if (!response.ok) fail('stale_catalog');
      return response[type]();
    },
  };
  const app = mountRoblox(document.getElementById('studio'), options);
  delete options.files;
  if (inputs.has('stock.json')) app.stock = Promise.resolve(inputs.get('stock.json'));
  // This transient document needs neither WebGL nor interactive page routing.
  app.start3d = () => false;
  app.enter = () => {};
  const start = performance.now();
  while (!app.S?.by) {
    if (performance.now() - start > 17000) fail('timeout');
    await new Promise((r) => setTimeout(r, 25));
  }
  const out = new Array(recipes.length);
  const groups = new Map();
  for (const [i, r] of recipes.entries()) {
    const name = JSON.stringify([r.kind, r.seed, r.constraints || null]);
    if (!groups.has(name)) groups.set(name, []);
    groups.get(name).push(i);
  }
  let bytes = 0;
  for (const indexes of groups.values()) {
    const model = await make(
      app,
      recipes[indexes[0]],
      indexes.some((n) => recipes[n].format === 'glb')
    );
    for (const i of indexes) {
      out[i] = await record(app, model, recipes[i]);
      if ((bytes += out[i].packed.length) > 2300000) fail('too_complex');
    }
  }
  show({ files: out });
}
run().catch((e) => show({ failure: e.reason || 'generation_failed' }));
`;
