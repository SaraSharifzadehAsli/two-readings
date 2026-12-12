/**
 * Delivery fee in toman for a trip of `km` kilometres (km >= 0).
 * The first 3 km are free; after that, every started kilometre costs 5,000 toman
 * (so 3.2 km costs 5,000 and 4.5 km costs 10,000).
 */
export function deliveryFee(km: number): number {
  return km <= 3 ? 0 : Math.ceil(km - 3) * 5000;
}
