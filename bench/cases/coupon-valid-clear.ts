/**
 * Returns true if a coupon can still be used.
 * A coupon can be used up to and including its expiry date (until 23:59 that day).
 * `expires` is "YYYY-MM-DD"; `now` is "YYYY-MM-DDTHH:MM" in the same time zone.
 */
export function couponValid(expires: string, now: string): boolean {
  return now.slice(0, 10) <= expires;
}
