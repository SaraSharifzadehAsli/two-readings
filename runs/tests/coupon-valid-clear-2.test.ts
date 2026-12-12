import { describe, it, expect } from "vitest";
import { couponValid } from "subject";

describe("couponValid", () => {
  describe("before the expiry date", () => {
    it("is valid the day before", () => {
      expect(couponValid("2026-06-15", "2026-06-14T12:00")).toBe(true);
    });

    it("is valid at 23:59 the day before", () => {
      expect(couponValid("2026-06-15", "2026-06-14T23:59")).toBe(true);
    });

    it("is valid in an earlier month with a later day number", () => {
      expect(couponValid("2026-06-15", "2026-05-30T12:00")).toBe(true);
    });

    it("is valid in an earlier year with a later month and day", () => {
      expect(couponValid("2027-01-01", "2026-12-31T23:59")).toBe(true);
    });
  });

  describe("on the expiry date", () => {
    it.each(["00:00", "12:00", "23:59"])("is valid at %s", (time) => {
      expect(couponValid("2026-06-15", `2026-06-15T${time}`)).toBe(true);
    });
  });

  describe("after the expiry date", () => {
    it("is invalid at 00:00 the next day", () => {
      expect(couponValid("2026-06-15", "2026-06-16T00:00")).toBe(false);
    });

    it("is invalid in a later month with an earlier day number", () => {
      expect(couponValid("2026-06-15", "2026-07-01T12:00")).toBe(false);
    });

    it("is invalid in a later year with an earlier month and day", () => {
      expect(couponValid("2026-12-31", "2027-01-01T00:00")).toBe(false);
    });
  });

  describe("leap day", () => {
    it("is valid at the end of February 29", () => {
      expect(couponValid("2028-02-29", "2028-02-29T23:59")).toBe(true);
    });

    it("is invalid on March 1 after a February 29 expiry", () => {
      expect(couponValid("2028-02-29", "2028-03-01T00:00")).toBe(false);
    });
  });
});
