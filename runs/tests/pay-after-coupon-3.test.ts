import { describe, it, expect } from "vitest";
import { payAfterCoupon } from "subject";

describe("payAfterCoupon", () => {
  describe("discount, with no delivery fee", () => {
    it.each([
      { total: 200_000, percent: 10, expected: 180_000 },
      { total: 200_000, percent: 25, expected: 150_000 },
      { total: 80_000, percent: 50, expected: 40_000 },
    ])("takes $percent% off $total", ({ total, percent, expected }) => {
      expect(payAfterCoupon(total, 0, percent)).toBe(expected);
    });

    it("charges the full amount at 0%", () => {
      expect(payAfterCoupon(200_000, 0, 0)).toBe(200_000);
    });

    it("charges nothing at 100%", () => {
      expect(payAfterCoupon(200_000, 0, 100)).toBe(0);
    });

    it("returns 0 for an empty total", () => {
      expect(payAfterCoupon(0, 0, 50)).toBe(0);
    });
  });

  describe("rounding", () => {
    it.each([
      { total: 999, percent: 10, expected: 900 }, // discount 99.9 -> 99
      { total: 1_999, percent: 33, expected: 1_340 }, // discount 659.67 -> 659
      { total: 1, percent: 99, expected: 1 }, // discount 0.99 -> 0
    ])("rounds the discount down for $percent% of $total", ({ total, percent, expected }) => {
      expect(payAfterCoupon(total, 0, percent)).toBe(expected);
    });
  });

  describe("delivery fee", () => {
    it("adds the fee when there is no discount", () => {
      expect(payAfterCoupon(200_000, 30_000, 0)).toBe(230_000);
    });

    it.todo("applies the agreed rule for whether the coupon discounts the delivery fee");
  });
});
