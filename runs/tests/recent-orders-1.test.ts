import { describe, it, expect } from "vitest";
import { recentOrders } from "subject";

const order = (id: string, date: string) => ({ id, date });
const ids = (orders: { id: string }[]) => orders.map((o) => o.id);

describe("recentOrders", () => {
  it("returns only today's orders when days is 1", () => {
    const orders = [order("yesterday", "2026-06-14"), order("today", "2026-06-15")];

    expect(ids(recentOrders(orders, "2026-06-15", 1))).toEqual(["today"]);
  });

  it("includes the first day of the window and excludes the day before it", () => {
    const orders = [
      order("outside", "2026-06-08"),
      order("first", "2026-06-09"),
      order("middle", "2026-06-12"),
      order("today", "2026-06-15"),
    ];

    expect(ids(recentOrders(orders, "2026-06-15", 7))).toEqual(["first", "middle", "today"]);
  });

  it.each([
    ["a month boundary", "2026-05-02", 3, "2026-04-30", "2026-04-29"],
    ["a year boundary", "2026-01-02", 3, "2025-12-31", "2025-12-30"],
    ["a leap day", "2028-03-01", 2, "2028-02-29", "2028-02-28"],
    ["the end of February in a non-leap year", "2026-03-01", 2, "2026-02-28", "2026-02-27"],
    ["a 365-day window", "2026-06-15", 365, "2025-06-16", "2025-06-15"],
  ])("counts back correctly across %s", (_label, today, days, first, outside) => {
    const orders = [order("outside", outside), order("first", first)];

    expect(ids(recentOrders(orders, today, days))).toEqual(["first"]);
  });

  it("preserves input order and keeps multiple orders on the same date", () => {
    const orders = [
      order("c", "2026-06-15"),
      order("a", "2026-06-13"),
      order("old", "2026-01-01"),
      order("b", "2026-06-15"),
    ];

    expect(ids(recentOrders(orders, "2026-06-15", 3))).toEqual(["c", "a", "b"]);
  });

  it("returns an empty array when there are no orders", () => {
    expect(recentOrders([], "2026-06-15", 7)).toEqual([]);
  });

  it("returns an empty array when every order is too old", () => {
    expect(recentOrders([order("old", "2026-01-01")], "2026-06-15", 7)).toEqual([]);
  });

  it("does not mutate the input array", () => {
    const orders = [order("old", "2026-01-01"), order("today", "2026-06-15")];
    const snapshot = structuredClone(orders);

    recentOrders(orders, "2026-06-15", 1);

    expect(orders).toEqual(snapshot);
  });
});
