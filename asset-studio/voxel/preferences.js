export const MODE = 'grug.studio.mode.v1',
  SETTINGS = 'grug.roblox.grid.v1',
  PLATE = 'grug.roblox.plate.v1',
  GUIDE = 'grug.roblox.guide.v1';
export function preference(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
export function remember(key, value) {
  try {
    if (localStorage.getItem(key) !== value) localStorage.setItem(key, value);
    return localStorage.getItem(key) === value;
  } catch {
    return false;
  }
}
export function resume(url) {
  // Explicit links are authoritative. Restore only public grid fields on a
  // plain revisit. No saved route, search text, cart or credentials in URLs.
  if (url.searchParams.has('mode') || preference(MODE) !== 'roblox') return false;
  url.searchParams.set('mode', 'roblox');
  const saved = new URLSearchParams(preference(SETTINGS) || '');
  for (const key of ['density', 'scale', 'colors', 'compare', 'r6', 'shell', 'collision']) {
    const v = saved.get(key);
    if (!url.searchParams.has(key) && v && /^\d{1,3}(\.\d{1,2})?$/.test(v)) url.searchParams.set(key, v);
  }
  return true;
}
