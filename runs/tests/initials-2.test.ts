import { describe, it, expect } from "vitest";
import { initials } from "subject";

describe("initials", () => {
  it("returns the first letter of each word", () => {
    expect(initials("Chicken Tikka Masala")).toBe("CTM");
  });

  it("returns one letter for a single word", () => {
    expect(initials("Ramen")).toBe("R");
  });

  it("upper-cases lower-case initials", () => {
    expect(initials("pad thai")).toBe("PT");
  });

  it("uses only the first letter of mixed-case words", () => {
    expect(initials("mcDonald bBQ")).toBe("MB");
  });

  it("upper-cases accented letters", () => {
    expect(initials("éclair à l'orange")).toBe("ÉÀL");
  });

  it("ignores leading, trailing and repeated spaces", () => {
    expect(initials("  fish   and  chips  ")).toBe("FAC");
  });

  it("splits on tabs and newlines", () => {
    expect(initials("green\tcurry\nrice")).toBe("GCR");
  });

  it("treats a hyphenated name as one word", () => {
    expect(initials("stir-fried noodles")).toBe("SN");
  });

  it("returns an empty string for an empty name", () => {
    expect(initials("")).toBe("");
  });

  it("returns an empty string for a whitespace-only name", () => {
    expect(initials(" \t\n ")).toBe("");
  });
});
