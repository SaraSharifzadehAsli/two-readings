/**
 * Merges delivery time blocks that overlap or touch. Two blocks touch when one
 * starts exactly where the other ends: [1, 3] and [3, 5] merge, [1, 3] and [4, 5] do not.
 * Each block is [start, end] with start <= end, in whole hours.
 * Returns the merged blocks sorted by start.
 */
export function mergeBlocks(blocks: [number, number][]): [number, number][] {
  const sorted = [...blocks].sort((a, b) => a[0] - b[0]);
  const out: [number, number][] = [];
  for (const [s, e] of sorted) {
    const last = out[out.length - 1];
    if (last && s <= last[1]) last[1] = Math.max(last[1], e);
    else out.push([s, e]);
  }
  return out;
}
