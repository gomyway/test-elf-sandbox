import { describe, expect, it } from "vitest";
import { formatCents, parseAmount } from "../src/money.js";

describe("formatCents", () => {
  it("formats positive and negative amounts", () => {
    expect(formatCents(1234)).toBe("$12.34");
    expect(formatCents(-5)).toBe("-$0.05");
    expect(formatCents(700, "€")).toBe("€7.00");
  });
  it("rejects fractional cents", () => {
    expect(() => formatCents(1.5)).toThrow(RangeError);
  });
});

describe("parseAmount", () => {
  it("parses amounts with and without a symbol", () => {
    expect(parseAmount("12.34")).toBe(1234);
    expect(parseAmount("$7")).toBe(700);
    expect(parseAmount("0.5")).toBe(50);
  });
  it("returns null for invalid text", () => {
    expect(parseAmount("abc")).toBeNull();
    expect(parseAmount("1.234")).toBeNull();
  });
});
