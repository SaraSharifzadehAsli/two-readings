/**
 * Returns the amount the customer pays after using a percentage coupon.
 * The coupon takes `percent` per cent off the order total.
 * Amounts are whole toman; the discount is rounded down. 0 <= percent <= 100.
 */
export function payAfterCoupon(itemsTotal: number, deliveryFee: number, percent: number): number {
  const discount = Math.floor((itemsTotal * percent) / 100);
  return itemsTotal - discount + deliveryFee;
}
