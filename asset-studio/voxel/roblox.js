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
export function modelFile(result, { name, studs, scale, collision = false, readme = '' }) {
  const { parts, styles, partCount } = result;
  if (!partCount || partCount > MAX_PARTS || parts.length !== partCount * RECORD)
    throw Error('Reduce the Part count before saving.');
  if (result.limited) throw Error('Choose a coarser grid before downloading.');
  const { unit, pivot } = result.density == null ? measure(result, studs) : worldSize(result, scale);
  const notes = String(readme)
    .replaceAll(/-{2,}/g, '—')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, '');
  const chunks = [
    '<roblox version="4">\n<!--\n' +
      notes +
      '\n-->\n<Item class="Model" referent="RBX0"><Properties>' +
      '<string name="Name">' +
      xml(name) +
      '</string>' +
      '<OptionalCoordinateFrame name="WorldPivotData"><CFrame>' +
      xyz(0, 0, 0) +
      rotation +
      '</CFrame></OptionalCoordinateFrame></Properties>\n',
  ];
  const common =
    '<bool name="Anchored">true</bool><bool name="CanCollide">' +
    !!collision +
    '</bool><bool name="CanTouch">false</bool><token name="shape">1</token>' +
    '<token name="Material">272</token>' +
    faces;
  let batch = '';
  for (let i = 0, n = 1; i < parts.length; i += RECORD, n++) {
    const { rgb, alpha } = styles[parts[i + 6]];
    const size = xyz(parts[i + 3] * unit, parts[i + 4] * unit, parts[i + 5] * unit);
    const center = (axis) => (parts[i + axis] + parts[i + axis + 3] / 2 - pivot[axis]) * unit;
    batch +=
      '<Item class="Part" referent="RBX' +
      n +
      '"><Properties><string name="Name">Block ' +
      n +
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
      xyz(center(0), center(1), center(2)) +
      rotation +
      '</CoordinateFrame></Properties></Item>\n';
    if (n % 256 === 0) {
      chunks.push(batch);
      batch = '';
    }
  }
  chunks.push(batch, '</Item>\n</roblox>\n');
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
