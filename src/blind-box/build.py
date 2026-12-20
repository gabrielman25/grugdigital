#!/usr/bin/env python3
"""Builds arcade/blind-box/index.html: the owner's Grug Game Template (template.html, kept as he sent it) with the
Blind Box Simulator put into it. Run from anywhere:  python3 src/blind-box/build.py

What goes in, and where (each change is a plain text replacement at a spot the template has; the build stops if one is
missing, so a new template can't be half patched):
  game.css, game.html   the interface (brand kit, dark theme), into <head> and <body>
  data.js, icons.json   the series, prices and island layout; the kit's icons the game uses
  play/*.js             PLAY, the game, in parts joined in name order (replaces the template's empty PLAY)
  map.js                the island, inside MAP (build() calls bbWorld())
  bloom.js              brand-colour blocks, inside the block list
  the prizes are not in the page: every piece is rolled live by /agents/accessories/gen.js (GrugAccessories.piece)
plus a few small hooks in the engine (customers, the close-up camera, the menu, no name tags).
"""
import base64, json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
OUT = os.environ.get('BB_OUT') or os.path.join(ROOT, 'arcade', 'blind-box', 'index.html')   # BB_OUT: build somewhere else (a test copy)
rd = lambda n: open(os.path.join(HERE, n), encoding='utf-8').read()

src = rd('template.html')

def sub(old, new, count=1):
    global src
    if src.count(old) < 1: sys.exit('build.py: the template has no ' + repr(old[:90]))
    src = src.replace(old, new, count)

TITLE = 'Blind Box Simulator: open mystery boxes, collect 3D charms · Grug Digital'
DESC = 'A free blind box simulator in your browser: shake and open mystery boxes, collect every 3D piece in a series, hunt the golden secret, fill your shelf and run your own little shop. No sign-up, no real money.'

# ---- head: title, description, the brand kit, the game's own styles
sub('<title>My Game</title>', f'''<title>{TITLE}</title>
<meta name="description" content="{DESC}">
<link rel="icon" href="/favicon.png">
<link rel="stylesheet" href="/static/grug/grug.css">
<script src="/static/grug/grug.js" defer></script>
<style id="bb-css">
{rd('game.css')}</style>''')
sub('document.getElementById("bootName").textContent=document.title', 'document.getElementById("bootName").textContent="Blind Box Simulator"')

# ---- the interface, before the engine's arrow (which stays on top)
sub('<div id="vcursor">', rd('game.html') + '<div id="vcursor">')

# ---- settings
sub("title: 'My Game',", "title: 'Blind Box Simulator · Grug Digital',")
sub("players: 0,", "players: 12,")
sub("const HOLD = new URLSearchParams(location.search).get('sky') || SETTINGS.sky;", "const HOLD = new URLSearchParams(location.search).get('sky') || BB.TOWN.sky || SETTINGS.sky;   // each town has its own light (data.js)")
sub('const LAND = 50;', 'const LAND = 76;   // Blind Box Simulator: the land reaches past the mountains round the town (map.js)')

# ---- the game's data, ahead of the lobby
icons = json.load(open(os.path.join(HERE, 'icons.json')))
sub('<script id="lobby">', '<script id="bb-data">\n' + rd('data.js') + '\nconst BB_ICONS = ' + json.dumps(icons) + ';\n</script>\n<script id="lobby">')

# ---- PLAY: the template's empty one goes, the game's comes in
m = re.search(r'/\* =+\n   PLAY: YOUR GAME GOES HERE\..*?\n\}\)\(\);\n', src, re.S)
if not m: sys.exit('build.py: no PLAY block')
src = src[:m.start()] + ''.join(rd(os.path.join('play', n)) + '\n' for n in sorted(os.listdir(os.path.join(HERE, 'play')))) + src[m.end():]

# ---- MAP: the island
ZD = os.path.join(HERE, 'zones')
only = os.environ.get('BB_ZONES')   # e.g. BB_ZONES=00,03 builds with those towns only (each fork of the work tests its own)
zones = [n for n in sorted(os.listdir(ZD)) if n.endswith('.js') and (not only or n[:2] in only.split(','))]
sub('/* ---------------- put it all together ---------------- */', rd('map.js') + '\n' + ''.join(rd(os.path.join('zones', n)) + '\n' for n in zones) + '\n/* ---------------- put it all together ---------------- */')
sub("if (new URLSearchParams(location.search).has('example')) example();", "if (new URLSearchParams(location.search).has('example')) example(); else bbWorld();")
sub('const SPAWN = [0.5, Y, 0.5];', 'const SPAWN = [BB.L.spawn[0], Y, BB.L.spawn[1]];')
sub('const ROUTES = [[[17, 17], [-17, 17], [-17, -17], [17, -17], [17, 17]], [[0.5, 36], [0.5, 12], [0.5, 0], [-18, 0.5]], [[0.5, 0], [24, 0.5]], [[0.5, 0], [0.5, -13]]];',
    'const ROUTES = [[[-13, -3], [13, -3], [13, 11], [-13, 11], [-13, -3]], [[-13, 0.5], [-21, 0.5]], [[13, 0.5], [21, 0.5]], [[0.5, 11], [0.5, 17]]];   // the market square and the ways out (Blind Box Simulator)')
sub("const NAMES = ['PixelPip',", "const NAMES = BB.TOWNSFOLK || ['PixelPip',")   # townsfolk, not usernames
sub("function randomPieces(kind, round) {", "function randomPieces(kind, round) {\n  return { acc: {} };   // Blind Box Simulator: the townsfolk wear what they roll, nothing else")
# ---- no shift lock (the owner's call): Shift does nothing
sub("  if (code === 'ShiftLeft' || code === 'ShiftRight') { setShift(!CAM.shift); return true; }", "  if (code === 'ShiftLeft' || code === 'ShiftRight') return true;   // Blind Box Simulator: no shift lock")

# ---- hooks in the engine
sub("function npcTick(e) {\n  if (!e.ready || e.sit || !chunkReady(Math.floor(e.x), Math.floor(e.z))) return;   // too far off to have any ground yet: it waits\n",
    "function npcTick(e) {\n  if (!e.ready || e.sit || !chunkReady(Math.floor(e.x), Math.floor(e.z))) return;   // too far off to have any ground yet: it waits\n  if (PLAY.npc && PLAY.npc(e)) return;   // a customer on its way through the shop (PLAY)\n")
sub("  return CAM.pose = { x: ax + dx * d, y: ay + dy * d, z: az + dz * d, yaw: P.yaw, pitch: P.pitch };",
    "  const pose = { x: ax + dx * d, y: ay + dy * d, z: az + dz * d, yaw: P.yaw, pitch: P.pitch }, o = PLAY.cam ? PLAY.cam(pose, dt, fx, fy, fz) : null;   // PLAY.cam: the camera from above, and the close-up when a box opens\n  if (o) { camState.third = !o.hide; return CAM.pose = o; }\n  return CAM.pose = pose;")
sub("  const fs = Math.max(11, Math.round(7 * s));\n  for (let i = 0; i < NPCS.length; i++) {",
    "  const fs = Math.max(11, Math.round(7 * s));\n  for (let i = 0; i < (PLAY.hideNames ? 0 : NPCS.length); i++) {   // the game's customers carry no names")
sub("esc: () => {},", "esc: () => { if (PLAY.menu) PLAY.menu(); }, move: rbxMove, spot: (x, y, z) => spot(x, y, z) ? SP : null, ink, glowQuad, SPOTS: MAP.SPOTS,")

# ---- blocks in the brand's colours
i = src.index('<script id="bloom">'); j = src.index('  buildTables();\n}', i)
src = src[:j] + rd('bloom.js') + src[j:]

# ---- no Pearls anywhere near the boxes (the owner's rule: Pearls only with Grug Gold, boxes never for money)
sub('const PEARL_PULLS = true;', 'const PEARL_PULLS = false;')

# ---- a note at the very top for whoever opens the file next
src = src.replace('<!doctype html>\n<!--', '<!doctype html>\n<!-- BLIND BOX SIMULATOR (Grug Digital, December 2026). Built by src/blind-box/build.py from the owner\'s Grug Game Template\n     (src/blind-box/template.html) and the game in src/blind-box/: change those and rebuild, never this file. -->\n<!--', 1)

os.makedirs(os.path.dirname(OUT), exist_ok=True)
open(OUT, 'w', encoding='utf-8').write(src)
print('wrote', OUT, round(len(src) / 1e6, 2), 'MB')
