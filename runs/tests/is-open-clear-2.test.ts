import { describe, it, expect } from "vitest";
import { isOpen } from "subject";

describe("isOpen", () => {
  const open = "09:00";
  const close = "17:00";

  it("returns true during opening hours", () => {
    expect(isOpen(open, close, "12:30")).toBe(true);
  });

  it("returns true exactly at opening time", () => {
    expect(isOpen(open, close, "09:00")).toBe(true);
  });

  it("returns false one minute before opening", () => {
    expect(isOpen(open, close, "08:59")).toBe(false);
  });

  it("returns true one minute before closing", () => {
    expect(isOpen(open, close, "16:59")).toBe(true);
  });

  it("returns false exactly at closing time", () => {
    expect(isOpen(open, close, "17:00")).toBe(false);
  });

  it("returns false one minute after closing", () => {
    expect(isOpen(open, close, "17:01")).toBe(false);
  });

  it("returns false at the start and end of the day", () => {
    expect(isOpen(open, close, "00:00")).toBe(false);
    expect(isOpen(open, close, "23:59")).toBe(false);
  });

  it("takes minutes into account for opening and closing times", () => {
    expect(isOpen("09:30", "17:45", "09:29")).toBe(false);
    expect(isOpen("09:30", "17:45", "09:30")).toBe(true);
    expect(isOpen("09:30", "17:45", "17:44")).toBe(true);
    expect(isOpen("09:30", "17:45", "17:45")).toBe(false);
  });

  it("handles opening hours within a single hour", () => {
    expect(isOpen("12:15", "12:45", "12:14")).toBe(false);
    expect(isOpen("12:15", "12:45", "12:30")).toBe(true);
    expect(isOpen("12:15", "12:45", "12:45")).toBe(false);
  });

  it("handles opening at midnight", () => {
    expect(isOpen("00:00", "06:00", "00:00")).toBe(true);
  });

  it("is never open when opening and closing times are equal", () => {
    expect(isOpen("09:00", "09:00", "09:00")).toBe(false);
  });
});
