/* The Grug Code: 4 digits that change every two hours. The Roblox game has the same formula, and both must match src/grug-code/test.mjs.
   HMAC-SHA256(key, "grug:" + window), window = floor(unix seconds / 7200); the first 8 hex characters as a number, modulo 10000, 4 digits.
   This file runs on the server only (functions/api/grug-code.js). The real key is never in this repo: it is public. */
export const WINDOW = 7200, TEST_KEY = 'grug-test-key';
export const windowOf = ms => Math.floor(ms / 1000 / WINDOW);

export async function hmac(key, text) {
  const e = new TextEncoder(), k = await crypto.subtle.importKey('raw', e.encode(key), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return [...new Uint8Array(await crypto.subtle.sign('HMAC', k, e.encode(text)))].map(b => b.toString(16).padStart(2, '0')).join('');
}
export const codeFor = async (key, win) => String(parseInt((await hmac(key, 'grug:' + win)).slice(0, 8), 16) % 10000).padStart(4, '0');

/* This window's code and the last one's: one bought at 1:59 still works at 2:00, for two hours more at most */
export async function check(key, code, ms) {
  if (!/^\d{4}$/.test(code)) return false;
  const w = windowOf(ms), [now, last] = await Promise.all([codeFor(key, w), codeFor(key, w - 1)]);
  return code === now || code === last;
}

/* Which slice the wheel stops on: fair, by size */
export function slice(wheel, random = () => crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32) {
  let n = random() * wheel.reduce((a, s) => a + s.size, 0);
  for (let i = 0; i < wheel.length; i++) if ((n -= wheel[i].size) < 0) return i;
  return 0;
}
