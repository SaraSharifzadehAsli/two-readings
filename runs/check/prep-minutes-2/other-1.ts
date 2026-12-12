export function prepMinutes(lines: { prep: number; qty: number }[]): number {
  const extras = lines.reduce((sum, l) => sum + (l.qty - 1), 0);
  return Math.max(...lines.map((l) => l.prep)) + 2 * extras;
}
