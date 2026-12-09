# The Clothing tab's engines and their files

Loaded on demand by `src/character/accessories.js` (the Character Studio's Clothing tab). Ported from the old avatar
catalog (`avatar/index.html` on the `legacy` branch).

| File | What it is |
| --- | --- |
| `eyewear.js` | `window.GrugEyewear`: glasses, shades and goggles, and the one-mesh bake every piece goes through. Unchanged from the old catalog. |
| `jewelry.js` | `window.GrugJewelry`: earrings, necklaces, headphones, bags and swords. Unchanged (its sandals and 3D clothes are not used here). |
| `patterns.js` | The print patterns: Kenney's pattern pack (CC0, www.kenney.nl) in one picture. |
| `three.min.js` | three.js r159 (MIT), which the engines build their shapes with. The studio still draws everything itself. |
| `events-icons/` | The charms: Events Icon Pack by gvesster (see its `License.txt`). |
| `swords/swords.bin` | Sword parts: Modular Sword Kit by MilkAndBanana (CC0). |
| `brands/kimiland-kl.png` | The KIMILAND monogram charm (their pastel pieces are part of the old catalog). |
