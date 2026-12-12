// Other reading: the fee is proportional to the distance past 3 km (rounded to whole toman).
export function deliveryFee(km: number): number {
  return km <= 3 ? 0 : Math.round((km - 3) * 5000);
}
