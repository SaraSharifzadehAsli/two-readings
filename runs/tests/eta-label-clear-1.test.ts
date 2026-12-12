import { describe, it, expect } from "vitest";
import { etaLabel } from "subject";

describe("etaLabel", () => {
  it.each([
    [5, "5 min"],
    [10, "10 min"],
    [25, "25 min"],
    [60, "60 min"],
  ])("keeps exact multiples of 5: %i -> %s", (minutes, expected) => {
    expect(etaLabel(minutes)).toBe(expected);
  });

  it.each([
    [22, "20 min"],
    [23, "25 min"],
    [27, "25 min"],
    [28, "30 min"],
  ])("rounds to the nearest multiple of 5: %i -> %s", (minutes, expected) => {
    expect(etaLabel(minutes)).toBe(expected);
  });

  it.each([1, 2, 3, 4, 5, 6, 7])("shows 5 min for %i", (minutes) => {
    expect(etaLabel(minutes)).toBe("5 min");
  });

  it.each([
    [8, "10 min"],
    [12, "10 min"],
    [13, "15 min"],
  ])("rounds correctly just above the minimum: %i -> %s", (minutes, expected) => {
    expect(etaLabel(minutes)).toBe(expected);
  });

  it("handles large values", () => {
    expect(etaLabel(1442)).toBe("1440 min");
    expect(etaLabel(1443)).toBe("1445 min");
  });
});
