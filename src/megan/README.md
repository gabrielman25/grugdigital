# Megan’s English word map

Megan is a deterministic, browser-local finder. A question can ask for a definition, a tool, help choosing a meaning or a Studio model. The full Studio creates the models. The phone finder can show an existing preset or open chat for settings it cannot render itself. The normal generators, item controls, cart and checkout remain responsible for access and licensing.

## A single search for physical objects

1. `intent.mjs` recognizes a tool or definition request separately from a creation request. It keeps whole catalog names ahead of their inflected forms. It also keeps negation, explicit settings, context and the most recent saved recipe. Existing scene composition, wardrobe, people, safety and transaction handlers retain their native jobs.
2. `dictionary.mjs` returns WordNet senses, parts of speech and definitions. `search.py` compiles actual model titles, item groups, descriptive words, lexical aliases, real control options and WordNet synsets. Every noun sense records its shortest entry point or tied entry points into the common graph and its distance. Each node includes its parents, synonyms and descendant frequency. Ambiguous labels get a concrete reading based on label position, model categories and overlap with the catalog description. Only supported native model fields are indexed as variants.
3. In `relatives.mjs`, context and category evidence select the sense. A requested habitat can distinguish a living thing from another use of its name. Conflicting animal and artifact senses can ask for a choice. With no context, a living animal tends to win over its food sense and a food over its crop. The selected definition is still visible.
4. Search starts with genuine names and recipes. A shared meaning, a direct broader term or a narrow family can supply the shape. For less direct matches the search also scans the definition for actual catalog phrases and informative nouns. It weighs specificity, proximity, frequency across WordNet definitions, domain agreement, requested features, validated options and the strength of the catalog field. Lower tiers can use related shelf descriptions, shared categories or a group. Close evidence competes with a real variant. Weak universal ancestors do not warrant an arbitrary object. Equal total scores use the stable catalog order. No generator is preselected for a missing source word.
5. Reusable visual profiles belong to the output model. Explicit modifiers take priority over inferred colors and defaults. Exclusions can remove a profile, a shape or an entire category. `studio.mjs` checks the real controls again before generation. Only applied settings belong in the explanation. Unsupported requests can get a limitation, clarification or a tool suggestion. A different shape must be disclosed as a substitute.
6. `voice.mjs` formats the evidence and chooses an existing portrait. Its text never selects a model. The expandable **Why this result?** uses the actual saved meaning, evidence, output and settings. A follow-up cannot rewrite an earlier reply. The original conversation history remains local.

For instance, an ingredient named in a definition can match a genuine recipe, even if the whole dish has no generator. A narrow biological relative can borrow a supported shape. A broad family alone cannot justify calling that shape an exact match. Concrete examples in the private map are recorded browser results and never feed back into ranking.

## What changed from the earlier registry

The old registry chose stand-ins by name. This version removes all 17 `closest` entries, per-word `looks`, `readings` and `depth`, handpicked family `fallback`, `packaged` and `suggest` winners, and named ambiguity replies. This includes the former volcano and lingonberry assignments. Actual rock styles and fruit colors are reusable native choices. The remaining `exceptions` field is the irregular English noun morphology from WordNet's `noun.exc` file. It contains spellings, never preferred models. A real catalog alias, verified control combination or tool capability is still useful metadata.

## Extending the map

This is the shared release contract for Claude, ChatGPT and any other agent. No separate registration is needed for a normal catalog item or tool with honest metadata. The compiler automatically discovers real ready model names, groups, native controls, stock IDs and verified public routes. It cannot infer facts not included in canonical metadata. Extra aliases, category roots, tags and traits belong here, not in the generated registry.

After the usual release steps below, use one command from the site root:

```sh
python3 src/megan/sync.py
# Or use the verified local archive explicitly:
python3 src/megan/sync.py --archive ../WordNet-3.0.tar.gz
python3 src/megan/sync.py --check
```

`sync.py` caches the exact upstream archive outside the site on first use, checks its SHA-256, rebuilds and checks knowledge. The fast, offline `--check` compares canonical input fingerprints and every published binary block. `src/brand/stamp.py` runs that guard before stamping the site. If Megan's knowledge is stale, fix the canonical inputs (including the agent receipt/index and phone model list as applicable), rerun sync, and include all affected generated files in the same commit. Never manually edit `registry.mjs` or its binary dictionary blocks.


1. Put the actual model or tool into Grug through its normal release process first. Keep all license decisions in the existing generators and checkout.
2. Edit `src/megan/vocabulary.json` to give it extra names, a meaning, a category or an explicit control mapping. This file is the editable registry. Schema 1 uses stable strings such as `object:throne` and `material:wood`. Keep IDs stable when editing display names.
3. Compile, check the feature on the regular signed-out chat at `/asset-studio/?mode=standard#ask`, and inspect the resulting preview or link. Include the updated generated files with the source edit. Follow the site’s phone checks in `docs/MOBILE.md`.

The build reads the same public Studio names and first-party recipe IDs as the agent search index. It checks `asset-studio/catalog.json`, `asset-studio/stock.json`, the existing agent shelf receipt and index in `src/asset-agent`, and `static/grug/store/models.json`. On a Studio release, the existing agent release process must validate the shelf and export eligibility before running `python3 src/asset-agent/build-index.py`. The normal phone model refresh is `python3 src/phone/models.py` on the complete catalog with its pictures. No receipt, permission rules or phone model sheets need changing for a vocabulary edit.

For tools, add the destination to the canonical site menu, store or finder first. `pages.mjs` reads their real local page names, output text, images and platforms at build time. Stage new page and picture files before building so Git can verify the paths even from a sparse checkout. Add an entry in `pages` only for extra ways people ask for a tool. For example, `/gacha-to-minecraft/` includes “gacha offline code”. Keep source and output limits explicit in `intent.mjs` when a tool converts in only one direction. Never infer a path from a word.

### Add an actual item

A new ready non-scene catalog item joins the index on rebuild. For a genuine additional name, use an existing model key under `concepts`. The first name is canonical. One current record is

```json
{
  "object:toast-toad": {
    "names": [
      "toast toad",
      "toaster toad"
    ],
    "asset": "monstertoad",
    "facets": [
      "theme:fantasy"
    ]
  }
}
```

Give an exact concept an optional WordNet `sense` only after checking that its definition describes the native item. Use a lowercase English lemma with spaces followed by its 1-based noun position in `dict/index.noun`. Check the sense in `dict/data.noun`. Use `locks` for actual native settings defining a real recipe. Keep new labels distinct and avoid adding an unsupported item just to send it to a convenient substitute.

### Add a category or facet

Under `categories`, a WordNet root can have one parent plus real shelf groups, assets, facets and relevant pages. The closest category root wins with stable ID order for ties. A current example is

```json
{
  "category:fish": {
    "sense": "fish.1",
    "parent": "category:animal",
    "facets": [
      "habitat:aquatic"
    ],
    "assets": [
      "robloxpetfish"
    ],
    "pages": [
      "/aquarium-studio/"
    ]
  }
}
```

A species can inherit fish and animal. Aquatic is a habitat facet. It does not introduce a new parent or guarantee an exact species. Aquarium Studio is for tank and backdrop design. Add a stable typed tag and its spellings under `tags` for a new property. A tag alone grants no control or export capability.

### Add a reusable appearance

Inspect the real item's fields. For a verified physical setting add a profile in `profiles` with an asset ID, short factual reason and supported `locks`. Identify its main color field, verified fixed `accents`, relevant `signals`, and any controls that conflict. When a verified stock preview exists the `stock` pair supplies its seed and identifying controls. For example

```json
{
  "autumn-maple": {
    "asset": "plmaple",
    "reason": "The autumn setting puts leaves in their fall colors. Orange is the default here.",
    "locks": {
      "season": "autumn",
      "leafColor": "orange",
      "mutate": 0,
      "weathered": 0,
      "fullness": 1.25,
      "growth": 1
    },
    "color": "leafColor",
    "stock": [
      "r0",
      {
        "season": "autumn"
      }
    ],
    "signals": [
      "theme:autumn"
    ]
  }
}
```

Map user modifiers to actual native settings under `controls`. For example, `controls.chair["material:wood"]` chooses oak for both `hard` and `second`. The compiler checks field names, choices, ranges and stock. Inspect the resulting preview before describing colors or materials. Verify an explicit override and an excluded trait. Keep the dialogue and portrait map separate in `voice.mjs`.

A useful request for Jetta is “Add [item] under [category]. Inherit [parent]. Give it [facets] and the genuine aliases [names]. Use [real recipe ID or tool route]. Verify [settings] on the native model.” The private offline viewer is generated separately from the same registry, graph and browser receipts.

## Rebuild and check

Use Python 3.11 or newer, Node 20 or newer and Git. The checked release used Python 3.12.16 and Node 24.24.0. Use the same zlib release for exact compressed hashes. Download the original archive once outside the public website. The compiler reads only the index, data, noun exceptions and license members in memory and refuses an unexpected archive hash.

```sh
curl --fail --location --proto '=https' --proto-redir '=https' \
  'https://wordnetcode.princeton.edu/3.0/WordNet-3.0.tar.gz' \
  --output ../WordNet-3.0.tar.gz
sha256sum ../WordNet-3.0.tar.gz
python3 src/megan/build.py ../WordNet-3.0.tar.gz
python3 src/megan/build.py ../WordNet-3.0.tar.gz --check
python3 src/brand/stamp.py
node src/phone/check.mjs '/asset-studio/?mode=standard#ask'
node src/phone/swipe.mjs
```

The archive SHA-256 is `640db279c949a88f61f851dd54ebbb22d003f8b90b85267042ef85a3781d3a52`. Inspect the phone check image. Keep only the intended path changes. The compiler checks duplicate JSON keys, IDs and aliases, unknown categories, invalid senses and control bindings, cycles, missing related concepts, stale model indexes and missing tracked page targets. Generated files are `asset-studio/megan/registry.mjs`, `data/*.bin` and `WordNet-LICENSE.txt`. To change the packet structure, update the matching version in the compiler and reader in the same release. The registry and unchanged g definition blocks use schema 1. The n vocabulary blocks and m00 catalog graph use search schema 2.

## Limits

- The build counts lexical coverage and validated metadata. It cannot measure matching accuracy. Some models have descriptive metadata without a WordNet anchor. Scenes stay in their existing Studio flow. Neither a dictionary entry nor a graph path guarantees a related model, an exact appearance or a licensed export.
- The local dictionary includes noun, verb, adjective and adverb senses. The resolver uses conservative phrase and modifier rules. Spelling, complex clauses, technical jargon and ambiguous meanings can still cause mistakes. WordNet definitions can mention incidental objects. Inspect the evidence and the actual preview together.
- Same-origin data requests use fixed numeric bucket names and a build digest. No query text goes to a remote dictionary. Six recent binary blocks are cached and a failed load can retry. Without gzip DecompressionStream, direct shelf matching can still work but dictionary retrieval is unavailable.
- `reference/export.mjs` in the private archive can rebuild the offline viewer from the generated files. It includes all indexed spellings and their word classes, selected definitions, paths, shelf associations and source attribution. It is separate from the deployed site.

## Attribution

The original [WordNet 3.0 source](https://wordnetcode.princeton.edu/3.0/WordNet-3.0.tar.gz), [statistics](https://wordnet.princeton.edu/documentation/wnstats7wn) and [license](https://wordnet.princeton.edu/license-and-commercial-use) are the reference sources. Keep the full [WordNet 3.0 notice](../../asset-studio/megan/WordNet-LICENSE.txt) with all copies. It is embedded in the compiled registry, each dictionary block and the standalone word map. The independent Grug concept choices and mappings are editorial decisions.

```text
WordNet Release 3.0

This software and database is being provided to you, the LICENSEE, by
Princeton University under the following license.  By obtaining, using
and/or copying this software and database, you agree that you have
read, understood, and will comply with these terms and conditions.:

Permission to use, copy, modify and distribute this software and
database and its documentation for any purpose and without fee or
royalty is hereby granted, provided that you agree to comply with
the following copyright notice and statements, including the disclaimer,
and that the same appear on ALL copies of the software, database and
documentation, including modifications that you make for internal
use or for distribution.

WordNet 3.0 Copyright 2006 by Princeton University.  All rights reserved.

THIS SOFTWARE AND DATABASE IS PROVIDED "AS IS" AND PRINCETON
UNIVERSITY MAKES NO REPRESENTATIONS OR WARRANTIES, EXPRESS OR
IMPLIED.  BY WAY OF EXAMPLE, BUT NOT LIMITATION, PRINCETON
UNIVERSITY MAKES NO REPRESENTATIONS OR WARRANTIES OF MERCHANT-
ABILITY OR FITNESS FOR ANY PARTICULAR PURPOSE OR THAT THE USE
OF THE LICENSED SOFTWARE, DATABASE OR DOCUMENTATION WILL NOT
INFRINGE ANY THIRD PARTY PATENTS, COPYRIGHTS, TRADEMARKS OR
OTHER RIGHTS.

The name of Princeton University or Princeton may not be used in
advertising or publicity pertaining to distribution of the software
and/or database.  Title to copyright in this software, database and
any associated documentation shall at all times remain with
Princeton University and LICENSEE agrees to preserve same.
```
