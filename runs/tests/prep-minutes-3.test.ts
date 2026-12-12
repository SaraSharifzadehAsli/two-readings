import { describe, it, expect } from "vitest";
import { prepMinutes } from "subject";

describe("prepMinutes", () => {
  it("returns the dish's preparation time for a single item", () => {
    expect(prepMinutes([{ prep: 10, qty: 1 }])).toBe(10);
  });

  it("adds 2 minutes for each extra unit of the same dish", () => {
    expect(prepMinutes([{ prep: 10, qty: 3 }])).toBe(14);
  });

  it("counts each additional dish as an extra item", () => {
    expect(
      prepMinutes([
        { prep: 10, qty: 1 },
        { prep: 5, qty: 1 },
      ]),
    ).toBe(12);
  });

  it("combines the longest time with the total quantity across lines", () => {
    expect(
      prepMinutes([
        { prep: 5, qty: 2 },
        { prep: 12, qty: 3 },
        { prep: 8, qty: 1 },
      ]),
    ).toBe(22);
  });

  it.each([
    ["first", [20, 5, 8]],
    ["middle", [5, 20, 8]],
    ["last", [5, 8, 20]],
  ])("finds the longest time when it is %s", (_position, preps) => {
    const lines = preps.map((prep) => ({ prep, qty: 1 }));

    expect(prepMinutes(lines)).toBe(24);
  });

  it("uses a tied longest time only once", () => {
    expect(
      prepMinutes([
        { prep: 7, qty: 1 },
        { prep: 7, qty: 1 },
      ]),
    ).toBe(9);
  });

  it("still charges for extra items when preparation time is zero", () => {
    expect(prepMinutes([{ prep: 0, qty: 3 }])).toBe(4);
  });

  it("handles a large quantity", () => {
    expect(prepMinutes([{ prep: 15, qty: 100 }])).toBe(213);
  });
});
