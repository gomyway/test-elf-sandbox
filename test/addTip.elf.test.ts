import { describe, expect, it } from "vitest";
import { addTip } from "../src/money.js";

describe("addTip", () => {
  it("adds the tip to the bill", () => {
    expect(addTip(1000, 20)).toBe(1200);
    expect(addTip(1999, 15)).toBe(2299);
  });

  it("rounds the tip to the nearest cent, half up", () => {
    expect(addTip(10, 15)).toBe(12);
    expect(addTip(50, 1)).toBe(51);
    expect(addTip(49, 1)).toBe(49);
    expect(addTip(101, 10)).toBe(111);
  });

  it("accepts fractional percentages", () => {
    expect(addTip(1000, 12.5)).toBe(1125);
  });

  it("accepts the boundary values", () => {
    expect(addTip(1234, 0)).toBe(1234);
    expect(addTip(1234, 100)).toBe(2468);
    expect(addTip(0, 15)).toBe(0);
  });

  it("rejects negative or fractional cents", () => {
    expect(() => addTip(-1, 10)).toThrow(RangeError);
    expect(() => addTip(10.5, 10)).toThrow(RangeError);
    expect(() => addTip(Number.NaN, 10)).toThrow(RangeError);
  });

  it("rejects a percent outside 0 to 100", () => {
    expect(() => addTip(1000, -0.1)).toThrow(RangeError);
    expect(() => addTip(1000, 100.1)).toThrow(RangeError);
  });
});
