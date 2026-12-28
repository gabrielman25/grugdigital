import { GUIDE, preference, remember } from './preferences.js';

export function shouldGuide() {
  return preference(GUIDE) !== 'hide';
}

export function welcome(app, show, trigger) {
  const d = show(
    'From cart to Roblox Studio',
    `
   <p class="mc-intro">Four steps to editable Parts. No mesh upload or converter.</p>
   <ol class="mc-steps">
     <li><div><b>Pick your models</b><p>Choose Add on each asset. Open the bag to see your cart.</p></div>
       <div class="mc-demo mc-bag" aria-hidden="true"><span>${app.iconOf('plus')} Add</span><i>→</i><span>${app.iconOf('shopping_bag')} 2</span></div></li>
     <li><div><b>Check out</b><p>Download one baseplate, or choose separate .rbxmx files. Unlock licensed items first.</p></div>
       <div class="mc-demo mc-select" aria-hidden="true"><span>One baseplate</span><span>Separate models</span></div></li>
     <li><div><b>Find the file</b><p>Check the browser’s Downloads list or your Downloads folder. Use the file on your Studio computer.</p></div>
       <div class="mc-demo mc-folder" aria-hidden="true"><span>${app.iconOf('arrow_down_to_line')} Downloads</span><span>Grug-…rbxmx</span></div></li>
     <li><div><b>Insert in Studio</b><p>Open a place. In Explorer, right-click Workspace, choose <strong>Insert From File…</strong> and select the file. Press <strong>F</strong> to frame it.</p></div>
       <div class="mc-demo mc-explorer" aria-hidden="true"><span>Explorer</span><span>⌄ Workspace</span><span>Insert From File…</span></div></li>
   </ol>
   <p class="mc-small">Illustrated steps. You can also try dragging the file from Downloads into the 3D view. Direct dragging hasn’t been verified in Studio.</p>
   <p class="mc-small">Each model is a static pose made of anchored Parts. Expand it to edit the blocks. The R6 guide stays in the preview.</p>
   <p class="mc-error" hidden role="alert"></p>
   <div class="mc-dismiss"><button class="btn go" data-mc-ok>OK</button><button class="mx-link" data-mc-never>Don't show again</button></div>`,
    '[data-mc-ok]',
    trigger
  );
  d.classList.add('mc-tour');
  d.querySelector('[data-mc-ok]').onclick = () => d.close();
  d.querySelector('[data-mc-never]').onclick = () => {
    if (remember(GUIDE, 'hide')) d.close();
    else {
      const msg = d.querySelector('.mc-error');
      msg.hidden = false;
      msg.textContent = 'This browser couldn’t remember that choice. OK closes the guide for now.';
    }
  };
  return d;
}
