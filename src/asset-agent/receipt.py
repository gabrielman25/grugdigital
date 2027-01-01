"""Renew the exporter's receipt (shelf.json) after a Studio generator, the catalog or the stock changed.

Until then the connector keeps its free samples, but the search index can't be rebuilt. First check, in the Studio, that
the three free samples still export the same and that the free list still holds. Then run this, and src/megan/sync.py.
  python3 src/asset-agent/receipt.py"""
from hashlib import sha256
from pathlib import Path
import json, re, subprocess, sys
here = Path(__file__).resolve().parent
studio = here.parents[1] / 'asset-studio'
path = here / 'shelf.json'
receipt = json.loads(path.read_text('utf-8'))
source = (here / 'build-index.py').read_text('utf-8')
names = re.findall(r'"([\w./-]+\.(?:js|json|md))"', source[source.index('names = ['):source.index('names.extend')])
names += ['gens/' + p.name for p in sorted((studio / 'gens').glob('*.js'))]
hashes = {n: sha256((studio / n).read_bytes()).hexdigest() for n in names}
receipt.pop('runtime', None)
receipt.update(release=sha256(json.dumps(hashes, sort_keys=True).encode()).hexdigest()[:24], catalog=hashes['catalog.json'], stock=hashes['stock.json'])
path.write_text(json.dumps(receipt, indent=2, ensure_ascii=False) + '\n', 'utf-8')
subprocess.run([sys.executable, str(here / 'build-index.py')], check=True)
