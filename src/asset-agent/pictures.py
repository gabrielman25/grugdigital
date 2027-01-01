"""The pictures of "Connect your AI" (agents/asset-studio/pics/) and its card on the home page and in the menu.
Our own PS1 style models only: shots of the Studio's item pages (one PNG each, named h-<stock id>.png) and cells of the Studio's cards (asset-studio/pics).
  python3 src/asset-agent/pictures.py <folder with the shots>"""
import pathlib, sys
import numpy as np
from PIL import Image
ROOT = pathlib.Path(__file__).resolve().parents[2]; SHOTS = pathlib.Path(sys.argv[1]); OUT = ROOT / 'agents/asset-studio/pics'; OUT.mkdir(exist_ok=True)
C = dict(orange='#EF5023', purple='#6C00FF', teal='#4FD8C4', blue='#2F4BE0', green='#2C7D46', pink='#FF8FC2', lime='#9BE338', yellow='#FFC833')

def shot(name):
    """a shot with the Studio's corner (loading ring, round corners) painted over and its edges eased into the flat colour"""
    im = np.array(Image.open(SHOTS / f'h-{name}.png').convert('RGB')).astype(float); bg = im[60, im.shape[1] // 2].copy()
    im[:110, -130:] = bg; im[:30, :30] = bg
    h, w = im.shape[:2]; y, x = np.mgrid[:h, :w]; d = np.minimum(np.minimum(x, w - 1 - x), np.minimum(y, h - 1 - y)); f = np.clip(d / 70, 0, 1)[..., None]; f = f * f * (3 - 2 * f)
    return Image.fromarray((im * f + bg * (1 - f)).astype('uint8')), '#%02X%02X%02X' % tuple(int(v) for v in bg)
def box(im, bg):
    a = np.abs(np.array(im).astype(int) - [int(bg[i:i + 2], 16) for i in (1, 3, 5)]).sum(2) > 130; ys, xs = np.where(a); return xs.min(), ys.min(), xs.max() + 1, ys.max() + 1
def save(im, name, q=84): im.save(OUT / f'{name}.webp', quality=q, method=6)

def about(im, bg, w, h, fill):
    """the thing in the middle of a w x h picture, filling that part of it"""
    b = box(im, bg); s = min(w * fill / (b[2] - b[0]), h * fill / (b[3] - b[1])); o = Image.new('RGB', (w, h), bg)
    q = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS); o.paste(q, (round(w / 2 - (b[0] + b[2]) / 2 * s), round(h / 2 - (b[1] + b[3]) / 2 * s))); return o
for name, out in (('chest-r5', 'chest'), ('monstertoad-rk', 'toad'), ('potion-r1', 'potion')):
    im, bg = shot(name); print(out, bg); save(about(im, bg, 900, 900, .74), out); save(about(im, bg, 280, 200, .66), out + '-small')

# three swords nobody had made before: new seeds, stood upright
W = [('magicsword-gm2b', 'purple'), ('magicsword-gk7a', 'lime'), ('magicsword-gx9c', 'orange')]
new, small = Image.new('RGB', (900, 900)), Image.new('RGB', (282, 200))
for n, (name, _) in enumerate(W):
    im, bg = shot(name); b = box(im, bg); c = max(b[2] - b[0], b[3] - b[1]) // 2 + 30; mx, my = (b[0] + b[2]) // 2, (b[1] + b[3]) // 2
    sq = Image.new('RGB', (2 * c, 2 * c), bg); sq.paste(im, (c - mx, c - my)); up = sq.rotate(48, Image.BICUBIC, expand=True, fillcolor=bg)
    new.paste(about(up, bg, 300, 900, .8), (n * 300, 0)); small.paste(about(up, bg, 94, 200, .84), (n * 94, 0))
save(new, 'new'); save(small, 'new-small')

def cell(k, i):
    im = Image.open(ROOT / f'asset-studio/pics/{k}.webp').convert('RGBA'); x, y = i % 6, i // 6; a = np.array(im.crop((x * 400, y * 320, x * 400 + 400, y * 320 + 320))).astype(float)
    h, w = a.shape[:2]; yy, xx = np.mgrid[:h, :w]; d = np.clip(np.minimum(np.minimum(xx, w - 1 - xx), np.minimum(yy, h - 1 - yy)) / 46, 0, 1); al = a[..., 3]; a[..., 3] = np.where(al > 200, al, al * d * d * (3 - 2 * d) * .8)
    return Image.fromarray(a.astype('uint8'))
def put(bg, k, i, cx, foot, height):
    c = cell(k, i); ys, xs = np.where(np.array(c)[..., 3] > 200); b = xs.min(), ys.min(), xs.max() + 1, ys.max() + 1; s = height / (b[3] - b[1]); q = c.resize((round(c.width * s), round(c.height * s)), Image.LANCZOS)
    l = Image.new('RGBA', bg.size); l.paste(q, (round(cx - (b[0] + b[2]) / 2 * s), round(foot - b[3] * s))); bg.alpha_composite(l)
for name, i, col in (('claude', 13, 'yellow'), ('codex', 8, 'teal'), ('gemini', 15, 'pink'), ('cursor', 7, 'lime'), ('other', 25, 'purple')):   # a computer of our own each
    o = Image.new('RGBA', (280, 200), C[col]); put(o, 'computer', i, 140, 172, 144); save(o.convert('RGB'), 'ai-' + name)
card = Image.new('RGBA', (1840, 552), C['purple'])
for k, i, x, foot, h in (('chest', 5, 1085, 478, 330), ('monstertoad', 20, 1420, 482, 340), ('potion', 1, 1690, 478, 270), ('computer', 29, 720, 486, 390)): put(card, k, i, x, foot, h)
card.convert('RGB').save(ROOT / 'static/grug/tools/connect-your-ai.webp', quality=84, method=6)
menu = Image.new('RGBA', (800, 300), C['purple'])
for k, i, x, foot, h in (('chest', 5, 440, 250, 185), ('monstertoad', 20, 650, 252, 195), ('computer', 29, 180, 256, 210)): put(menu, k, i, x, foot, h)
menu.convert('RGB').save(ROOT / 'static/grug/menu-previews/connect-your-ai.webp', quality=84, method=6)
