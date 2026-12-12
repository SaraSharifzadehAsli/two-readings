import { describe, it, expect } from "vitest";
import { couponValid } from "subject";

describe("couponValid", () => {
  const expires = "2026-03-15";

  it("is valid before the expiry date", () => {
    expect(couponValid(expires, "2026-03-14T12:00")).toBe(true);
  });

  it("is valid at the start of the expiry date", () => {
    expect(couponValid(expires, "2026-03-15T00:00")).toBe(true);
  });

  it("is valid at 23:59 on the expiry date", () => {
    expect(couponValid(expires, "2026-03-15T23:59")).toBe(true);
  });

  it("is invalid at midnight after the expiry date", () => {
    expect(couponValid(expires, "2026-03-16T00:00")).toBe(false);
  });

  it("is invalid long after the expiry date", () => {
    expect(couponValid(expires, "2026-07-01T12:00")).toBe(false);
  });

  it.each([
    ["month boundary, still valid", "2026-04-01", "2026-03-31T23:59", true],
    ["month boundary, expired", "2026-03-31", "2026-04-01T00:00", false],
    ["year boundary, still valid", "2027-01-01", "2026-12-31T23:59", true],
    ["year boundary, expired", "2026-12-31", "2027-01-01T00:00", false],
    ["leap day, still valid", "2028-02-29", "2028-02-29T23:59", true],
    ["leap day, expired", "2028-02-29", "2028-03-01T00:00", false],
  ])("handles %s", (_label, expiryDate, now, expected) => {
    expect(couponValid(expiryDate, now)).toBe(expected);
  });
});
