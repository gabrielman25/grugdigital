// One catalog, original seeds, and a small eligibility snapshot made by the
// unmodified Studio cost() and Download buttons. No client-supplied prices.
import shelf from './shelf.json';
import table from './search-index.json';
import { SITE, fields, invalid, object, own, stop } from './common.js';
import { requireGrant, provisioned } from './access.js';
export const VERSION = 'v1-' + shelf.release;
export const formats = ['glb', 'rbxmx'];
const defaults = { colors: 8, scalePercent: 100, collision: 'box', density: 26.38 };
// Only the tested single-model workflow. Scene graphs, sidecars, doors and
// assets requiring supplemental notices stay with their specialist exporters.
const supported = new Set([
  'arms',
  'computers',
  'consoles',
  'displays',
  'fixtures',
  'furniture',
  'globes',
  'handhelds',
  'hobby-aquariums',
  'hobby-knitting',
  'hobby-model-kits',
  'hobby-painting',
  'hobby-pottery',
  'hobby-sewing',
  'hobby-stained-glass',
  'keys',
  'kitchen',
  'monsters',
  'pixels',
  'plants',
  'posters',
  'shelf',
  'shop',
  'terrain',
  'torches',
  'treasure',
  'workplaces',
]);
const direct = (k) => supported.has(k.pack);
export const samples = shelf.samples;
const free = new Set(shelf.free);
const word = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
const kindId = /^[a-z0-9]{1,32}$/;
const stockId = /^([a-z0-9]{1,32})-([A-Za-z0-9]{1,32})$/;
export const isSample = (id) => own(samples, id) && free.has(id);
// build-index.py projects the actual native rows once. A Worker does not
// parse multi-megabyte arrays or load a generator for a public search.
let index;
export function catalog() {
  if (index) return index;
  if (table.release !== shelf.release) stop(503, 'catalog_changed', 'Refresh the Studio search index.');
  const kinds = new Map();
  let total = 0,
    supportedKinds = 0,
    models = 0;
  for (const [id, name, group, pack, seq, preferred, text, fields, credit] of table.rows) {
    const k = { id, group, pack, credit },
      seeds = table.seeds[seq];
    kinds.set(id, { k, name, seeds, preferred, text, options: table.choices[fields] });
    total += seeds.length;
    if (direct(k)) {
      supportedKinds++;
      models += seeds.length;
    }
  }
  index = { kinds, total, supportedKinds, models };
  return index;
}
export function describe(row, seed) {
  const { k, name } = row,
    id = k.id + '-' + seed,
    sample = isSample(id);
  return {
    id,
    kind: k.id,
    name: sample ? samples[id].title : name,
    category: k.group,
    seed,
    studioLicense: free.has(id) ? 'free-noncommercial' : 'commercial',
    access: sample ? 'sample' : direct(k) ? 'commercial' : 'studio-only',
    formats: direct(k) ? formats : [],
    preview: SITE + '/asset-studio/?mode=standard#item-' + id,
  };
}
// Words people put around the thing they want: "make me a treasure chest for my game".
const filler = new Set(
  'a an the for my me our your of in on with and or to i we it is some any one new make made create generate get find want need give please model models 3d asset assets prop props game games free download save file low poly'.split(
    ' '
  )
);
// No kind matches every word, such as a color: rank kinds by the rarest whole words they do match.
function nearest(rows, tokens) {
  const has = (row, t) => {
    const words = ' ' + row.text + ' ';
    return words.includes(' ' + t + ' ') || (t.length > 3 && t.endsWith('s') && words.includes(' ' + t.slice(0, -1) + ' '));
  };
  // The last word is usually the thing itself: "purple dragon sword" is a sword.
  const weight = tokens.map((t, i) => {
    const n = rows.filter((row) => has(row, t)).length;
    return n ? Math.log(1 + rows.length / n) * (i === tokens.length - 1 ? 2 : 1) : 0;
  });
  const score = new Map();
  let best = 0;
  for (const row of rows) {
    const total = tokens.reduce((sum, t, i) => sum + (weight[i] && has(row, t) ? weight[i] : 0), 0);
    score.set(row, total);
    best = Math.max(best, total);
  }
  const close = best ? rows.filter((row) => score.get(row) === best) : [];
  return { rows: new Set(close), missed: tokens.filter((t) => !close.length || !has(close[0], t)) };
}
function string(x, max, defaultValue = '') {
  if (x === undefined) return defaultValue;
  if (typeof x !== 'string' || x.length > max || /[\u0000-\u001f]/.test(x)) invalid();
  return x.trim();
}
function count(value, min, max, fallback) {
  if (value === undefined) return fallback;
  if (!Number.isInteger(value) || value < min || value > max)
    invalid('Choose an integer between ' + min + ' and ' + max + '.');
  return value;
}
export function search(ctx, args) {
  fields(args, ['query', 'category', 'format', 'access', 'limit', 'offset']);
  const q = word(string(args.query, 80)),
    typed = q.split(' ').filter(Boolean),
    tokens = typed.filter((t) => !filler.has(t));
  const category = word(string(args.category, 54));
  const { format, access } = args;
  if (format !== undefined && !formats.includes(format)) invalid('Format must be glb or rbxmx.');
  if (access !== undefined && !['sample', 'commercial', 'studio-only', 'free-in-studio'].includes(access))
    invalid();
  const limit = count(args.limit, 1, 12, 6),
    offset = count(args.offset, 0, 5000, 0);
  const c = catalog(),
    matches = [];
  const rows = Array.from(c.kinds.values()).filter(
    ({ k }) => !((format && !direct(k)) || (category && word(k.group || '') !== category))
  );
  const named = ({ k, seeds }) =>
    q.startsWith(k.id + ' ') ? seeds.find((s) => word(k.id + ' ' + s) === q) : null;
  const every = ({ text }) =>
    tokens.every((t) => text.includes(t) || (t.length > 3 && t.endsWith('s') && text.includes(t.slice(0, -1))));
  let close = null;
  if (tokens.length > 1 && !rows.some((row) => named(row) || every(row))) close = nearest(rows, tokens);
  const label = tokens.join(' ');
  for (const row of rows) {
    const { k, seeds, preferred, name } = row;
    const exact = named(row);
    if (!exact && !(close ? close.rows.has(row) : every(row))) continue;
    const seed =
      exact || (access === 'commercial' ? seeds.find((s) => !free.has(k.id + '-' + s)) : preferred);
    if (!seed) continue;
    const item = describe(row, seed);
    if (access === 'free-in-studio' ? item.studioLicense === 'commercial' : access && access !== item.access)
      continue;
    const rank =
      (exact ? 500 : 0) +
      (label && (label === k.id || label === word(name)) ? 240 : 0) +
      (label && word(name).includes(label) ? 80 : 0) +
      (label && (' ' + word(name) + ' ').includes(' ' + label + ' ') ? 60 : 0) +
      (label && [label, label + 's'].includes(word(k.group || '')) ? 70 : 0) +
      (item.access === 'sample' ? 45 : direct(k) ? 10 : 0);
    matches.push({ rank, item: { ...item, variants: seeds.length } });
  }
  matches.sort((a, b) => b.rank - a.rank || (a.item.id < b.item.id ? -1 : a.item.id > b.item.id ? 1 : 0));
  return {
    catalog: {
      kinds: c.kinds.size,
      stock: c.total,
      exportKinds: c.supportedKinds,
      exportStock: c.models,
      samples: Object.keys(samples).length,
    },
    matchingKinds: matches.length,
    ...(close && matches.length
      ? { note: 'Nothing matches every word. Not matched: ' + close.missed.join(', ') + '. Colors and shapes are set in the Studio.' }
      : {}),
    offset,
    nextOffset: offset + limit < matches.length ? offset + limit : null,
    results: matches.slice(offset, offset + limit).map((r) => r.item),
  };
}
function constraints(row) {
  return direct(row.k) ? row.options : {};
}
function lookup(c, value) {
  const m = stockId.exec(string(value, 65));
  if (!m) invalid('Use a stock ID returned by search, such as chest-r5.');
  const row = c.kinds.get(m[1]);
  if (!row || !row.seeds.includes(m[2]))
    stop(404, 'unknown_asset', 'No such stock ID. Search the current catalog.');
  return { row, seed: m[2] };
}
export function inspect(ctx, args) {
  fields(args, ['id', 'offset', 'limit']);
  const c = catalog(),
    { row, seed } = lookup(c, args.id);
  const item = describe(row, seed),
    k = row.k,
    offset = count(args.offset, 0, 5000, 0),
    limit = count(args.limit, 1, 20, 10);
  return {
    ...item,
    stockCount: row.seeds.length,
    stock: row.seeds
      .slice(offset, offset + limit)
      .map((s) => ({ id: k.id + '-' + s, freeInStudio: free.has(k.id + '-' + s) })),
    nextOffset: offset + limit < row.seeds.length ? offset + limit : null,
    ...(!shelf.missingArt.includes(k.id)
      ? {
          thumbnailSheet: SITE + '/asset-studio/pics/mini/' + k.id + '.webp',
          thumbnailNote: 'Kind contact sheet. Open preview for the exact stock model.',
        }
      : {}),
    ...(direct(k)
      ? {
          constraints: constraints(row),
          variantNote: provisioned(ctx)
            ? 'Use kind, a new seed and at most three listed choices. Custom generation requires a commercial token.'
            : 'Agents cannot export new designs yet. Use newDesign to make one the user opens in the Studio.',
        }
      : { variantNote: 'Open the preview in Asset Studio. This type needs a specialist exporter.' }),
    ...(/^[a-z]+$/.test(k.id) && direct(k)
      ? {
          newDesign: {
            link: SITE + '/asset-studio/?mode=standard#item-' + k.id + '-{seed}',
            note: 'Replace {seed} with 1 to 16 lowercase letters or digits. Each new seed is a new design, made when the user opens the link. They can change it and download it there. The Studio checks the license.',
          },
        }
      : {}),
    ...(isSample(item.id)
      ? { sample: { glb: publicMeta(samples[item.id].glb), rbxmx: publicMeta(samples[item.id].rbxmx) } }
      : {}),
    ...(k.credit ? { additionalCredit: k.credit } : {}),
    roblox: direct(k)
      ? {
          staticPose: true,
          defaults,
          preview: SITE + '/asset-studio/?mode=roblox#item-' + item.id,
        }
      : null,
  };
}
export function publicMeta(item) {
  const { packed, digest, ...safe } = item;
  return safe;
}
function settings(args) {
  if (!formats.includes(args.format)) invalid('Format must be glb or rbxmx.');
  if (args.format === 'glb' && args.roblox !== undefined) invalid('Roblox settings require rbxmx.');
  if (args.roblox === undefined) return {};
  fields(args.roblox, ['density', 'scalePercent', 'colors', 'collision']);
  const { density, scalePercent, colors, collision } = args.roblox;
  if (
    density !== undefined &&
    (typeof density !== 'number' ||
      !Number.isFinite(density) ||
      density < 1 ||
      density > 40 ||
      Number(density.toFixed(2)) !== density)
  )
    invalid('Use 1–40 cells per meter, up to two decimals.');
  if (colors !== undefined && ![8, 16, 32, 64].includes(colors)) invalid('Choose 8, 16, 32 or 64 colors.');
  if (collision !== undefined && !['off', 'box', 'areas'].includes(collision))
    invalid('Choose off, box or areas.');
  return {
    roblox: {
      density: density ?? defaults.density,
      scalePercent: count(scalePercent, 25, 400, defaults.scalePercent),
      colors: colors ?? defaults.colors,
      collision: collision ?? defaults.collision,
    },
  };
}
export async function plan(ctx, args, grant, generate = false) {
  fields(args, generate ? ['kind', 'seed', 'constraints', 'format', 'roblox'] : ['id', 'format', 'roblox']);
  const options = settings(args);
  if (generate) {
    requireGrant(grant, ctx);
    if (
      typeof args.kind !== 'string' ||
      !kindId.test(args.kind) ||
      typeof args.seed !== 'string' ||
      !/^[a-z0-9]{1,16}$/.test(args.seed)
    )
      invalid('Provide a kind and a 1–16 character lowercase alphanumeric seed.');
    const c = catalog(),
      row = c.kinds.get(args.kind);
    if (!row || !direct(row.k)) stop(422, 'studio_only', 'That model type needs the Studio exporter.');
    const choices = constraints(row),
      locks = {};
    if (args.constraints !== undefined) {
      if (!object(args.constraints) || Object.keys(args.constraints).length > 3)
        invalid('Choose at most three constraints from inspect.');
      for (const key of Object.keys(args.constraints).sort()) {
        if (!own(choices, key) || !choices[key].includes(args.constraints[key]))
          invalid('Use only the exact constraint choices returned by inspect.');
        locks[key] = args.constraints[key];
      }
    }
    return { kind: row.k.id, seed: args.seed, constraints: locks, format: args.format, ...options };
  }
  if (typeof args.id !== 'string' || !stockId.test(args.id)) invalid('Use a stock ID from search.');
  if (isSample(args.id) && args.roblox === undefined)
    return { id: args.id, format: args.format, sample: true };
  requireGrant(grant, ctx);
  const { row, seed } = lookup(catalog(), args.id);
  if (!direct(row.k)) stop(422, 'studio_only', 'Open the preview in Asset Studio for this type.');
  const job = { id: args.id, kind: row.k.id, seed, format: args.format, ...options };
  // Clients may serialize every default. This is still a licensed request,
  // but the approved sample already contains precisely this stock grid.
  if (
    isSample(args.id) &&
    options.roblox &&
    Object.keys(defaults).every((key) => options.roblox[key] === defaults[key])
  )
    job.sample = true;
  return job;
}
