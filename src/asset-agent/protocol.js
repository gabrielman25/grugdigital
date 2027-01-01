// Stateless Streamable HTTP. No server-initiated requests, sessions or SSE stream.
import { SETUP, fields, own, object, body, privateHeaders, problem, json, stop } from './common.js';
import { status } from './access.js';
import { search, inspect } from './catalog.js';
import { download } from './files.js';

const string = (maxLength, description) => ({ type: 'string', maxLength, description });
const integer = (minimum, maximum) => ({ type: 'integer', minimum, maximum });
const choice = (...values) => ({ type: 'string', enum: values });
const schema = (properties = {}, required = []) => ({
  type: 'object',
  properties,
  required,
  additionalProperties: false,
});
const id = string(65, 'Exact stock ID returned by search or inspect, such as chest-r5.');
const format = choice('glb', 'rbxmx');
const offset = integer(0, 5000);
const roblox = schema({
  density: { type: 'number', minimum: 1, maximum: 40, description: 'Cells per meter, up to two decimals.' },
  scalePercent: integer(25, 400),
  colors: { type: 'integer', enum: [8, 16, 32, 64] },
  collision: choice('box', 'areas', 'off'),
});
roblox.description = 'Optional commercial settings for static RBXMX only. Omit for a free stock sample.';
const stock = schema({ id, format, roblox }, ['id', 'format']);
const variant = schema(
  {
    kind: string(32, 'Supported kind from search, such as chest.'),
    seed: { type: 'string', pattern: '^[a-z0-9]{1,16}$' },
    format,
    roblox,
    constraints: {
      type: 'object',
      description: 'Pick at most three exact choices returned by inspect.',
      maxProperties: 3,
      additionalProperties: { type: 'string', maxLength: 48 },
    },
  },
  ['kind', 'seed', 'format']
);
const tools = [
  [
    'status',
    'Check license',
    'Call first. Check this connection, availability, terms and browser setup. Never ask for a code or token in chat.',
    schema(),
  ],
  [
    'search',
    'Find models',
    'Search Grug Asset Studio by kind, term, exact stock ID or category. Use plain nouns, such as sword or couch. Use access sample for the free files you can save now. Every result has a preview link that the user can open.',
    schema({
      query: string(80, 'Search words, such as treasure chest.'),
      category: string(54, 'Exact category returned in results.'),
      format,
      access: choice('sample', 'commercial', 'free-in-studio', 'studio-only'),
      limit: integer(1, 12),
      offset,
    }),
  ],
  [
    'inspect',
    'Preview model',
    'Get the exact Studio preview URL, a newDesign link pattern that makes brand new versions for the user to open, available file types, stock variants, license information and supported recipe choices.',
    schema({ id, offset, limit: integer(1, 20) }, ['id']),
  ],
  [
    'download',
    'Get stock model',
    'Get a file link, SHA-256 and native metadata. GLB for game engines, RBXMX for editable static Roblox Parts. A licensed link needs the same bearer, or works one time by itself when auth is one-time, and expires in 10 minutes. Keep the README and follow its credit terms.',
    stock,
  ],
  [
    'generate',
    'Generate a variant',
    'Commercial only. Render a native seeded variation and get its download link. Inspect the kind first. New renders use limited daily capacity.',
    variant,
  ],
  [
    'batch',
    'Get up to three files',
    'Get one to three stock or seeded files in order. All must be eligible. Prefer a batch to get GLB and RBXMX of the same model together.',
    schema(
      {
        items: { type: 'array', minItems: 1, maxItems: 3, items: { oneOf: [stock, variant] } },
      },
      ['items']
    ),
  ],
].map(([key, title, description, inputSchema], i) => ({
  name: 'grug_' + key,
  title,
  description,
  inputSchema,
  annotations: { readOnlyHint: i < 3, destructiveHint: false, idempotentHint: i < 3, openWorldHint: false },
}));
export const methods = tools.map((t) => t.name.slice(5));
export function execute(ctx, grant, method, args) {
  switch (method) {
    case 'status':
      fields(args, []);
      return status(ctx, grant);
    case 'search':
      return search(ctx, args);
    case 'inspect':
      return inspect(ctx, args);
    case 'generate':
    case 'download':
    case 'batch':
      return download(ctx, grant, args, method);
    default:
      stop(404, 'not_found', 'Unknown operation.');
  }
}
const modern = '2026-07-28',
  protocolKey = 'io.modelcontextprotocol/protocolVersion';
const serverInfo = { name: 'grug-asset-studio', version: '1.0.0', websiteUrl: SETUP };
const instructions =
  'Call grug_status first. Keep credentials in the client environment. Search and inspect before requesting files. Save files into the project for the user. If you cannot save files, give the user the file url from grug_download: free samples open in any browser. Free samples are non-commercial. For a model you cannot save, give the user its preview link, or newDesign links from inspect when they want something new. For licensed exports, use the same bearer on grugdigital.com only. When auth is one-time, open the link once to save the file, or give it to the user to click: no bearer is needed. Keep the README and include the required visible credit.';
const capabilities = { tools: { listChanged: false } };
const versions = ['2025-11-25', '2025-06-18', '2025-03-26'];
const rpc = (id, result) => json({ jsonrpc: '2.0', id, result });
const rpcError = (id, code, message, status = 200) =>
  json({ jsonrpc: '2.0', id, error: { code, message } }, status);
export async function protocol(ctx, grant) {
  const headers = ctx.request.headers;
  const version = headers.get('MCP-Protocol-Version');
  const accept = (headers.get('Accept') || '')
    .toLowerCase()
    .split(',')
    .map((s) => s.split(';')[0].trim());
  if (!accept.includes('application/json') || !accept.includes('text/event-stream'))
    stop(406, 'accept_required', 'Accept application/json and text/event-stream.');
  let msg;
  try {
    msg = await body(ctx.request);
  } catch (e) {
    if (e.code === 'json_invalid') return rpcError(null, -32700, 'Parse error', 400);
    throw e;
  }
  if (
    !object(msg) ||
    msg.jsonrpc !== '2.0' ||
    typeof msg.method !== 'string' ||
    (own(msg, 'id') && !(typeof msg.id === 'string' || Number.isSafeInteger(msg.id))) ||
    (own(msg, 'params') && !object(msg.params))
  )
    return rpcError(null, -32600, 'Invalid request', 400);
  const { id, method, params = {} } = msg;
  const meta = params._meta,
    requested = meta?.[protocolKey];
  const current = version === modern || requested !== undefined;
  if (current) {
    // The per-request protocol mirrors RPC fields in the HTTP envelope.
    // A proxy and the tool dispatcher must always see the same operation.
    const mismatch = () => rpcError(id ?? null, -32020, 'Missing or inconsistent MCP headers', 400);
    if (!version || version !== requested || headers.get('MCP-Method') !== method) return mismatch();
    const supplied = headers.get('MCP-Name');
    const expected =
      method === 'tools/call' || method === 'prompts/get'
        ? params.name
        : method === 'resources/read'
          ? params.uri
          : null;
    if (expected !== null || supplied !== null || method === 'tools/call') {
      if (typeof supplied !== 'string' || typeof expected !== 'string') return mismatch();
      let decoded = supplied;
      if (supplied.startsWith('=?base64?') && supplied.endsWith('?=')) {
        try {
          const encoded = supplied.slice(9, -2),
            raw = atob(encoded);
          if (btoa(raw) !== encoded) return mismatch();
          decoded = new TextDecoder('utf-8', { fatal: true }).decode(
            Uint8Array.from(raw, (c) => c.charCodeAt(0))
          );
        } catch {
          return mismatch();
        }
      }
      if (decoded !== expected) return mismatch();
    }
    if (version !== modern)
      return json(
        {
          jsonrpc: '2.0',
          id: id ?? null,
          error: {
            code: -32022,
            message: 'Unsupported protocol version',
            data: {
              supported: [modern, ...versions],
              requested: /^\d{4}-\d\d-\d\d$/.test(version) ? version : 'unknown',
            },
          },
        },
        400
      );
    const client = meta['io.modelcontextprotocol/clientInfo'];
    if (
      !object(client) ||
      typeof client.name !== 'string' ||
      typeof client.version !== 'string' ||
      !object(meta['io.modelcontextprotocol/clientCapabilities'])
    )
      return rpcError(id ?? null, -32602, 'Missing MCP client metadata', 400);
  } else if (version !== null && !versions.includes(version))
    stop(400, 'bad_protocol', 'Unsupported MCP protocol version.');
  if (id === undefined) return new Response(null, { status: 202, headers: privateHeaders });
  const done = (output) => rpc(id, current ? { resultType: 'complete', ...output } : output);
  if (current && method === 'server/discover')
    return done({
      supportedVersions: [modern, ...versions],
      capabilities,
      _meta: { 'io.modelcontextprotocol/serverInfo': serverInfo },
      instructions,
    });
  if (current && method === 'initialize') return rpcError(id, -32601, 'Method not found', 404);
  switch (method) {
    case 'initialize': {
      if (
        typeof params.protocolVersion !== 'string' ||
        !object(params.clientInfo) ||
        !object(params.capabilities)
      )
        return rpcError(id, -32602, 'Missing initialization parameters');
      const protocolVersion = versions.includes(params.protocolVersion)
        ? params.protocolVersion
        : versions[0];
      return done({ protocolVersion, capabilities, serverInfo, instructions });
    }
    case 'ping':
      return done({});
    case 'tools/list':
      return done({ tools });
    case 'tools/call': {
      const tool = tools.find((t) => t.name === params.name);
      if (!tool || ('arguments' in params && !object(params.arguments)))
        return rpcError(id, -32602, 'Unknown tool or invalid arguments');
      let output,
        isError = false;
      try {
        output = await execute(ctx, grant, tool.name.slice(5), params.arguments || {});
      } catch (e) {
        output = { error: problem(e) };
        isError = true;
      }
      return done({ content: [{ type: 'text', text: JSON.stringify(output) }], isError });
    }
    default:
      return rpcError(id, -32601, 'Method not found', current ? 404 : 200);
  }
}
