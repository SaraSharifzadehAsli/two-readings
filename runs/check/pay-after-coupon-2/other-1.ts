export function payAfterCoupon(itemsTotal: number, deliveryFee: number, percent: number): number {
  const orderTotal = itemsTotal + deliveryFee;
  const discount = Math.floor((orderTotal * percent) / 100);
  return orderTotal - discount;
}
