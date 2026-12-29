import { dragFile } from './desktop.js';
export function studioDrag(stage, download, current, grant) {
  const handle = document.createElement('button');
  handle.className = 'mx-drag';
  handle.type = 'button';
  handle.hidden = true;
  handle.draggable = false;
  handle.title =
    'Drag to your Windows desktop or click to download. Import the file separately into Studio.';
  handle.setAttribute(
    'aria-label',
    'Drag to desktop. Click or press Enter to download the same model.'
  );
  handle.innerHTML =
    '<canvas width="152" height="152" aria-hidden="true"></canvas><span>Drag to desktop<small>.rbxmx</small></span>';
  const art = handle.querySelector('canvas');
  stage.append(handle);
  let active,
    first = true;
  function clear() {
    active = null;
    handle.hidden = true;
    handle.draggable = false;
    delete handle.dataset.ready;
  }
  handle.onclick = () => {
    if (active && current(active.key)) download.click();
  };
  handle.onpointerenter = handle.onpointerdown = handle.onfocus = () => grant.verify();
  handle.ondragstart = (e) => dragFile(e, active && current(active.key) ? active : null);
  return {
    clear,
    get(key) {
      return active?.key === key && current(key) ? active : null;
    },
    ready(key, file, name, image) {
      if (!current(key) || !(file instanceof Blob) || !file.size) return;
      const ctx = art.getContext('2d');
      ctx.clearRect(0, 0, art.width, art.height);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(image, 0, 0, art.width, art.height);
      active = { key, file, name };
      handle.hidden = false;
      handle.draggable = true;
      handle.dataset.ready = 'true';
      if (first && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        handle.animate?.(
          [
            { transform: 'translateY(0) rotate(0)' },
            { transform: 'translateY(-3px) rotate(-4deg)' },
            { transform: 'translateY(-2px) rotate(3deg)' },
            { transform: 'translateY(-1px) rotate(-1deg)' },
            { transform: 'translateY(0) rotate(0)' },
          ],
          { duration: 480, iterations: 1, easing: 'ease-in-out' }
        );
      }
      first = false;
    },
    dispose() {
      clear();
      handle.remove();
    },
  };
}
