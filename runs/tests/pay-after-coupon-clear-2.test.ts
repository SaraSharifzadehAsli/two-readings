import { describe, it, expect } from "vitest";
import { payAfterCoupon } from "subject";

describe("payAfterCoupon", () => {
  it("discounts the items total and adds the delivery fee", () => {
    expect(payAfterCoupon(200_000, 30_000, 10)).toBe(210_000);
  });

  it("does not discount the delivery fee", () => {
    expect(payAfterCoupon(100_000, 50_000, 50)).toBe(100_000);
  });

  it("charges the full amount with a 0% coupon", () => {
    expect(payAfterCoupon(200_000, 30_000, 0)).toBe(230_000);
  });

  it("charges only the delivery fee with a 100% coupon", () => {
    expect(payAfterCoupon(200_000, 30_000, 100)).toBe(30_000);
  });

  it("rounds the discount down, not to the nearest toman", () => {
    // discount is 299.85, rounded down to 299
    expect(payAfterCoupon(1_999, 500, 15)).toBe(2_200);
  });

  it("gives no discount when it is less than one toman", () => {
    // discount is 0.99
    expect(payAfterCoupon(99, 500, 1)).toBe(599);
  });

  it("handles free delivery", () => {
    expect(payAfterCoupon(80_000, 0, 25)).toBe(60_000);
  });

  it("charges only the delivery fee when the items total is zero", () => {
    expect(payAfterCoupon(0, 30_000, 40)).toBe(30_000);
  });

  it("is exact for large amounts", () => {
    expect(payAfterCoupon(1_000_000_000, 100_000, 33)).toBe(670_100_000);
  });
});
