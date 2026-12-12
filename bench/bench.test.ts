// Checks the benchmark itself: on its known input, each case's code and its
// other reading must give different results, and the input must be allowed.
import { describe, expect, it } from "vitest";
import { CASES } from "./meta";

describe.each(CASES)("$id", (c) => {
  it("known input is allowed by the comment", () => {
    expect(c.pre(...c.known)).toBe(true);
  });
  it("the two readings differ on the known input", async () => {
    const a = (await import(`./cases/${c.id}.ts`))[c.fn];
    const b = (await import(`./other/${c.other}.ts`))[c.fn];
    const ra = JSON.stringify(a(...structuredClone(c.known)));
    const rb = JSON.stringify(b(...structuredClone(c.known)));
    expect(ra).not.toBe(rb);
  });
});
