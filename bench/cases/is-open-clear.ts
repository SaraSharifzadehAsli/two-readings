/**
 * Returns true if the restaurant is open at the given time: from `open` (included)
 * until `close` (not included), so at the closing time itself it is closed.
 * All times are "HH:MM" strings on the same day; opening hours never cross midnight.
 */
export function isOpen(open: string, close: string, time: string): boolean {
  const m = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));
  return m(open) <= m(time) && m(time) < m(close);
}
