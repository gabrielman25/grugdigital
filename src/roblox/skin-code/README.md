# The skin code test place

`GrugSkinCode.rbxlx` is a Roblox Studio place with a machine that gives the code of the hour, for 25 Robux or for 15 minutes of play.
The code opens the download on `/skins/unlock/`. A proof of concept for Roblox to look at.

- **It works in Studio only** (`OPEN` in `Shop.lua`). Selling a code for something outside Roblox waits for Roblox's written approval; until then
  a live game says "Coming soon".
- **The code** comes from the UTC hour (`SkinCode.lua`, and `codeFor` in `skins/unlock/index.html`). The site takes this hour's and last hour's, so a code
  lasts one to two hours; players are told one.
- **Change a `.lua` file, then** `texlua test.lua` (a dry run of the shop) and `python3 build.py` (checks the two formulas agree and writes the place).
- `PRODUCT_ID` 0 uses a pretend purchase window. Put a developer product's id there to get Roblox's own test purchase.
- The formula is public (it is in the page), so anyone who reads it can make codes.
