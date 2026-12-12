export function couponValid(expires: string, now: string): boolean {
  return now.slice(0, 10) < expires;
}
