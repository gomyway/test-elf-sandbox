/** Formats integer cents as a currency string, e.g. 1234 -> "$12.34". */
export function formatCents(cents: number, symbol = "$"): string {
  if (!Number.isInteger(cents)) {
    throw new RangeError("cents must be an integer");
  }
  const sign = cents < 0 ? "-" : "";
  const abs = Math.abs(cents);
  const whole = Math.floor(abs / 100);
  const rest = String(abs % 100).padStart(2, "0");
  return `${sign}${symbol}${whole}.${rest}`;
}

/** Parses "12.34" or "$12.34" into integer cents; returns null when invalid. */
export function parseAmount(text: string): number | null {
  const match = /^\s*\$?(\d+)(?:\.(\d{1,2}))?\s*$/.exec(text);
  if (match === null) {
    return null;
  }
  const whole = Number(match[1]);
  const fraction = Number((match[2] ?? "0").padEnd(2, "0"));
  return whole * 100 + fraction;
}

/**
 * Adds a tip to a bill in integer cents, rounding the tip to the nearest cent
 * (half up). Example: addTip(1999, 15) -> 2299.
 */
export function addTip(cents: number, percent: number): number {
  if (!Number.isInteger(cents) || cents < 0) {
    throw new RangeError("cents must be a non-negative integer");
  }
  if (percent < 0 || percent > 100) {
    throw new RangeError("percent must be between 0 and 100");
  }
  const tip = Math.round((cents * percent) / 100);
  return cents + tip;
}
