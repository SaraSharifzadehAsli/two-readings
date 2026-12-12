// Other reading: "until" the expiry date means it stops working when that day begins.
export function couponValid(expires: string, now: string): boolean {
  return now.slice(0, 10) < expires;
}
