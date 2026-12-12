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
  ])("rejects cancelling %s", (_label, placedAt, now) => {
    expect(canCancel(placedAt, now)).toBe(false);
  });

  it.each([
    ["5 minutes across an hour boundary", "12:58", "13:03", true],
    ["6 minutes across an hour boundary", "12:58", "13:04", false],
    ["5 minutes from midnight", "00:00", "00:05", true],
    ["5 minutes at the end of the day", "23:54", "23:59", true],
    ["6 minutes at the end of the day", "23:53", "23:59", false],
    ["the whole day", "00:00", "23:59", false],
  ])("handles %s", (_label, placedAt, now, expected) => {
    expect(canCancel(placedAt, now)).toBe(expected);
  });

  it("parses leading-zero hours and minutes", () => {
    expect(canCancel("08:09", "08:14")).toBe(true);
    expect(canCancel("09:09", "09:15")).toBe(false);
  });
});
