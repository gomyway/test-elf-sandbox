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
