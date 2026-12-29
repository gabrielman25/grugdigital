"""Give the maker pages' css and js a ?v= made from what is in the file, so a browser never pairs a new page with an old copy.
Run after any change to a maker page or to the brand kit: python3 src/brand/stamp.py"""
import glob, hashlib, os, re

for page in sorted(glob.glob('*/index.html')):
    text = open(page).read()
    if '/static/grug/maker.css' not in text:
        continue
    folder = os.path.dirname(page)

    def stamp(m):
        path = m[2]
        file = path.lstrip('/') if path.startswith('/') else os.path.join(folder, path)
        if not os.path.isfile(file):
            return m[0]
        return f'{m[1]}="{path}?v={hashlib.sha256(open(file, "rb").read()).hexdigest()[:10]}"'

    new = re.sub(r'\b(href|src)="((?:\./|/static/grug/)[\w./-]+\.(?:css|js))(?:\?v=\w+)?"', stamp, text)
    if new != text:
        open(page, 'w').write(new)
        print('stamped', page)
