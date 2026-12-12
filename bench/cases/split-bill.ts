/**
 * Splits a bill of `total` toman evenly between `people` friends, in whole toman.
 * Returns how much each person pays, in the order of the friends; the amounts add up to `total`.
 * `total` >= 0 and `people` >= 1 are whole numbers.
 */
export function splitBill(total: number, people: number): number[] {
  const base = Math.floor(total / people);
  const extra = total - base * people;
  return Array.from({ length: people }, (_, i) => base + (i < extra ? 1 : 0));
}
