import { describe, it, expect } from "vitest";
import { etaLabel } from "subject";

describe("etaLabel", () => {
  it.each([
    [5, "5 min"],
    [10, "10 min"],
    [25, "25 min"],
    [60, "60 min"],
  ])("keeps the multiple of five %i as %s", (minutes, expected) => {
    expect(etaLabel(minutes)).toBe(expected);
  });

  it.each([
    [11, "10 min"],
    [12, "10 min"],
    [13, "15 min"],
    [14, "15 min"],
    [22, "20 min"],
    [23, "25 min"],
  ])("rounds %i to the nearest five: %s", (minutes, expected) => {
    expect(etaLabel(minutes)).toBe(expected);
  });

  it.each([1, 2, 3, 4, 6, 7])("shows 5 min for %i", (minutes) => {
    expect(etaLabel(minutes)).toBe("5 min");
  });

  it("moves up to 10 min at 8 minutes", () => {
    expect(etaLabel(8)).toBe("10 min");
  });

  it("handles large estimates", () => {
    expect(etaLabel(1443)).toBe("1445 min");
  });
});
