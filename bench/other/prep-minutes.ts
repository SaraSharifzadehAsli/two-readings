// Other reading: an "item" is an order line, so three of the same dish count once.
export function prepMinutes(lines: { prep: number; qty: number }[]): number {
  return Math.max(...lines.map((l) => l.prep)) + 2 * (lines.length - 1);
}
