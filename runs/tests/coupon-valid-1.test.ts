import { describe, it, expect } from "vitest";
import { couponValid } from "subject";

describe("couponValid", () => {
  it("is valid before the expiry date", () => {
    expect(couponValid("2026-06-15", "2026-06-14T12:00")).toBe(true);
    expect(couponValid("2026-06-15", "2026-06-14T23:59")).toBe(true);
  });

  // Assumes "valid until" includes the whole expiry date, as the code does
  it.each(["00:00", "12:00", "23:59"])(
    "is valid on the expiry date at %s",
    (time) => {
      expect(couponValid("2026-06-15", `2026-06-15T${time}`)).toBe(true);
    },
  );

  it("is invalid from the start of the following day", () => {
    expect(couponValid("2026-06-15", "2026-06-16T00:00")).toBe(false);
  });

  it.each([
    ["2026-06-30", "2026-07-01T00:00", false],
    ["2026-07-01", "2026-06-30T23:59", true],
    ["2026-12-31", "2027-01-01T00:00", false],
    ["2027-01-01", "2026-12-31T23:59", true],
    ["2026-10-01", "2026-09-30T12:00", true],
    ["2026-09-30", "2026-10-01T12:00", false],
  ])("expires %s, now %s -> %s", (expires, now, expected) => {
    expect(couponValid(expires, now)).toBe(expected);
  });

  it("handles a leap day expiry", () => {
    expect(couponValid("2028-02-29", "2028-02-29T23:59")).toBe(true);
    expect(couponValid("2028-02-29", "2028-03-01T00:00")).toBe(false);
  });
});
