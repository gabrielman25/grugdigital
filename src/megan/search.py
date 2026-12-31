"""Compile evidence, never a table of source nouns and preferred substitutes.

A node is a real noun synset reached upward from a shelf name or category.
All other senses can enter that small graph at their first shared ancestor.
Lexicographer file numbers follow WordNet 3.0 dict/lexnames.
"""
from collections import Counter, defaultdict
from functools import lru_cache
import re

# WordNet's noun.animal, artifact, body, food, group, location, object, person,
# plant, shape and substance. Used to reject e.g. a verb or an abstract pun
# when inferring the physical head of a catalog label.
SOLID = {5, 6, 8, 13, 14, 15, 17, 18, 20, 25, 27}
# Controls that describe the subject or a physical variant, not every possible
# finish, advertising line, pose or color in a generator.
AXES = {"kind", "flavour", "drink", "kit", "mineral", "style", "type", "subject", "form"}


def compile_graph(r, src, senses, parents, index, lex, gloss, exceptions, classes, norm):
    studio, kinds, models, groups = src[:4]
    nouns = senses["n"]
    graph = set(classes)
    summaries = {}
    signatures = defaultdict(dict)
    names = defaultdict(list)
    for key, entry in r["concepts"].items():
        if "asset" in entry:
            names[entry["asset"]].append(entry)

    # WordNet irregulars, then standard noun inflections. Only use a form if
    # the dictionary actually attests it. Compound heads inflect at the end.
    @lru_cache(None)
    def forms(word):
        left, _, right = word.rpartition(" ")
        prefix = left + " " if left else ""
        options = [word] + list(exceptions.get(word, []))
        if left:
            options += [prefix + f for f in exceptions.get(right, [])]
        for suffix, repl in (("ies", "y"), ("ches", "ch"), ("shes", "sh"), ("oes", "o"),
                             ("xes", "x"), ("zes", "z"), ("sses", "ss"), ("s", "")):
            if right.endswith(suffix) and len(right) > len(suffix) + 1:
                options.append(word[:-len(suffix)] + repl)
        return list(dict.fromkeys(w for w in options if w in nouns))

    @lru_cache(None)
    def ancestry(x):
        return {x}.union(*(ancestry(p) for p in parents[x]))

    @lru_cache(None)
    def related_categories(x):
        return {classes[y] for y in ancestry(x) if y in classes}

    def direct_categories(key):
        return {name for name, cat in r["categories"].items()
                if key in cat.get("assets", []) or kinds[key]["group"] in cat.get("groups", [])}

    # Prefer a concrete reading backed by the model's own department and
    # descriptive words. Occasional words in the text never create graph edges.
    def anchor(key, word, weight, categories, context):
        matches = forms(word)
        if not matches:
            return
        candidates = nouns[matches[0]]
        scored = []
        for pos, syn in enumerate(candidates):
            if lex[syn] not in SOLID:
                continue
            overlap = len(context.intersection(norm(gloss[syn]).split()))
            fit = bool(categories & related_categories(syn))
            scored.append((12 * fit + min(4, overlap) * 2 - pos, -pos, syn))
        if not scored:
            return
        syn = max(scored)[-1]
        signatures[key][syn] = max(signatures[key].get(syn, 0), weight)

    inventory = set()
    variants = 0
    for key, row in models.items():
        k = kinds[key]
        name = norm(k["name"].replace("'", ""))
        # The web Studio accepts all ready, non-scene pack generators. The
        # separate remote API pack flag is deliberately not an entitlement.
        if k.get("scene") or not k.get("ready") or not k.get("prop") or not k.get("pack"):
            continue
        group = groups[row[1]]
        categories = direct_categories(key)
        words = list(dict.fromkeys(norm(k.get("words", "")).split()))
        prop = norm(k["prop"].split("/")[-1])
        context = set(words + norm(group).split() + name.split())
        context = {w for w in context if len(w) > 2}
        axis = k.get("main")
        choices = []
        if axis in AXES and axis not in (k.get("fix") or {}):
            options = next((i.get("options") for g in studio["controls"][k["controls"]]
                            for i in g.get("items", []) if i.get("id") == axis), None)
            # No synthetic option names. Keep the exact native spelling.
            choices = [x for x in (options or []) if isinstance(x, str) and
                       len(x) <= 55 and (forms(norm(x)) or norm(x) in context)]
        variants += len(choices)
        heads = []
        # A bare drink or tool may have a longer public name. The subject of
        # "jar of ...", the contents and the container stay distinct evidence.
        before, sep, after = name.partition(" of ")
        if sep:
            heads.append(after)
        atoms = before.split()
        if len(atoms) > 1:
            heads.append(atoms[-1])
            if forms(" ".join(atoms[:-1])):
                heads.append(" ".join(atoms[:-1]))
        if prop != name and forms(prop):
            heads.append(prop)
        # Full name and true lexical aliases outrank derived heads. Avoid
        # adding the wrong sense by also guessing an attested exact label.
        proved = set()
        for item in names[key]:
            if "sense" in item:
                syn = item["sense"]
                signatures[key][syn] = 4
                proved.update(norm(w) for w in item["names"])
        if name not in proved:
            anchor(key, name, 4, categories, context)
        heads = list(dict.fromkeys(w for w in heads if w != name and forms(w)))
        # Prefer a full compound to a part ("hot dog" need not be an animal).
        compound = bool(forms(name))
        for word in heads:
            if word in proved:
                continue
            if word == prop or not compound and (word == atoms[-1] or word == after):
                anchor(key, word, 3 if word == prop else 2, categories, context)
            elif not compound and len(atoms) > 1 and word == " ".join(atoms[:-1]):
                # A distinguishing noun before a generic head is useful when
                # the corresponding sense agrees with the shelf category.
                if any(related_categories(s) & categories for w in forms(word) for s in nouns[w]):
                    anchor(key, word, 3, categories, context)
        graph.update(signatures[key])
        inventory.update(words + heads + [name] + [norm(x) for x in choices])
        summaries[key] = [heads, " ".join(words), axis if choices else "", choices,
                          [[index[s], w] for s, w in sorted(signatures[key].items())]]
    # Closure of all actual anchors and category roots. Keep the whole ancestry
    # for ranking rather than encoding a depth limit or winner for each word.
    graph = set().union(*(ancestry(x) for x in graph))
    ancestors = {}
    sizes = Counter()
    for x in sorted(parents):
        sizes.update(graph & ancestry(x))
        layer, seen, depth = {x}, set(), 0
        while layer:
            common = layer & graph
            if common:
                # Tied shortest paths are preserved. No asset order affects
                # which sense or WordNet parent is stored.
                ids = sorted(index[p] for p in common)
                ancestors[x] = (ids[0] if len(ids) == 1 else ids, depth)
                break
            seen.update(layer)
            layer = {p for syn in layer for p in parents[syn] if p not in seen}
            depth += 1

    # Only vocabulary present in the actual catalog is needed for frequency
    # weighting. Convert plurals exactly as for asset heads.
    for a in r["concepts"].values():
        inventory.update(norm(w) for w in a["names"])
    for labels in r["tags"].values():
        inventory.update(norm(w) for w in labels)
    inventory = {a for w in inventory for a in ([w] + forms(w)) if a in nouns}
    count = Counter()
    for syn in parents:
        items = norm(gloss[syn]).split()
        seen = set()
        for w in items:
            if len(w) > 2:
                seen.update(x for x in forms(w) if x in inventory)
        count.update(seen)

    labels = defaultdict(list)
    for word, refs in nouns.items():
        for pos, syn in enumerate(refs):
            if syn in graph:
                labels[syn].append((pos, word))
    nodes = {}
    for syn in sorted(graph):
        vals = sorted(labels[syn], key=lambda pair: (pair[0], len(pair[1]), pair[1]))
        primary = vals[0][1]
        # Keep synonyms for matching, not long technical or proper names in
        # the interface. The unabridged dictionary remains independently usable.
        synonyms = [w for _, w in vals if w != primary and len(w) <= 42 and
                    w.replace(" ", "").isalpha() and len(w) > 2]
        nodes[index[syn]] = [primary, [index[x] for x in parents[syn]], sizes[syn], lex[syn], synonyms]
    summary = dict(nativeShapes=len(summaries), sceneShelves=len(models) - len(summaries),
                   variantOptions=variants, graphNodes=len(nodes),
                   anchoredShapes=sum(bool(row[4]) for row in summaries.values()),
                   nounLinks=len(ancestors), indexedNounTerms=len(inventory))
    return {"models": summaries, "nodes": nodes, "frequency": dict(sorted(count.items()))}, ancestors, summary
