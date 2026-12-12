import { describe, it, expect } from "vitest";
import { deliveryFee } from "subject";

describe("deliveryFee", () => {
  it.each([0, 1, 2.9, 3])("is free for %s km", (km) => {
    expect(deliveryFee(km)).toBe(0);
  });

  it.each([
    [3.001, 5000],
    [3.2, 5000],
    [4, 5000],
    [4.001, 10000],
    [4.5, 10000],
    [5, 10000],
    [5.1, 15000],
  ])("charges for every started kilometre: %s km costs %s toman", (km, fee) => {
    expect(deliveryFee(km)).toBe(fee);
  });

  it("handles long trips", () => {
    expect(deliveryFee(103)).toBe(500000);
  });
});
