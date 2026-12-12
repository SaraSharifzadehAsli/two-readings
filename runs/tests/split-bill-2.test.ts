import { describe, it, expect } from "vitest";
import { splitBill } from "subject";

const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);
// The docs don't say who pays the leftover toman, so compare amounts regardless of order.
const sorted = (xs: number[]) => [...xs].sort((a, b) => a - b);

describe("splitBill", () => {
  it("splits a divisible total into equal shares", () => {
    expect(splitBill(90_000, 3)).toEqual([30_000, 30_000, 30_000]);
  });

  it("spreads a remainder one toman at a time", () => {
    expect(sorted(splitBill(100, 3))).toEqual([33, 33, 34]);
    expect(sorted(splitBill(11, 4))).toEqual([2, 3, 3, 3]);
  });

  it("gives the whole bill to a single person", () => {
    expect(splitBill(12_345, 1)).toEqual([12_345]);
  });

  it("returns all zeros for a zero bill", () => {
    expect(splitBill(0, 4)).toEqual([0, 0, 0, 0]);
  });

  it("handles fewer toman than people", () => {
    expect(sorted(splitBill(2, 5))).toEqual([0, 0, 0, 1, 1]);
  });

  it("handles a large total", () => {
    expect(sorted(splitBill(1_000_000_000_001, 2))).toEqual([
      500_000_000_000,
      500_000_000_001,
    ]);
  });

  it("is whole, even and exact across many inputs", () => {
    for (let total = 0; total <= 200; total++) {
      for (let people = 1; people <= 20; people++) {
        const shares = splitBill(total, people);

        expect(shares).toHaveLength(people);
        expect(shares.every((s) => Number.isInteger(s) && s >= 0)).toBe(true);
        expect(sum(shares)).toBe(total);
        expect(Math.max(...shares) - Math.min(...shares)).toBeLessThanOrEqual(1);
      }
    }
  });
});
