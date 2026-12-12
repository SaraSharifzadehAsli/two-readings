import { describe, it, expect } from "vitest";
import { deliveryFee } from "subject";

describe("deliveryFee", () => {
  it.each([0, 1, 2.5, 3])("is free for a %s km trip", (km) => {
    expect(deliveryFee(km)).toBe(0);
  });

  it.each([
    [4, 5000],
    [5, 10000],
    [10, 35000],
    [103, 500000],
  ])("charges 5,000 toman per extra kilometre: %s km costs %s", (km, fee) => {
    expect(deliveryFee(km)).toBe(fee);
  });

  it.each([
    [3.01, 5000],
    [3.5, 5000],
    [4.01, 10000],
    [4.5, 10000],
  ])("bills a started extra kilometre in full: %s km costs %s", (km, fee) => {
    expect(deliveryFee(km)).toBe(fee);
  });
});
