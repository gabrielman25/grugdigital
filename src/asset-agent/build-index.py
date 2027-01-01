"""Build the compact query projection of the current Grug Studio.

Run with Python 3 from any directory. The ordinary catalog, stock and
signed-out free-sample receipt remain the sources of truth. Do not edit rows
or prices here. Refresh the Studio receipt first when its inputs change.
"""
from pathlib import Path
from hashlib import sha256
import json
import re

here = Path(__file__).resolve().parent
studio = here.parents[1] / "asset-studio"
receipt = json.loads((here / "shelf.json").read_text("utf-8"))


def read(name, key):
    data = (studio / name).read_bytes()
    if sha256(data).hexdigest() != receipt[key]:
        raise SystemExit(f"Studio {name} has changed. Refresh the free export and eligibility checks first.")
    return data


def choices(kind):
    # Only native choices, never expressions, paths, text inputs or fixed fields.
    opts = {}
    for group in catalog["controls"][kind["controls"]]:
        for item in group.get("items", []):
            key, values = item.get("id", ""), item.get("options", [])
            if (item.get("type") != "choice" or not re.fullmatch("[a-zA-Z][a-zA-Z0-9_]{0,30}", key)
                    or key in ("constructor", "prototype") or key in (kind.get("fix") or {})
                    or not isinstance(values, list) or len(values) < 2
                    or not all(isinstance(s, str) and len(s) <= 48 for s in values)):
                continue
            opts[key] = values[:12]
    keys = sorted(opts, key=lambda k: k != kind.get("main"))
    return {k: opts[k] for k in keys[:5]}


def slot(seq, value):
    if value not in seq:
        seq.append(value)
    return seq.index(value)


def word(value):
    return re.sub("[^a-z0-9]+", " ", value.lower()).strip()


def verify_release():
    # The generated cache namespace is derived from all exporter inputs.
    # A changed mesh generator must never reuse the previous release's files.
    # studio.js is not one of them: it is mostly the page's words and buttons, it changes
    # often, and browser.js takes its fingerprint from the live file for each export.
    names = [
        "catalog.json", "stock.json", "voxel/roblox.js", "voxel/raster.js",
        "voxel/mode.js", "voxel/collision.js", "voxel/world.js", "voxel/texture.js",
        "voxel/capture.js", "voxel/blocks.js", "voxel/cart-jobs.js", "zip-readme.md", "free-readme.md",
    ]
    names.extend("gens/" + p.name for p in sorted((studio / "gens").glob("*.js")))
    hashes = {name: sha256((studio / name).read_bytes()).hexdigest() for name in names}
    if sha256(json.dumps(hashes, sort_keys=True).encode()).hexdigest()[:24] != receipt["release"]:
        raise SystemExit("A Studio exporter changed. Refresh the sample and eligibility receipts first.")


verify_release()
catalog = json.loads(read("catalog.json", "catalog"))
stock = json.loads(read("stock.json", "stock"))["kinds"]
free = set(receipt["free"])
samples = receipt["samples"]
groups, options, rows = [], [], []
known = set()
for k in catalog["kinds"]:
    key = k["id"]
    source = stock.get(key)
    if not k.get("ready") or not source or not source["rows"]:
        continue
    if not re.fullmatch("[a-z0-9]{1,32}", key):
        raise ValueError("Unknown kind ID syntax")
    seeds = [r[0] for r in source["rows"]]
    if not all(re.fullmatch("[A-Za-z0-9]{1,32}", s) for s in seeds):
        raise ValueError("Unknown stock ID syntax")
    known.update(key + "-" + s for s in seeds)
    gift = next((s for s in seeds if key+"-"+s in free), None)
    sample = next((s for s in seeds if key+"-"+s in samples), None)
    selected = sample or gift or seeds[(source.get("cover") or [0])[0]]
    name = k.get("name") or k.get("label") or key
    terms = [name, key, k.get("group"), k.get("label"), k.get("words"),
             k.get("themes"), samples.get(key+"-"+selected, {}).get("title")]
    text = word(" ".join(str(t) for t in terms if t))
    pack = k.get("pack") if k.get("prop") and not (k.get("scene") or k.get("opens") or k.get("credit")) else None
    choices_id = slot(options, choices(k) if pack else {})
    rows.append([key, name, k.get("group", ""), pack, slot(groups, seeds), selected, text, choices_id, k.get("credit")])
assert set(samples) <= free <= known
assert len(rows) == len(stock) and len(known) == sum(len(r["rows"]) for r in stock.values())
# Do not copy the stock parameter arrays, generators, geometry, or textures.
data = dict(release=receipt["release"], seeds=groups, choices=options, rows=rows)
target = here / "search-index.json"
target.write_text(json.dumps(data, separators=(",", ":"), ensure_ascii=False) + "\n", "utf-8")
print(f"Indexed {len(rows)} kinds, {len(known)} stock IDs in {target.stat().st_size} bytes")
