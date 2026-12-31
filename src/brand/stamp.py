"""Give the maker pages' css and js a ?v= made from what is in the file, so a browser never pairs a new page with an old copy.
The phone app's two files (static/grug/phone-app.*) get theirs in functions/_middleware.js.
Run after any change to a maker page, to the brand kit or to the phone app: python3 src/brand/stamp.py"""
import glob, hashlib, os, re, subprocess, sys

# Membership and capabilities in Megan must follow the same public catalog.
# Refuse a release stamp with newly added models/routes but old knowledge.
subprocess.run([sys.executable, 'src/megan/sync.py', '--check'], check=True)

for page in ['index.html'] + sorted(glob.glob('*/index.html')):
    text = open(page).read()
    if '/static/grug/maker.css' not in text and '/static/grug/offers.js' not in text:   # maker pages, and the pages with offers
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

# Megan's chat on phones is loaded by phone-app.js, so its stamp comes first
app = 'static/grug/phone-app.js'
text = open(app).read()
new = re.sub(r'/static/grug/phone-ask\.js\?v=\w+', lambda m: '/static/grug/phone-ask.js?v=' + hashlib.sha256(open('static/grug/phone-ask.js', 'rb').read()).hexdigest()[:10], text)
if new != text:
    open(app, 'w').write(new)
    print('stamped', app)

mid = 'functions/_middleware.js'
text = open(mid).read()
new = re.sub(r'/static/grug/((?:phone-app|app-install)\.(?:css|js))(?:\?v=\w+)?"',
             lambda m: f'/static/grug/{m[1]}?v={hashlib.sha256(open("static/grug/" + m[1], "rb").read()).hexdigest()[:10]}"', text)
if new != text:
    open(mid, 'w').write(new)
    print('stamped', mid)
