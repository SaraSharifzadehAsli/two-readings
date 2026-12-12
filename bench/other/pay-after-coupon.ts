// Other reading: the order total includes the delivery fee, so the fee is discounted too.
export function payAfterCoupon(itemsTotal: number, deliveryFee: number, percent: number): number {
  const total = itemsTotal + deliveryFee;
  return total - Math.floor((total * percent) / 100);
}
