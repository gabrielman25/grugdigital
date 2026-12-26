/* About Megan is a static explainer in the native Studio About view.
   Keep the generator bundle untouched and use its existing hash routing. */
(() => {
  const host = document.getElementById('studio');
  if (!host) return;
  const boot = () => {
    const root = host.shadowRoot;
    if (!root) return false;
    const style = document.createElement('style');
    style.textContent = `
      .hd .mg-info{display:inline-flex;align-items:center;justify-content:center;flex:none;min-height:40px;padding:0 12px;border:1px solid var(--line,var(--soft));border-radius:999px;background:var(--card);color:var(--text);font:inherit;font-size:13px;font-weight:650;text-decoration:none;white-space:nowrap}
      .hd .mg-info:hover,.chat[data-view=about] .hd .mg-info{background:var(--me,var(--soft))}
      .hd .mg-info:focus-visible{outline:2px solid var(--text);outline-offset:2px}
      .hd .mg-back[hidden]{display:none}
      .chat[data-view=about] .about.mg-explainer{display:flex;flex:1;min-height:0;overflow:hidden;padding:65px 0 0}
      .mg-explainer iframe{display:block;width:100%;height:100%;border:0;background:#F5EFE3;flex:1;min-height:0}
      @container(max-width:760px){.chat[data-view=about] .about.mg-explainer{padding:0}.hd .mg-info{min-height:38px;padding:0 10px;font-size:12px}}
      @container(max-width:500px){.hd .brand .name{display:none}.hd{gap:5px}.hd .mg-info{padding:0 8px}.chat[data-view=about] .hd .nw{display:none}}
      @container(max-width:350px){.hd .nw{display:none}}
    `;
    root.append(style);
    let lastChat = '#ask', scheduled = false;
    function sync() {
      scheduled = false;
      const launcher = root.querySelector('.nav .ask');
      if (launcher && launcher.getAttribute('aria-label') !== 'Talk to Megan, the 3D asset maker') launcher.setAttribute('aria-label','Talk to Megan, the 3D asset maker');
      const chat = root.querySelector('.chat');
      if (!chat) return;
      const active = chat.dataset.view === 'about';
      if (/^#ask(?:-|$)/.test(location.hash)) lastChat = location.hash;
      const head = chat.querySelector('.room > .hd'), panel = chat.querySelector('.room > .about');
      const sidebar = chat.querySelector('.rail .ab span');
      if (sidebar && sidebar.textContent !== 'About Megan') sidebar.textContent = 'About Megan';
      if (!head || !panel) return;
      let tab = head.querySelector('.mg-info:not(.mg-back)');
      let back = head.querySelector('.mg-back');
      if (!tab) {
        tab = document.createElement('a');
        tab.className = 'mg-info'; tab.href = '#about'; tab.dataset.go = 'about'; tab.textContent = 'About Megan';
        back = document.createElement('a');
        back.className = 'mg-info mg-back'; back.textContent = 'Chat'; back.hidden = true;
        const gap = head.querySelector('.gap');
        gap.after(back,tab);
      }
      if (back.hidden === active) back.hidden = !active;
      if (back.getAttribute('href') !== lastChat) { back.href=lastChat; back.dataset.go=lastChat.slice(1); }
      if (active && tab.getAttribute('aria-current') !== 'page') tab.setAttribute('aria-current','page');
      if (!active && tab.hasAttribute('aria-current')) tab.removeAttribute('aria-current');
      // Preserve the original About view until the explainer is actually opened.
      if (active && !panel.querySelector('iframe')) {
        const frame = document.createElement('iframe');
        frame.src = new URL('about-megan/', document.baseURI).href;
        frame.title = 'About Megan: how the Asset Studio works';
        panel.classList.add('mg-explainer');
        panel.replaceChildren(frame);
      }
    }
    function queue() { if (!scheduled) { scheduled = true; requestAnimationFrame(sync); } }
    new MutationObserver(queue).observe(root, {childList:true,subtree:true,attributes:true,attributeFilter:['data-view']});
    addEventListener('hashchange',queue);
    sync();
    return true;
  };
  if (!boot()) { let tries=0; const retry=setInterval(()=>{if(boot()||++tries===100)clearInterval(retry);},100); }
})();
