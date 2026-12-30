"""Compile the browser-only Megan vocabulary. Python 3.11+ and Node 20+.
No network, credentials, asset code or commercial decisions in the compiler.
"""
import argparse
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
        stats = {}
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
    return notice, gloss, parents, senses, exceptions, stats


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


def registry(raw, src, senses):
    studio, kinds, models, groups, count, release, pages = src
    check(raw["schema"] == SCHEMA, "Unknown tag schema")
    check(set(raw) == {"schema", "concepts", "tags", "pages", "controls", "categories", "profiles"}, "Unknown registry section")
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
        check(set(cat) <= {"sense", "parent", "assets", "groups", "facets", "suggest", "pages",
                           "branches", "fallback", "reason", "packaged"},
              f"Unknown category field {key}")
        for name in cat.get("groups", []):
            check(name in groups, f"Unknown group {name}")
        for model in cat.get("assets", []) + ([cat["suggest"]] if "suggest" in cat else []):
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
        check(set(spec) <= {"asset", "locks", "color", "reason", "signals", "accents", "stock"}
              and spec["reason"].strip() and spec["color"] in spec["locks"], f"Incomplete profile {code}")
        choices(asset, spec["locks"])
        check(spec["color"] in kinds[asset]["color"], f"Unsupported color field {code}")
        for tag in spec.get("signals", []):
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
    used = set()
    names = {}
    for key, entry in concepts.items():
        check(key.startswith("object:"), "Use an object ID for a lexical root")
        check(set(entry) <= {"names", "sense", "depth", "asset", "closest", "pages", "wear",
                             "locks", "label", "related", "note", "hint", "facets", "category", "looks", "readings"}, f"Unknown field in {key}")
        check(entry.get("names"), f"Empty concept {key}")
        for name in entry["names"]:
            word = norm(name)
            check(word and word not in names, f"Duplicate concept alias {name}")
            names[word] = key
        if "sense" in entry:
            lemma, rank = entry["sense"].rsplit(".", 1)
            check(lemma in senses and 1 <= int(rank) <= len(senses[lemma]), f"Invalid WordNet sense {entry['sense']}")
            syn = senses[lemma][int(rank)-1]
            check(syn not in roots and 0 <= entry.get("depth", 0) <= 5, f"Duplicate sense / unsafe depth {key}")
            entry["sense"] = syn
            entry["reading"] = [lemma, int(rank), len(senses[lemma])]
            roots[syn] = (key, entry.get("depth", 0))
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
        looks = entry.get("looks", [])
        for i, rule in enumerate(looks):
            code = rule["use"]
            check(entry.get("asset") and code in profiles and set(rule) <= {"use", "when", "without", "names", "context"},
                  f"Invalid profile rule for {key}")
            check(len(rule) > 1 or (i == len(looks)-1 and profiles[code]["asset"] == entry["asset"]),
                  f"Put the default last and use the default asset for {key}")
            if "context" in rule:
                check(rule["context"] in entry.get("readings", {}), f"Missing alternate meaning for {key}")
            for tag in rule.get("when", []) + rule.get("without", []):
                check(tag in tags or tag in concepts, f"Unknown context {key}/{tag}")
            for term in rule.get("names", []):
                check(term in entry["names"], f"Unrecognized alias {key}/{term}")
            if profiles[code]["asset"] != entry["asset"]:
                check(not entry.get("locks") and entry.get("closest"), f"Invalid alternate for {key}")
            used.add(code)
        for ref in entry.get("related", []):
            check(ref in concepts and ref != key, f"Broken relation on {key}")
        for url in entry.get("pages", []):
            check(url in routes, f"Missing page for {key}")
    check(used == set(profiles), "Unused appearance profile")
    for asset, rules in raw["controls"].items():
        check(asset in models and models[asset][4], f"No generator for {asset}")
        for mod, locks in rules.items():
            check(mod in tags, f"Unknown control tag {asset}/{mod}")
            choices(asset, locks)
    return dict(schema=SCHEMA, buckets=BUCKETS, release=release, models=models, groups=groups,
                pages=pages, concepts=concepts, tags=tags, controls=raw["controls"],
                categories=categories, profiles=profiles), roots, parents


def relatives(r, parents, nouns, numbers):
    """Small reviewed subtrees alongside the unchanged, cached dictionary blocks.
    Class numbers are local to the registry. A WordNet sense, never a suffix
    or the mere occurrence of a color in a definition, grants a match.
    """
    def reading(raw):
        term, rank = raw.rsplit(".", 1)
        check(term in nouns and rank.isdigit() and 0 < int(rank) <= len(nouns[term]),
              f"Invalid WordNet reading {raw}")
        rank = int(rank)
        syn = nouns[term][rank-1]
        return syn, [term, rank, len(nouns[term]), numbers[syn]]

    children = defaultdict(set)
    for syn, refs in parents.items():
        for parent in refs:
            children[parent].add(syn)
    nearest = {}
    registered = set()
    shapes = r["concepts"]
    for key, category in r["categories"].items():
        target = category.get("fallback")
        if target:
            obj = shapes.get(target, {})
            asset = obj.get("asset")
            check(asset in r["models"] and r["models"][asset][4] and not obj.get("closest")
                  and category.get("reason", "").strip(), f"Unreviewed fallback on {key}")
            serving = category.get("packaged")
            if serving:
                check(serving in shapes and shapes[serving].get("asset") in r["models"],
                      f"Invalid packaged option for {key}")
        roots = category.get("branches", [])
        if not roots:
            continue
        check(target and isinstance(roots, list), f"Missing fallback for {key}")
        for raw in roots:
            syn, _ = reading(raw)
            check(syn not in registered, f"Duplicate branch {raw}")
            registered.add(syn)
            layer, seen = {syn}, set()
            for depth in range(7):
                if not layer:
                    break
                for item in sorted(layer):
                    index = numbers[item]
                    prev = nearest.get(index)
                    if prev is None or depth < prev[1]:
                        nearest[index] = [key, depth]
                    elif prev[1] == depth and prev[0] != key:
                        nearest[index] = [None, depth]  # tied branches are inconclusive
                seen.update(layer)
                layer = {child for node in layer for child in children[node] if child not in seen}

    r["branches"] = {i: [r["categoryKeys"].index(k), depth]
                     for i, (k, depth) in sorted(nearest.items()) if k}
    choices = {}
    for key, obj in shapes.items():
        if "readings" not in obj:
            continue
        check(obj["readings"] and not obj.get("sense") and
              set(obj["readings"]) <= {"plant", "fruit"}, f"Invalid alternate readings for {key}")
        for role, raw in obj["readings"].items():
            syn, value = reading(raw)
            check(syn not in choices, f"Duplicate alternate sense {raw}")
            choices[syn] = key
            obj["readings"][role] = value
            if role == "fruit":
                check(numbers[syn] in r["branches"], f"Unclassified fruit {key}")
        obj["reading"] = next(iter(obj["readings"].values()))[:3]


def bucket(text):
    # Same unsigned 32-bit string hash as dictionary.mjs. Input is WordNet ASCII.
    n = 0
    for ch in text:
        n = (n * 31 + ord(ch)) & 0xffffffff
    return n % BUCKETS


def build(archive):
    notice, gloss, parents, senses, exceptions, stats = wordnet(archive)
    src = sources()
    r, roots, classes = registry(read("src/megan/vocabulary.json"), src, senses["n"])
    files = {"WordNet-LICENSE.txt": notice.encode()}
    ids = sorted(gloss)
    numbers = {syn: i for i, syn in enumerate(ids)}
    nearest, classes_by_id = {}, {}
    # A distant ancestor can give a category, never a direct model match.
    for syn in sorted(parents):
        layer, seen = {syn}, set()
        model_done, depth = False, 0
        while layer and (not model_done or syn not in classes_by_id):
            if not model_done:
                marks = [x for x in layer if x in roots and roots[x][1] >= depth]
                if len(marks) == 1:
                    nearest[syn] = [marks[0], depth]
                model_done = bool(marks) or depth >= 5
            if syn not in classes_by_id:
                hits = sorted(classes[x] for x in layer if x in classes)
                if hits:
                    classes_by_id[syn] = hits[0]
            seen.update(layer)
            layer = {p for ref in layer for p in parents[ref] if p not in seen}
            depth += 1
    r["rootIds"] = {syn: numbers[syn] for syn in roots}
    r["classes"] = {syn: classes_by_id[syn] for syn in roots if syn in classes_by_id}
    r["posCounts"] = stats
    labels = {term for field in r["tags"].values() for term in field}
    labels.update(term for obj in r["concepts"].values() for term in obj["names"])
    labels.update(row[0] for row in r["models"].values())
    r["pos"] = {word: "".join(code for code in PARTS if word in senses[code]) for word in sorted(labels)}
    r["categoryKeys"] = list(r["categories"])
    relatives(r, parents, senses["n"], numbers)
    words = [dict() for _ in range(BUCKETS)]
    definitions = [[] for _ in range(BUCKETS)]
    span = (len(ids) + BUCKETS - 1) // BUCKETS
    r["span"] = span
    exact, related, classified = 0, 0, 0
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
                parts[code].append([numbers[x], cls, *nearest.get(x, [])] if cls >= 0 or x in nearest else numbers[x])
            if any(x in roots for x in refs):
                exact += 1
            elif any(x in nearest for x in refs):
                related += 1
            if any(x in classes_by_id for x in refs):
                classified += 1
        words[bucket(word)][word] = parts["n"] if list(parts) == ["n"] else parts
    r["coverage"] = dict(words=len(vocabulary), synsets=len(ids), sensePairs=sum(a[2] for a in stats.values()),
                         classifiedNouns=classified, categorizedSenses=len(classes_by_id),
                         directLemmas=exact, extendedLemmas=related, seededCatalog=src[4])
    # Each independently distributable derivative carries the full notice.
    r["coverage"]["specificSenses"] = len(r["branches"])
    raw_size = 0
    r["versions"] = {}
    for label, parts in (("n", words), ("g", definitions)):
        for index, data in enumerate(parts):
            raw = compact({"schema": SCHEMA, "license": notice, "data": data})
            name = f"{label}{index:02d}"
            blob = gzip.compress(raw, compresslevel=9, mtime=0)
            blob = blob[:9] + b"\xff" + blob[10:]  # gzip OS byte independent of host
            check(gzip.decompress(blob) == raw, "Round trip failed")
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
                 relatedSynsets=len(nearest)-len(roots), directLemmas=exact, extendedLemmas=related,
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
