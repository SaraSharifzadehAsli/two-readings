import { describe, it, expect } from "vitest";
import { deliveryFee } from "subject";

describe("deliveryFee", () => {
  it.each([0, 1, 2.5, 3])("is free for %s km", (km) => {
    expect(deliveryFee(km)).toBe(0);
  });

  it.each([
    [4, 5_000],
    [5, 10_000],
    [10, 35_000],
    [103, 500_000],
  ])("charges 5,000 toman per extra km: %s km costs %s", (km, fee) => {
    expect(deliveryFee(km)).toBe(fee);
  });

  // Current behaviour: a started kilometre is charged in full.
  // The doc comment does not specify how partial kilometres are billed.
  describe("partial kilometres (rounded up)", () => {
    it.each([
      [3.001, 5_000],
      [3.5, 5_000],
      [4, 5_000],
      [4.001, 10_000],
      [9.9, 35_000],
    ])("%s km costs %s", (km, fee) => {
      expect(deliveryFee(km)).toBe(fee);
    });
  });
});
