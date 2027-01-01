// One catalog with the Studio's own seeds, and the free models as files (free.json, written by free.mjs).
import shelf from './shelf.json';
import table from './search-index.json';
import ready from './free.json';
import { SITE, LICENSE, fields, invalid, own, stop } from './common.js';
import { direct as packed } from './kinds.js';
export const formats = ['glb', 'rbxmx'];
const direct = (k) => packed(k.pack);
const free = new Set(shelf.free);
export const isFree = (id) => own(ready.files, id);
export const inStudio = (id) => free.has(id) && !isFree(id);
export const meta = (id, format, all = false) => {
  const { at, ...m } = (isFree(id) && ready.files[id][format]) || {};
  return m.name ? (all ? { ...m, at } : m) : null;
};
export const previewOf = (id) => SITE + '/asset-studio/?mode=standard#item-' + id;
const word = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
const stockId = /^([a-z0-9]{1,32})-([A-Za-z0-9]{1,32})$/;
// build-index.py projects the actual native rows once. A Worker does not
// parse multi-megabyte arrays or load a generator for a public search.
let index;
export function catalog() {
  if (index) return index;
  if (table.release !== shelf.release) stop(503, 'catalog_changed', 'Refresh the Studio search index.');
  const kinds = new Map();
  let total = 0;
  for (const [id, name, group, pack, seq, preferred, text, fields, credit] of table.rows) {
    const k = { id, group, pack, credit },
      seeds = table.seeds[seq];
    kinds.set(id, { k, name, seeds, preferred, text, options: table.choices[fields] });
    total += seeds.length;
  }
  index = { kinds, total };
  return index;
}
function describe(row, seed) {
  const { k, name } = row,
    id = k.id + '-' + seed,
    file = isFree(id);
  return {
    id,
    kind: k.id,
    name: file ? ready.files[id].title : name,
    category: k.group,
    // free: save the file now. free-in-studio: free too, from its preview link. license: from its preview link, with the license.
    access: file ? 'free' : inStudio(id) ? 'free-in-studio' : 'license',
    formats: file ? formats.filter((f) => ready.files[id][f]) : [],
    preview: previewOf(id),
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
export function search(args) {
  fields(args, ['query', 'category', 'format', 'access', 'limit', 'offset']);
  const q = word(string(args.query, 80)),
    typed = q.split(' ').filter(Boolean),
    tokens = typed.filter((t) => !filler.has(t));
  const category = word(string(args.category, 54));
  const { format, access } = args;
  if (format !== undefined && !formats.includes(format)) invalid('Format must be glb or rbxmx.');
  if (access !== undefined && !['free', 'free-in-studio', 'license'].includes(access))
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
      exact ||
      (access === 'license' ? seeds.find((s) => !free.has(k.id + '-' + s)) : seeds.find((s) => isFree(k.id + '-' + s)) || preferred);
    if (!seed) continue;
    const item = describe(row, seed);
    if ((access && access !== item.access) || (format && item.access === 'free' && !item.formats.includes(format))) continue;
    const rank =
      (exact ? 500 : 0) +
      (label && (label === k.id || label === word(name)) ? 240 : 0) +
      (label && word(name).includes(label) ? 80 : 0) +
      (label && (' ' + word(name) + ' ').includes(' ' + label + ' ') ? 60 : 0) +
      (label && [label, label + 's'].includes(word(k.group || '')) ? 70 : 0) +
      (item.access === 'free' ? 45 : direct(k) ? 10 : 0);
    matches.push({ rank, item: { ...item, variants: seeds.length } });
  }
  matches.sort((a, b) => b.rank - a.rank || (a.item.id < b.item.id ? -1 : a.item.id > b.item.id ? 1 : 0));
  return {
    catalog: {
      kinds: c.kinds.size,
      stock: c.total,
      freeFiles: Object.keys(ready.files).length,
    },
    matchingKinds: matches.length,
    ...(close && matches.length
      ? { note: 'Nothing matches every word. Not matched: ' + close.missed.join(', ') + '. Colors and shapes are set in the Studio.' }
      : {}),
    offset,
    nextOffset: offset + limit < matches.length ? offset + limit : null,
    ...(matches.some((m) => m.item.access === 'license') ? { license: 'Before you take a model marked license, read the "License:" line at ' + LICENSE + ' in the user\'s own browser.' } : {}),
    results: matches.slice(offset, offset + limit).map((r) => r.item),
  };
}
export function find(value) {
  const c = catalog(),
    m = stockId.exec(string(value, 65));
  if (!m) invalid('Use a stock ID returned by search, such as chest-r5.');
  const row = c.kinds.get(m[1]);
  if (!row || !row.seeds.includes(m[2]))
    stop(404, 'unknown_asset', 'No such stock ID. Search the current catalog.');
  return { row, seed: m[2] };
}
export function inspect(args) {
  fields(args, ['id', 'offset', 'limit']);
  const { row, seed } = find(args.id),
    item = describe(row, seed),
    k = row.k,
    offset = count(args.offset, 0, 5000, 0),
    limit = count(args.limit, 1, 20, 10);
  return {
    ...item,
    stockCount: row.seeds.length,
    stock: row.seeds
      .slice(offset, offset + limit)
      .map((s) => ({ id: k.id + '-' + s, free: free.has(k.id + '-' + s) })),
    nextOffset: offset + limit < row.seeds.length ? offset + limit : null,
    ...(!shelf.missingArt.includes(k.id)
      ? {
          thumbnailSheet: SITE + '/asset-studio/pics/mini/' + k.id + '.webp',
          thumbnailNote: 'Kind contact sheet. Open preview for the exact stock model.',
        }
      : {}),
    ...(direct(k) ? { choices: row.options } : {}),
    ...(/^[a-z]+$/.test(k.id) && direct(k)
      ? {
          newDesign: {
            link: SITE + '/asset-studio/?mode=standard#item-' + k.id + '-{seed}',
            note: 'Replace {seed} with 1 to 16 lowercase letters or digits. Each new seed is a new design, made when the user opens the link. They can change it there, and download it with the license.',
          },
        }
      : {}),
    ...(item.access === 'free' ? { files: Object.fromEntries(item.formats.map((f) => [f, meta(item.id, f)])) } : {}),
    ...(k.credit ? { additionalCredit: k.credit } : {}),
    ...(direct(k) ? { robloxPreview: SITE + '/asset-studio/?mode=roblox#item-' + item.id } : {}),
  };
}
