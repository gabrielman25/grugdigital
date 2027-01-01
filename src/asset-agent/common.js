// Shared boundary for the remote connector and the documented REST endpoints.
export const BASE = '/api/asset-studio/v1';
export const SITE = 'https://grugdigital.com';
export const SETUP = SITE + '/agents/asset-studio/';
export const CREDIT = '3D models by Grug Digital (grugdigital.com)';
export const encoder = new TextEncoder();
export const hex = (data) =>
  Array.from(new Uint8Array(data), (b) => b.toString(16).padStart(2, '0')).join('');
export const sha = async (value) =>
  hex(await crypto.subtle.digest('SHA-256', typeof value === 'string' ? encoder.encode(value) : value));
export const now = () => Math.floor(Date.now() / 1000);
export const iso = (value) => new Date(value * 1000).toISOString();
export const id = () => hex(crypto.getRandomValues(new Uint8Array(32)));
export const object = (x) => x !== null && typeof x === 'object' && !Array.isArray(x);
export const own = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);

export class Problem extends Error {
  constructor(status, code, message, wait) {
    super(message);
    this.status = status;
    this.code = code;
    this.wait = wait;
  }
}
export function stop(status, code, message, wait) {
  throw new Problem(status, code, message, wait);
}
export function invalid(note = 'Check the request fields and try again.') {
  stop(400, 'invalid_request', note);
}
export function fields(value, keys) {
  if (!object(value) || Object.keys(value).some((k) => !keys.includes(k))) invalid();
}
export function problem(e) {
  // Never return upstream messages, stacks, header contents or a rejected value.
  if (!(e instanceof Problem))
    return {
      status: 503,
      code: 'temporarily_unavailable',
      message: 'The service could not complete this request. Try again later.',
    };
  const { status, code, message, wait } = e;
  return {
    status,
    code,
    message,
    ...(wait ? { retryAfter: wait } : {}),
    ...([401, 403, 503].includes(status) && code !== 'studio_download' ? { setup: SETUP + '#license' } : {}),
  };
}
export const privateHeaders = {
  'Cache-Control': 'private, no-store, max-age=0',
  'CDN-Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'Cross-Origin-Resource-Policy': 'same-origin',
  'X-Robots-Tag': 'noindex, nofollow',
  'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'; sandbox",
};
export function json(value, status = 200, extra = {}) {
  return new Response(JSON.stringify(value), {
    status,
    headers: { ...privateHeaders, 'Content-Type': 'application/json; charset=utf-8', ...extra },
  });
}
export function fail(e) {
  const err = problem(e);
  return json({ error: err }, err.status, {
    ...(err.status === 401 ? { 'WWW-Authenticate': 'Bearer realm="Grug Asset Studio"' } : {}),
    ...(err.retryAfter ? { 'Retry-After': String(err.retryAfter) } : {}),
  });
}
export async function bounded(response, max) {
  if (+response.headers.get('Content-Length') > max)
    stop(413, 'too_large', 'The request or file exceeds the size limit.');
  const reader = response.body?.getReader();
  if (!reader) invalid();
  const chunks = [];
  let bytes = 0;
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    if ((bytes += value.byteLength) > max) {
      await reader.cancel().catch(() => {});
      stop(413, 'too_large', 'The request or file exceeds the size limit.');
    }
    chunks.push(value);
  }
  const data = new Uint8Array(bytes);
  let pos = 0;
  for (const b of chunks) {
    data.set(b, pos);
    pos += b.length;
  }
  return data;
}
export async function body(request, cap = 16384) {
  if (request.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json')
    stop(415, 'json_required', 'Send application/json.');
  const bytes = await bounded(request, cap);
  try {
    return JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes));
  } catch {
    stop(400, 'json_invalid', 'Send one valid JSON object.');
  }
}
export const trusted = async (ctx, path, max) => {
  // Only server-selected paths, on the Pages ASSETS binding. Never forward client headers.
  const r = await ctx.env.ASSETS.fetch(new Request(new URL(path, ctx.request.url), { redirect: 'manual' }));
  if (r.status !== 200) stop(503, 'source_unavailable', 'The current Asset Studio files are unavailable.');
  return bounded(r, max);
};
export function bytes64(s) {
  const b = atob(s),
    data = new Uint8Array(b.length);
  for (let i = 0; i < b.length; i++) data[i] = b.charCodeAt(i);
  return data;
}
