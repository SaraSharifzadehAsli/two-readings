export function recentOrders(orders: { id: string; date: string }[], today: string, days: number) {
  const d = new Date(`${today}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() - days);
  const from = d.toISOString().slice(0, 10);
  return orders.filter((o) => o.date >= from);
}
