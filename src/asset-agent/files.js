import {
  BASE,
  SITE,
  CREDIT,
  fields,
  invalid,
  stop,
  now,
  sha,
  iso,
  trusted,
  bounded,
  bytes64,
  encoder,
  privateHeaders,
} from './common.js';
import { active, requireGrant, mac, equal } from './access.js';
import { plan, VERSION, samples, publicMeta, isSample } from './catalog.js';
import { render } from './browser.js';

function notice(paid) {
  return paid
    ? { license: 'commercial', credit: CREDIT, readme: SITE + '/asset-studio/zip-readme.md' }
    : { license: 'free-noncommercial', readme: SITE + '/asset-studio/free-readme.md' };
}
async function unpack(bytes, size) {
  const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
  return bounded(new Response(stream), size);
}
async function sampleBytes(ctx, key, format, paid) {
  if (!isSample(key)) stop(404, 'not_found', 'No such sample.');
  const meta = samples[key][format];
  const packed = await trusted(
    ctx,
    '/agents/asset-studio/sample/' + key + '.' + format + '.bin',
    meta.packed
  );
  if ((await sha(packed)) !== meta.digest) stop(503, 'sample_changed', 'The sample has changed.');
  const bytes = await unpack(packed, meta.bytes);
  if (bytes.length !== meta.bytes || (await sha(bytes)) !== meta.sha256)
    stop(503, 'sample_changed', 'The sample has changed.');
  if (!paid || format === 'glb') return bytes;
  // A licensed copy keeps the identical Part tree. Only its XML comment
  // changes to the native commercial README, just like the item writer.
  const text = new TextDecoder().decode(bytes);
  const notes = new TextDecoder()
    .decode(await trusted(ctx, '/asset-studio/zip-readme.md', 32000))
    .trimEnd()
    .replace(/-{2,}/g, '—');
  if (!text.startsWith('<roblox version="4">\n<!--\n# Your free models') || !text.includes('\n-->\n<Item'))
    stop(503, 'sample_changed', 'The sample notice has changed.');
  return encoder.encode(text.replace(/<!--[\s\S]*?-->/, () => '<!--\n' + notes + '\n\n-->'));
}
async function proof(ctx, grant, file, until) {
  return mac(ctx, 'download', [VERSION, grant.digest, file, until].join('|'));
}
async function link(ctx, grant, file, expires) {
  const url = SITE + BASE + '/files/';
  if (!grant) return { url: url + file, auth: 'none' };
  const until = Math.min(grant.expires, expires, now() + 600);
  if (until <= now()) stop(410, 'expired', 'Request a fresh download.');
  return {
    url: url + 'licensed/' + file + '?until=' + until + '&proof=' + (await proof(ctx, grant, file, until)),
    auth: 'same-bearer',
    expiresAt: iso(until),
  };
}
async function fromSample(ctx, grant, job) {
  const { id, format } = job,
    row = samples[id];
  const meta = publicMeta(row[format]);
  if (grant && format === 'rbxmx') {
    const bytes = await sampleBytes(ctx, id, format, true);
    meta.sha256 = await sha(bytes);
    meta.bytes = bytes.length;
  }
  return {
    id,
    format,
    title: row.title,
    ...(job.roblox ? { kind: job.kind, seed: job.seed, roblox: job.roblox } : {}),
    ...meta,
    ...notice(grant),
    ...(await link(ctx, grant, id + '.' + format, Infinity)),
  };
}
export async function download(ctx, grant, args, action) {
  let requests;
  if (action === 'batch') {
    fields(args, ['items']);
    if (!Array.isArray(args.items) || args.items.length < 1 || args.items.length > 3)
      invalid('Choose one to three files.');
    requests = args.items;
  } else requests = [args];
  // Preflight every item before reading cached model data or consuming quota.
  const jobs = [];
  for (const q of requests)
    jobs.push(await plan(ctx, q, grant, action === 'generate' || (action === 'batch' && !!q?.kind)));
  const files = new Array(jobs.length),
    unique = new Map();
  const db = ctx.env.GRUG_AGENT_DB;
  for (const [i, job] of jobs.entries()) {
    if (job.sample) {
      files[i] = await fromSample(ctx, grant, job);
      continue;
    }
    requireGrant(grant);
    const id = await sha(VERSION + '|' + JSON.stringify(job));
    const entry = unique.get(id);
    if (entry) {
      entry.at.push(i);
      continue;
    }
    const hit = await db
      .prepare('SELECT meta,expires FROM agent_models WHERE id=? AND expires>?')
      .bind(id, now() + 600)
      .first();
    unique.set(id, {
      id,
      job,
      at: [i],
      row: hit ? { meta: JSON.parse(hit.meta), expires: hit.expires } : null,
    });
  }
  const missing = Array.from(unique.values()).filter((x) => !x.row);
  if (missing.length) {
    const results = await render(
      ctx,
      grant,
      missing.map((o) => o.job)
    );
    const expires = now() + 86400;
    const statements = missing.map((o, i) => {
      const { meta, packed } = results[i];
      o.row = { meta, expires };
      return db
        .prepare(
          'INSERT INTO agent_models (id,meta,packed,expires) VALUES (?,?,?,?) ON CONFLICT(id) DO UPDATE SET meta=excluded.meta,packed=excluded.packed,expires=excluded.expires'
        )
        .bind(o.id, JSON.stringify(meta), packed, expires);
    });
    await db.batch(statements);
  }
  await active(ctx, grant);
  for (const { id, job, row, at } of unique.values()) {
    const signed = await link(ctx, grant, id + '.' + job.format, row.expires);
    for (const i of at) files[i] = { ...job, ...row.meta, ...notice(true), ...signed };
  }
  return action === 'batch' ? { files } : files[0];
}
function response(bytes, format, meta, commercial) {
  return new Response(bytes, {
    headers: {
      ...privateHeaders,
      'Content-Type': format === 'glb' ? 'model/gltf-binary' : 'application/xml',
      'Content-Disposition': 'attachment; filename="' + meta.name + '"',
      'X-Content-SHA256': meta.sha256,
      'X-Grug-License': commercial ? 'commercial' : 'free-noncommercial',
      Link: '<' + notice(commercial).readme + '>; rel="license"',
    },
  });
}
export async function file(ctx, grant, path, url) {
  const m = /^files\/(licensed\/)?([a-z0-9]{1,32}-[A-Za-z0-9]{1,32}|[a-f0-9]{64})\.(glb|rbxmx)$/.exec(path);
  if (!m) stop(404, 'not_found', 'No such download.');
  const [, paid, key, format] = m;
  if (paid) {
    requireGrant(grant);
    const until = url.searchParams.get('until'),
      check = url.searchParams.get('proof');
    if (
      !/^\d{10}$/.test(until || '') ||
      !check ||
      [...url.searchParams].length !== 2 ||
      !equal(await proof(ctx, grant, key + '.' + format, until), check)
    )
      stop(403, 'invalid_link', 'Request a new link with the same access token.');
    if (+until <= now() || +until > grant.expires) stop(410, 'expired', 'Request a fresh download link.');
  } else if (url.search) invalid();
  if (isSample(key)) {
    const data = await sampleBytes(ctx, key, format, !!paid);
    const meta = publicMeta(samples[key][format]);
    if (paid) {
      await active(ctx, grant);
      meta.sha256 = await sha(data);
    }
    return response(data, format, meta, !!paid);
  }
  if (!paid) stop(401, 'license_required', 'Use a licensed download link and its matching bearer token.');
  const row = await ctx.env.GRUG_AGENT_DB.prepare(
    'SELECT meta,packed FROM agent_models WHERE id=? AND expires>?'
  )
    .bind(key, now())
    .first();
  if (!row) stop(410, 'expired', 'Request a fresh download link.');
  const meta = JSON.parse(row.meta);
  if (meta.format !== format) stop(403, 'invalid_link', 'Use the original file format.');
  const data = await unpack(bytes64(row.packed), meta.bytes);
  if (data.length !== meta.bytes || (await sha(data)) !== meta.sha256)
    stop(503, 'invalid_artifact', 'Request a new export.');
  await active(ctx, grant);
  return response(data, format, meta, true);
}
