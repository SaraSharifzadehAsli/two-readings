export function payAfterCoupon(itemsTotal: number, deliveryFee: number, percent: number): number {
  const total = itemsTotal + deliveryFee;
  const discount = Math.floor((total * percent) / 100);
  return total - discount;
}
