#!/usr/bin/env python3
"""Writes GrugSkinCode.rbxlx (open it in Roblox Studio) from the .lua files here, after checking that the game and the website
(skins/unlock/index.html, codeFor) make the same codes. Needs only Python; the checks need node and texlua or lua."""
import os, re, shutil, subprocess, sys
from xml.sax.saxutils import escape
HERE = os.path.dirname(os.path.abspath(__file__)); os.chdir(HERE)
SITE = '../../../skins/unlock/index.html'
read = lambda f: open(f, encoding='utf-8').read()

def check():
    lua = shutil.which('lua') or shutil.which('texlua')
    js = re.search(r'/\* codeFor \*/(.*?)/\* end codeFor \*/', read(SITE), re.S).group(1)
    hours = list(range(494000, 496000)) + [0, 1, 8190, 8191, 600000, 16777212, 16777214]
    a = subprocess.run(['node', '-e', js + ';console.log(%s.map(codeFor).join("\\n"))' % hours], capture_output=True, text=True, check=True).stdout.split()
    open('/tmp/_c.lua', 'w').write('local S=dofile("%s/SkinCode.lua") for _,h in ipairs({%s}) do print(S.forHour(h)) end' % (HERE, ','.join(map(str, hours))))
    b = subprocess.run([lua, '/tmp/_c.lua'], capture_output=True, text=True, check=True).stdout.split()
    assert a == b and len(a) == len(hours), 'the game and the site disagree'
    assert len(set(a)) > len(a) - 3 and all(re.fullmatch('[A-HJ-NP-Z2-9]{6}', c) for c in a), 'weak codes'
    print(len(a), 'hours: same codes in the game and on the site')

n = 0
def item(cls, name, props='', kids=''):
    global n; n += 1
    return f'<Item class="{cls}" referent="RBX{n}"><Properties><string name="Name">{escape(name)}</string>{props}</Properties>{kids}</Item>'
def script(cls, name, f, kids=''):
    src = read(f); assert ']]>' not in src
    return item(cls, name, f'<ProtectedString name="Source"><![CDATA[{src}]]></ProtectedString>', kids)
def part(name, pos, size, rgb, material=256, cls='Part'):   # 256 plastic, 272 smooth plastic, 288 neon
    x, y, z = pos; r, g, b = rgb
    return item(cls, name, '<bool name="Anchored">true</bool>'
      f'<CoordinateFrame name="CFrame"><X>{x}</X><Y>{y}</Y><Z>{z}</Z><R00>1</R00><R01>0</R01><R02>0</R02><R10>0</R10><R11>1</R11><R12>0</R12><R20>0</R20><R21>0</R21><R22>1</R22></CoordinateFrame>'
      f'<Color3uint8 name="Color3uint8">{0xFF000000 | r << 16 | g << 8 | b}</Color3uint8><token name="Material">{material}</token>'
      '<token name="TopSurface">0</token><token name="BottomSurface">0</token>'
      f'<Vector3 name="size"><X>{size[0]}</X><Y>{size[1]}</Y><Z>{size[2]}</Z></Vector3>')

LIME, INK, GREY = (155, 227, 56), (34, 34, 38), (70, 70, 78)
machine = item('Model', 'CodeMachine', kids=''.join([
    part('Body', (0, 6, -10), (9, 12, 4), INK, 272), part('Top', (0, 12.5, -10), (10, 1, 5), LIME, 272), part('Base', (0, .5, -10), (10, 1, 6), GREY, 272),
    part('Screen', (0, 8, -7.9), (7, 4.5, .3), LIME, 288), part('Tray', (0, 3.2, -7.6), (5, .6, 1.2), GREY, 272)]))
world = item('Workspace', 'Workspace', kids=part('Baseplate', (0, -2, 0), (160, 4, 160), (92, 156, 84)) + part('Path', (0, .05, 2), (8, .1, 18), (226, 214, 180), 272)
    + part('Spawn', (0, .5, 14), (8, 1, 8), (226, 214, 180), 272, 'SpawnLocation') + machine)
place = '<roblox xmlns:xmime="http://www.w3.org/2005/05/xmlmime" version="4">' + world \
    + item('ReplicatedStorage', 'ReplicatedStorage', kids=item('RemoteEvent', 'SkinShop')) \
    + item('ServerScriptService', 'ServerScriptService', kids=script('Script', 'Shop', 'Shop.lua', script('ModuleScript', 'SkinCode', 'SkinCode.lua'))) \
    + item('StarterPlayer', 'StarterPlayer', kids=item('StarterPlayerScripts', 'StarterPlayerScripts', kids=script('LocalScript', 'ShopUI', 'ShopUI.lua'))) + '</roblox>\n'
check()
import xml.dom.minidom; xml.dom.minidom.parseString(place.encode())
open('GrugSkinCode.rbxlx', 'w', encoding='utf-8').write(place); print('GrugSkinCode.rbxlx', len(place), 'bytes')
