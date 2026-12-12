import { describe, it, expect } from "vitest";
import { prepMinutes } from "subject";

describe("prepMinutes", () => {
  it("returns the dish's preparation time for a single item", () => {
    expect(prepMinutes([{ prep: 10, qty: 1 }])).toBe(10);
  });

  it("adds 2 minutes for each additional quantity of a single dish", () => {
    expect(prepMinutes([{ prep: 10, qty: 4 }])).toBe(16);
  });

  it("counts every item after the first as extra, including other dishes", () => {
    expect(
      prepMinutes([
        { prep: 10, qty: 1 },
        { prep: 5, qty: 1 },
      ]),
    ).toBe(12);
  });

  it("combines quantities across several lines", () => {
    expect(
      prepMinutes([
        { prep: 8, qty: 2 },
        { prep: 15, qty: 3 },
        { prep: 4, qty: 1 },
      ]),
    ).toBe(25);
  });

  it.each([0, 1, 2])("uses the longest preparation time when it is at index %i", (index) => {
    const lines = [0, 1, 2].map((i) => ({ prep: i === index ? 20 : 5, qty: 1 }));
    expect(prepMinutes(lines)).toBe(24);
  });

  it("does not add up preparation times that tie for longest", () => {
    expect(
      prepMinutes([
        { prep: 12, qty: 1 },
        { prep: 12, qty: 1 },
      ]),
    ).toBe(14);
  });

  it("does not change with the order of the lines", () => {
    const lines = [
      { prep: 7, qty: 3 },
      { prep: 18, qty: 2 },
    ];
    expect(prepMinutes(lines)).toBe(26);
    expect(prepMinutes([...lines].reverse())).toBe(26);
  });
});
