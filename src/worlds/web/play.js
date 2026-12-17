// Walk around in it: a 5 stud tall body with Roblox's default jump and gravity, half as fast again on foot (WalkSpeed 24), and a camera that stays out of walls.
import * as THREE from 'three';
const SPEED = 24, JUMP = 53.15, G = 196.2, W = 1, TALL = 5, STEP = 1.7, C = 15, key = (a, b) => a * 65536 + b, U = 3 / 16;
export function player(dom, cam, scene) {
  const you = new THREE.Group(), m = new THREE.MeshStandardMaterial({ color: 0xf4f6f8, roughness: .7 }), part = (w, h, d, x, y) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d).translate(0, y === 4.6 ? 0 : -1, 0), m); o.position.set(x, y === 4.6 ? y : y + 1, 0); o.castShadow = o.receiveShadow = true; you.add(o); return o; };
  part(1.96, 2, .95, 0, 3); part(1.15, 1.15, 1.15, 0, 4.6); const arms = [part(.94, 2, .92, -1.47, 3), part(.94, 2, .92, 1.47, 3)], legs = [part(.94, 2, .92, -.49, 1), part(.94, 2, .92, .49, 1)];
  let grid = new Map(), rides = [], harm = [], flags = [], home = null, v = 0, ground = true, on = null, yaw = 0, pitch = .34, dist = 14, out = 14, gone = 0, swing = 0, keys = new Set(), stick = null, hold = false; const p = you.position, T = new THREE.Vector3(), L = new THREE.Vector3(), M = new THREE.Matrix4(), P = { on: false, you };
  const turn = (r, x, z) => { for (let i = 0; i < r; i++) [x, z] = [z, -x]; return [x, z]; };
  // everything that stands still, sorted into squares of 15 studs. Boxes: x0 y0 z0 x1 y1 z1, and whether it hurts
  P.load = (plan, solid, name, live) => { grid = new Map(); const add = (a, o, bad) => { for (let i = 0; i < a.length; i += 6) { const [ax, az] = turn(o.r || 0, a[i] * U, a[i + 2] * U), [bx, bz] = turn(o.r || 0, a[i + 3] * U, a[i + 5] * U), X = o.x * 15, Y = o.y || 0, Z = o.z * 15, b = [Math.min(ax, bx) + X, a[i + 1] * U + Y, Math.min(az, bz) + Z, Math.max(ax, bx) + X, a[i + 4] * U + Y, Math.max(az, bz) + Z, bad]; for (let x = Math.floor(b[0] / C); x <= Math.floor((b[3] - .001) / C); x++) for (let z = Math.floor(b[2] / C); z <= Math.floor((b[5] - .001) / C); z++) { const k = key(x, z); (grid.get(k) || grid.set(k, []).get(k)).push(b); } } };
    for (const o of [...plan.out, ...plan.border]) { const s = solid[name(o)]; if (!s) continue; add(s[0], o, false); if (s[1]) add(s[1], o, true); }
    flags = plan.out.filter(o => /Props_(Start_Pad|Checkpoint)/.test(o.n)).map(o => [o.x * 15, o.z * 15]); rides = []; harm = []; for (const l of live) { const s = solid[l.name]; if (/_Platform$/.test(l.name)) rides.push({ o: l.o, was: null }); else harm.push({ o: l.o, b: s[0].map(v => v * U) }); } };
  const each = (x, z, r, f) => { for (let a = Math.floor((x - r) / C); a <= Math.floor((x + r) / C); a++) for (let b = Math.floor((z - r) / C); b <= Math.floor((z + r) / C); b++) { const l = grid.get(key(a, b)); if (l) for (const q of l) if (f(q)) return q; } return null; };
  const over = (q, x, y, z, w = W, h = TALL) => q[0] < x + w && q[3] > x - w && q[2] < z + w && q[5] > z - w && q[1] < y + h && q[4] > y;
  const free = (x, y, z) => !each(x, z, W, q => !q[6] && over(q, x, y + .02, z));
  P.start = (x, y, z, d) => { p.set(x, y, z); home = [x, y, z, yaw = -d * Math.PI / 2]; you.rotation.y = yaw + Math.PI; v = 0; on = null; gone = 0; dist = out = cam.aspect < 1 ? 17 : 14; pitch = .34; you.visible = true; scene.add(you); P.on = true; P.lit = null; P.look(0); };
  P.stop = () => { P.on = false; scene.remove(you); keys.clear(); stick = null; hold = false; };
  const die = () => { if (!gone) { gone = .45; you.visible = false; } };
  const side = (i, n) => { const a = p.toArray(); a[i] += n; const b = each(a[0], a[2], W, q => !q[6] && over(q, a[0], a[1] + .02, a[2])); if (!b) { p.setComponent(i, a[i]); return; }   // walk into it: step up if it is low, stop if it is not
    let top = a[1]; each(a[0], a[2], W, q => { if (!q[6] && over(q, a[0], a[1] + .02, a[2])) top = Math.max(top, q[4]); return false; }); if (ground && top - p.y <= STEP && free(a[0], top, a[2])) { p.setComponent(i, a[i]); p.y = top; } else p.setComponent(i, n > 0 ? Math.max(p.getComponent(i), b[i] - W - .001) : Math.min(p.getComponent(i), b[i + 3] + W + .001)); };
  const tick = dt => {
    let x = 0, z = 0; if (stick) { x = stick.x; z = stick.y; } if (keys.has('KeyW') || keys.has('ArrowUp')) z -= 1; if (keys.has('KeyS') || keys.has('ArrowDown')) z += 1; if (keys.has('KeyA') || keys.has('ArrowLeft')) x -= 1; if (keys.has('KeyD') || keys.has('ArrowRight')) x += 1;
    const n = Math.hypot(x, z), go = n > .12; if (go) { const s = Math.min(1, n) / n * SPEED * dt, c = Math.cos(yaw), q = Math.sin(yaw), dx = (x * c + z * q) * s, dz = (z * c - x * q) * s; side(0, dx); side(2, dz); const want = Math.atan2(dx, dz); let t = want - you.rotation.y; t = Math.atan2(Math.sin(t), Math.cos(t)); you.rotation.y += t * Math.min(1, dt * 14); }
    if ((keys.has('Space') || hold) && ground) { v = JUMP; ground = false; on = null; }
    v = Math.max(-160, v - G * dt); let y = p.y + v * dt; ground = false; let land = -1e9, ride = null;
    if (v <= 0) { each(p.x, p.z, W, q => { if (!q[6] && q[0] < p.x + W && q[3] > p.x - W && q[2] < p.z + W && q[5] > p.z - W && q[4] <= p.y + .05 && q[4] >= y) land = Math.max(land, q[4]); return false; });
      for (const r of rides) if (r.was && Math.abs(r.x - p.x) < 4.5 + W && Math.abs(r.z - p.z) < 4.5 + W && r.top <= p.y + .7 && r.top >= y - .05 && r.top > land) { land = r.top; ride = r; }
      if (land > -1e9) { y = land; v = 0; ground = true; } on = ride; }
    else { const b = each(p.x, p.z, W, q => !q[6] && over(q, p.x, y, p.z)); if (b) { y = p.y; v = 0; } }
    p.y = y; swing = go && ground ? swing + dt * 11 : swing * .8;
    const a = ground ? Math.sin(swing) * (go ? .85 : 0) : 0; arms[0].rotation.x = ground ? a : Math.PI * .92; arms[1].rotation.x = ground ? -a : Math.PI * .92; legs[0].rotation.x = -a; legs[1].rotation.x = a;
    if (p.y < -25 || each(p.x, p.z, W, q => q[6] && over(q, p.x, p.y, p.z, .7, 4))) die(); };
  P.step = dt => { if (!P.on) return;
    for (const r of rides) { r.o.updateWorldMatrix(true, false); T.setFromMatrixPosition(r.o.matrixWorld); if (r.was && on === r && !gone) { const dx = T.x - r.was.x, dz = T.z - r.was.z, dy = T.y - r.was.y; if (Math.abs(dx) + Math.abs(dz) + Math.abs(dy) < 4) { p.x += dx; p.z += dz; p.y += dy; } } r.was = (r.was || new THREE.Vector3()).copy(T); r.x = T.x; r.z = T.z; r.top = T.y + 1.5; }
    if (gone) { gone -= dt; if (gone <= 0) { gone = 0; p.set(home[0], home[1], home[2]); v = 0; on = null; you.visible = true; } }
    else { for (let t = dt; t > 1e-5 && !gone; t -= 1 / 120) tick(Math.min(t, 1 / 120)); for (const f of flags) if (Math.abs(f[0] - p.x) < 10 && Math.abs(f[1] - p.z) < 10 && ground) home = [f[0] + (f[0] - p.x > 6 ? -3 : 0), p.y, f[1], yaw];
      for (const h of harm) { T.setFromMatrixPosition(h.o.matrixWorld); if (Math.abs(T.x - p.x) > 22 || Math.abs(T.z - p.z) > 22) continue; h.o.updateWorldMatrix(true, false); M.copy(h.o.matrixWorld).invert(); for (const e of [.6, 2.5, 4.4]) { L.set(p.x, p.y + e, p.z).applyMatrix4(M); for (let i = 0; i < h.b.length; i += 6) if (L.x > h.b[i] - .7 && L.x < h.b[i + 3] + .7 && L.y > h.b[i + 1] - .5 && L.y < h.b[i + 4] + .5 && L.z > h.b[i + 2] - .7 && L.z < h.b[i + 5] + .7) { die(); break; } if (gone) break; } } }
    P.look(dt); };
  // the camera sits behind and above, and comes closer when something is in the way
  P.look = dt => { const hx = p.x, hy = p.y + 4.8, hz = p.z, cp = Math.cos(pitch), dx = Math.sin(yaw) * cp, dy = Math.sin(pitch), dz = Math.cos(yaw) * cp; let d = dist; for (let t = 1; t < dist + .5; t += .5) { const x = hx + dx * t, y = hy + dy * t, z = hz + dz * t; if (each(x, z, .45, q => over(q, x, y - .45, z, .45, .9))) { d = Math.max(.8, t - .6); break; } }
    out = d < out || !dt ? d : Math.min(d, out + dt * 30); cam.position.set(hx + dx * out, hy + dy * out, hz + dz * out); cam.lookAt(hx, hy, hz); m.visible = out > 2.2; };
  // hands: keys and the mouse, or a thumb on each side of a phone
  const fingers = new Map(), knob = document.querySelector('#stick'), jump = document.querySelector('#jump');
  addEventListener('keydown', e => { if (P.on && /^(Key[WASD]|Arrow|Space)/.test(e.code)) { keys.add(e.code); e.preventDefault(); } }); addEventListener('keyup', e => keys.delete(e.code)); addEventListener('blur', () => keys.clear());
  dom.addEventListener('pointerdown', e => { if (!P.on) return; dom.setPointerCapture(e.pointerId); const left = e.pointerType !== 'mouse' && e.clientX < innerWidth * .45 && ![...fingers.values()].some(f => f.move); fingers.set(e.pointerId, { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, move: left }); if (left) { knob.hidden = false; knob.style.left = e.clientX + 'px'; knob.style.top = e.clientY + 'px'; knob.firstElementChild.style.transform = ''; stick = { x: 0, y: 0 }; } });
  dom.addEventListener('pointermove', e => { const f = fingers.get(e.pointerId); if (!P.on || !f) return; const dx = e.clientX - f.x, dy = e.clientY - f.y; if (f.move) { let x = (e.clientX - f.x0) / 46, y = (e.clientY - f.y0) / 46; const n = Math.max(1, Math.hypot(x, y)); stick = { x: x /= n, y: y /= n }; knob.firstElementChild.style.transform = `translate(${x * 34}px,${y * 34}px)`; }
    else { const o = [...fingers.values()].filter(q => !q.move); if (o.length > 1) { const q = o.find(w => w !== f), a = Math.hypot(f.x - q.x, f.y - q.y), b = Math.hypot(e.clientX - q.x, e.clientY - q.y); dist = Math.min(60, Math.max(5, dist * a / Math.max(20, b))); } else { yaw -= dx * .0062; pitch = Math.min(1.35, Math.max(-.35, pitch + dy * .005)); } } f.x = e.clientX; f.y = e.clientY; });
  const up = e => { const f = fingers.get(e.pointerId); fingers.delete(e.pointerId); if (f && f.move) { stick = null; knob.hidden = true; } }; dom.addEventListener('pointerup', up); dom.addEventListener('pointercancel', up); dom.addEventListener('wheel', e => { if (P.on) dist = Math.min(60, Math.max(5, dist * (1 + Math.sign(e.deltaY) * .1))); }, { passive: true });
  jump.addEventListener('pointerdown', e => { hold = true; jump.setPointerCapture(e.pointerId); e.preventDefault(); }); for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) jump.addEventListener(n, () => { hold = false; });
  Object.assign(P, { keys, turn: (y, q = pitch) => { yaw = y; pitch = q; P.look(0); }, state: () => ({ at: p.toArray(), ground, on: !!on, gone, out }), free });
  return P;
}
