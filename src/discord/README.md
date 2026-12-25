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
| 📝 Survey | `survey` | the itch.io survey's answers (since December 24, 2026 only /skins/classic/ and the converter page still ask), any of `convert`, `skin`, `play`, `assets`, `curious` |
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

## Picks (`"k":"picks"`)

What someone chose in the skin converter (grugdigital.com/skins/), sent by `skins/picks.js` when they leave or switch
away. It is a note of its own: no username, device tag, picture or address in it. The server posts it 2 to 15 seconds
late, at random, so it doesn't sit right under the same person's visit note. In a quiet minute the two can still be matched
by their time, or by the picture of the skin in the visit note.

Nobody who only opened the page gets one: the visit note counts them. If they come back to the tab and do more, another
note comes with the same `id` and a higher `part`, and it holds everything so far: **count only the highest `part` of
each `id`**. The `id` is random, made for one page view and kept nowhere.

| Line (card) | Key (footer) | Values |
| --- | --- | --- |
| title | `id`, `part` | eight characters; 1 for the first note, 2, 3… for updates |
| 📱 Device | `device` | `phone`, `desktop` |
| 🌐 From | `from` | `itch` or `other` |
| 💪 Arms | `arms`, `res` | `standard` or `thin`; `64` or `128` |
| 🙂 Face | `head` | `tone` (`own` or `changed`), and `[what, how]` for `hair`, `color` (of the hair, as a word), `eyes`, `mouth`, `hat`, `glasses`, `neck`, `brows`, `nose`, `beard`, `mark`, `makeup`, `ears`, `pack` (what is on the back). `how`: `hand`, `random` (the Random button), `head` (part of a ready-made head) or `came` (left as it was) |
| 💬 Said yes to | `want` | what they picked when the character asked: `animals` (`wolf`, `cat`, `horse`) and `gear` (`sword`, `shield`, `armor`, `headpiece`, `wand`: the flint and steel, `bow`: guns and bows) and `home` (`bed`, `shulker`), or `none`. Paintings are never named: `home` is missing when only they were picked |
| 🐺 Wolf | `pet` | `animal`, `color`, `pattern`, `kind` (when it isn't a living one), `px`, `wear` (a list), `how`; or `"skip"`; or `null`: they stopped there or before |
| 🦴 Wolf armor | `wolf-armor` | `design`, `color`, `pattern`, `px`, `how`; or `"skip"` or `null` |
| 🐱 Cat | `cat` | `color`, `pattern`, `eyes`, `collar`, `replaces` (`every-cat` or `some`), `px`, `how`; or `"skip"` or `null` |
| 🐴 Horse | `horse` | `color`, `pattern`, `mane`, `face`, `px`, `how`; or `"skip"` or `null` |
| 🏇 Horse armor | `horse-armor` | `design`, `color`, `pattern`, `replaces` (a list: `iron`, `gold`, `diamond`), `px`, `how`; or `"skip"` or `null` |
| 🗡️ Sword or tool | `sword` | the last one they made: `kind`, `design`, `blade`, `metal`, `grip`, `gem`, `finish`, `runes`, `effect`, `px`, `replaces`, `made` (how many, when more than one), `how`; or `"skip"` or `null` |
| 🛡️ Shield | `shield` | `family`, `design` (`own` when it came from Random), `shape`, `material`, `color`, `color2`, `frame`, `framecolor`, `trim`, `emblem`, `emblemcolor`, `px`, `how`; or `"skip"` or `null` |
| 👕 Armor | `armor` | `design` (`own` when it came from the endless part), `helmet`, `chest`, `material`, `color`, `emblem`, `px`, `replaces` (a list of the game's pieces), `trim` (`own` too) and `trimat` when there is one, `how`; or `"skip"` or `null` |
| 🐉 Headpiece | `headpiece` | `design` (`own` too), `shape`, `emblem` when there is one, `px`, `how`; or `"skip"` or `null` |
| 🔥 Flint and steel | `flint-and-steel` | `design` (`own` too), `shape`, `fire`, `px`, `how`; or `"skip"` or `null` |
| 🏹 Guns and bows | `guns-and-bows` | `design` (`own` too), `shape`, `px`, `replaces` (a list: `bow`, `crossbow`), `how`; or `"skip"` or `null` |
| 🛏️ Bed | `bed` | `design` (`own` too), `frame`, `headboard`, `cloth`, `color`, `pillows` (how many), `px`, `replaces` (a list of the game's sixteen by color), `how`; or `"skip"` or `null` |
| 📦 Shulker box | `shulker-box` | `design` (`own` too), `shape`, `walls`, `color`, `inside`, `px`, `how`; or `"skip"` or `null` |
| 🧭 Steps | `steps` | `skin`, then the parts above by their keys, `finish`: the ones they reached. A part that wasn't picked isn't there, and its key is `null`. Paintings are never in the note |
| ⬇️ Downloads | `dl` | how many of each: `skin8`, `skin16`, `pack` |

For things (everything from `pet` to `shulker-box`) `how` can also be `mixed`: Random, then changed by hand. `skins`, only in the footer, is
how many skins they made. The names are the makers' own ids, and new ones come without any change here or on the server.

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
