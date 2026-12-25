// The parts of a finished resource pack that every maker shares: pack.mcmeta, README.txt and the zip. One download can hold the
// things of several makers: each gives a part, and the last one's worker puts them together (see make() in static/pack-shack/shack.js).
export const T = s => new TextEncoder().encode(s), J = o => T(JSON.stringify(o, null, 2) + '\n'), lines = (...l) => T(l.flat().join('\r\n') + '\r\n');
export const plain = s => String(s || '').replace(/[^\x20-\x7e]/g, '').trim(), words = k => { const s = k.replace(/_/g, ' '); return s[0].toUpperCase() + s.slice(1); };
export const zip = (zipSync, F) => zipSync(Object.fromEntries(Object.entries(F).sort(([a], [b]) => a < b ? -1 : 1).map(([k, v]) => [k, [v, { mtime: new Date(2026, 0, 1), level: k.endsWith('.ogg') ? 0 : /\.(png|glb)$/.test(k) ? 6 : 9 }]])));
/* parts: [{ files: { path: bytes }, names: ['Diamond sword: Frost'], max: the last pack_format its files are right for, heading, overlays }]
   overlays: entries for pack.mcmeta, folders in the pack that only some versions of the game read. No two parts may use the same folder: the armor's all start with armor_ */
export function finish({ name, format, version, parts }) {
  const title = plain(name) || 'My pack', max = Math.min(...parts.map(p => p.max)), over = parts.flatMap(p => p.overlays || []);
  const F = { 'pack.mcmeta': J({ pack: { description: `${title}. Not an official Minecraft product.`, pack_format: format, supported_formats: [format, max], min_format: format, max_format: max }, ...(over.length ? { overlays: { entries: over } } : {}) }) };
  for (const p of parts) Object.assign(F, p.files);
  F['README.txt'] = lines(title, 'Made with Pack Shack by Grug Digital (grugdigital.com/pack-shack)', '', 'NOT AN OFFICIAL MINECRAFT PRODUCT. NOT APPROVED BY OR ASSOCIATED WITH MOJANG OR MICROSOFT.', '', `For Minecraft Java Edition ${version}. Put this zip in the resourcepacks folder and turn it on in Options, Resource Packs.`, '', parts.length > 1 ? 'What it changes:' : parts[0].heading, parts.flatMap(p => p.names), '', 'Personal license: for playing and videos. Not for selling, or for use in other games.');
  return F;
}
