import { describe, it, expect } from "vitest";
import { deliveryFee } from "subject";

describe("deliveryFee", () => {
  it.each([0, 1, 2.5, 2.999, 3])("is free for %s km", (km) => {
    expect(deliveryFee(km)).toBe(0);
  });

  it.each([
    [3.001, 5_000],
    [3.2, 5_000],
    [4, 5_000],
    [4.001, 10_000],
    [4.5, 10_000],
    [5, 10_000],
    [5.001, 15_000],
  ])("charges for every started kilometre: %s km costs %i toman", (km, fee) => {
    expect(deliveryFee(km)).toBe(fee);
  });

  it("handles a long trip", () => {
    expect(deliveryFee(103)).toBe(500_000);
  });
});
