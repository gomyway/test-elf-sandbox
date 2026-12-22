import { describe, expect, it } from "vitest";
import { splitEvenly } from "../src/split.js";

describe("splitEvenly", () => {
  it("splits an evenly divisible total into equal shares", () => {
    expect(splitEvenly(900, 3)).toEqual([300, 300, 300]);
  });

  it("gives the extra cents to the first people", () => {
    expect(splitEvenly(100, 3)).toEqual([34, 33, 33]);
    expect(splitEvenly(11, 4)).toEqual([3, 3, 3, 2]);
  });

  it("returns the whole total for one person", () => {
    expect(splitEvenly(1234, 1)).toEqual([1234]);
  });

  it("handles a zero total", () => {
    expect(splitEvenly(0, 3)).toEqual([0, 0, 0]);
  });

  it("handles fewer cents than people", () => {
    expect(splitEvenly(2, 5)).toEqual([1, 1, 0, 0, 0]);
  });

  it("produces shares that add up to the total", () => {
    const shares = splitEvenly(10007, 13);
    expect(shares).toHaveLength(13);
    expect(shares.reduce((sum, share) => sum + share, 0)).toBe(10007);
  });

  it("rejects an invalid total", () => {
    for (const total of [-1, 1.5, Number.NaN, Number.POSITIVE_INFINITY]) {
      expect(() => splitEvenly(total, 2)).toThrow(RangeError);
      expect(() => splitEvenly(total, 2)).toThrow("totalCents must be a non-negative integer");
    }
  });

  it("rejects an invalid number of people", () => {
    for (const people of [0, -1, 2.5, Number.NaN, Number.POSITIVE_INFINITY]) {
      expect(() => splitEvenly(100, people)).toThrow(RangeError);
      expect(() => splitEvenly(100, people)).toThrow("people must be a positive integer");
    }
  });
});
