/**
 * Kitchen preparation time in minutes: the longest preparation time among the
 * dishes, plus 2 minutes for each extra item.
 * Each order line has a dish's preparation time and a quantity >= 1; there is at least one line.
 */
export function prepMinutes(lines: { prep: number; qty: number }[]): number {
  const items = lines.reduce((sum, l) => sum + l.qty, 0);
  return Math.max(...lines.map((l) => l.prep)) + 2 * (items - 1);
}
