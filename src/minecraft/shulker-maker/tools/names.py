# python3 -I tools/names.py <folder of cells> <out folder> [columns] : the cells of tools/cells.mjs on sheets, with their names
import json, os, sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter
src, out = sys.argv[1:3]; os.makedirs(out, exist_ok=True); cols = int(sys.argv[3]) if len(sys.argv) > 3 else 10
font = ImageFont.truetype('/usr/share/fonts/opentype/inter/Inter-SemiBold.otf', 13)
sheets = json.load(open(src + '/list.json'))
if len(sheets) > 9: sheets = {'mix': [L[int((k + .5) * len(L) / 8)] for k in range(8) for L in sheets.values()], **sheets}  # and one with some of every kind
for name, items in sheets.items():
    im = [Image.open(f'{src}/{f}.png').convert('RGBA') for f, _ in items]; w, h = im[0].size; cap = 26; pad = 14; rows = -(-len(items) // cols)
    S = Image.new('RGBA', (cols * w + pad * 2, rows * (h + cap) + pad * 2), (233, 228, 218, 255)); d = ImageDraw.Draw(S)
    for i, (p, (_, t)) in enumerate(zip(im, items)):
        x, y = pad + i % cols * w, pad + i // cols * (h + cap); foot = p.getbbox()[3]; sh = Image.new('L', (w, h + cap)); q = w * .33
        ImageDraw.Draw(sh).polygon([(w / 2 - q * 1.15, foot - q * .56), (w / 2, foot + 3), (w / 2 + q * 1.15, foot - q * .56), (w / 2, foot - q * 1.1)], fill=120); sh = sh.filter(ImageFilter.GaussianBlur(w * .03)); S.paste(Image.new('RGBA', sh.size, (60, 48, 40, 255)), (x, y), sh); S.alpha_composite(p, (x, y)); k = 13
        while k > 8 and font.font_variant(size=k).getlength(t) > w - 6: k -= .5
        d.text((x + w / 2, y + h + 8), t, font=font.font_variant(size=k), fill=(52, 44, 40), anchor='mm')
    S.convert('RGB').save(f'{out}/{name}.png'); print(name, S.size)
