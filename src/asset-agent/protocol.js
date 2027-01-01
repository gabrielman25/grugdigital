// Stateless Streamable HTTP. No server-initiated requests, sessions or SSE stream.
import { SETUP, LICENSE, STORE, CREDIT, own, object, body, privateHeaders, problem, json, stop } from './common.js';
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
const id = string(65, 'Exact ID returned by search or inspect, such as chest-r5.');
const format = choice('glb', 'rbxmx');
const offset = integer(0, 5000);
const tools = [
  [
    'search',
    'Find models',
    'Search Grug Digital\'s 3D models by plain nouns, such as sword or couch, a category or an exact ID. access free: a file you can save now. Every result has a preview link that the user can open.',
    schema({
      query: string(80, 'Search words, such as treasure chest.'),
      category: string(54, 'Exact category returned in results.'),
      format,
      access: choice('free', 'free-in-studio', 'license'),
      limit: integer(1, 12),
      offset,
    }),
  ],
  [
    'inspect',
    'Look at a model',
    'Get the preview link, the other versions of it, the choices it has, and a newDesign link that makes brand new versions for the user to open.',
    schema({ id, offset, limit: integer(1, 20) }, ['id']),
  ],
  [
    'download',
    'Get a free model',
    'Get the file link, size and SHA-256 of a model marked free. GLB for game engines, RBXMX for editable Roblox Parts. Save the file into the project, or give the user the link. For any other model it says how to get it.',
    schema({ id, format }, ['id', 'format']),
  ],
].map(([key, title, description, inputSchema]) => ({
  name: 'grug_' + key,
  title,
  description,
  inputSchema,
  annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
}));
export const methods = tools.map((t) => t.name.slice(5));
export function execute(method, args) {
  switch (method) {
    case 'search':
      return search(args);
    case 'inspect':
      return inspect(args);
    case 'download':
      return download(args);
    default:
      stop(404, 'not_found', 'Unknown operation.');
  }
}
const modern = '2026-07-28',
  protocolKey = 'io.modelcontextprotocol/protocolVersion';
const serverInfo = { name: 'grug-asset-studio', version: '2.0.0', websiteUrl: SETUP };
const instructions =
  'Search first. A model marked free has a file: get its link with grug_download and save it into the project, or give the user the link. Free models are for games they do not sell. ' +
  'Every other model comes with the $40 license. Check for it before you take one: open ' + LICENSE + ' in the user\'s own browser and read the line that starts with "License:". ' +
  'If it is active, open the model\'s preview link in that browser, press the green Add button, then open the cart and press Download for a zip. If it is not, offer the license ($40 once, ' + STORE + ') or a free model. ' +
  'If you cannot open their browser, give them the preview link: they download it there. Never ask for a license code or type one. ' +
  'Something brand new: give them newDesign links from grug_inspect. A game they sell needs the license and the credit "' + CREDIT + '".';
const capabilities = { tools: { listChanged: false } };
const versions = ['2025-11-25', '2025-06-18', '2025-03-26'];
const rpc = (id, result) => json({ jsonrpc: '2.0', id, result });
const rpcError = (id, code, message, status = 200) =>
  json({ jsonrpc: '2.0', id, error: { code, message } }, status);
export async function protocol(ctx) {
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
        output = await execute(tool.name.slice(5), params.arguments || {});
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
