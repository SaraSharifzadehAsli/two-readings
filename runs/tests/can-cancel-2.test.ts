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
    ["1 hour after, with the same minute value", "12:00", "13:00"],
    ["many hours after", "08:00", "17:00"],
  ])("rejects cancelling %s", (_label, placedAt, now) => {
    expect(canCancel(placedAt, now)).toBe(false);
  });

  it.each([
    ["an hour boundary", "09:58", "10:03", true],
    ["an hour boundary", "09:58", "10:04", false],
    ["the start of the day", "00:00", "00:05", true],
    ["the start of the day", "00:00", "00:06", false],
    ["the end of the day", "23:54", "23:59", true],
    ["the end of the day", "23:53", "23:59", false],
  ])("handles %s: placed %s, now %s -> %s", (_label, placedAt, now, expected) => {
    expect(canCancel(placedAt, now)).toBe(expected);
  });
});
