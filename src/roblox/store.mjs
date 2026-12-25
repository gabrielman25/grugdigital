// The Roblox lists of the site's one store: node src/roblox/store.mjs. Needs python3 with Pillow
// Writes src/roblox/store.json, which src/minecraft/store_feed.py puts into static/pack-shack/store.json (what every value means stands there), and the faces' pictures, roblox-faces/pics/
// Skies: the finished ones on the skybox maker's page, by the names they have there. #sky-12 opens one. Faces: the ones in PICKED. #angry-13-0 (kind, seed, skin) opens one. They have no end on the page itself
// Another face: its kind, seed and skin (the page shows both kinds of numbers: window.faceMaker.face.seed, and the skins from left to right, from 0) and a name of ours
import fs from 'node:fs'; import { execFileSync } from 'node:child_process'; import { fileURLToPath } from 'node:url';
import { design, MOODS, SKIES, LANDS } from './skybox-maker/src/skybox/worlds.js'; import { randomFace, drawFace } from './face-maker/roblox-face.mjs'; import { headLUT, drawHead } from './face-maker/head.mjs';
const root = fileURLToPath(new URL('../../', import.meta.url)), slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const list = (id, name, page, pic, ext, words, groups, items) => ({ id, name, of: 'roblox', page, pic, pics: page + 'pics/', ext, lands: '', fresh: null, end: null, words, held: false, solo: false, groups, styles: [], items });

const skies = []; for (let i = 0; fs.existsSync(`${root}roblox-skyboxes/pics/sky-${i}.jpg`); i++) { const { name, p } = design(i), mood = Object.keys(MOODS).find(k => MOODS[k][1].includes(p.sky)); skies.push([`sky-${i}`, name, mood, '', '', [...new Set([p.sky, p.land, slug(SKIES[p.sky].name), slug(LANDS[p.land].name), ...(p.planet !== 'none' ? ['planet'] : [])])].join(' '), '', '']); }

// a kind of the page's wall: what randomFace() gets for it (KINDS in face-maker/page/maker.js), and the ones that are picked: [seed, skin, name]
const PICKED = {
  Happy: [{ mood: 'happy' }, [16, 0, 'Laughing Out Loud'], [8, 2, 'Fang Smile'], [4, 3, 'Sunny Smile'], [15, 4, 'Cheeky Wink']],
  Chill: [{ mood: 'calm' }, [15, 0, 'Soft Smile'], [13, 3, 'Blank Stare'], [5, 0, 'Cool Look']],
  Sly: [{ mood: 'sly' }, [8, 4, 'Bold Tongue'], [12, 3, 'Night Grin'], [16, 2, 'Smooth Talker']],
  Angry: [{ mood: 'cross' }, [13, 0, 'Gritted Teeth'], [9, 1, 'Angry Mustache'], [11, 3, 'Loud Shout']],
  Sad: [{ mood: 'sad' }, [2, 0, 'Crying Out'], [13, 1, 'Quiet Tears'], [16, 4, 'Heavy Heart']],
  Shocked: [{ mood: 'shock' }, [8, 2, 'Fang Gasp'], [16, 0, 'Cold Sweat'], [4, 3, 'Oh No']],
  Silly: [{ mood: 'silly' }, [4, 4, 'Blown Raspberry'], [15, 0, 'Eyes Up'], [8, 3, 'Goofy Grin']],
  Glam: [{ theme: 'glam' }, [2, 3, 'Long Lashes'], [16, 2, 'Party Laugh'], [7, 3, 'Star Eyes']],
  Sweet: [{ theme: 'sweet' }, [7, 4, 'Sparkle Eyes'], [15, 2, 'Little Blush'], [2, 4, 'Playful Wink']],
  Spooky: [{ theme: 'spooky' }, [4, 2, 'Button Eyes'], [16, 4, 'Hypnotized'], [9, 2, 'Dark Beard'], [14, 2, 'Stitched Smile']],
  Animal: [{ theme: 'animal', paint: true }, [7, 1, 'Tiger Roar'], [5, 4, 'Happy Whiskers'], [1, 0, 'Kitten'], [11, 0, 'White Tiger']],
  Painted: [{ theme: 'painted', paint: true }, [15, 0, 'Tiger Paint'], [11, 1, 'Star Cheek'], [8, 3, 'Face Stripes'], [4, 4, 'Pearl Dots']],
  Doodle: [{ family: 'classic' }, [14, 0, 'Tongue Wiggle'], [2, 3, 'Round Eyes'], [4, 0, 'Big Yawn'], [1, 2, 'Easy Smile']]
}, SKINS = ['#ffe0c8', '#f3c49a', '#e0a878', '#c98a55', '#a4683f'];
const S = 576, T = headLUT(S), raw = fs.mkdtempSync('/tmp/faces-'), faces = []; fs.mkdirSync(root + 'roblox-faces/pics', { recursive: true });
for (const [kind, [o, ...L]] of Object.entries(PICKED)) for (const [seed, skin, name] of L) {
  const id = `${kind.toLowerCase()}-${seed}-${skin}`, f = randomFace(seed, { ...(o.mood || o.theme ? { family: 'drawn' } : {}), ...o }); fs.writeFileSync(`${raw}/${id}`, drawHead(T, drawFace(f, { size: S }), SKINS[skin], 0));
  faces.push([id, name, kind.toLowerCase(), SKINS[skin], 'black white', [kind.toLowerCase(), ...slug(name).split('-')].filter((t, i, a) => a.indexOf(t) === i).join(' '), '', '']);
}
const turns = Array.from({ length: 4 }, (_, i) => Object.keys(PICKED).map(k => faces.filter(f => f[2] === k.toLowerCase())[i])).flat().filter(Boolean);   // one of each kind in turn
const out = [list('skyboxes', 'Skies', '/roblox-skyboxes/', '/roblox-skyboxes/pics/sky-4.jpg', '.jpg', 'sky skybox landscape background', Object.entries(MOODS).map(([k, v]) => [k, v[0]]).filter(([k]) => skies.some(s => s[2] === k)), skies), list('faces', 'Faces', '/roblox-faces/', '', '.webp', 'face decal expression emotion', Object.keys(PICKED).map(k => [k.toLowerCase(), k]), turns)];
out[1].pic = `/roblox-faces/pics/${turns[0][0]}.webp`;
fs.writeFileSync(root + 'src/roblox/store.json', JSON.stringify(out));
execFileSync('python3', ['-I', '-c', `
import colorsys, json, os, sys
from PIL import Image
raw, root = sys.argv[1:]; S = ${S}; f = root + 'src/roblox/store.json'; L = json.load(open(f, encoding='utf-8'))
for n in os.listdir(raw):   # a head, see-through around it, as Pack Shack's cards
    i = Image.frombytes('RGBA', (S, S), open(raw + '/' + n, 'rb').read()); i = i.crop(i.getbbox()); k = 288 / max(i.size); i = i.convert('RGBa').resize((round(i.width * k), round(i.height * k)), Image.LANCZOS).convert('RGBA')
    c = Image.new('RGBA', (400, 320), (0, 0, 0, 0)); c.paste(i, ((400 - i.width) // 2, (320 - i.height) // 2)); c.save(root + 'roblox-faces/pics/' + n + '.webp', quality=84, method=6)
def name(p):   # the brand kit's color a pixel reads as
    h, l, s = colorsys.rgb_to_hls(*(v / 255 for v in p)); h *= 360
    if l < .13: return 'black'
    if l > .9 or s < .12: return 'white' if l > .78 else 'gray' if l > .2 else 'black'
    return 'brown' if 10 < h < 64 and l < .42 else next(n for t, n in ((14, 'red'), (40, 'orange'), (64, 'yellow'), (160, 'green'), (192, 'teal'), (250, 'blue'), (292, 'purple'), (342, 'pink'), (361, 'red')) if h < t)
for it in L[0]['items']:   # a sky's colors, out of its picture
    I = Image.open(root + 'roblox-skyboxes/pics/' + it[0] + '.jpg').convert('RGB').resize((64, 36), Image.LANCZOS); P = [I.getpixel((x, y)) for y in range(36) for x in range(64)]; B = {}
    for p in P: B.setdefault(name(p), []).append(p)
    T = sorted(B, key=lambda n: -len(B[n])); T = [n for i, n in enumerate(T[:3]) if not i or len(B[n]) > len(P) * .15]
    it[3] = '#%02x%02x%02x' % tuple(round(sum(p[i] for p in B[T[0]]) / len(B[T[0]])) for i in range(3)); it[4] = ' '.join(T)
json.dump(L, open(f, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(', '.join('%d %s' % (len(l['items']), l['name'].lower()) for l in L))`, raw, root], { stdio: 'inherit' }); fs.rmSync(raw, { recursive: true });
