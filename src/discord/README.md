# The notes in the staff's Discord channel

`functions/api/hello.js` posts every note through the channel's webhook. Each note is one Discord embed (a card), and
every card has the same shape, so a program (the planned Chrome extension that turns the channel into a dashboard)
can read them without guessing. **Read the footer**: it holds the same facts as the card, as one line of JSON.

## The shape of a card

- **Title**: `<emoji> <Kind> · <details>`
  - a visit: `🆕 Visit · Otter-482 · #3 · Skins` (`🔁 Update` when the same visit sends again after they came back to the tab)
  - a skin: `🧱 Skin · Builderman`
- **Lines**: one fact per line, always in the same order, each `<emoji> **<Label>:** <value>`. A fact with nothing in
  it still has its line, with `—` as the value. Usernames, skins and ads are links.
- **Footer**: `grug/1 ` followed by JSON. `grug/1` is the format's version: it changes when a key changes meaning.
- **Timestamp**: the time the note was sent (Discord shows it under the card).
- **Colour**: by what they play (red Roblox, green Minecraft, purple both, grey not said); a skin is dark green.
- **Picture**: a visit may have a small picture of the character (converter) or of the front of the skin (Skins); a
  skin note has the skin file itself.

## Visit (`"k":"visit"`)

Sent when someone leaves the page or switches away from its tab. `page` is `skins` (grugdigital.com/skins/) or
`converter` (grugdigital.com/roblox-to-minecraft/convert/).

| Line (card) | Key (footer) | Values |
| --- | --- | --- |
| title | `tag`, `n`, `part`, `page` | the device's random tag (`Otter-482`), how many visits that device has made, 1 for the first note of a visit and 2, 3… for updates |
| 📱 Device | `device` | `phone`, `desktop` |
| 🌐 From | `from` | `itch`, `youtube`, `google`, `bing`, `discord`, `roblox`, `tiktok`, `reddit`, `grug` (another page of ours), `app`, `direct`, `other` |
| 📝 Survey | `survey` | the itch.io survey's answers, any of `convert`, `skin`, `play`, `assets`, `curious` |
| 🎮 Plays | `plays` | `roblox`, `minecraft`, `both`, or `""` |
| 🎯 Wants (converter only) | `why` | `skin`, `dress`, `play`, `look`, or `""` |
| 🔎 Made | `pick`, `more`, `items` | first thing they made from (`username`, `example`, `item`), how many more lookups, catalog pieces used |
| 👤 Usernames | `users` | Roblox usernames they turned into skins (not the examples) |
| ⬇️ Downloads | `dl`, `res`, `tpl` | skins downloaded, last size (`64` or `128`, `0` for none), templates downloaded |
| 🕹️ Game | `game`, `joins`, `shop` | went to / tried the game (`true`/`false`), times they joined a game, pet shop visits |
| 👕 Bodies (converter only) | `bodies` | `mc`, `avatar`, `kenney` |
| 🔗 Opened | `follow` | `discord`, `itch`, `roblox`, `youtube`, `tools` |
| 🛍️ Ads clicked | `ads`, `adHits` | how many itch.io ads they clicked, and which: the page names on polysw.itch.io (`blockwear-blocky-hats`) |
| 👀 Skins opened (Skins only) | `skins` | `[id, name]` pairs: grugdigital.com/skins/#/skin/`id`, first worn by `name` |
| 🖥️ Servers (Skins only) | `servers` | `[name, how]` pairs, `how` is `site`, `discord` or `ip` (copied) |
| 🧭 Path (Skins only) | `path` | in order: `skins`, `editor`, `servers`, `capes`, `faq`, `skin:<id>`, `cape:<name>`, and `go:<page>` when they went to another page of ours (`go:/packs/`) |
| ⏱️ Time | `min` | minutes the page was on screen, rounded (`0` is under a minute) |

## Skin (`"k":"skin"`)

Sent each time the Skins page or the Chrome extension makes a skin.

| Line (card) | Key (footer) | Values |
| --- | --- | --- |
| 👤 User | `user`, `id` | the Roblox username and player number, when a username was typed (links to their Roblox profile) |
| 🖼️ Made from | `from` | `user` (a username) or `item` (catalog pictures) |
| 📏 Size | `res` | `64` |
| 🧩 Via | `via` | `skins` (the Skins page) or `ext` (the Grug Skins Chrome extension on roblox.com) |
| 📎 File | | the skin's file name; the file is attached |

## Reading it in a page

Discord shows the footer text under each card. With the channel open, something like this finds every note:

```js
[...document.querySelectorAll('[class*="embedFooterText"]')]
  .map(el => el.textContent.trim())
  .filter(t => t.startsWith('grug/1 '))
  .map(t => t.slice(7, t.lastIndexOf('}') + 1))   // Discord puts the time after the footer text, in the same element
  .map(t => JSON.parse(t));
```

Discord's class names change from time to time; matching the text `grug/1 ` is the part to rely on. The message's own
time is in its `<time datetime="…">`.
