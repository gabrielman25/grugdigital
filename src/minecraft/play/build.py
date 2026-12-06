#!/usr/bin/env python3
"""Build the "Test this skin in game" page (agents/minecraft/simple/play/index.html) from the owner's Blockbase game
template (GAME_TEMPLATE.html, the single-file "Blockbase Creative" engine).

    python3 src/minecraft/play/build.py /path/to/GAME_TEMPLATE.html

What it changes (every patch is an exact text replacement and the build stops if one no longer matches):
  - no title screen, no world setup, no options or controls screens: it boots straight into a new infinite world with a
    random seed, and nothing is saved
  - the pause menu has two buttons: Resume game, Back to skin editor (closes this tab, or goes back to the editor)
  - no debug / creative mode (Ctrl+C, the controller's LS click and the touch DEBUG / Blocks buttons are gone)
  - the cursor is twice the usual size (the system one and the in-game arrow the menus use)
  - the player wears the skin the editor saved in localStorage ('grug.mcskin.test.v1': { png, res }); it updates live if
    the editor saves a new one while the game is open; the editor also posts it to this tab
    (postMessage), since a page in a frame (itch.io) can have its storage kept apart from the tab's
  - first person: the right arm (from the skin) sits at the bottom right and swings on a click
  - F5 (or the camera chip, the touch Camera button, the controller's View button) cycles first person → behind → in
    front; both third-person cameras are fixed to the head, and the player is drawn as a Minecraft player model with
    the skin, head pitch and walking arms and legs
"""
import os, sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
OUT = os.path.join(ROOT, 'agents', 'minecraft', 'simple', 'play', 'index.html')


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    s = open(sys.argv[1], encoding='utf-8').read()

    def rep(old, new, count=1):
        nonlocal s
        n = s.count(old)
        if n != count:
            sys.exit(f'patch failed ({n} matches, wanted {count}): {old[:90]!r}')
        s = s.replace(old, new)

    # ---- the in-game arrow (menus while the mouse is locked) at twice the size: its tip is at (4, 4) now ----
    rep('vcEl.style.transform = `translate(${VC.x - 2}px,${VC.y - 2}px)`;', 'vcEl.style.transform = `translate(${VC.x - 4}px,${VC.y - 4}px)`;')

    # ---- page title, engine title ----
    rep('<title>Blockbase Creative</title>', '<title>Skin test · Grug Digital</title>')
    rep("  title: 'Blockbase Creative',", "  title: 'Skin test',")

    # ---- the camera chip and the touch Camera button ----
    rep('#dbgBadge{position:fixed;', '''#camChip{position:fixed;top:calc(env(safe-area-inset-top) + 12px);right:calc(env(safe-area-inset-right) + 12px);z-index:6;display:none;align-items:center;gap:8px;padding:6px 12px 6px 6px;border:0;border-radius:999px;background:rgba(0,0,0,.55);color:#fff;font:inherit;font-size:max(13px,calc(var(--u)*7));cursor:pointer;text-shadow:none}
#camChip b{display:inline-block;padding:3px 7px;border-radius:6px;background:#9BE338;color:#1F1A17;font-weight:normal}
#camChip.on{display:flex}
body.touch #camChip{right:auto;left:50%;transform:translateX(-50%)}
body.touch #camChip b{display:none}
#tDbg,#tInv{display:none!important}
html,body,button,.btn{cursor:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='44' height='44' viewBox='0 0 22 22'%3E%3Cpath d='M2 2 L2 18 L6.5 13.8 L9.6 20.5 L12.6 19.1 L9.6 12.6 L15.6 12.6 Z' fill='%23fff' stroke='%23000' stroke-width='1.6' stroke-linejoin='round'/%3E%3C/svg%3E") 4 4, auto!important}
#vcursor,#vcursor svg{width:44px!important;height:44px!important}
#dbgBadge{position:fixed;''')
    rep('<button class="tb" id="tPause" aria-label="Menu">❚❚</button></div>',
        '<button class="tb" id="tPause" aria-label="Menu">❚❚</button></div>\n<button id="camChip" type="button"><b>F5</b><span id="camName">Third person</span></button>')

    # ---- no saving: a fresh world every time ----
    rep('async function saveWorld() {\n  if (!W || saving) return true;', 'async function saveWorld() {\n  return true;\n  if (!W || saving) return true;')

    # ---- boot straight into a random infinite world ----
    rep('  updateScale(); updateModeUI(); showTitle();\n',
        "  updateScale(); updateModeUI(); loadSkin(); startNewWorld(-1, 'Skin test', '', { type: 'infinite' });\n")

    # ---- no debug mode ----
    rep("if (e.code === 'KeyC' && e.ctrlKey && !e.metaKey && !e.altKey) {", "if (false && e.code === 'KeyC' && e.ctrlKey && !e.metaKey && !e.altKey) {")
    rep('  if (down(PB_LS)) setDebug(!P.debug);\n', '')
    rep("  hold('tDbg', () => { if (mode === 'game' && !menuName && !memoOpen) setDebug(!P.debug); });",
        "  $('camChip').addEventListener('touchstart', e => { e.preventDefault(); e.stopPropagation(); cycleView(); }, { passive: false });")
    rep("if ((e.code === 'KeyM' || e.code === 'KeyI') && !cutsceneOn()) { openGameMenu(); e.preventDefault(); }", '')
    # Esc outside the game (the loading screen) does nothing
    rep("if (menuName === 'worlds' || menuName === 'import' || menuName === 'options' || menuName === 'controls') showTitle();", '')

    # ---- the pause menu: Resume game, Back to skin editor ----
    old_pause_start = "function showPause() {\n  if (mode !== 'game') return;\n  const dbg = P.debug;"
    i = s.find(old_pause_start); j = s.find('function resume()', i)
    if i < 0 or j < 0:
        sys.exit('patch failed: showPause')
    s = s[:i] + '''function showPause() {
  if (mode !== 'game') return;
  showMenu('pause', `<h2>Paused</h2>${btn('Resume game', 'pBack')}${btn('Back to skin editor', 'pEditor')}`, 'dim');
  $('pBack').onclick = resume;
  $('pEditor').onclick = backToEditor;
}
function backToEditor() {
  try { if (window.opener && !window.opener.closed) window.opener.focus(); } catch (e) { }
  window.close();
  setTimeout(() => { location.href = '../index.html'; }, 150);   // a tab the editor didn't open can't close itself
}
''' + s[j:]

    # ---- camera: F5 / View / chip cycle first person → behind → in front ----
    rep("  if (e.code === 'F5') { P.view = ((P.view || 0) + 1) % 3; e.preventDefault(); }", "  if (e.code === 'F5') { cycleView(); e.preventDefault(); }")
    rep('  if (down(PB_VIEW)) { P.view = ((P.view || 0) + 1) % 3; }', '  if (down(PB_VIEW)) cycleView();')
    rep("  $('clickplay').onclick = () => {", "  $('camChip').onclick = e => { e.stopPropagation(); cycleView(); };\n  $('clickplay').onclick = () => {")

    # ---- the HUD: no engine title in the corner; the chip follows the game state ----
    rep("  if ((!isTouch || infoOn) && !sidebarOpen()) txt(`${GAME.title} ${GAME.version}` + (P.debug ? '  [debug]' : ''), 2 * s, 2 * s + safeT, '#e0e0e0');",
        "  if (infoOn && !sidebarOpen()) txt(`${GAME.title} ${GAME.version}`, 2 * s, 2 * s + safeT, '#e0e0e0');")
    rep("  $('xhair').style.display = showHUD && !uiOpen() ? 'block' : 'none';",
        "  $('xhair').style.display = showHUD && !uiOpen() && !P.view ? 'block' : 'none';\n  $('camChip').classList.toggle('on', mode === 'game' && showHUD && !uiOpen());")

    # ---- a click swings the arm (there's nothing to break in play mode) ----
    rep('  if (input.lmb && !uiOpen() && canEdit()) breakTick();\n',
        '  if (input.lmb && !uiOpen() && canEdit()) breakTick();\n  else if (input.lmbPressed && !uiOpen()) swingArm();\n')

    # ---- the old plain-box third-person body is replaced by the skinned model ----
    rep('function emitMobs(mb, partial, ex, ey, ez) { // third person (F5): a plain blocky player\n  if (!camState.third) return;',
        'function emitMobs(mb, partial, ex, ey, ez) { // the player is drawn with the skin by drawSkinModel\n  return;')
    rep("  if (MBE.n) { uploadDyn(dynMesh, MBE); gl.uniform3f(mp.u.uOff, 0, 0, 0); gl.bindVertexArray(dynMesh.vao); gl.drawElements(gl.TRIANGLES, (MBE.n >> 2) * 6, gl.UNSIGNED_INT, 0); }\n",
        "  if (MBE.n) { uploadDyn(dynMesh, MBE); gl.uniform3f(mp.u.uOff, 0, 0, 0); gl.bindVertexArray(dynMesh.vao); gl.drawElements(gl.TRIANGLES, (MBE.n >> 2) * 6, gl.UNSIGNED_INT, 0); }\n"
        "  if (camState.third) drawSkinModel(partial, ex, ey, ez, pv);\n")
    # the first-person arm, when the hand is empty
    rep('  if (showHUD && !cam && P.debug && P.inv[P.sel]) drawHand(partial, ex, ey, ez, bobAmt, wd);\n',
        '  if (showHUD && !cam && P.debug && P.inv[P.sel]) drawHand(partial, ex, ey, ez, bobAmt, wd);\n'
        '  else if (showHUD && !cam && !P.inv[P.sel]) drawArm(partial, ex, ey, ez, bobAmt, wd);\n')
    rep('  dynMesh = makeMesh(); handMesh = makeMesh(); borderMesh = makeMesh();\n',
        '  dynMesh = makeMesh(); handMesh = makeMesh(); borderMesh = makeMesh(); skinMesh = makeMesh(); armMesh = makeMesh();\n'
        '  skinTex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, skinTex);\n'
        '  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([234, 184, 146, 255]));\n'
        '  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);\n'
        '  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);\n')

    # ---- the skin, the player model and the arm ----
    rep('/* ---------------- particles ---------------- */', SKIN_JS + '/* ---------------- particles ---------------- */')

    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    open(OUT, 'w', encoding='utf-8').write(s)
    print(f'wrote {os.path.relpath(OUT, ROOT)} ({len(s) // 1024} KB)')


SKIN_JS = r'''/* =====================================================================
   SKIN TEST (Grug Digital): the skin from the editor, a Minecraft player model in third person, the arm in first
   ===================================================================== */
const SKIN_KEY = 'grug.mcskin.test.v1';
let skinTex = null, skinMesh = null, armMesh = null;
const MBS = new MB(1024), MBA = new MB(64);
function setSkin(url) {
  const img = new Image();
  img.onload = () => { if (!gl) return; gl.bindTexture(gl.TEXTURE_2D, skinTex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); gl.bindTexture(gl.TEXTURE_2D, atlasTex); };
  img.src = url;
}
function loadSkin() {
  try { const o = JSON.parse(lsGet(SKIN_KEY) || 'null'); if (o && o.png) setSkin(o.png); } catch (e) { }
  // the editor also sends it straight here (its storage can be kept apart from this tab's when it runs in a frame, as on itch.io)
  try { if (window.opener) window.opener.postMessage({ type: 'grug-skin-hello' }, '*'); } catch (e) { }
}
addEventListener('message', e => { const d = e.data; if (d && d.type === 'grug-skin' && typeof d.png === 'string' && d.png.startsWith('data:image/png')) setSkin(d.png); });
addEventListener('storage', e => { if (e.key === SKIN_KEY) loadSkin(); });
const VIEW_NEXT = ['Third person', 'Front view', 'First person'];
function cycleView() { P.view = ((P.view || 0) + 1) % 3; $('camName').textContent = VIEW_NEXT[P.view]; hudDirty = true; }
// the Minecraft skin layout (64 x 64 units; HD skins are the same layout at twice the pixels) and the model, in skin
// pixels, feet on the ground, facing +z; the character's right is -x
const SK_BOX = (u, v, w, h, d) => ({ U: [u + d, v, w, d], D: [u + d + w, v, w, d], R: [u, v + d, d, h], F: [u + d, v + d, w, h], L: [u + d + w, v + d, d, h], B: [u + 2 * d + w, v + d, w, h] });
const SK_UV = { head: SK_BOX(0, 0, 8, 8, 8), body: SK_BOX(16, 16, 8, 12, 4), rarm: SK_BOX(40, 16, 4, 12, 4), larm: SK_BOX(32, 48, 4, 12, 4), rleg: SK_BOX(0, 16, 4, 12, 4), lleg: SK_BOX(16, 48, 4, 12, 4) };
const SK_GEO = { head: [[-4, 24, -4], [4, 32, 4]], body: [[-4, 12, -2], [4, 24, 2]], rarm: [[-8, 12, -2], [-4, 24, 2]], larm: [[4, 12, -2], [8, 24, 2]], rleg: [[-4, 0, -2], [0, 12, 2]], lleg: [[0, 0, -2], [4, 12, 2]] };
const SK_PIV = { head: [0, 24, 0], rarm: [-6, 22, 0], larm: [6, 22, 0], rleg: [-2, 12, 0], lleg: [2, 12, 0] };
const SK_N = { F: [0, 0, 1], B: [0, 0, -1], R: [-1, 0, 0], L: [1, 0, 0], U: [0, 1, 0], D: [0, -1, 0] };
function skPoint(g, f, fx, fy) {   // a point on a face, in the face's texture order (as Minecraft unfolds it)
  const [x0, y0, z0] = g[0], [x1, y1, z1] = g[1], w = x1 - x0, h = y1 - y0, d = z1 - z0;
  switch (f) {
    case 'F': return [x0 + fx * w, y1 - fy * h, z1];
    case 'B': return [x1 - fx * w, y1 - fy * h, z0];
    case 'R': return [x0, y1 - fy * h, z0 + fx * d];
    case 'L': return [x1, y1 - fy * h, z1 - fx * d];
    case 'U': return [x0 + fx * w, y1, z0 + fy * d];
    default: return [x0 + fx * w, y0, z0 + fy * d];
  }
}
const rotX = (p, a, c) => { const C = Math.cos(a), S = Math.sin(a), y = p[1] - c[1], z = p[2] - c[2]; return [p[0], c[1] + y * C - z * S, c[2] + y * S + z * C]; };
// emit one box part; xf maps a model point (and a normal, w = 0) to world/view space
function skPart(mb, part, rot, xf, sl, bl) {
  const g = SK_GEO[part], piv = SK_PIV[part];
  for (const f of ['F', 'B', 'R', 'L', 'U', 'D']) {
    const [u0, v0, w, h] = SK_UV[part][f], e = 0.01;
    let n = SK_N[f]; if (piv && rot) n = rotX(n, rot, [0, 0, 0]);
    const nw = xf(n, 0), sh = clamp(0.8 + 0.2 * nw[1] - 0.15 * Math.abs(nw[0]), 0.5, 1) * 255 | 0;
    for (const [fx, fy] of [[0, 0], [1, 0], [1, 1], [0, 1]]) {
      let p = skPoint(g, f, fx, fy); if (piv && rot) p = rotX(p, rot, piv);
      const q = xf(p, 1);
      mb.v(q[0], q[1], q[2], (u0 + e + fx * (w - 2 * e)) / 64, (v0 + e + fy * (h - 2 * e)) / 64, sh, sh, sh, 255, sl, bl);
    }
  }
}
function drawSkinModel(partial, ex, ey, ez, pv) {
  MBS.n = 0;
  const px = lerp(P.px, P.x, partial) - ex, py = lerp(P.py, P.y, partial) - ey, pz = lerp(P.pz, P.z, partial) - ez;
  const s = 1.8 / 32, Rx = Math.cos(P.yaw), Rz = -Math.sin(P.yaw), Fx = -Math.sin(P.yaw), Fz = -Math.cos(P.yaw);
  // model x is the character's left (-right), z is forward
  const xf = (p, w) => [(-p[0] * Rx + p[2] * Fx) * (w ? s : 1) + (w ? px : 0), p[1] * (w ? s : 1) + (w ? py : 0), (-p[0] * Rz + p[2] * Fz) * (w ? s : 1) + (w ? pz : 0)];
  const L = entLight(P.x, P.y + 1.2, P.z);
  const wd = lerp(P.pwalk, P.walk, partial) * PI, amt = clamp(lerp(P.pbob, P.bob, partial) * 9, 0, 1), sw = Math.sin(wd) * 0.9 * amt;
  const swing = P.swing > 0 ? Math.sin((P.swingMax - P.swing + partial) / P.swingMax * PI) : 0;
  const rot = { head: -P.pitch, rarm: sw - swing * 1.2, larm: -sw, rleg: -sw, lleg: sw, body: 0 };
  for (const part of ['head', 'body', 'rarm', 'larm', 'rleg', 'lleg']) skPart(MBS, part, rot[part], xf, L[0], L[1]);
  const mp = progMain; gl.useProgram(mp.p); gl.uniformMatrix4fv(mp.u.uPV, false, pv); gl.uniform3f(mp.u.uOff, 0, 0, 0); gl.uniform1f(mp.u.uCut, 0.5);
  gl.bindTexture(gl.TEXTURE_2D, skinTex); uploadDyn(skinMesh, MBS); gl.bindVertexArray(skinMesh.vao); gl.drawElements(gl.TRIANGLES, (MBS.n >> 2) * 6, gl.UNSIGNED_INT, 0);
  gl.bindTexture(gl.TEXTURE_2D, atlasTex);
}
function drawArm(partial, ex, ey, ez, bobAmt, wd) {
  gl.clear(gl.DEPTH_BUFFER_BIT);
  MBA.n = 0;
  const L = entLight(ex, ey, ez);
  const sw = P.swing > 0 ? (P.swingMax - P.swing + partial) / P.swingMax : 0, sq = Math.sqrt(sw);
  // in view space: x right, y up, -z ahead; the arm's shoulder is off the bottom right, the hand reaches in from there
  let M = m4t(0.56 - Math.sin(sq * PI) * 0.2, -0.70 + Math.sin(sq * PI * 2) * 0.14, -0.64 - Math.sin(sw * PI) * 0.22);
  if (bobAmt > 0) M = m4mul(m4t(Math.sin(wd) * bobAmt * 0.5, -Math.abs(Math.cos(wd) * bobAmt), 0), M);
  M = m4mul(M, m4ry((18 - Math.sin(sq * PI) * 18) * PI / 180));
  M = m4mul(M, m4rx((140 - Math.sin(sq * PI) * 30) * PI / 180));
  M = m4mul(M, m4rz(8 * PI / 180));
  M = m4mul(M, m4s(1 / 16, 1 / 16, 1 / 16));
  // the right arm, shoulder pivot at the origin, hand pointing down its -y (the model's arm hangs from y 24 to 12)
  const xf = (p, w) => w ? [p[0] + 6, p[1] - 22, p[2]] : p;
  skPart(MBA, 'rarm', 0, xf, L[0], L[1]);
  const pr = m4persp(70 * PI / 180, glCanvas.width / glCanvas.height, 0.02, 10);
  const mp = progMain; gl.useProgram(mp.p); gl.uniform3f(mp.u.uOff, 0, 0, 0); gl.uniform2f(mp.u.uFog, 1e5, 2e5);
  gl.uniform1f(mp.u.uCut, 0.5); gl.disable(gl.BLEND);
  gl.uniformMatrix4fv(mp.u.uPV, false, m4mul(pr, M)); gl.bindTexture(gl.TEXTURE_2D, skinTex);
  uploadDyn(armMesh, MBA); gl.bindVertexArray(armMesh.vao); gl.drawElements(gl.TRIANGLES, (MBA.n >> 2) * 6, gl.UNSIGNED_INT, 0);
  gl.bindTexture(gl.TEXTURE_2D, atlasTex);
}
'''

if __name__ == '__main__':
    main()
