// Other reading: at exactly 5 minutes the cancel window has closed.
export function canCancel(placedAt: string, now: string): boolean {
  const m = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));
  return m(now) - m(placedAt) < 5;
}
