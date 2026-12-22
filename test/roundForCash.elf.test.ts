import { describe, expect, it } from "vitest";
import { roundForCash } from "../src/cash.js";

describe("roundForCash", () => {
  it("rounds to the nearest multiple of 5 by default", () => {
    expect(roundForCash(1232)).toBe(1230);
    expect(roundForCash(1233)).toBe(1235);
    expect(roundForCash(1237)).toBe(1235);
    expect(roundForCash(1238)).toBe(1240);
  });

  it("keeps exact multiples unchanged", () => {
    expect(roundForCash(1235)).toBe(1235);
    expect(roundForCash(-1235)).toBe(-1235);
    expect(roundForCash(0)).toBe(0);
  });

  it("rounds negative amounts symmetrically", () => {
    expect(roundForCash(-1232)).toBe(-1230);
    expect(roundForCash(-1233)).toBe(-1235);
  });

  it("returns positive zero when a negative amount rounds to zero", () => {
    expect(roundForCash(-2)).toBe(0);
  });

  it("supports a custom step and rounds halves away from zero", () => {
    expect(roundForCash(1234, 10)).toBe(1230);
    expect(roundForCash(1235, 10)).toBe(1240);
    expect(roundForCash(-1235, 10)).toBe(-1240);
    expect(roundForCash(1250, 100)).toBe(1300);
    expect(roundForCash(1234, 1)).toBe(1234);
  });

  it("rejects non-integer cents", () => {
    expect(() => roundForCash(1.5)).toThrow(RangeError);
    expect(() => roundForCash(Number.NaN)).toThrow(RangeError);
    expect(() => roundForCash(Number.POSITIVE_INFINITY)).toThrow(RangeError);
  });

  it("rejects a step that is not a positive integer", () => {
    expect(() => roundForCash(100, 0)).toThrow(RangeError);
    expect(() => roundForCash(100, -5)).toThrow(RangeError);
    expect(() => roundForCash(100, 2.5)).toThrow(RangeError);
    expect(() => roundForCash(100, Number.NaN)).toThrow(RangeError);
  });
});
