import { exportInfo, SIZE_ERROR } from './collision.js';
import { worldSize } from './world.js';
import { MAX_PARTS, RECORD, measure } from './blocks.js';

const xml = (value) =>
  String(value)
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, '')
    .replace(
      /[&<>"']/g,
      (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[ch]
    );
const num = (x) => Number(x.toFixed(9)).toString();
const xyz = (x, y, z) => '<X>' + num(x) + '</X><Y>' + num(y) + '</Y><Z>' + num(z) + '</Z>';
const rotation =
  '<R00>1</R00><R01>0</R01><R02>0</R02><R10>0</R10><R11>1</R11><R12>0</R12><R20>0</R20><R21>0</R21><R22>1</R22>';
const faces = ['Top', 'Bottom', 'Left', 'Right', 'Front', 'Back']
  .map((s) => '<token name="' + s + 'Surface">0</token>')
  .join('');

// XML v4 uses the serialized property names size, shape and Color3uint8.
// 0xFFRRGGBB is an unsigned integer. Opacity is a separate float. The model
// has no PrimaryPart, invisible root, script, mesh, weld or external content.
function model(id, name, position) {
  return (
    '<Item class="Model" referent="RBX' +
    id +
    '"><Properties>' +
    '<string name="Name">' +
    xml(name) +
    '</string>' +
    '<OptionalCoordinateFrame name="WorldPivotData"><CFrame>' +
    xyz(...position) +
    rotation +
    '</CFrame></OptionalCoordinateFrame></Properties>\n'
  );
}

function properties(collision, robloxMode = false) {
  // The traditional standalone converter keeps its existing user choice.
  // In Roblox Mode only the invisible boxes and the plate participate
  // in physics, queries and touch events. Nobody casts shadows.
  const physics = robloxMode
    ? '<bool name="CanQuery">' +
      !!collision +
      '</bool><bool name="CanTouch">' +
      !!collision +
      '</bool><bool name="CastShadow">false</bool>'
    : '<bool name="CanTouch">false</bool>';
  return (
    '<bool name="Anchored">true</bool><bool name="CanCollide">' +
    !!collision +
    '</bool>' +
    physics +
    '<token name="shape">1</token>' +
    // Roblox Enum.Material.Plaster = 2310. Preserve the existing
    // smooth baseplate, invisible physics boxes and standalone converter.
    '<token name="Material">' + (robloxMode && !collision ? 2310 : 272) + '</token>' +
    faces
  );
}
function part(id, name, common, { rgb, alpha, robloxMaterial }, size, center) {
  // Source mesh material IDs index textures. Only an explicit Roblox enum
  // overrides this default. Preserve translucent layers and exact opacity.
  if (common.includes('name="Material">2310<')) {
    const material = Number.isInteger(robloxMaterial) && robloxMaterial > 0 && robloxMaterial < 65536
      ? robloxMaterial : alpha < 255 ? 272 : 2310;
    if (material !== 2310) common = common.replace('name="Material">2310<', 'name="Material">' + material + '<');
  }
  return (
    '<Item class="Part" referent="RBX' +
    id +
    '"><Properties><string name="Name">' +
    xml(name) +
    '</string>' +
    common +
    '<Color3uint8 name="Color3uint8">' +
    (4278190080 + rgb) +
    '</Color3uint8>' +
    '<float name="Transparency">' +
    num(1 - alpha / 255) +
    '</float><Vector3 name="size">' +
    size +
    '</Vector3><CoordinateFrame name="CFrame">' +
    center +
    rotation +
    '</CoordinateFrame></Properties></Item>\n'
  );
}

// The same Part writer serves the item button, loose models and nested
// Models on a plate. Each Part's CFrame is absolute, never parent-relative.
export function modelFile(result, options) {
  return documentFile([{ result, name: options.name }], options);
}
export function plateFile(rows, plate, options) {
  if (!plate || rows.length !== plate.positions.length)
    throw Error('The baseplate layout is incomplete.');
  return documentFile(rows, options, plate);
}
function documentFile(rows, { name, studs, scale, collision, readme = '' }, plate) {
  let total = plate ? 1 : 0;
  const plans = [];
  for (const { result } of rows) {
    const plan =
      result.density != null
        ? exportInfo(result, { scale, collision })
        : { total: result.partCount, boxes: [] };
    if (plan.invalid) throw Error(SIZE_ERROR);
    plans.push(plan);
    if (
      !result.partCount ||
      result.parts.length !== result.partCount * RECORD ||
      (total += plan.total) > MAX_PARTS
    )
      throw Error('Reduce the Part count before saving.');
    if (result.limited) throw Error('Choose a coarser grid before downloading.');
  }
  if (!rows.length) throw Error('Choose a model first.');
  const notes = String(readme)
    .replaceAll(/-{2,}/g, '—')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, '');
  const chunks = ['<roblox version="4">\n<!--\n' + notes + '\n-->\n'];
  let id = 0;
  if (plate) {
    chunks.push(
      model(id++, name, [0, 0, 0]),
      part(
        id++,
        'Baseplate',
        properties(true, true),
        { rgb: 0x899689, alpha: 255 },
        xyz(plate.width, 1, plate.depth),
        xyz(0, 0.5, 0)
      )
    );
  }
  const visible = properties(false, true),
    solid = properties(true, true);
  for (const [index, row] of rows.entries()) {
    const { result } = row;
    const { parts, styles } = result;
    const common = result.density == null ? properties(collision) : visible;
    const offset = plate ? plate.positions[index] : [0, 0, 0];
    const { unit, pivot } =
      result.density == null ? measure(result, studs) : worldSize(result, scale);
    chunks.push(model(id++, row.name, offset));
    let batch = '';
    for (let i = 0, n = 1; i < parts.length; i += RECORD, n++) {
      const size = xyz(parts[i + 3] * unit, parts[i + 4] * unit, parts[i + 5] * unit);
      const center = (axis) =>
        (parts[i + axis] + parts[i + axis + 3] / 2 - pivot[axis]) * unit + offset[axis];
      batch += part(
        id++,
        'Block ' + n,
        common,
        styles[parts[i + 6]],
        size,
        xyz(center(0), center(1), center(2))
      );
      if (n % 256 === 0) {
        chunks.push(batch);
        batch = '';
      }
    }
    // Read the same tight bottom-centered grid coordinates as the visible
    // writer. The display rig, camera, and plate are never part of this fit.
    for (const [n, box] of plans[index].boxes.entries()) {
      const size = xyz(...pivot.map((_, a) => (box[3 + a] - box[a]) * unit));
      const center = xyz(
        ...pivot.map((p, a) => ((box[a] + box[3 + a]) / 2 - p) * unit + offset[a])
      );
      batch += part(id++, 'Collision ' + (n + 1), solid, { rgb: 0, alpha: 0 }, size, center);
    }
    chunks.push(batch, '</Item>\n');
  }
  if (plate) chunks.push('</Item>\n');
  chunks.push('</roblox>\n');
  return new Blob(chunks, { type: 'application/xml' });
}

export function filename(name, resolution, partCount) {
  const stem = name
    .normalize('NFKD')
    .replace(/[^a-z0-9]+/gi, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 68);
  return (stem || 'Grug-model') + '-' + resolution + '-cells-' + partCount + '-parts.rbxmx';
}
