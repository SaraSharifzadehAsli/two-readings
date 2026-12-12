import { describe, it, expect } from "vitest";
import { etaLabel } from "subject";

describe("etaLabel", () => {
  it.each([
    [5, "5 min"],
    [10, "10 min"],
    [25, "25 min"],
    [60, "60 min"],
  ])("keeps a multiple of 5: %i -> %s", (minutes, expected) => {
    expect(etaLabel(minutes)).toBe(expected);
  });

  it.each([
    [7, "5 min"],
    [8, "10 min"],
    [12, "10 min"],
    [13, "15 min"],
    [22, "20 min"],
    [23, "25 min"],
  ])("rounds to the nearest 5: %i -> %s", (minutes, expected) => {
    expect(etaLabel(minutes)).toBe(expected);
  });

  it.each([1, 2, 3, 4])("never shows less than 5 min: %i", (minutes) => {
    expect(etaLabel(minutes)).toBe("5 min");
  });

  it("handles large values without converting to hours", () => {
    expect(etaLabel(1443)).toBe("1445 min");
  });
});
