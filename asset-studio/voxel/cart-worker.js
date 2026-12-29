import { exportInfo, SIZE_ERROR } from './collision.js';
import { painted } from './paint.js';
import { merge, rasterWorld } from './raster.js';
import { MAX_PARTS } from './blocks.js';
import { worldSize, densityLabel } from './world.js';
import { plateFile, modelFile, filename } from './roblox.js';
import { layout, MAX_MODELS, uniqueNames } from './plate.js';

const rows = [];
let total = 0,
  plan;
const count = (n) => n.toLocaleString('en-US');

// A worker belongs to exactly one confirmed cart. Never retain textures or
// grid arrays across items. Main-thread cancellation terminates this worker.
self.onmessage = ({ data }) => {
  try {
    if (data.action === 'start') {
      plan = data.plan;
      if (!plan.names.length || plan.names.length > MAX_MODELS || rows.length)
        throw Error('Split the cart into smaller collections.');
      plan.names = uniqueNames(plan.names);
      total = plan.separate ? 0 : 1;
      return;
    }
    if (!plan) throw Error('Select the cart again.');
    const { settings, names } = plan;
    if (data.action === 'build') {
      const { source, index } = data;
      if (index !== rows.length || index >= names.length) throw Error('Cart changed. Please try again.');
      const report = (stage) => self.postMessage({ stage, index });
      const raw = rasterWorld(source, settings.density, settings.solid, report);
      if (raw.limited) {
        self.postMessage({
          error:
            names[index] +
            ' exceeds the grid limit at ' +
            densityLabel(settings.density) +
            '. Lower the shared resolution and retry.',
          limit: true,
        });
        return;
      }
      report('Merging matching blocks');
      const { parts, styles, bounds, density, pitch, partCount, resolution } = merge(raw, settings.limit);
      const result = {parts, styles: painted(styles, data.finish), bounds, density, pitch, partCount, resolution};
      const info = exportInfo(result, settings);
      if (info.invalid) {
        self.postMessage({error: names[index] + ' · ' + SIZE_ERROR, limit:true});
        return;
      }
      total += info.total;
      if (total > MAX_PARTS) {
        const prefix = index + 1 === names.length ? '' : 'At least ';
        self.postMessage({
          error:
            prefix +
            count(total) +
            ' Parts after ' +
            (index + 1) +
            ' of ' +
            names.length +
            ' models. The limit is ' +
            count(MAX_PARTS) +
            (plan.separate ? ' per batch.' : ' including the plate.') +
            ' Lower resolution for the cart or split it into smaller collections.',
          limit: true,
        });
        return;
      }
      const { size } = worldSize(result, settings.scale);
      rows.push({ result, size, name: names[index], count: info.total, boxes:info.boxes.length, thin:info.thin });
      self.postMessage({ completed: index + 1, partCount:info.total, total, size });
      return;
    }
    if (data.action !== 'save' || rows.length !== names.length || !data.readme?.length)
      throw Error('The cart is incomplete.');
    const meta = rows.map(({ name, size, count, boxes, thin }) => ({name,size,count,boxes,thin}));
    if (plan.separate) {
      const files = rows.map(({ result, name, count }, i) => ({
        name,
        filename:
          String(i + 1).padStart(2, '0') + '-' + filename(name, result.resolution, count),
        blob: modelFile(result, {
          name,
          scale: settings.scale,
          collision: settings.collision,
          readme: data.readme[i],
        }),
      }));
      self.postMessage({ files, meta, total });
    } else {
      const plate = layout(
        rows.map((r) => r.size),
        plan.plate
      );
      const blob = plateFile(rows, plate, {
        name: 'Grug collection',
        scale: settings.scale,
        collision: settings.collision,
        readme: data.readme[0],
      });
      self.postMessage({
        files: [
          {
            name: 'Grug collection',
            filename: 'Grug-' + rows.length + '-models-' + total + '-parts.rbxmx',
            blob,
          },
        ],
        plate,
        meta,
        total,
      });
    }
  } catch (e) {
    self.postMessage({ error: e.message || 'Could not prepare this selection.' });
  }
};
