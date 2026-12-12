/**
 * Returns the orders placed in the last `days` days, counting back from `today`.
 * Dates are "YYYY-MM-DD"; `days` >= 1 is a whole number; no order is dated after `today`.
 */
export function recentOrders(orders: { id: string; date: string }[], today: string, days: number) {
  const d = new Date(`${today}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() - (days - 1));
  const from = d.toISOString().slice(0, 10);
  return orders.filter((o) => o.date >= from);
}
