"""Compile the browser-only Megan vocabulary. Python 3.11+ and Node 20+.
No network, credentials, asset code or commercial decisions in the compiler.
"""
import argparse
from search import compile_graph
from collections import defaultdict
from hashlib import sha256
import gzip
import io
import json
from pathlib import Path
import re
import subprocess
import tarfile
import unicodedata
from urllib.parse import urlsplit

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
OUT = ROOT / "asset-studio/megan"
UPSTREAM = "640db279c949a88f61f851dd54ebbb22d003f8b90b85267042ef85a3781d3a52"
SCHEMA, BUCKETS = 1, 32
PARTS = {"n": "noun", "v": "verb", "a": "adj", "r": "adv"}
TYPES = {"object", "category", "theme", "material", "style", "color", "platform", "action", "habitat"}


def check(test, msg):
    if not test:
        raise ValueError(msg)


def unique(pairs):
    obj = {}
    for key, value in pairs:
        check(key not in obj, f"Duplicate key {key}")
        obj[key] = value
    return obj


def read(path):
    return json.loads((ROOT / path).read_bytes(), object_pairs_hook=unique)


def compact(value):
    return (json.dumps(value, separators=(",", ":"), ensure_ascii=False) + "\n").encode()


def norm(word):
    return re.sub("[^a-z0-9]+", " ", unicodedata.normalize("NFKD", word.lower())
                  .encode("ascii", "ignore").decode()).strip()


def wordnet(path):
    blob = path.read_bytes()
    check(sha256(blob).hexdigest() == UPSTREAM, "Expected the Princeton WordNet 3.0 source archive; see README.")
    with tarfile.open(fileobj=io.BytesIO(blob), mode="r:gz") as archive:
        def text(name):
            # Read only the known data members. No extraction or shell.
            file = archive.extractfile("WordNet-3.0/" + name)
            return file.read().decode("ascii").splitlines()

        notice = "\n".join(s.rstrip() for s in text("LICENSE")).strip() + "\n"
        gloss, parents, senses, exceptions = {}, {}, {}, defaultdict(list)
        stats, lex = {}, {}
        for i, (code, suffix) in enumerate(PARTS.items()):
            start = i * 100000000
            part = senses[code] = {}
            previous = len(gloss)
            for line in text("dict/data." + suffix):
                if line.startswith(" "):
                    continue
                left, definition = line.split(" | ", 1)
                cols = left.split()
                offset, pos = int(cols[0]) + start, 4 + 2 * int(cols[3], 16)
                check(offset not in gloss, "Duplicate synset")
                # Keep the definition, excluding quoted usage examples.
                gloss[offset] = re.split(r';\s+"', definition, 1)[0].strip()
                if code == "n":
                    lex[offset] = int(cols[1])
                    parents[offset] = [int(cols[j+1]) for j in range(pos+1, pos+1+int(cols[pos])*4, 4)
                                       if cols[j] in ("@", "@i") and cols[j+2] == "n"]
            for line in text("dict/index." + suffix):
                if line.startswith(" "):
                    continue
                words = line.split()
                lemma = words[0].replace("_", " ")
                check(lemma not in part, f"Duplicate lemma {lemma}")
                part[lemma] = [start + int(a) for a in words[-int(words[2]):]]
                check(all(k in gloss for k in part[lemma]), "Dangling synset")
            stats[code] = [len(part), len(gloss)-previous, sum(map(len, part.values()))]
        for line in text("dict/noun.exc"):
            word, *roots = line.split()
            for root in roots:
                if root.replace("_", " ") in senses["n"]:
                    exceptions[word.replace("_", " ")].append(root.replace("_", " "))
    check(stats == dict(n=[117798,82115,146312], v=[11529,13767,25047], a=[21479,18156,30002],
                        r=[4481,3621,5580]), "Unexpected WordNet counts")
    return notice, gloss, parents, senses, exceptions, stats, lex


def sources():
    studio = read("asset-studio/catalog.json")
    stock = read("asset-studio/stock.json")["kinds"]
    api = read("src/asset-agent/search-index.json")
    receipt = read("src/asset-agent/shelf.json")
    screen = read("static/grug/store/models.json")
    for f in ("catalog", "stock"):
        digest = sha256((ROOT / ("asset-studio/" + f + ".json")).read_bytes()).hexdigest()
        check(digest == receipt[f], f"Stale {f} index. Refresh the agent receipt first.")
    check(api["release"] == receipt["release"], "Rebuild the agent search index before Megan")
    kinds, models, groups = {}, {}, []
    for k in studio["kinds"]:
        key = k["id"]
        check(key not in kinds and re.fullmatch("[a-z0-9]{1,32}", key), f"Duplicate/invalid kind {key}")
        kinds[key] = k
    check(len(screen) == len(api["rows"]) == len(stock), "Refresh the phone models and agent search index")
    count = 0
    for i, row in enumerate(api["rows"]):
        key, name, group, pack, batch, seed = row[:6]
        k = kinds.get(key)
        check(key not in models and k and k.get("ready") and key in stock, f"Unresolved model {key}")
        check([name, group] == [k["name"], k["group"]] == screen[i][:2], f"Stale model metadata {key}")
        seeds = [r[0] for r in stock[key]["rows"]]
        check(seeds == api["seeds"][batch] and len(set(seeds)) == len(seeds) and seed in seeds and
              all(re.fullmatch("[A-Za-z0-9]{1,32}", s) for s in seeds), f"Stale/invalid stock ID {key}")
        if group not in groups:
            groups.append(group)
        # Deliberately no parameter arrays, unlock state, prices or binary assets.
        models[key] = [name, groups.index(group), seed, i, int(bool(pack))]
        count += len(seeds)
    pages = json.loads(subprocess.check_output(["node", str(HERE / "pages.mjs")], cwd=ROOT))
    # Consult tracked names as well as files in a full or sparse checkout.
    tracked = set(subprocess.check_output(["git", "ls-files", "-z"], cwd=ROOT).decode().split("\0"))
    skipped = set(subprocess.check_output(["git", "ls-files", "-d", "-z"], cwd=ROOT).decode().split("\0"))
    known = tracked - skipped

    def link(url):
        parsed = urlsplit(url)
        check(url.startswith("/") and not url.startswith("//") and not parsed.scheme and
              not parsed.netloc and ".." not in url and "\\" not in url and "%" not in url and
              not re.search(r"[\s<>'\"&](?![a-z0-9]+=)", url), f"Non-local destination {url}")
        file = parsed.path[1:] + ("index.html" if parsed.path.endswith("/") else "")
        check(file in known, f"Missing tracked page or picture {url}")

    seen = set()
    for page in pages:
        check(page["url"] not in seen and page["name"], "Duplicate or empty page")
        seen.add(page["url"])
        link(page["url"])
        link(page["pic"])
    check(len(seen) > 0, "No menu entries")
    return (studio, kinds, models, groups, count, api["release"], pages)


# Canonical inputs: any model/catalog metadata or public tool routing change
# must make the generated knowledge visibly stale, even when no aliases change.
# Hash the actual page records rather than unrelated menu styling.
INPUT_FILES = (
    "asset-studio/catalog.json", "asset-studio/stock.json",
    "src/asset-agent/search-index.json", "src/asset-agent/shelf.json",
    "static/grug/store/models.json", "src/megan/vocabulary.json",
    "src/megan/build.py", "src/megan/search.py",
)


def fingerprints(src):
    return {**{name: sha256((ROOT / name).read_bytes()).hexdigest() for name in INPUT_FILES},
            "public tool records": sha256(compact(src[-1])).hexdigest()}


def registry(raw, src, senses):
    studio, kinds, models, groups, count, release, pages = src
    check(raw["schema"] == SCHEMA, "Unknown tag schema")
    check(set(raw) == {"schema", "concepts", "tags", "pages", "controls", "categories", "profiles", "conflicts"}, "Unknown registry section")
    routes = {p["url"]: p for p in pages}
    for url, phrases in raw["pages"].items():
        check(url in routes, f"No known tool at {url}")
        routes[url]["aliases"] = phrases
    aliases = {}
    roots = {}
    concepts = raw["concepts"]
    tags = raw["tags"]
    for key in list(concepts) + list(tags):
        check(re.fullmatch(r"[a-z]+:[a-z0-9-]+", key) and key.split(":")[0] in TYPES,
              f"Unknown tag type {key}")
        check(not (key in concepts and key in tags), f"Repeated tag {key}")
    for key, names in tags.items():
        check(isinstance(names, list) and names, f"No aliases for {key}")
        for name in names:
            t = norm(name)
            check(t and t not in aliases, f"Ambiguous modifier {name}")
            aliases[t] = key

    def choices(asset, locks):
        k = kinds[asset]
        options = {a["id"]: a for g in studio["controls"][k["controls"]] for a in g.get("items", [])
                   if "id" in a and a["id"] not in (k.get("fix") or {})}
        for field, value in locks.items():
            item = options.get(field, {})
            valid = (isinstance(value, str) and value in item.get("options", ())) or (
                type(value) in (int, float) and "min" in item and item["min"] <= value <= item["max"])
            check(valid, f"Unsupported native control {asset}.{field} = {value}")

    categories = raw["categories"]
    parents = {}
    for key, cat in categories.items():
        check(re.fullmatch(r"category:[a-z0-9-]+", key), f"Unknown category {key}")
        check(set(cat) <= {"sense", "parent", "assets", "groups", "facets", "pages", "branches"},
              f"Unknown category field {key}")
        for branch in cat.get("branches", []):
            term, rank = branch.rsplit(".", 1)
            check(term in senses and 1 <= int(rank) <= len(senses[term]), f"Bad root {branch}")
            ref = senses[term][int(rank)-1]
            check(ref not in parents, f"Repeated category branch {branch}")
            parents[ref] = key
        for name in cat.get("groups", []):
            check(name in groups, f"Unknown group {name}")
        for model in cat.get("assets", []):
            check(model in models, f"Unknown category asset {model}")
        for page in cat.get("pages", []):
            check(page in routes, f"Unknown category destination {page}")
        for tag in cat.get("facets", []):
            check(tag in tags, f"Unknown facet {tag}")
        if "sense" in cat:
            lemma, rank = cat["sense"].rsplit(".", 1)
            check(lemma in senses and 1 <= int(rank) <= len(senses[lemma]), f"Invalid category root {key}")
            syn = senses[lemma][int(rank)-1]
            check(syn not in parents, f"Duplicate category root {key}")
            cat["sense"], parents[syn] = syn, key
        chain, cursor = set(), key
        while cursor:
            check(cursor in categories and cursor not in chain, f"Missing or circular parent {cursor}")
            chain.add(cursor)
            cursor = categories[cursor].get("parent")
    profiles = raw["profiles"]
    stock = read("asset-studio/stock.json")["kinds"]
    for code, spec in profiles.items():
        asset = spec["asset"]
        check(re.fullmatch("[a-z][a-z0-9-]*", code) and asset in models and models[asset][4]
              and not kinds[asset].get("scene"), f"No procedural model for {code}")
        check(set(spec) <= {"asset", "locks", "color", "reason", "signals", "accents", "stock",
                         "words", "default", "excludes", "avoid", "keep"}
              and spec["reason"].strip() and spec["color"] in spec["locks"], f"Incomplete profile {code}")
        choices(asset, spec["locks"])
        check(set(spec.get("keep", [])) <= set(spec["locks"]), f"Bad invariant on {code}")
        check(spec["color"] in kinds[asset]["color"], f"Unsupported color field {code}")
        for tag in spec.get("signals", []) + spec.get("excludes", []) + spec.get("avoid", []):
            check(tag in tags and tag.split(":")[0] in {"style", "theme", "material"}, f"Unknown trait {tag}")
        for tag in spec.get("accents", []):
            check(tag in tags and tag.startswith("color:"), f"Unknown accent {tag}")
        if "stock" in spec:
            seed, expected = spec["stock"]
            shelf = stock[asset]
            item = next((r for r in shelf["rows"] if r[0] == seed), None)
            check(item and expected, f"Missing finder example {code}")
            fields = dict(zip(shelf["keys"], item[1:]))
            check(all(fields.get(k) == v for k, v in expected.items()), f"Stale finder example {code}")
            # Stock sheets use six tiles per row (Studio's 400 x 320 contract).
            # Share the actual preset tile instead of an unrelated family icon.
            check(not kinds[asset].get("tile"), f"Nonstandard stock tile for {code}")
            spec["stock"] = [seed, fields["~name"], shelf["rows"].index(item)]
    defaults = [p["asset"] for p in profiles.values() if p.get("default")]
    check(len(defaults) == len(set(defaults)), "Multiple defaults on one output")
    for pair in raw["conflicts"]:
        check(len(set(pair)) == len(pair) == 2 and all(t in tags for t in pair), "Bad opposing traits")
    names = {}
    for key, entry in concepts.items():
        check(key.startswith("object:"), "Use an object ID for a lexical root")
        check(set(entry) <= {"names", "sense", "asset", "pages", "wear", "locks",
                            "label", "related", "note", "facets", "category"}, f"Unknown field in {key}")
        check(entry.get("names"), f"Empty concept {key}")
        for name in entry["names"]:
            word = norm(name)
            check(word and word not in names, f"Duplicate concept alias {name}")
            names[word] = key
        if "sense" in entry:
            lemma, rank = entry["sense"].rsplit(".", 1)
            check(lemma in senses and 1 <= int(rank) <= len(senses[lemma]), f"Invalid WordNet sense {entry['sense']}")
            syn = senses[lemma][int(rank)-1]
            check(syn not in roots, f"Duplicate sense {key}")
            entry["sense"] = syn
            entry["reading"] = [lemma, int(rank), len(senses[lemma])]
            roots[syn] = key
        if "asset" in entry:
            check(entry["asset"] in models, f"Missing asset for {key}")
            if "locks" in entry:
                check(models[entry["asset"]][4], f"No eligible procedural recipe for {key}")
                choices(entry["asset"], entry["locks"])
        if "wear" in entry:
            check(entry["wear"] in ("satchel", "outfit", "skin"), f"Missing native adapter {key}")
        for tag in entry.get("facets", []):
            check(tag in tags, f"Unknown facet {key}/{tag}")
        if "category" in entry:
            check(entry["category"] in categories, f"Unknown category for {key}")
        for ref in entry.get("related", []):
            check(ref in concepts and ref != key, f"Broken relation on {key}")
        for url in entry.get("pages", []):
            check(url in routes, f"Missing page for {key}")
    for asset, rules in raw["controls"].items():
        check(asset in models and models[asset][4], f"No generator for {asset}")
        for mod, locks in rules.items():
            check(mod in tags, f"Unknown control tag {asset}/{mod}")
            choices(asset, locks)
    return dict(schema=SCHEMA, buckets=BUCKETS, release=release, models=models, groups=groups,
                pages=pages, concepts=concepts, tags=tags, controls=raw["controls"],
                categories=categories, profiles=profiles, conflicts=raw["conflicts"],
                searchSchema=2), roots, parents


def bucket(text):
    # Same unsigned 32-bit string hash as dictionary.mjs. Input is WordNet ASCII.
    n = 0
    for ch in text:
        n = (n * 31 + ord(ch)) & 0xffffffff
    return n % BUCKETS


def build(archive):
    notice, gloss, parents, senses, exceptions, stats, lex = wordnet(archive)
    src = sources()
    input_hashes = fingerprints(src)
    r, roots, classes = registry(read("src/megan/vocabulary.json"), src, senses["n"])
    r["inputs"] = input_hashes
    files = {"WordNet-LICENSE.txt": notice.encode()}
    ids = sorted(gloss)
    numbers = {syn: i for i, syn in enumerate(ids)}
    graph, nearest, coverage = compile_graph(r, src, senses, parents, numbers, lex, gloss,
                                              exceptions, classes, norm)
    check(len(nearest) == len(parents), "A noun is missing from the graph")
    classes_by_id = {}
    for syn in sorted(parents):
        layer, seen = {syn}, set()
        while layer:
            hits = sorted(classes[x] for x in layer if x in classes)
            if hits:
                classes_by_id[syn] = hits[0]
                break
            seen.update(layer)
            layer = {p for ref in layer for p in parents[ref] if p not in seen}
    r["rootIds"] = {syn: numbers[syn] for syn in roots}
    r["classes"] = {syn: classes_by_id[syn] for syn in roots if syn in classes_by_id}
    r["posCounts"] = stats
    labels = {term for field in r["tags"].values() for term in field}
    labels.update(term for obj in r["concepts"].values() for term in obj["names"])
    labels.update(row[0] for row in r["models"].values())
    r["pos"] = {word: "".join(code for code in PARTS if word in senses[code]) for word in sorted(labels)}
    r["categoryKeys"] = list(r["categories"])
    r["live"] = list(graph["models"])
    words = [dict() for _ in range(BUCKETS)]
    definitions = [[] for _ in range(BUCKETS)]
    span = (len(ids) + BUCKETS - 1) // BUCKETS
    r["span"] = span
    classified = 0
    for i, syn in enumerate(ids):
        definitions[i//span].append(gloss[syn])
    vocabulary = set().union(*senses.values())
    for word in sorted(vocabulary):
        parts = {}
        for code in PARTS:
            if word not in senses[code]:
                continue
            refs = senses[code][word]
            if code != "n":
                parts[code] = [numbers[x] for x in refs]
                continue
            parts[code] = []
            for x in refs:
                cls = r["categoryKeys"].index(classes_by_id[x]) if x in classes_by_id else -1
                parts[code].append([numbers[x], cls, *nearest[x], lex[x]])
            if any(x in classes_by_id for x in refs):
                classified += 1
        words[bucket(word)][word] = parts["n"] if list(parts) == ["n"] else parts
    r["coverage"] = dict(words=len(vocabulary), synsets=len(ids), sensePairs=sum(a[2] for a in stats.values()),
                         classifiedNouns=classified, categorizedSenses=len(classes_by_id),
                         seededCatalog=src[4], **coverage)
    # Each independently distributable derivative carries the full notice.
    raw_size = 0
    r["versions"] = {}
    for label, parts in (("n", words), ("g", definitions), ("m", [graph])):
        for index, data in enumerate(parts):
            schema = SCHEMA if label == "g" else r["searchSchema"]
            raw = compact({"schema": schema, "license": notice, "data": data})
            name = f"{label}{index:02d}"
            blob = gzip.compress(raw, compresslevel=9, mtime=0)
            blob = blob[:9] + b"\xff" + blob[10:]  # gzip OS byte independent of host
            check(gzip.decompress(blob) == raw, "Round trip failed")
            check(len(blob) <= 180000, f"Split {name}: {len(blob)} bytes")
            raw_size += len(raw)
            files[f"data/{name}.bin"] = blob
            r["versions"][name] = sha256(blob).hexdigest()[:12]
    r["license"] = notice
    # Keep irregular noun inflections handy before selecting a vocabulary part.
    r["exceptions"] = {k: list(dict.fromkeys(v)) for k, v in sorted(exceptions.items())}
    files["registry.mjs"] = (b"// Generated by src/megan/build.py. Edit vocabulary.json or the source catalog.\n"
                             b"export default " + compact(r))
    stats = dict(posCounts=stats, coverage=r["coverage"],
                 assets=len(r["models"]), groups=len(r["groups"]), stock=src[4], release=src[5],
                 pages=len(r["pages"]), concepts=len(r["concepts"]), roots=len(roots),
                 searchGzip=len(files["data/m00.bin"]),
                 profiles=len(r["profiles"]), tags=len(r["tags"]), spellings=sum(map(len, r["tags"].values())),
                 exceptionForms=len(r["exceptions"]), dictionaryRaw=raw_size,
                 dictionaryGzip=sum(len(v) for k, v in files.items() if k.endswith(".bin")),
                 registryRaw=len(files["registry.mjs"]), registryGzip=len(gzip.compress(files["registry.mjs"], mtime=0)))
    print(json.dumps(stats, indent=2))
    return files


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("archive", type=Path, help="Original WordNet-3.0.tar.gz")
    parser.add_argument("--check", action="store_true", help="Compare without writing")
    args = parser.parse_args()
    files = build(args.archive)
    stale = [p for p in (OUT / "data").glob("*.bin") if str(p.relative_to(OUT)) not in files]
    check(not stale, f"Remove obsolete dictionary parts first: {stale}")
    for name, content in files.items():
        path = OUT / name
        if args.check:
            check(path.is_file() and path.read_bytes() == content, f"Needs rebuild: {name}")
        else:
            path.parent.mkdir(exist_ok=True, parents=True)
            path.write_bytes(content)
