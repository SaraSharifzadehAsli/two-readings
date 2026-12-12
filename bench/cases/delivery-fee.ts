/**
 * Delivery fee in toman for a trip of `km` kilometres (km >= 0).
 * The first 3 km are free; each extra kilometre costs 5,000 toman.
 */
export function deliveryFee(km: number): number {
  return km <= 3 ? 0 : Math.ceil(km - 3) * 5000;
}
