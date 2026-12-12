import { describe, it, expect } from "vitest";
import { etaLabel } from "subject";

describe("etaLabel", () => {
  it.each([
    [1, "5 min"],
    [2, "5 min"],
    [3, "5 min"],
    [4, "5 min"],
    [5, "5 min"],
  ])("never shows less than 5 min (%i -> %s)", (minutes, expected) => {
    expect(etaLabel(minutes)).toBe(expected);
  });

  it.each([
    [7, "5 min"],
    [8, "10 min"],
    [12, "10 min"],
    [13, "15 min"],
    [22, "20 min"],
    [23, "25 min"],
  ])("rounds to the nearest multiple of 5 (%i -> %s)", (minutes, expected) => {
    expect(etaLabel(minutes)).toBe(expected);
  });

  it.each([
    [10, "10 min"],
    [25, "25 min"],
    [60, "60 min"],
  ])("keeps exact multiples of 5 (%i -> %s)", (minutes, expected) => {
    expect(etaLabel(minutes)).toBe(expected);
  });

  it("handles large values without converting to hours", () => {
    expect(etaLabel(1438)).toBe("1440 min");
  });
});
