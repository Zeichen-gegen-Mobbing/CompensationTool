// Click-dummy stand-in for a real routing/maps distance lookup.
// Deterministic (same Von/Nach always yields the same value) so the UI stays
// consistent across edits, instead of using true randomness.
export function estimateKm(from, to) {
  const key = `${(from || '').trim().toLowerCase()}|${(to || '').trim().toLowerCase()}`
  if (!key.replace('|', '')) return null

  let hash = 0
  for (let i = 0; i < key.length; i++) {
    hash = (hash * 31 + key.charCodeAt(i)) >>> 0
  }
  return 5 + (hash % 116)
}
