import { describe, it, expect } from "vitest";
import { mergeBlocks } from "subject";

type Block = [number, number];

describe("mergeBlocks", () => {
  it("returns an empty array for no blocks", () => {
    expect(mergeBlocks([])).toEqual([]);
  });

  it("returns a single block unchanged", () => {
    expect(mergeBlocks([[9, 11]])).toEqual([[9, 11]]);
  });

  it("keeps separate blocks apart", () => {
    expect(mergeBlocks([[9, 10], [12, 13]])).toEqual([[9, 10], [12, 13]]);
  });

  it("keeps blocks with a one-hour gap apart", () => {
    expect(mergeBlocks([[9, 10], [11, 12]])).toEqual([[9, 10], [11, 12]]);
  });

  it("merges overlapping blocks", () => {
    expect(mergeBlocks([[9, 12], [11, 14]])).toEqual([[9, 14]]);
  });

  it("merges touching blocks", () => {
    expect(mergeBlocks([[9, 10], [10, 11]])).toEqual([[9, 11]]);
  });

  it("absorbs a contained block without shrinking the outer one", () => {
    expect(mergeBlocks([[9, 17], [11, 12]])).toEqual([[9, 17]]);
  });

  it("merges blocks with the same start", () => {
    expect(mergeBlocks([[9, 10], [9, 13]])).toEqual([[9, 13]]);
  });

  it("merges duplicate blocks", () => {
    expect(mergeBlocks([[9, 10], [9, 10]])).toEqual([[9, 10]]);
  });

  it("merges a chain of blocks", () => {
    expect(mergeBlocks([[9, 11], [10, 13], [13, 15]])).toEqual([[9, 15]]);
  });

  it("sorts unsorted input numerically", () => {
    expect(mergeBlocks([[10, 11], [2, 3], [21, 22]])).toEqual([
      [2, 3],
      [10, 11],
      [21, 22],
    ]);
  });

  it("handles zero-length blocks", () => {
    expect(mergeBlocks([[9, 9], [12, 12], [9, 10]])).toEqual([[9, 10], [12, 12]]);
  });

  it("does not mutate the input", () => {
    const input: Block[] = [[11, 14], [9, 12]];
    mergeBlocks(input);
    expect(input).toEqual([[11, 14], [9, 12]]);
  });
});
