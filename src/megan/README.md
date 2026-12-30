# Megan’s English word map

Megan is a deterministic finder in the browser. A match can give the user a definition, a question about the intended sense, a working Studio recipe, or a link to an existing tool. An association with a category is never evidence of a specific generator.

## Where to edit

1. Put the actual model or tool into Grug through its normal release process first. Keep all license decisions in the existing generators and checkout.
2. Edit `src/megan/vocabulary.json` to give it extra names, a meaning, a category or an explicit control mapping. This file is the editable registry. Schema 1 uses stable strings such as `object:throne` and `material:wood`. Keep IDs stable when editing display names.
3. Compile, check the feature on the regular signed-out chat at `/asset-studio/?mode=standard#ask`, and inspect the resulting preview or link. Include the updated generated files with the source edit. Follow the site’s phone checks in `docs/MOBILE.md`.

The build reads the same public Studio names and first-party recipe IDs as the agent search index. It checks `asset-studio/catalog.json`, `asset-studio/stock.json`, the existing agent shelf receipt and index in `src/asset-agent`, and `static/grug/store/models.json`. On a Studio release, the existing agent release process must validate the shelf and export eligibility before running `python3 src/asset-agent/build-index.py`. The normal phone model refresh is `python3 src/phone/models.py` on the complete catalog with its pictures. No receipt, permission rules or phone model sheets need changing for a vocabulary edit.

For tools, add the destination to the canonical site menu, store or finder first. `pages.mjs` reads their real local page names, output text, images and platforms at build time. Stage new page and picture files before building so Git can verify the paths even from a sparse checkout. Add an entry in `pages` only for extra ways people ask for a tool. For example, `/gacha-to-minecraft/` includes “gacha offline code”. Keep source and output limits explicit in `intent.mjs` when a tool converts in only one direction. Never infer a path from a word.

## Examples from the current registry

A direct model mapping can use just an ID, names and optional tags. The unusual Toast toad uses this actual record.

```json
{
  "object:toast-toad": {
    "names": [
      "toast toad",
      "toaster toad"
    ],
    "asset": "monstertoad",
    "related": [
      "object:toad"
    ],
    "facets": [
      "theme:fantasy"
    ]
  }
}
```

For another alias, append a distinct expression to `names`. The first name is the canonical one. To add a property, use a stable ID under `tags` and list the common spellings. For example, `"habitat:freshwater": ["freshwater", "fresh water", "river dwelling"]`. Tags can describe a category, theme, material, style, color, habitat, platform or action. Use `facets` on a concept or category for extra properties. A tag alone never creates an export option.

The freshwater trout is a useful example of a meaning without an exact model.

```json
{
  "concepts": {
    "object:trout": {
      "names": [
        "trout"
      ],
      "sense": "trout.2",
      "facets": [
        "habitat:freshwater"
      ]
    }
  },
  "categories": {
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
      ],
      "suggest": "robloxpetfish"
    }
  }
}
```

WordNet’s second noun sense of trout refers to the fish. The noun hierarchy reaches fish, then the registry’s parent animal. Freshwater describes this entry. Aquatic comes from fish. They are properties, so either can be changed without breaking the parent chain. The fish pet is a generic suggestion. Aquarium Studio is for designing the tank and its background.

Each `sense` uses a lower-case English lemma with spaces and its 1-based noun position from WordNet 3.0’s `dict/index.noun`. Confirm the gloss in `dict/data.noun` before choosing the rank. A new category can specify its WordNet root, one `parent`, optional `facets`, native `assets` or `groups`, and a `suggest` model or `pages`. A concept may have `related` concepts. Use `depth` only for conservative nearby suggestions, from 0 through 5. Two equally near concept roots suppress that suggestion. Equal-distance category roots use stable ID order.

Map a custom choice only if the real generator exposes it. `controls.chair["material:wood"]` selects oak for `hard` and `second`. The throne entry has `closest: true` and locks an actual tall ladder-back chair. Explain why a specific stand-in was chosen in `studio.mjs` when the generic wording would be misleading. A direct native setting must be a supported option or a number inside the allowed range. The compiler checks the model and its controls, and the active Studio checks them again before rendering. Existing skin and wearable catalog routes retain their native request objects, export buttons and license dialogs.

A useful request for Jetta is “Add [item] to the registry under [category]. Keep [parent] inherited. Give it [facets] and the aliases [names]. Use [real recipe ID or existing tool route]. Label substitutes clearly.” The private offline reference can generate this text for the entry you select. Its exporter lives alongside that file outside the site.

## Adding an appearance

A concept may have a reviewed `category`, `facets` and an ordered list of `looks`. The selected WordNet reading still supplies the definition. A reviewed Grug category takes priority over the automatic path. A profile is never inherited from a broad category. For example, a landscape does not automatically acquire a lava finish.

1. Pick the right noun sense. In `object:volcano`, `volcano.2` means the mountain. Its path starts at `category:mountain`. The separate `style:volcanic` facet describes it. Mark `closest` whenever a user asks for an object the catalog cannot actually build.
2. Inspect the real generator’s fields in the current Studio catalog. Add an entry to `profiles` with the asset ID, a short factual reason, the locks sent to that generator and its main color field. List any represented style, material or theme under `signals`. Use `accents` only for a verified fixed secondary color. A finder `stock` pair contains the real seed and identifying settings. The compiler checks the corresponding stock row and derives its title and image tile.
3. Attach the profile to the intended objects. A rule matches any positive `when` tag, any excluded `without` tag or one of its exact `names`. The first match wins. An optional final rule with only `use` supplies the default on that object's primary generator. Skipping the default keeps ordinary catalog variation. The autumn rule on `object:maple` is a compact example.

```json
{"looks":[{"use":"autumn-maple","when":["theme:autumn"]}]}
```

4. If a word needs a native alias, use the existing `controls` table. A blue maple uses `leafColor` set to `cobalt`. Explicit color replaces the inferred value on the intended part. An unsupported color should return a limitation. Never substitute another color or a different part of the model to force a match. Inspect several live previews for each new material before describing its appearance. The compiler verifies field values and ranges. It cannot check the rendered pixels.
5. Keep the dialogue in `asset-studio/megan/voice.mjs`. For a profile add a concise, verifiable line to `voice.defaults`. Optional greetings may explain the object and the missing shape. A custom setting that changes a described default must skip that line. Keep prices, errors and access controls factual. Editing a greeting should never select another model.

**Why this result?** shows a record of the actual selected meaning, category and facet data, generator, requested settings and inferred defaults. It stores the outcome with the existing local reply so a later turn cannot rewrite the earlier explanation. Historical messages from the original word map still display their saved data. The first chat submit waits for the lazy module and resumes only for the same form, draft, chat and URL. The phone finder opens an existing preset or the full chat. It makes no custom render of its own.

## Adding a relative or an alternate meaning

Try “lingonberry”, “lingonberry bush”, “make it blue” and “define lingonberry” in the full Studio. The fruit request uses WordNet noun 2 of 2 and borrows ripe strawberries. The low plant shows the fruit clearly. Its tips are more pointed. The explicit bush request uses noun 1 and a blueberry bush with the native red tint. A natural bloom on these small berries mutes the red.

1. Prefer an existing native name or exact approved recipe. Add a reviewed alias only after checking the public shelf and generator. For two botanical readings use `"readings":{"fruit":"lingonberry.2","plant":"lingonberry.1"}`. The order of this object should put the usual meaning first. Each entry names a real WordNet noun. The compiler resolves the ranks and checks for duplicated sense IDs.
2. For a close substitute set `closest` to true. Use a tested control profile with a plain reason. Add a conditional rule like `{"context":"plant","use":"round-red"}` before the default `{"use":"red-berry"}`. A fruit color is bound to `fruitColor`. Validate the hue on an actual card. Disclose a difference in shape. Unsupported colors or conflicting choices should produce an explanation without a fabricated match.
3. For a whole related family, a reviewed category can carry `branches`, `fallback`, `reason` and optionally `packaged`. For example, `category:berry` has `["berry.1"]` as its branch and lends the blueberry model. The build follows at most six WordNet links per reviewed root, takes the closer branch, drops equal-distance conflicts and only permits a native, eligible target. A direct catalog or reviewed species match takes priority. A fern is a last resort only within a recognized plant family. The Grug conifer rule explicitly includes `sequoia.1` because WordNet places that tree below the wood sense of cypress. This uses the verified tree gloss without assuming all wood is a tree. Avoid defaults on overly broad groups.
4. Keep responses and `portraits` in `voice.mjs`. The seven expression IDs come from the existing Studio art. Both chat surfaces use the same map. The larger welcome pose and head icons retain their existing uses. Check the rendered image, words and recipe together under reduced motion. The read-only native bundle also writes some replies itself. A short-lived observer limited to the pending assistant turn keeps the original facts and saved record together. Access, checkout, safety and transactional messages keep their own handlers.
5. Rebuild the registry and re-export the private word map with `node reference/export.mjs /path/to/grugdigital ./Megan-reference.html evidence/lava-tile.png evidence/berry-tile.png` from the review archive. A custom phone result opens full Studio chat. The request is never appended to the URL.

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
```

The archive SHA-256 is `640db279c949a88f61f851dd54ebbb22d003f8b90b85267042ef85a3781d3a52`. Inspect the phone check image. Keep only the intended path changes. The compiler checks duplicate JSON keys, IDs and aliases, unknown categories, invalid senses and control bindings, cycles, missing related concepts, stale model indexes and missing tracked page targets. Generated files are `asset-studio/megan/registry.mjs`, `data/*.bin` and `WordNet-LICENSE.txt`. To change the packet structure, raise the schema in the compiler and registry source and update the reader in the same release.

## Runtime and limits

- The original Studio chat, 3D renderer and cart remain in control. The bridge loads the matcher on chat entry. In the small phone finder, the first question starts the same matcher and a tap opens a Studio search, an actual catalog item or a real tool. The quick finder does not render new meshes.
- Longer phrases win over single tokens. Ties favor the rightmost expression, then the curated alias and then shelf order. Aliases, noun exceptions and plurals help choose an English spelling. Context rules distinguish a flying bat from a baseball bat and a bass guitar from a freshwater fish. Equal evidence asks for a choice. Page rankings use exact aliases before all-word matches, then sort by canonical URL. Navigation always requires a tap.
- `dictionary.mjs` exposes asynchronous `lookup(spelling)` and `definition(id)`. The lookup returns all indexed parts of speech and ranked sense IDs. A definition request can name a part of speech, such as “Define light as a verb”. The UI shows one selected gloss, shortened to 168 characters when needed. The expandable explanation includes the sense counts. Quoted usage examples were removed at build time. Word classes are dictionary possibilities and conservative action or descriptor hints, never a full sentence parse.
- Uncurated words keep the leading noun sense unless the evidence specifically supports the alternate fruit or plant reading. `relatives.mjs` shares the ordered sense selection and reviewed categories with the private reference viewer. A distant category without a reviewed fallback may offer a nearby suggestion. Unsupported negative choices can stop a recipe. Existing conversation, people, scene, garment and payment flows retain priority.
- A page request carries no prompt. On demand, fixed same-origin blocks use a numeric bucket and a static build hash. Six blocks are held in a small cache. No new analytics, account, persistent store or external dictionary call is added. Existing Studio conversation history stays local. A failed block is evicted, and the next request can retry. Without gzip DecompressionStream, the dictionary is unavailable and catalog matching can still work.
- Raw vocabulary coverage includes spellings with punctuation. Chat normalizes punctuation, and can miss specialized spellings, rare senses, implausibly long prompts, nested clauses or novel names. A word in the dictionary does not guarantee a tagged sense, a working recipe, or an exact aesthetic match.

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
