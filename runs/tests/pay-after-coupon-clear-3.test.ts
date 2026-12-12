import { describe, it, expect } from "vitest";
import { payAfterCoupon } from "subject";

describe("payAfterCoupon", () => {
  it("discounts the items total and adds the delivery fee", () => {
    expect(payAfterCoupon(200_000, 30_000, 10)).toBe(210_000);
  });

  it("does not discount the delivery fee", () => {
    expect(payAfterCoupon(100_000, 40_000, 50)).toBe(90_000);
  });

  it("charges the full amount with a 0% coupon", () => {
    expect(payAfterCoupon(150_000, 25_000, 0)).toBe(175_000);
  });

  it("charges only the delivery fee with a 100% coupon", () => {
    expect(payAfterCoupon(150_000, 25_000, 100)).toBe(25_000);
  });

  it("rounds the discount down, not the amount paid", () => {
    // 15% of 999 is 149.85, so the discount is 149
    expect(payAfterCoupon(999, 0, 15)).toBe(850);
  });

  it("gives no discount when it would be less than one toman", () => {
    expect(payAfterCoupon(99, 10, 1)).toBe(109);
  });

  it("rounds a half-toman discount down", () => {
    expect(payAfterCoupon(101, 0, 50)).toBe(51);
  });

  it("handles an items total of zero", () => {
    expect(payAfterCoupon(0, 30_000, 20)).toBe(30_000);
  });

  it("handles a zero delivery fee", () => {
    expect(payAfterCoupon(80_000, 0, 25)).toBe(60_000);
  });

  it("stays exact for large amounts", () => {
    expect(payAfterCoupon(1_000_000_000, 500_000, 33)).toBe(670_500_000);
  });
});
