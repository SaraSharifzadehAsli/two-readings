export function prepMinutes(lines: { prep: number; qty: number }[]): number {
  return Math.max(...lines.map((l) => l.prep)) + 2 * (lines.length - 1);
}
