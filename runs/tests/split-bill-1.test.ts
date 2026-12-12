import { describe, it, expect } from "vitest";
import { splitBill } from "subject";

const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);
const ascending = (xs: number[]) => [...xs].sort((a, b) => a - b);

describe("splitBill", () => {
  it("splits an exactly divisible total into equal shares", () => {
    expect(splitBill(90_000, 3)).toEqual([30_000, 30_000, 30_000]);
  });

  it("spreads a remainder of one toman to a single person", () => {
    expect(ascending(splitBill(10, 3))).toEqual([3, 3, 4]);
  });

  it("spreads a larger remainder one toman at a time", () => {
    expect(ascending(splitBill(11, 4))).toEqual([2, 3, 3, 3]);
  });

  it("gives the whole bill to a single person", () => {
    expect(splitBill(12_345, 1)).toEqual([12_345]);
  });

  it("returns all zeros for a zero total", () => {
    expect(splitBill(0, 4)).toEqual([0, 0, 0, 0]);
  });

  it("handles a total smaller than the number of people", () => {
    expect(ascending(splitBill(2, 5))).toEqual([0, 0, 0, 1, 1]);
  });

  it("keeps shares whole, even, and adding up to the total", () => {
    for (let total = 0; total <= 100; total++) {
      for (let people = 1; people <= 12; people++) {
        const shares = splitBill(total, people);

        expect(shares).toHaveLength(people);
        expect(shares.every(Number.isInteger)).toBe(true);
        expect(sum(shares)).toBe(total);
        expect(Math.max(...shares) - Math.min(...shares)).toBeLessThanOrEqual(1);
      }
    }
  });
});
