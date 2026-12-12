import { describe, it, expect } from "vitest";
import { canCancel } from "subject";

describe("canCancel", () => {
  it.each([
    ["at the moment of placing", "12:00", "12:00"],
    ["1 minute after", "12:00", "12:01"],
    ["4 minutes after", "12:00", "12:04"],
    ["exactly 5 minutes after", "12:00", "12:05"],
  ])("allows cancelling %s", (_label, placedAt, now) => {
    expect(canCancel(placedAt, now)).toBe(true);
  });

  it.each([
    ["6 minutes after", "12:00", "12:06"],
    ["1 hour after", "12:00", "13:00"],
    ["1 hour and 2 minutes after", "12:00", "13:02"],
    ["many hours after", "08:00", "17:00"],
  ])("rejects cancelling %s", (_label, placedAt, now) => {
    expect(canCancel(placedAt, now)).toBe(false);
  });

  describe("across an hour boundary", () => {
    it("allows exactly 5 minutes", () => {
      expect(canCancel("09:58", "10:03")).toBe(true);
    });

    it("rejects 6 minutes", () => {
      expect(canCancel("09:58", "10:04")).toBe(false);
    });
  });

  describe("at the edges of the day", () => {
    it("handles times just after midnight", () => {
      expect(canCancel("00:00", "00:05")).toBe(true);
      expect(canCancel("00:00", "00:06")).toBe(false);
    });

    it("handles times just before midnight", () => {
      expect(canCancel("23:54", "23:59")).toBe(true);
      expect(canCancel("23:53", "23:59")).toBe(false);
    });
  });
});
