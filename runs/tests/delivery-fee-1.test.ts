import { describe, it, expect } from "vitest";
import { deliveryFee } from "subject";

describe("deliveryFee", () => {
  it.each([0, 1, 2.5, 3])("is free for %s km", (km) => {
    expect(deliveryFee(km)).toBe(0);
  });

  it.each([
    [4, 5000],
    [5, 10000],
    [10, 35000],
    [103, 500000],
  ])("charges 5,000 toman per extra whole kilometre: %s km costs %s", (km, fee) => {
    expect(deliveryFee(km)).toBe(fee);
  });

  it.each([
    [3.01, 5000],
    [3.5, 5000],
    [4.01, 10000],
    [9.9, 35000],
  ])("rounds a partial extra kilometre up: %s km costs %s", (km, fee) => {
    expect(deliveryFee(km)).toBe(fee);
  });
});
