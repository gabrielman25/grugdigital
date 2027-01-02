# The phone version of the site: read this before you change any page

For every agent that works here, Claude or ChatGPT. The owner's words (December 29, 2026): on a phone "I want the website to look like an app instead of
a website", in full screen, with an install button at the bottom of every page. Asked for these notes so that work on the site "keeps the mobile version
looking good and working properly and using the same great format".

**Three rules above all**

1. **A phone gets the app, a computer gets the website.** Nothing you do for one may change the other. Phone styles start with `html.pa`.
2. **The shared files do the work.** A page never builds its own bottom bar, install bar, full screen box or Back button.
3. **Look before you push.** Run the check at the end of this page and open the picture it makes.

## What a visitor on a phone sees

- **No full screen box** (the owner's call, December 30, 2026: "remove the requirements of full screen, but have that full screen button be visible and easy to access").
  Full screen is a button on the dark bar at the bottom, beside Install. Pressed once, it lasts from page to page, and the button says **Exit**.
- An app bar on top: Back and the page's short name. The tabs at the bottom: Home, Swipe, Ask Megan, Packs, Menu. Under them the dark bar: **previous page** and **next page** (through what was opened here, never
  out of the site; grey when there is nowhere to go), **Full screen** or **Exit**, and **Install** until it is installed. In full screen the bar is taller (`--pa-zone`), because Android
  writes its message over the bottom edge for a few seconds and must never cover a button. The installed app keeps the bar for the two arrows.
- **A finger moves from tab to tab**, on the background and everything that has no sideways use of its own. A deck, a slider, a 3D stage, a sideways row, a field, a dialog and
  the 28px at each edge (the phone's own Back) are left alone. `data-no-swipe` keeps an element out of it.
- **Ask Megan** opens Asset Studio’s own chat (`/asset-studio/?mode=standard#ask`) by tap or swipe. The same native generators, explanations, cart and license checks work here. Studio keeps its conversation history in this browser. Visiting this tab leaves a saved Roblox preference alone.
- **Quick finder** is in Menu and on the bottom bar of a maker. It keeps no conversation history on disk. It takes people anywhere ("take me to the packs": `PLACES` in `phone-ask.js`; a new part of the app gets a line there) and says what goes well with what was found or
  just made (`next()` in `store.mjs`, from the store's own tags, so a new tool joins by itself; one pack from the shop a chat at most). On a maker her face is on the bottom bar.
- **The Store** (`/store/`, a big search box on Home and the first tile in the Menu): every tool, with a picture and a few words. See "The store" below.
- A maker page has no tabs. It is one screen: the stage on top, the panel under it, nothing scrolls but the panel.
- iPhone can't put a web page in full screen, so it has no such button, and neither has the installed app.

## The files that own it

| File | What it does |
| --- | --- |
| `functions/_middleware.js`, `PHONE` | puts a few lines first in every page's `<body>`; only a phone (touch, short side under 600) loads the two files below |
| `static/grug/phone-app.js` | full screen, previous and next, the frame that pages open in, the app bar, the tabs, swiping, the install bar, the haptics, the phone home page. Read the comment at its top |
| `static/grug/phone-ask.js` | Megan’s lightweight Quick finder, loaded on demand, separate from the Studio chat |
| `store/`, `static/grug/store.mjs`, `store-pages.mjs`, `app-install.js` | the store, the tools' pages, their installing and the demo |
| `static/grug/phone-app.css` | all of the phone look |
| `static/grug/app.webmanifest`, `static/grug/app/` | the installed app: its name, **Grug Store** (the owner's call; the website stays Grug Digital), and icons. Keep `id` as it is, so installed copies update. A changed icon gets a new file name |
| `static/grug/maker.css`, `maker.js` | the look of maker pages, phone and computer |
| `static/grug/menu.js` | the menu, and the visitor's Roblox picture in the bar (it opens `/my-skins/`). The store and Megan read the same list |
| `src/phone/` | the check |

After a change to a phone-app file, a maker page or the kit: `python3 src/brand/stamp.py`. Without it, visitors keep an old copy for hours.

## A new page joins by itself, if you do this

1. **Load nothing extra.** The middleware adds the phone files. Use the brand kit: `/static/grug/grug.css`, `grug.js`, `menu.css`, `menu.js`.
2. **A bar the script can find.** `<nav class="g-nav">`, or `<header class="mk-bar">` on a maker, with the logo as `<a href="/">` holding `data-g-logo` and
   a `.gm-open` menu button. On phones the logo becomes Back. Never add a Back of your own.
3. **`<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">`** and a real `<title>`.
4. **Its name.** Two words at most in the bar: from the menu's list, or a line in `NAMES` in `phone-app.js`.
5. **Tabs or not.** A page people browse and scroll gets them: add its address to `TABS`. A maker or a game doesn't.
6. **Links to it, with a picture:** a line in the menu (it is then in the store and Megan finds it), the home page and `/directory/`. CLAUDE.md says how.
   **A game page has no bar at the top** (the owner's call, January 1, 2027): `<body data-game>`, no `.g-nav`, and "Visit site" in the game's own menu. **No bar at the bottom either** (same day): its address is in `BARE` (phone-app.js), and Full screen and Install are in the game's menu. Shardwild keeps the bottom bar until it has a menu.
7. **A tool gets its store entry and its own page:** the next section.

## The store: how a new tool gets in

A tool in the menu is in the store at once, with the menu's name and picture. The makers in the menu's **Experimental** section stand in the store's Experimental row and in no other row
(the owner's call). To make it easy to find, and an app of its own:

1. **Its line** in `static/grug/store.mjs` (`T`): group, a few words, a sentence, tags people see, and search words they don't: other names, parts, slang. Say in plain words what comes
   out and where it is used. `find()` forgives typing mistakes by itself.
2. **Its three pictures:** `cd src/phone && node slides.mjs <id>`, then look at `out/slides.png`. `STEPS` in that file says what to press first.
3. **Its words** in `static/grug/store-pages.mjs`: three headlines, up to four facts, the about text, and the steps with the file (what comes out, where it goes). **Only what is true**: look
   in the tool. If nobody has tried its file in Studio or Minecraft, say so there.
4. `python3 src/phone/tools.py` writes `/store/<id>/` (the page, the manifest, the icons) and the list of apps. `python3 src/brand/stamp.py`. Never edit `store/<id>/` by hand.
5. `cd src/phone && node demo.mjs <id>` presses Download in the demo and in the installed app, on a phone and on a computer. Add a line to `PRESS` if it needs other buttons.

**The page is the Avatar Maker's store page, exactly** (`/avatar-maker/`): one template, `src/phone/tool-page.html`, with `store/tool.css` and `store/tool.js`. Compare with it after a change.

**The demo** (the owner's call: "if they're in the demo mode, they're not able to download anything", on computers too): in a browser a tool works in full, but a download, a print or a save opens
one dialog that installs the app. `static/grug/app-install.js` does it in one place, at the browser's own ways out, so **a tool needs no code for it and must not add any**. The finished file is kept
in the browser and handed over once the app is there. The full version is: the tool's own app, or Grug Store, installed; or an active commercial license. When in doubt it lets people through, and **the demo only holds where installing is on offer**: if Chrome has not offered the install in this visit, the download goes through (`GrugApp.waits()`), so nobody is locked out.
Never in the demo limit: **the Roblox to Minecraft converter** (`/skins/`, `/roblox-to-minecraft/`; the owner's call, for good) and tools without a page in the store.

**Installing.** Each tool has its own manifest. On phones the outer window changes its manifest to the tool on show, so the bar at the bottom offers that tool. Once Grug Store itself is installed Chrome
offers no other app of this site (its scope is the whole site), and none is needed: everything is open in it.

## The look (what keeps it from falling apart)

- **Makers:** `<body class="g-root mk">` and the pieces in `maker.css`. One screen, `100dvh`, no page scroll. The stage is a soft tint. The round buttons (`.mk-act`:
  Shuffle yellow, Download lime, both big) stay in view. Everything else is a tab in the panel, and every choice shows a picture, not only a word.
- **Browsing pages:** big pictured tiles, two in a row, few words. Rows that slide sideways have a little of the next tile showing.
- **Fingers:** 44px for what matters, never under 24px. The space between buttons counts too. Nothing depends on hover.
- **Text fields:** at least 16px, or iPhone zooms the page.
- **Brand kit only:** its colours, its icons, Schibsted Grotesk. Flat colour. No gradients, no thin accent lines, no stickers, no coloured dots.
- **No toasts, no pills, no tutorials, no explaining.** The button that was pressed says what happened (`GRUG.said`).
- **Movement** is short and smooth, never flashing, and off for `prefers-reduced-motion`.
- **Fixed pieces** at the bottom of a page go above the bars: use `var(--pa-in)` (install bar and the safe zone under it, where Android writes its "exit full screen" message) and `var(--pa-tab)` (tabs), and `env(safe-area-inset-bottom)`.

## Haptics (the owner: "so that it really feels interactive and super premium")

Every press gives a very short vibration on Android. It is done for you: `phone-app.js` sees what is touched and picks one of the feels in `FEEL`. **Never call
`navigator.vibrate` yourself**: from inside the frame it can stay silent, and it would double up.

| Feel | For |
| --- | --- |
| `notch` | a slider passing a step |
| `tick` | a tab, a chip, a colour, a pictured choice, a switch |
| `tap` | any other button, a link to another page |
| `edge`, `leave` | a swiped card is far enough to count; a card is skipped |
| `firm` | the round buttons (`.mk-act`), Download, Export, Install |
| `roll` | Shuffle, Random (a button with that word, or `.mk-act.hot`) |
| `double` | Like, a download that is ready, installed |

- To choose: `data-haptic="roll"` on the button, or `data-haptic="off"`. For something drawn by hand, like a drag: `window.GrugPhone?.feel('edge')`.
- One press, one feel. Never on load, on scroll, on a timer, or again and again. Nothing longer than `roll`. When in doubt, leave it out.
- Three strengths, picked at the end of the menu (Off, Light, Medium, Strong), and Strong is what everyone starts with: the owner could not feel 5 to 22 ms at all and
  wanted 16 to 48 "the same length, super short, but stronger". A browser has no strength setting. A longer hit is a harder one, because the motor needs about 50 ms
  to reach full speed; past about 90 ms it is a buzz. Keep new feels inside that.
- Silent mode, Do Not Disturb, battery saver and a phone with touch vibration off keep a website still, and the browser says "true" all the same. iPhone gives
  websites no vibration.
- `cd src/phone && node feel.mjs` prints every vibration for a set of presses. How it feels, only a real phone shows.

## Full screen and the frame: what breaks it

A browser leaves full screen at every page load. So the outer window stays, and pages open in a frame (`#pa-frame`) inside it.

- **Links:** plain `<a href>` and `location.href` just work. From a script you may use `GrugPhone.go('/address/')`. Never write `target="_top"`, `window.top.location`, or a
  "leave the frame" script. Other sites open in a new tab by themselves.
- **"Am I in a frame?"** `window.top !== window` is normal here. Don't hide things or refuse to run because of it.
- **Downloads** from a blob or with `download` work in the frame.
- **File pickers** may end full screen: use a real `<input type="file">`.
- **Typing:** test with the keyboard open: the field must stay in view.
- **Dialogs:** use `<dialog>` or `.mk-sheet`. Never `alert`, `confirm` or `prompt`: they can end full screen.
- **Your own full screen button:** put your element in full screen, and leave with `document.exitFullscreen()` only if your element is the one in it.
- **3D and sound** stop when the page is left. Save the visitor's work as it changes, not on leaving. Never reload a page to fix its layout.
- **A strict `Content-Security-Policy`** in a page's `<meta>` is widened by the middleware (`phonePolicy`). If you write one, check the page on a phone size.
- **The Avatar Maker (`/avatar-maker/`) and the skin converter (`/roblox-to-minecraft/convert/`) are apps of their own**, with their own manifests and service workers. They open outside
  the frame and have no install bar (`OWN`). Leave that as it is.
- **No service worker for the whole site.** The install dialog doesn't need one, and one could serve old pages.

## Never

- Change `PHONE`, the frame or the bar for the sake of one page. Fix the page.
- Bring the full screen box back, or lay anything else over a page that asks for full screen or for installing.
- Put the install bar on computers or tablets, or anything that loads there because of phones.
- Call `navigator.vibrate` in a page.
- Add a second bottom bar, a floating button over a maker's buttons, or a pop-up on arrival.

## The check, before every push that touches a page

```
cd src/phone
npm install                                  # once
node check.mjs /your-page/ /another-page/    # with no pages: the most important ones
```

After a change to the tabs, the frame, the chat or the store: `node swipe.mjs`. After a change to a tool's download or to `app-install.js`: `node demo.mjs`.

It opens each page at 390 x 844 (from another page, in the frame), at 360 x 640 (first page) and at 1440 x 810, and prints what is wrong. Then **open
`src/phone/out/look.png` and look at it**: is every button in view, does any text run into another, is there a picture for every choice, does it match the maker
beside it? A page can pass the numbers and still be ugly. No bundled browser on your system? `CHROME=/path/to/chrome node check.mjs …`

Test pages by hand at `node src/phone/serve.mjs 8123`. Work on a branch: Cloudflare gives it a link (`https://<branch>.grugdigital.pages.dev/`) that opens on a real phone.
What only a real phone shows: the install dialog, the phone's own Back, the keyboard, how smooth it is.
