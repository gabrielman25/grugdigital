// The finished file to the visitor's device. On our own pages the browser downloads it (Android too); inside a claude.ai page only its own way of saving works.
let claude; const inClaude = () => typeof window.claude?.use === 'function'; if (inClaude()) claude = window.claude.use('downloads').catch(() => null);
// 'saved', 'no' (they said no), or 'cannot'
export async function save(name, bytes) {
  const blob = new Blob([bytes], { type: 'application/pdf' });
  if (inClaude()) { const d = await claude; if (!d) return 'cannot'; try { await d.save({ filename: name, data: blob }); return 'saved'; } catch (e) { return e?.code === 'declined' || e?.code === 'rate_limited' ? 'no' : 'cannot'; } }
  const a = document.createElement('a'), url = URL.createObjectURL(blob); a.href = url; a.download = name; a.style.display = 'none'; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 60000); return 'saved';
}
