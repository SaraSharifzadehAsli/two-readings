import { describe, it, expect } from "vitest";
import { etaLabel } from "subject";

describe("etaLabel", () => {
  describe("minimum of 5 minutes", () => {
    it.each([1, 2, 3, 4, 5])("shows 5 min for %i", (minutes) => {
      expect(etaLabel(minutes)).toBe("5 min");
    });
  });

  describe("rounding to the nearest 5 minutes", () => {
    it.each([
      [6, "5 min"],
      [7, "5 min"],
      [8, "10 min"],
      [10, "10 min"],
      [12, "10 min"],
      [13, "15 min"],
      [22, "20 min"],
      [23, "25 min"],
      [25, "25 min"],
      [27, "25 min"],
      [28, "30 min"],
    ])("formats %i as %s", (minutes, expected) => {
      expect(etaLabel(minutes)).toBe(expected);
    });
  });

  describe("large values", () => {
    it.each([
      [60, "60 min"],
      [123, "125 min"],
      [1442, "1440 min"],
    ])("keeps %i in minutes as %s", (minutes, expected) => {
      expect(etaLabel(minutes)).toBe(expected);
    });
  });
});
