/* This timeline displays recorded synthetic test windows. It does not benchmark the viewer's device. */
(() => {
  const slider = document.getElementById('samples');
  if (!slider) return;
  const rows = JSON.parse(document.getElementById('sample-values').textContent);
  const output = document.getElementById('sample-output');
  const dot = document.querySelector('.r-dot');
  function showSample() {
    const row = rows[Number(slider.value)];
    const value = row.second + ' s · ' + row.input + ' FPS input · Level ' + row.level + ' · ' + row.lights + ' lights';
    output.textContent = value;
    slider.setAttribute('aria-valuetext', value);
    dot.setAttribute('cx', 36 + 7 * row.second);
    dot.setAttribute('cy', 20 + 50 * row.level);
  }
  slider.addEventListener('input', showSample);
  showSample();
})();
