// The free models, as files. They are written by free.mjs and served as they are: no account, no check, nothing to run.
import { BASE, SITE, LICENSE, CREDIT, fields, invalid, stop, trusted, privateHeaders } from './common.js';
import { find, formats, previewOf, isFree, inStudio, meta } from './catalog.js';

const readme = SITE + '/asset-studio/free-readme.md';
export function download(args) {
  fields(args, ['id', 'format']);
  const { id, format } = args;
  if (!formats.includes(format)) invalid('Format must be glb or rbxmx.');
  const { row } = find(id);
  if (inStudio(id)) stop(403, 'free_in_studio', 'This one is free too, but only from its page. Give the user ' + previewOf(id) + ' to download it there.');
  if (!isFree(id))
    stop(
      403,
      'needs_license',
      'This one comes with the $40 license. Check for it first: open ' + LICENSE + ' in the user\'s own browser and read the line that starts with "License:". If it is active, open ' + previewOf(id) +
        ' there, press Add, then open the cart and download. If it is not, or you cannot open their browser, give them that link and say that the license is $40 once, or offer a free model (search with access "free").'
    );
  const file = meta(id, format);
  if (!file) stop(404, 'no_roblox_file', 'This free model is too detailed for a Roblox file. Use glb, or open ' + previewOf(id) + ' for a coarser one.');
  return {
    id,
    format,
    ...file,
    url: SITE + BASE + '/files/' + id + '.' + format,
    license: 'Free for games you don\'t sell. The $40 license covers games you sell, with the credit "' + CREDIT + '".',
    readme,
    ...(row.k.credit ? { additionalCredit: row.k.credit } : {}),
  };
}
export async function file(ctx, path) {
  const m = /^files\/([a-z0-9]{1,32}-[A-Za-z0-9]{1,32})\.(glb|rbxmx)$/.exec(path);
  const about = m && meta(m[1], m[2], true);
  if (!about) stop(404, 'not_found', 'No free file has that name.');
  const [, id, format] = m;
  let body;
  if (format === 'glb') {
    const r = await ctx.env.ASSETS.fetch(new Request(new URL('/agents/asset-studio/free/' + id + '.glb', ctx.request.url)));
    if (r.status !== 200) stop(503, 'source_unavailable', 'This file is not available right now.');
    body = r.body;
  } else {
    // Roblox files are kept packed, many in one file
    const [shelf, from, size] = about.at;
    const all = await trusted(ctx, '/agents/asset-studio/free/roblox-' + shelf + '.bin', 2000000);
    body = new Blob([all.subarray(from, from + size)]).stream().pipeThrough(new DecompressionStream('gzip'));
  }
  return new Response(ctx.request.method === 'HEAD' ? null : body, {
    headers: {
      ...privateHeaders,
      'Cache-Control': 'public, max-age=3600',
      'CDN-Cache-Control': 'no-store',
      'Content-Type': format === 'glb' ? 'model/gltf-binary' : 'application/xml',
      'Content-Disposition': 'attachment; filename="' + about.name + '"',
      'X-Content-SHA256': about.sha256,
      Link: '<' + readme + '>; rel="license"',
    },
  });
}
