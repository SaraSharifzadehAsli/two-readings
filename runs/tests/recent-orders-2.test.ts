import { describe, it, expect } from "vitest";
import { recentOrders } from "subject";

const order = (date: string, id: string = date) => ({ id, date });
const idsFor = (dates: string[], today: string, days: number) =>
  recentOrders(dates.map((date) => order(date)), today, days).map((o) => o.id);

describe("recentOrders", () => {
  it("returns only today's orders when days is 1", () => {
    expect(idsFor(["2026-06-14", "2026-06-15"], "2026-06-15", 1)).toEqual(["2026-06-15"]);
  });

  it("counts today as one of the days and includes the oldest day in the window", () => {
    expect(idsFor(["2026-06-08", "2026-06-09", "2026-06-15"], "2026-06-15", 7)).toEqual([
      "2026-06-09",
      "2026-06-15",
    ]);
  });

  it("counts back across a month boundary", () => {
    expect(idsFor(["2026-04-29", "2026-04-30", "2026-05-01"], "2026-05-02", 3)).toEqual([
      "2026-04-30",
      "2026-05-01",
    ]);
  });

  it("counts back across a year boundary", () => {
    expect(idsFor(["2025-12-30", "2025-12-31", "2026-01-01"], "2026-01-01", 2)).toEqual([
      "2025-12-31",
      "2026-01-01",
    ]);
  });

  it("counts February 29 in a leap year", () => {
    expect(idsFor(["2028-02-28", "2028-02-29", "2028-03-01"], "2028-03-01", 2)).toEqual([
      "2028-02-29",
      "2028-03-01",
    ]);
  });

  it("goes straight from February 28 to March 1 in a common year", () => {
    expect(idsFor(["2026-02-27", "2026-02-28", "2026-03-01"], "2026-03-01", 2)).toEqual([
      "2026-02-28",
      "2026-03-01",
    ]);
  });

  it("handles a window longer than a year", () => {
    expect(idsFor(["2025-06-11", "2025-06-12"], "2026-06-15", 369)).toEqual(["2025-06-12"]);
  });

  it("returns an empty array when there are no orders", () => {
    expect(recentOrders([], "2026-06-15", 7)).toEqual([]);
  });

  it("returns an empty array when every order is too old", () => {
    expect(idsFor(["2026-01-01", "2026-06-08"], "2026-06-15", 7)).toEqual([]);
  });

  it("preserves input order and keeps orders that share a date", () => {
    const orders = [
      order("2026-06-15", "b"),
      order("2026-06-01", "old"),
      order("2026-06-14", "c"),
      order("2026-06-15", "a"),
    ];
    expect(recentOrders(orders, "2026-06-15", 2)).toEqual([orders[0], orders[2], orders[3]]);
  });

  it("does not mutate the input array", () => {
    const orders = [order("2026-01-01"), order("2026-06-15")];
    const copy = structuredClone(orders);
    recentOrders(orders, "2026-06-15", 1);
    expect(orders).toEqual(copy);
  });
});
