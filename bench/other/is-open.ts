// Other reading: the restaurant is still open at the closing minute.
export function isOpen(open: string, close: string, time: string): boolean {
  const m = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));
  return m(open) <= m(time) && m(time) <= m(close);
}
