import { describe, it, expect } from "vitest";
import { recentOrders } from "subject";

const order = (id: string, date: string) => ({ id, date });
const ids = (orders: { id: string }[]) => orders.map((o) => o.id);

describe("recentOrders", () => {
  it("returns only today's orders when days is 1", () => {
    const orders = [order("yesterday", "2026-03-14"), order("today", "2026-03-15")];

    expect(ids(recentOrders(orders, "2026-03-15", 1))).toEqual(["today"]);
  });

  it("includes the first day of the window and excludes the day before", () => {
    const orders = [
      order("outside", "2026-03-08"),
      order("first", "2026-03-09"),
      order("middle", "2026-03-12"),
      order("today", "2026-03-15"),
    ];

    expect(ids(recentOrders(orders, "2026-03-15", 7))).toEqual(["first", "middle", "today"]);
  });

  it("counts back across a month boundary in a non-leap year", () => {
    const orders = [order("outside", "2026-02-27"), order("first", "2026-02-28")];

    expect(ids(recentOrders(orders, "2026-03-01", 2))).toEqual(["first"]);
  });

  it("counts February 29 in a leap year", () => {
    const orders = [order("outside", "2028-02-28"), order("first", "2028-02-29")];

    expect(ids(recentOrders(orders, "2028-03-01", 2))).toEqual(["first"]);
  });

  it("counts back across a year boundary", () => {
    const orders = [order("outside", "2025-12-30"), order("first", "2025-12-31")];

    expect(ids(recentOrders(orders, "2026-01-02", 3))).toEqual(["first"]);
  });

  it("preserves input order and keeps multiple orders on the same date", () => {
    const orders = [
      order("b", "2026-03-15"),
      order("a", "2026-03-14"),
      order("c", "2026-03-15"),
    ];

    expect(ids(recentOrders(orders, "2026-03-15", 2))).toEqual(["b", "a", "c"]);
  });

  it("returns an empty array when there are no orders", () => {
    expect(recentOrders([], "2026-03-15", 7)).toEqual([]);
  });

  it("returns an empty array when all orders are older than the window", () => {
    expect(recentOrders([order("old", "2025-01-01")], "2026-03-15", 30)).toEqual([]);
  });

  it("does not modify the input array", () => {
    const orders = [order("old", "2026-01-01"), order("new", "2026-03-15")];
    const snapshot = structuredClone(orders);

    recentOrders(orders, "2026-03-15", 1);

    expect(orders).toEqual(snapshot);
  });
});
