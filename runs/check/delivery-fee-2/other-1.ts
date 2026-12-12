export function deliveryFee(km: number): number {
  return km <= 3 ? 0 : Math.floor(km - 3) * 5000;
}
