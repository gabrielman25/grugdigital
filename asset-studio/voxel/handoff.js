// Experimental Chrome/Edge file handoff. This does not open Studio or
// assume the receiving OS/app accepts virtual files. No path, clipboard,
// third-party URL or script payload is produced here.
const safe = /^[-A-Za-z0-9]{1,128}\.rbxmx$/;
const grace = 120000;
export function studioDrag(stage, download, current) {
  const handle = document.createElement('button');
  handle.className = 'mx-drag';
  handle.type = 'button';
  handle.hidden = true;
  handle.draggable = false;
  handle.title =
    'Experimental on Windows Chrome and Edge. Drag to Roblox Studio, or click to download the file.';
  handle.setAttribute(
    'aria-label',
    'Drag into Studio, experimental. Click or press Enter to download the same model.'
  );
  handle.innerHTML =
    '<canvas width="152" height="152" aria-hidden="true"></canvas><span>Drag into Studio<small>Experimental</small></span>';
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
  handle.ondragstart = (e) => {
    e.stopPropagation();
    const bundle = active;
    if (!bundle || !current(bundle.key) || !e.dataTransfer || !safe.test(bundle.name)) {
      e.preventDefault();
      return;
    }
    const url = URL.createObjectURL(bundle.file);
    try {
      e.dataTransfer.effectAllowed = 'copy';
      e.dataTransfer.setData('DownloadURL', 'application/octet-stream:' + bundle.name + ':' + url);
    } catch {
      URL.revokeObjectURL(url);
      e.preventDefault();
      return;
    }
    // The receiving application can read the stream after dragend. Give
    // its copy time to finish even when the selection has since changed.
    handle.addEventListener(
      'dragend',
      () => {
        setTimeout(() => URL.revokeObjectURL(url), grace);
      },
      { once: true }
    );
  };
  return {
    clear,
    get(key) {
      return active?.key === key && current(key) ? active : null;
    },
    ready(key, file, name, image) {
      if (!current(key) || !safe.test(name) || !(file instanceof Blob) || !file.size) return;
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
