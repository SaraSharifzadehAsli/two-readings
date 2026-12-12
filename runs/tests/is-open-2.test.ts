import { describe, it, expect } from "vitest";
import { isOpen } from "subject";

describe("isOpen", () => {
  it("returns true during opening hours", () => {
    expect(isOpen("09:00", "17:00", "12:30")).toBe(true);
  });

  it("returns true exactly at opening time", () => {
    expect(isOpen("09:00", "17:00", "09:00")).toBe(true);
  });

  it("returns false one minute before opening", () => {
    expect(isOpen("09:00", "17:00", "08:59")).toBe(false);
  });

  it("returns true one minute before closing", () => {
    expect(isOpen("09:00", "17:00", "16:59")).toBe(true);
  });

  it("returns false exactly at closing time", () => {
    expect(isOpen("09:00", "17:00", "17:00")).toBe(false);
  });

  it("returns false after closing", () => {
    expect(isOpen("09:00", "17:00", "20:00")).toBe(false);
  });

  it("takes minutes into account within the same hour", () => {
    expect(isOpen("09:30", "09:45", "09:29")).toBe(false);
    expect(isOpen("09:30", "09:45", "09:35")).toBe(true);
    expect(isOpen("09:30", "09:45", "09:50")).toBe(false);
  });

  it("handles the start and end of the day", () => {
    expect(isOpen("00:00", "23:59", "00:00")).toBe(true);
    expect(isOpen("00:00", "23:59", "23:58")).toBe(true);
    expect(isOpen("00:00", "23:59", "23:59")).toBe(false);
  });

  it("is never open when opening and closing times are equal", () => {
    expect(isOpen("09:00", "09:00", "09:00")).toBe(false);
  });
});
