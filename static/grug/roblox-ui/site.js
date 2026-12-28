// Keep keyboard shortcuts in the editor from changing the project behind the menu.
// The shared site menu handles Tab, and the close button restores focus to its opener.
window.addEventListener('keydown', event => {
  if (event.key === 'Tab' || !document.documentElement.classList.contains('gm-lock')) return;
  if (event.key === 'Escape') {
    document.querySelector('#gmenu .gm-close')?.click();
    event.preventDefault();
  }
  event.stopPropagation();
}, true);
