/* The suggestions bar (the owner's call, December 2026): a slim bar fixed to the bottom of the storefront pages, from
   Jub (the owner, "Jub" on itch.io), with his Discord username to copy. Tapping it opens a short note. For people who
   answered the itch.io survey (/skins/: grug.itch.survey, and what they play in grug.rtm.v1), the note shows their
   answers as they arrive in the staff's Discord channel (functions/api/hello.js: keep SAID and PLAYED in step with its
   SURVEY and the Plays line), and it opens by itself the first time a page shows after the survey (grug.jub.v1). Its round
   button (the owner's call) is a red X while the note is open, which folds it down to the bar, and a blue up arrow
   while it is folded, which opens it.
   On a computer it starts as a small round Discord button in the bottom right corner (the owner's call, December 30,
   2026), so it covers nothing: pressing it opens the bar, and the bar's X puts the button back. Phones keep the bar.
   A page that must keep its bottom edge clear (/skins/) has an element with data-gj-host: the folded bar is a small pill
   in there, and opens as the usual note.
   A page needs <link rel="stylesheet" href="/static/grug/jub.css"> and <script src="/static/grug/jub.js" defer></script>. */
(function () {
  var NAME = 'jubgolf';
  var SAID = { convert: 'Convert their Roblox avatar', skin: 'Looking for a Minecraft skin', play: 'Play a game', assets: 'Looking for game assets', curious: 'Just curious' };
  var PLAYED = { roblox: 'Roblox', minecraft: 'Minecraft', both: 'Both' };
  var read = function (k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var ICON = 'M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z';
  var phone = function () { return document.documentElement.classList.contains('pa'); };
  var bar = null;

  function draw() {
    var sv = read('grug.itch.survey'), why = sv && Array.isArray(sv.why) ? sv.why.filter(function (k) { return SAID[k]; }) : [];
    var plays = (read('grug.rtm.v1') || {}).plays, seen = read('grug.jub.v1') || {};
    var took = why.length > 0, open = took && !seen.shown;
    if (!bar) { bar = document.createElement('aside'); bar.className = 'gj'; bar.setAttribute('aria-label', 'Suggestions'); (document.querySelector('[data-gj-host]') || document.body).appendChild(bar); document.documentElement.classList.add('gj-on'); }
    var floats = !bar.closest('[data-gj-host]');
    bar.innerHTML = (floats ? '<button class="gj-dot" type="button" style="display:none" aria-expanded="false" aria-label="Suggestions? DM me on Discord"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="' + ICON + '"/></svg></button>' : '') +
      '<button class="gj-x" type="button" aria-controls="gjBody"><span></span><span></span><i data-g-icon="arrow_right"></i></button>' +
      '<div class="gj-bar"><button class="gj-toggle" type="button" aria-expanded="' + open + '" aria-controls="gjBody"><span class="gj-av" aria-hidden="true">J</span><b>Suggestions?<span> DM me on Discord</span></b></button>' +
      '<button class="gj-name" type="button" aria-label="Copy the Discord username ' + NAME + '"><i data-g-icon="speech_bubble"></i>' + NAME + '<span>Copy</span></button></div>' +
      '<div class="gj-body" id="gjBody"' + (open ? '' : ' hidden') + '>' +
        '<h2>Hi, it’s Jub from itch.io</h2>' +
        (took ? '<p>Your answers went straight to my Discord. This is what I got:</p><div class="gj-card"><b>Roblox to Minecraft</b>' +
          '<span>\u{1F4DD} <b>Survey:</b> ' + esc(why.map(function (k) { return SAID[k]; }).join(', ')) + '</span>' +
          '<span>\u{1F3AE} <b>Plays:</b> ' + esc(PLAYED[plays] || '\u2014') + '</span>' +
          '<a href="/privacy.html#activity">What else it shows</a></div>' : '') +
        '<p>I genuinely want to make useful tools for people just like you. My Discord DMs are always open.</p>' +
        '<div class="gj-row"><button class="g-btn g-btn--ink gj-copy" type="button"><i data-g-icon="link"></i>Copy ' + NAME + '</button>' +
        '<a class="g-btn" data-g-accent="blue" href="https://discord.com/app" target="_blank" rel="noopener"><i data-g-icon="speech_bubble"></i>Open Discord</a></div>' +
      '</div>';
    if (window.GRUG && GRUG.hydrate) GRUG.hydrate(bar);
    if (open) { seen.shown = true; try { localStorage.setItem('grug.jub.v1', JSON.stringify(seen)); } catch (e) {} }
    var body = bar.querySelector('.gj-body'), tg = bar.querySelector('.gj-toggle');
    var x = bar.querySelector('.gj-x');
    var set = function (on) { body.hidden = !on; tg.setAttribute('aria-expanded', String(on)); x.setAttribute('aria-expanded', String(on)); x.setAttribute('aria-label', on || floats && !phone() ? 'Close' : 'Open'); bar.classList.toggle('is-open', on); };
    set(open);
    tg.onclick = x.onclick = function () { set(body.hidden); };
    if (floats) {
      var dot = bar.querySelector('.gj-dot');
      var small = function (on) { bar.classList.toggle('is-small', on); };
      small(true);
      dot.onclick = function () { set(false); small(false); x.focus({ preventScroll: true }); };
      x.onclick = function () { if (phone()) return set(body.hidden); set(false); small(true); dot.focus({ preventScroll: true }); };
      bar.onkeydown = function (e) { if (e.key === 'Escape' && !phone() && !bar.classList.contains('is-small')) x.onclick(); };
    }
    bar.querySelectorAll('.gj-name,.gj-copy').forEach(function (b) {
      b.onclick = function () {
        var ok = function () { if (window.GRUG && GRUG.toast) GRUG.toast('Copied ' + NAME); };
        if (navigator.clipboard) navigator.clipboard.writeText(NAME).then(ok, function () { if (window.GRUG && GRUG.said) GRUG.said(NAME, { bad: true }); }); else ok();
      };
    });
  }
  window.GrugJub = { refresh: draw };   // the survey calls this when it is done, so the note opens with the answers
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', draw); else draw();
})();
