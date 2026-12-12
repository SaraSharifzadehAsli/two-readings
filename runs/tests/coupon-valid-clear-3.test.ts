import { describe, it, expect } from "vitest";
import { couponValid } from "subject";

describe("couponValid", () => {
  it.each([
    ["well before expiry", "2026-06-15", "2026-06-01T12:00", true],
    ["the day before expiry", "2026-06-15", "2026-06-14T23:59", true],
    ["start of the expiry date", "2026-06-15", "2026-06-15T00:00", true],
    ["midday on the expiry date", "2026-06-15", "2026-06-15T12:00", true],
    ["last minute of the expiry date", "2026-06-15", "2026-06-15T23:59", true],
    ["first minute after expiry", "2026-06-15", "2026-06-16T00:00", false],
    ["well after expiry", "2026-06-15", "2026-07-01T12:00", false],
  ])("handles %s", (_label, expires, now, expected) => {
    expect(couponValid(expires, now)).toBe(expected);
  });

  it.each([
    ["month end, still valid", "2026-01-31", "2026-01-31T23:59", true],
    ["month end, expired", "2026-01-31", "2026-02-01T00:00", false],
    ["year end, still valid", "2026-12-31", "2026-12-31T23:59", true],
    ["year end, expired", "2026-12-31", "2027-01-01T00:00", false],
    ["leap day, still valid", "2028-02-29", "2028-02-29T23:59", true],
    ["leap day, expired", "2028-02-29", "2028-03-01T00:00", false],
  ])("handles %s", (_label, expires, now, expected) => {
    expect(couponValid(expires, now)).toBe(expected);
  });

  it.each([
    ["earlier year but later month and day", "2027-01-01", "2026-12-31T12:00", true],
    ["later year but earlier month and day", "2026-12-31", "2027-01-01T12:00", false],
    ["September before an October expiry", "2026-10-01", "2026-09-30T12:00", true],
    ["day 10 after a day 9 expiry", "2026-06-09", "2026-06-10T12:00", false],
  ])("compares dates correctly: %s", (_label, expires, now, expected) => {
    expect(couponValid(expires, now)).toBe(expected);
  });
});
