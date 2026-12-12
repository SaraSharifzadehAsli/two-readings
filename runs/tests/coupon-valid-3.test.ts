import { describe, it, expect } from "vitest";
import { couponValid } from "subject";

describe("couponValid", () => {
  const expires = "2026-03-15";

  it("is valid well before the expiry date", () => {
    expect(couponValid(expires, "2026-01-01T12:00")).toBe(true);
  });

  it("is valid at the last minute of the day before expiry", () => {
    expect(couponValid(expires, "2026-03-14T23:59")).toBe(true);
  });

  // Assumes "valid until" includes the whole expiry date, as the code does
  it("is valid at the start of the expiry date", () => {
    expect(couponValid(expires, "2026-03-15T00:00")).toBe(true);
  });

  it("is valid at the last minute of the expiry date", () => {
    expect(couponValid(expires, "2026-03-15T23:59")).toBe(true);
  });

  it("is invalid at the first minute after the expiry date", () => {
    expect(couponValid(expires, "2026-03-16T00:00")).toBe(false);
  });

  it("is invalid well after the expiry date", () => {
    expect(couponValid(expires, "2026-07-01T12:00")).toBe(false);
  });

  it.each([
    ["2026-09-30", "2026-10-01T00:00", false],
    ["2026-10-01", "2026-09-30T23:59", true],
    ["2026-12-31", "2027-01-01T00:00", false],
    ["2027-01-01", "2026-12-31T23:59", true],
    ["2028-02-29", "2028-02-29T23:59", true],
    ["2028-02-29", "2028-03-01T00:00", false],
  ])("with expiry %s at %s returns %s", (expiryDate, now, expected) => {
    expect(couponValid(expiryDate, now)).toBe(expected);
  });
});
