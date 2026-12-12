/**
 * Customers can cancel an order within 5 minutes of placing it.
 * Times are "HH:MM" on the same day; `now` is not before `placedAt`.
 */
export function canCancel(placedAt: string, now: string): boolean {
  const m = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));
  return m(now) - m(placedAt) <= 5;
}
