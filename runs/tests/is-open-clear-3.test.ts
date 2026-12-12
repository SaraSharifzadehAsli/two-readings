import { describe, it, expect } from "vitest";
import { isOpen } from "subject";

describe("isOpen", () => {
  it.each([
    ["one minute before opening", "08:59", false],
    ["at opening time", "09:00", true],
    ["one minute after opening", "09:01", true],
    ["in the middle of the day", "13:00", true],
    ["one minute before closing", "16:59", true],
    ["at closing time", "17:00", false],
    ["one minute after closing", "17:01", false],
    ["at midnight", "00:00", false],
    ["at the last minute of the day", "23:59", false],
  ])("handles a time %s (%s)", (_label, time, expected) => {
    expect(isOpen("09:00", "17:00", time)).toBe(expected);
  });

  it.each([
    ["10:29", false],
    ["10:30", true],
    ["14:44", true],
    ["14:45", false],
  ])("respects minutes in opening and closing times (%s)", (time, expected) => {
    expect(isOpen("10:30", "14:45", time)).toBe(expected);
  });

  it.each([
    ["00:00", true],
    ["23:58", true],
    ["23:59", false],
  ])("handles hours spanning almost the whole day (%s)", (time, expected) => {
    expect(isOpen("00:00", "23:59", time)).toBe(expected);
  });

  it("is never open when opening and closing times are equal", () => {
    expect(isOpen("12:00", "12:00", "12:00")).toBe(false);
  });
});
