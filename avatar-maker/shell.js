/* ===== Grug Avatar Maker: the app's shell (one source: src/avatar-maker/shell.js) =====
   AMShell.fill(bar, page): turns a header into the app's band: the pattern, the kit's tile logo and the app's name, and
   the Avatar | Characters tabs. build.py puts this into app.html and copies it to avatar-maker/shell.js for
   characters.html. Needs the brand kit runtime (window.GRUG) for the logo and the icons. */
window.AMShell = {
  fill(bar, page) {
    if (!bar || bar.querySelector('.am-tabs')) return;
    bar.classList.add('am-band', 'g-has-pattern');
    const pat = document.createElement('div'); pat.className = 'g-pattern'; pat.setAttribute('data-g-pattern', 'diamond'); pat.setAttribute('aria-hidden', 'true');
    let tile = ''; try { tile = window.GRUG && GRUG.logo ? GRUG.logo('tile', 'ink') : ''; } catch (e) {}
    const id = document.createElement('a'); id.className = 'am-id'; id.href = 'app.html'; id.setAttribute('aria-label', 'Grug Avatar Maker');
    id.innerHTML = `<span class="am-tile" aria-hidden="true">${tile}</span><b>Avatar Maker</b>`;
    const tabs = document.createElement('nav'); tabs.className = 'am-tabs'; tabs.setAttribute('aria-label', 'App');
    tabs.innerHTML = [['app', 'app.html', 'Avatar', 'person'], ['characters', 'characters.html', 'Characters', 'people']]
      .map(([k, href, word, icon]) => `<a href="${href}"${k === page ? ' class="on" aria-current="page"' : ''}><i data-g-icon="${icon}"></i>${word}</a>`).join('');
    bar.prepend(pat, id, tabs);
    try { if (window.GRUG && GRUG.hydrate) GRUG.hydrate(bar); } catch (e) {}
  }
};
