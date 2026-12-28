// The existing, free Grug Avatar Studio sample. It is requested only on
// demand, outside capture(), voxel workers, licensing and serialization.
const BEN = '/packs/grug-characters-general-1/files/main/01-ben/Ben.glb';
let cached;
export function referenceRig() {
  return (cached ??= load().catch((error) => {
    cached = null;
    throw error;
  }));
}

// Read only Ben's rigid, translation-only bind pose and embedded color maps.
// His file is authored in studs with the torso at the origin and faces -Z.
// Leave animation, normal maps and the invisible HumanoidRootPart out.
async function load() {
  const response = await fetch(BEN);
  if (!response.ok) throw Error('Could not load Ben.');
  const file = await response.arrayBuffer();
  const header = new DataView(file);
  const word = (i) => header.getUint32(i, true);
  const length = word(12);
  if (word(0) !== 0x46546c67 || word(4) !== 2 || word(8) !== file.byteLength ||
      word(16) !== 0x4e4f534a || word(24 + length) !== 0x004e4942)
    throw Error('Expected the Grug R6 model.');
  const data = JSON.parse(new TextDecoder().decode(new Uint8Array(file, 20, length)));
  if (data.asset.extras?.rig !== 'R6') throw Error('Expected an R6 rig.');
  const start = 28 + length;
  const read = (index) => {
    const a = data.accessors[index], v = data.bufferViews[a.bufferView];
    const Type = { 5123: Uint16Array, 5125: Uint32Array, 5126: Float32Array }[a.componentType];
    const dim = { VEC3: 3, VEC2: 2, SCALAR: 1 }[a.type];
    if (!Type || !dim || v.byteStride || a.sparse) throw Error('Unexpected R6 layout.');
    return new Type(file, start + (v.byteOffset || 0) + (a.byteOffset || 0), a.count * dim);
  };
  const parts = [], maps = new Map(), materials = [], nodes = new Map();
  const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
  function visit(id, parent) {
    const n = data.nodes[id];
    if (n.rotation || n.scale || n.matrix || n.skin != null) throw Error('Unexpected R6 pose.');
    const offset = parent.map((v, i) => v + (n.translation?.[i] || 0));
    nodes.set(n.name, offset);
    if (n.name !== 'HumanoidRootPart')
      for (const p of data.meshes[n.mesh].primitives) {
        const pos = read(p.attributes.POSITION).slice();
        const nrm = read(p.attributes.NORMAL).slice();
        for (let j = 0; j < pos.length; ++j) {
          const a = j % 3, direction = a === 1 ? 1 : -1;
          pos[j] = direction * (pos[j] + offset[a]);
          nrm[j] *= direction;
          min[a] = Math.min(min[a], pos[j]);
          max[a] = Math.max(max[a], pos[j]);
        }
        const texture = data.materials[p.material].pbrMetallicRoughness.baseColorTexture.index;
        if (!maps.has(texture)) {
          const t = data.textures[texture], img = data.images[t.source];
          const v = data.bufferViews[img.bufferView];
          const bytes = new Uint8Array(file, start + (v.byteOffset || 0), v.byteLength);
          maps.set(texture, createImageBitmap(new Blob([bytes], { type: img.mimeType })));
          materials[texture] = {
            texture, tone: [1, 1, 1, 1], cut: 0.5, solid: true, from: [0, 0], to: [0, 0],
            shift: [0, 0], blend: 0, sun: [-0.45, 0.78, 0.44], light: [0.78, 0.27],
            wrap: [data.samplers[t.sampler].wrapS === 10497 ? 1000 : 1001, 1001],
          };
        }
        parts.push({
          pos, nrm, uv: read(p.attributes.TEXCOORD_0).slice(),
          idx: Uint32Array.from(read(p.indices)), material: texture,
        });
      }
    for (const child of n.children || []) visit(child, offset);
  }
  for (const id of data.scenes[data.scene || 0].nodes) visit(id, [0, 0, 0]);
  const neck = nodes.get('Head')[1] - min[1];
  if (parts.length !== 6 || Math.abs(neck - 4) > 1e-5 || max[0] - min[0] !== 4)
    throw Error('Unexpected R6 scale.');
  for (const { pos } of parts)
    for (let i = 1; i < pos.length; i += 3) pos[i] -= min[1];
  const textures = [];
  await Promise.all(Array.from(maps, async ([id, image]) => { textures[id] = await image; }));
  return { parts, textures, materials, neck, width: max[0] - min[0],
    height: max[1] - min[1], depth: 2 * Math.max(-min[2], max[2]) };
}
