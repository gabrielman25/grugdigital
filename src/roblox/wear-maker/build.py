"""Write the two pages from page.html: /roblox-3d-shirt-maker/ and /roblox-3d-pants-maker/. Run it after any change here or in static/wear/:

    python3 src/roblox/wear-maker/build.py && python3 src/brand/stamp.py

The pages share everything (static/wear/). Only the words below differ. ?v= on the shared files is made from all of them together, so a browser never pairs a new
page with an old engine."""
import hashlib, json, pathlib
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[2]
WEAR = ROOT / 'static/wear'
v = hashlib.sha256(b''.join((WEAR / f).read_bytes() for f in ('engine.js', 'wear.js', 'wear.css', 'facts.json', 'make.js', 'cloth.js', 'cloth-worker.js', 'recipes.js', 'cage.js', 'ugc.js'))
                   + b''.join(f.read_bytes() for f in sorted((WEAR / 'pics').glob('*.webp')))).hexdigest()[:10]
PAGES = {
    'shirt': dict(path='/roblox-3d-shirt-maker/', accent='pink', thing='shirt', Only='Shirt only', h1='Roblox 3D Shirt Maker', short='3D Shirt Maker',
                  title='Roblox 3D Shirt Maker – Hoodies, Jackets and T-Shirts | Grug Digital',
                  desc='Make a 3D shirt for your Roblox character. Start from a T-shirt, long sleeve, hoodie or jacket, pick the colors and pattern, add your own words or picture, and save it for Roblox Studio.',
                  alt='Four 3D shirts from the shirt maker: a hoodie, a varsity jacket, a plaid shirt and a puffer jacket',
                  other='/roblox-3d-pants-maker/', othername='pants', othericon='pants', cover='/static/grug/experimental/roblox-3d-shirt-maker.webp'),
    'pants': dict(path='/roblox-3d-pants-maker/', accent='teal', thing='pants', Only='Pants only', h1='Roblox 3D Pants Maker', short='3D Pants Maker',
                  title='Roblox 3D Pants Maker – Jeans, Cargo Pants, Shorts and Skirts | Grug Digital',
                  desc='Make 3D pants for your Roblox character. Start from jeans, cargo pants, joggers, shorts or a skirt, pick the colors and pattern, add patches, and save them for Roblox Studio.',
                  alt='Four pairs of 3D bottoms from the pants maker: jeans, cargo pants, joggers and a plaid skirt',
                  other='/roblox-3d-shirt-maker/', othername='shirt', othericon='shirt', cover='/static/grug/experimental/roblox-3d-pants-maker.webp'),
}
for kind, d in PAGES.items():
    ld = {'@context': 'https://schema.org', '@type': 'WebApplication', 'name': d['h1'], 'description': d['desc'], 'url': 'https://grugdigital.com' + d['path'],
          'applicationCategory': 'DesignApplication', 'browserRequirements': 'Requires WebGL 2 and JavaScript',
          'publisher': {'@type': 'Organization', 'name': 'Grug Digital', 'url': 'https://grugdigital.com/'}}
    page = (HERE / 'page.html').read_text()
    for k, t in {**d, 'kind': kind, 'v': v, 'ld': json.dumps(ld, ensure_ascii=False, separators=(',', ':'))}.items():
        page = page.replace('{{' + k + '}}', t)
    assert '{{' not in page, page[page.index('{{'):][:40]
    out = ROOT / d['path'].strip('/')
    out.mkdir(exist_ok=True)
    (out / 'index.html').write_text(page)
    print('wrote', d['path'], v)
