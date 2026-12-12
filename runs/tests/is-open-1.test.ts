import { describe, it, expect } from "vitest";
import { isOpen } from "subject";

describe("isOpen", () => {
  it.each([
    ["before opening", "08:00", false],
    ["one minute before opening", "08:59", false],
    ["exactly at opening", "09:00", true],
    ["one minute after opening", "09:01", true],
    ["midway through the day", "13:00", true],
    ["one minute before closing", "16:59", true],
    ["exactly at closing", "17:00", false],
    ["one minute after closing", "17:01", false],
    ["late at night", "23:00", false],
  ])("handles %s (%s)", (_label, time, expected) => {
    expect(isOpen("09:00", "17:00", time)).toBe(expected);
  });

  it.each([
    ["09:30", "17:45", "09:29", false],
    ["09:30", "17:45", "09:30", true],
    ["09:30", "17:45", "17:44", true],
    ["09:30", "17:45", "17:45", false],
  ])("respects minutes: open %s, close %s, time %s", (open, close, time, expected) => {
    expect(isOpen(open, close, time)).toBe(expected);
  });

  it.each([
    ["00:00", true],
    ["23:58", true],
    ["23:59", false],
  ])("handles the limits of the day at %s", (time, expected) => {
    expect(isOpen("00:00", "23:59", time)).toBe(expected);
  });

  it("is never open when opening and closing times are equal", () => {
    expect(isOpen("12:00", "12:00", "11:59")).toBe(false);
    expect(isOpen("12:00", "12:00", "12:00")).toBe(false);
    expect(isOpen("12:00", "12:00", "12:01")).toBe(false);
  });
});
