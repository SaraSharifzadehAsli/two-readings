import { describe, it, expect } from "vitest";
import { payAfterCoupon } from "subject";

describe("payAfterCoupon", () => {
  describe("discount without a delivery fee", () => {
    it.each([
      { itemsTotal: 200_000, percent: 10, expected: 180_000 },
      { itemsTotal: 80_000, percent: 25, expected: 60_000 },
      { itemsTotal: 200_000, percent: 0, expected: 200_000 },
      { itemsTotal: 200_000, percent: 100, expected: 0 },
      { itemsTotal: 0, percent: 50, expected: 0 },
    ])("$percent% off $itemsTotal leaves $expected", ({ itemsTotal, percent, expected }) => {
      expect(payAfterCoupon(itemsTotal, 0, percent)).toBe(expected);
    });
  });

  describe("rounding", () => {
    it("rounds a fractional discount down", () => {
      // discount is 99.9, rounded down to 99
      expect(payAfterCoupon(999, 0, 10)).toBe(900);
    });

    it("rounds a half-toman discount down", () => {
      // discount is 500.5, rounded down to 500
      expect(payAfterCoupon(1001, 0, 50)).toBe(501);
    });

    it("gives no discount when it would be under one toman", () => {
      expect(payAfterCoupon(99, 0, 1)).toBe(99);
    });
  });

  describe("delivery fee", () => {
    it("adds the fee when there is no discount", () => {
      expect(payAfterCoupon(200_000, 30_000, 0)).toBe(230_000);
    });

    // Current behavior: the coupon applies to items only
    it("does not discount the delivery fee", () => {
      expect(payAfterCoupon(200_000, 30_000, 10)).toBe(210_000);
    });

    it("still charges the delivery fee with a 100% coupon", () => {
      expect(payAfterCoupon(200_000, 30_000, 100)).toBe(30_000);
    });
  });
});
