import { describe, it, expect } from "vitest";
import { initials } from "subject";

describe("initials", () => {
  it("returns the first letter of each word", () => {
    expect(initials("Chicken Tikka Masala")).toBe("CTM");
  });

  it("upper-cases lower-case initials", () => {
    expect(initials("pad see ew")).toBe("PSE");
  });

  it("leaves the rest of each word out, whatever its case", () => {
    expect(initials("mAPO tOFU")).toBe("MT");
  });

  it("handles a single word", () => {
    expect(initials("ramen")).toBe("R");
  });

  it("ignores leading, trailing and repeated spaces", () => {
    expect(initials("  miso   soup  ")).toBe("MS");
  });

  it("treats tabs and newlines as word separators", () => {
    expect(initials("fish\tand\nchips")).toBe("FAC");
  });

  it("returns an empty string for an empty name", () => {
    expect(initials("")).toBe("");
  });

  it("returns an empty string for a whitespace-only name", () => {
    expect(initials(" \t\n ")).toBe("");
  });

  it("upper-cases accented initials", () => {
    expect(initials("éclair à la crème")).toBe("ÉALC");
  });

  it("treats a hyphenated name as one word", () => {
    expect(initials("stir-fried noodles")).toBe("SN");
  });
});
