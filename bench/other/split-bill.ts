// Other reading: the toman left over is paid by the last friends, not the first.
export function splitBill(total: number, people: number): number[] {
  const base = Math.floor(total / people);
  const extra = total - base * people;
  return Array.from({ length: people }, (_, i) => base + (i >= people - extra ? 1 : 0));
}
