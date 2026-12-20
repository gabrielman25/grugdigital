#!/usr/bin/env python3
"""The itch.io build of the Katy ISD Calendar 26-27 Countdown (katy/README.md).

One index.html in a zip: katy/app.js inlined, reading the live dates and events from grugdigital.com/katy/
(served with CORS by _headers) and keeping a copy of both files for when the site can't be reached.
Its own small stylesheet in the brand kit's colours and fonts, so the zip doesn't carry the whole kit.

    python3 src/katy/itch.py OUT.zip
"""
import json, pathlib, sys, zipfile

ROOT = pathlib.Path(__file__).resolve().parents[2]
K = ROOT / 'katy'

CSS = r"""
:root{--paper:#EFEFEF;--ink:#1F1A17;--yellow:#FFC833}
*{box-sizing:border-box;min-width:0}
html,body{margin:0;background:var(--paper);color:var(--ink);font:16px/1.5 'Schibsted Grotesk',system-ui,sans-serif}
[data-g-accent=teal]{--a:#4FD8C4;--on:#1F1A17;--deep:#0E7A6C}
[data-g-accent=pink]{--a:#FF8FC2;--on:#1F1A17;--deep:#B03A78}
[data-g-accent=orange]{--a:#EF5023;--on:#1F1A17;--deep:#B5340F}
[data-g-accent=purple]{--a:#6C00FF;--on:#fff;--deep:#6C00FF}
[data-g-accent=green]{--a:#2C7D46;--on:#fff;--deep:#2C7D46}
[data-g-accent=blue]{--a:#2F4BE0;--on:#fff;--deep:#2F4BE0}
[data-g-accent=lime]{--a:#9BE338;--on:#1F1A17;--deep:#4E8A12}
header{background:var(--yellow) repeating-conic-gradient(#0000 0 25%,#0000000d 0 50%) 0 0/64px 64px;text-align:center;padding:28px 16px 36px}
.k-label{margin:0;font-weight:800;font-size:20px}
.k-big{margin:0;font-family:Fredoka,ui-rounded,sans-serif;font-weight:700;line-height:.95;font-size:clamp(84px,26vw,150px)}
.k-big small{font-size:.32em;font-weight:600}
.k-what{margin:8px 0 0;font-weight:700;font-size:20px}
main{max-width:720px;margin:0 auto;padding:22px 16px 28px}
h2{font-size:26px;margin:30px 0 14px}
.g-grid{display:grid;gap:18px}
.k-facts,.k-list{grid-template-columns:repeat(2,minmax(0,1fr))}
@media(max-width:520px){.k-list{grid-template-columns:minmax(0,1fr)}}
.g-cover{background:var(--a);color:var(--on);border-radius:10px;aspect-ratio:5/2;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;text-align:center;padding:8px}
.k-facts .g-cover{aspect-ratio:5/3}
.g-title{margin:8px 0 0;text-align:center;font-size:16px;font-weight:400}
.g-title b{display:block;color:var(--deep);font-weight:700}
.k-days{font-family:Fredoka,ui-rounded,sans-serif;font-weight:700;font-size:clamp(30px,7vw,46px);line-height:1}
.k-days small{font-size:.45em;font-weight:600}
.k-when{font-weight:700;font-size:14px}
.k-events{display:grid;gap:12px}
.k-ev{display:grid;grid-template-columns:72px minmax(0,1fr);gap:14px;align-items:center;background:#fff;border-radius:10px;padding:12px 14px}
.k-date{display:grid;place-items:center;aspect-ratio:1;border-radius:8px;background:var(--a);color:var(--on);line-height:1;text-align:center}
.k-date b{font-family:Fredoka,ui-rounded,sans-serif;font-size:27px}
.k-date span{font-size:13px;font-weight:800}
.k-ev h3{margin:0;font-size:18px}.k-ev p{margin:2px 0 0;font-size:14px}
.card{background:#fff;border-radius:16px;padding:22px 16px;text-align:center;margin-top:30px}
.card h2{margin:0 0 14px}
button{font:800 17px 'Schibsted Grotesk',sans-serif;background:var(--ink);color:#fff;border:0;border-radius:999px;padding:13px 24px;min-height:48px;cursor:pointer}
button:focus-visible{outline:3px solid #2F4BE0;outline-offset:3px}
.k-note{font-size:13px;margin:14px 0 0}
a{color:#2F4BE0;font-weight:700}
@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
"""

BODY = """
<header>
  <p class="k-label" id="kLabel">Next break</p>
  <p class="k-big"><span id="kNum">…</span> <small id="kUnit">days</small></p>
  <p class="k-what" id="kWhat"></p>
</header>
<main>
  <div class="g-grid k-facts" id="kFacts"></div>
  <section aria-labelledby="h-next">
    <h2 id="h-next">Days off</h2>
    <div class="g-grid k-list" id="kBreaks"></div>
  </section>
  <section aria-labelledby="h-events" id="kEventsSec" hidden>
    <h2 id="h-events">Things to do in Katy</h2>
    <div class="k-events" id="kEvents"></div>
  </section>
  <div class="card">
    <h2>Put it on your phone</h2>
    <button type="button" id="kIcs">Add to my calendar</button>
    <p class="k-note">Unofficial. Dates from the Katy ISD 2026-27 calendar. Always check <a href="https://www.katyisd.org/" target="_blank" rel="noopener">katyisd.org</a>.<br>Made by <a href="https://grugdigital.com/" target="_blank" rel="noopener">Grug Digital</a>. Not made by or connected with Katy ISD.</p>
  </div>
</main>
"""


def build(out):
    dates = json.loads((K / 'dates.json').read_text())
    events = json.loads((K / 'events.json').read_text())
    app = (K / 'app.js').read_text()
    fallback = json.dumps({'dates.json': dates, 'events.json': events}, separators=(',', ':'))
    html = f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Katy ISD Calendar 26-27 Countdown</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@600;700&family=Schibsted+Grotesk:wght@400;700;800&display=swap" rel="stylesheet">
<style>{CSS}</style>
</head>
<body>
{BODY}
<script>window.KATY_BASE='https://grugdigital.com/katy/';window.KATY_FALLBACK={fallback};</script>
<script>{app}</script>
</body>
</html>
"""
    out = pathlib.Path(out)
    with zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED) as z:
        z.writestr('index.html', html)
    (out.parent / 'index.html').write_text(html)
    print(out, out.stat().st_size, 'bytes')


if __name__ == '__main__':
    build(sys.argv[1] if len(sys.argv) > 1 else 'katy-itch.zip')
