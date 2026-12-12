import { describe, it, expect } from "vitest";
import { isOpen } from "subject";

describe("isOpen", () => {
  describe("typical opening hours (09:00 to 17:00)", () => {
    it.each([
      ["00:00", false],
      ["08:00", false],
      ["08:59", false],
      ["09:00", true],
      ["09:01", true],
      ["12:30", true],
      ["16:59", true],
      ["17:00", false],
      ["17:01", false],
      ["23:59", false],
    ])("at %s returns %s", (time, expected) => {
      expect(isOpen("09:00", "17:00", time)).toBe(expected);
    });
  });

  describe("opening and closing times with non-zero minutes", () => {
    it.each([
      ["10:44", false],
      ["10:45", true],
      ["11:00", true],
      ["14:14", true],
      ["14:15", false],
    ])("10:45 to 14:15 at %s returns %s", (time, expected) => {
      expect(isOpen("10:45", "14:15", time)).toBe(expected);
    });
  });

  describe("day boundaries", () => {
    it("is open at midnight when opening at 00:00", () => {
      expect(isOpen("00:00", "06:00", "00:00")).toBe(true);
    });

    it("is open at 23:58 when closing at 23:59", () => {
      expect(isOpen("18:00", "23:59", "23:58")).toBe(true);
    });

    it("is closed at 23:59 when closing at 23:59", () => {
      expect(isOpen("18:00", "23:59", "23:59")).toBe(false);
    });
  });

  describe("very short opening window", () => {
    it.each([
      ["11:59", false],
      ["12:00", true],
      ["12:01", false],
    ])("12:00 to 12:01 at %s returns %s", (time, expected) => {
      expect(isOpen("12:00", "12:01", time)).toBe(expected);
    });
  });
});
