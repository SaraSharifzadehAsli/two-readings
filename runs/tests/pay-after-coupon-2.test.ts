import { describe, it, expect } from "vitest";
import { payAfterCoupon } from "subject";

describe("payAfterCoupon", () => {
  describe("discount calculation (no delivery fee)", () => {
    it.each([
      { itemsTotal: 200_000, percent: 10, expected: 180_000 },
      { itemsTotal: 200_000, percent: 25, expected: 150_000 },
      { itemsTotal: 200_000, percent: 0, expected: 200_000 },
      { itemsTotal: 200_000, percent: 100, expected: 0 },
      { itemsTotal: 0, percent: 50, expected: 0 },
    ])("$percent% off $itemsTotal gives $expected", ({ itemsTotal, percent, expected }) => {
      expect(payAfterCoupon(itemsTotal, 0, percent)).toBe(expected);
    });
  });

  describe("rounding", () => {
    it("rounds a fractional discount down", () => {
      // discount is 29.85, rounded down to 29
      expect(payAfterCoupon(199, 0, 15)).toBe(170);
    });

    it("gives no discount when it is less than 1 toman", () => {
      expect(payAfterCoupon(99, 0, 1)).toBe(99);
    });
  });

  describe("delivery fee", () => {
    it("adds the delivery fee when there is no discount", () => {
      expect(payAfterCoupon(200_000, 30_000, 0)).toBe(230_000);
    });

    // These assume the coupon applies to items only, as the code currently does.
    it("does not discount the delivery fee", () => {
      expect(payAfterCoupon(200_000, 30_000, 10)).toBe(210_000);
    });

    it("still charges the delivery fee with a 100% coupon", () => {
      expect(payAfterCoupon(200_000, 30_000, 100)).toBe(30_000);
    });
  });
});
