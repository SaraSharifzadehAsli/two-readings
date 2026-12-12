import { describe, it, expect } from "vitest";
import { payAfterCoupon } from "subject";

describe("payAfterCoupon", () => {
  it("discounts the items total and adds the delivery fee at full price", () => {
    expect(payAfterCoupon(200_000, 30_000, 10)).toBe(210_000);
  });

  it("charges items plus delivery when percent is 0", () => {
    expect(payAfterCoupon(200_000, 30_000, 0)).toBe(230_000);
  });

  it("charges only the delivery fee when percent is 100", () => {
    expect(payAfterCoupon(200_000, 30_000, 100)).toBe(30_000);
  });

  it("applies the discount when delivery is free", () => {
    expect(payAfterCoupon(200_000, 0, 25)).toBe(150_000);
  });

  it("charges only the delivery fee when the items total is 0", () => {
    expect(payAfterCoupon(0, 30_000, 50)).toBe(30_000);
  });

  it.each([
    // itemsTotal, deliveryFee, percent, expected
    [999, 0, 10, 900], // discount 99.9 -> 99
    [1, 0, 99, 1], // discount 0.99 -> 0
    [101, 0, 50, 51], // discount 50.5 -> 50
    [99_999, 20_000, 15, 105_000], // discount 14999.85 -> 14999
  ])(
    "rounds the discount down: items %i, delivery %i, %i%% -> %i",
    (itemsTotal, deliveryFee, percent, expected) => {
      expect(payAfterCoupon(itemsTotal, deliveryFee, percent)).toBe(expected);
    },
  );
});
