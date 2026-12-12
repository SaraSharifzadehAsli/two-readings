/**
 * Returns true if a coupon can still be used.
 * A coupon is valid until its expiry date.
 * `expires` is "YYYY-MM-DD"; `now` is "YYYY-MM-DDTHH:MM" in the same time zone.
 */
export function couponValid(expires: string, now: string): boolean {
  return now.slice(0, 10) <= expires;
}
