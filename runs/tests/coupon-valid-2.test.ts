import { describe, it, expect } from "vitest";
import { couponValid } from "subject";

describe("couponValid", () => {
  it("is valid before the expiry date", () => {
    expect(couponValid("2026-06-15", "2026-06-14T12:00")).toBe(true);
  });

  it("is invalid after the expiry date", () => {
    expect(couponValid("2026-06-15", "2026-06-16T12:00")).toBe(false);
  });

  describe("on the expiry date (treated as inclusive)", () => {
    it.each(["00:00", "12:00", "23:59"])("is valid at %s", (time) => {
      expect(couponValid("2026-06-15", `2026-06-15T${time}`)).toBe(true);
    });
  });

  it("is invalid from midnight after the expiry date", () => {
    expect(couponValid("2026-06-15", "2026-06-16T00:00")).toBe(false);
  });

  it.each([
    ["month", "2026-06-30", "2026-07-01T00:00"],
    ["year", "2026-12-31", "2027-01-01T00:00"],
  ])("is invalid after crossing a %s boundary", (_, expires, now) => {
    expect(couponValid(expires, now)).toBe(false);
  });

  it.each([
    ["month", "2026-10-01", "2026-09-30T23:59"],
    ["year", "2027-01-01", "2026-12-31T23:59"],
  ])("is valid before crossing a %s boundary", (_, expires, now) => {
    expect(couponValid(expires, now)).toBe(true);
  });

  it("handles a leap day expiry", () => {
    expect(couponValid("2028-02-29", "2028-02-29T23:59")).toBe(true);
    expect(couponValid("2028-02-29", "2028-03-01T00:00")).toBe(false);
  });
});
