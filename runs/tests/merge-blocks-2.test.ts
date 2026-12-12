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
    expect(mergeBlocks([[9, 10], [12, 14]])).toEqual([[9, 10], [12, 14]]);
  });

  it("keeps blocks with a one-hour gap apart", () => {
    expect(mergeBlocks([[9, 10], [11, 12]])).toEqual([[9, 10], [11, 12]]);
  });

  it("merges overlapping blocks", () => {
    expect(mergeBlocks([[9, 12], [11, 14]])).toEqual([[9, 14]]);
  });

  it("merges touching blocks", () => {
    expect(mergeBlocks([[9, 11], [11, 13]])).toEqual([[9, 13]]);
  });

  it("keeps the outer end when one block contains another", () => {
    expect(mergeBlocks([[9, 17], [11, 13]])).toEqual([[9, 17]]);
  });

  it("merges blocks that share a start", () => {
    expect(mergeBlocks([[9, 10], [9, 13]])).toEqual([[9, 13]]);
  });

  it("merges duplicate blocks", () => {
    expect(mergeBlocks([[9, 11], [9, 11]])).toEqual([[9, 11]]);
  });

  it("merges a chain of overlapping and touching blocks", () => {
    expect(mergeBlocks([[8, 10], [9, 12], [12, 15]])).toEqual([[8, 15]]);
  });

  it("handles zero-length blocks", () => {
    expect(mergeBlocks([[9, 9], [9, 11], [13, 13]])).toEqual([[9, 11], [13, 13]]);
  });

  it("sorts unsorted input by numeric start before merging", () => {
    expect(mergeBlocks([[14, 16], [2, 4], [10, 12], [3, 5]])).toEqual([
      [2, 5],
      [10, 12],
      [14, 16],
    ]);
  });

  it("does not mutate the input array or its blocks", () => {
    const input: Block[] = [[11, 14], [9, 12]];

    mergeBlocks(input);

    expect(input).toEqual([[11, 14], [9, 12]]);
  });

  it("returns new tuples rather than references to the input blocks", () => {
    const block: Block = [9, 11];

    const result = mergeBlocks([block]);

    expect(result[0]).not.toBe(block);
  });
});
