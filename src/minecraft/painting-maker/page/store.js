// The visitor's own pictures, and the ready-made ones they had made. They stay in this browser (IndexedDB) and are never sent anywhere: no part of this maker has an address to send them to.
/* one picture: { id, kind: 'own' | 'land' | 'place' | 'face' | 'thing', name, w, h, type, bytes, at }. The page and the pack's worker both read them */
const DB = 'grug.paintings.v1', ID = /^[a-z0-9]{6,20}$/; let base = null; const kept = new Map();   // kept: for this visit, where a browser keeps nothing
const open = () => base ||= new Promise((ok, no) => { const q = indexedDB.open(DB, 1); q.onupgradeneeded = () => q.result.createObjectStore('pics', { keyPath: 'id' }); q.onsuccess = () => ok(q.result); q.onerror = () => no(q.error); q.onblocked = () => no(new Error('blocked')); });
const act = async (mode, f) => { const d = await open(); return new Promise((ok, no) => { const t = d.transaction('pics', mode), q = f(t.objectStore('pics')); t.oncomplete = () => ok(q?.result); t.onerror = t.onabort = () => no(t.error || new Error('store')); }); };
const good = p => p && ID.test(p.id) && p.bytes instanceof ArrayBuffer && p.w > 0 && p.h > 0 && p.w <= 1600 && p.h <= 1600 && /^image\/(webp|png|jpeg)$/.test(p.type) ? p : null;
export const newId = () => Array.from(crypto.getRandomValues(new Uint8Array(10)), v => (v % 36).toString(36)).join('');
/* true: it is kept for the next visit too */
export async function keep(p) { try { await act('readwrite', s => s.put(p)); return true; } catch { kept.set(p.id, p); return false; } }
export async function get(id) { if (!ID.test(id)) return null; try { return good(await act('readonly', s => s.get(id))) || kept.get(id) || null; } catch { return kept.get(id) || null; } }
export async function list() { let L = []; try { L = (await act('readonly', s => s.getAll())).filter(good); } catch { } return [...L, ...[...kept.values()].filter(p => !L.some(q => q.id === p.id))].sort((a, b) => b.at - a.at); }
export async function drop(id) { kept.delete(id); try { await act('readwrite', s => s.delete(id)); } catch { } }
