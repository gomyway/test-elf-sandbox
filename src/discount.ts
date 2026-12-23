/**
 * Apply a percentage discount to an amount in cents, but never take off more
 * than `capCents`. The result is rounded to the nearest cent and never negative.
 */
export function cappedDiscount(amountCents: number, percent: number, capCents: number): number {
  if (!Number.isFinite(amountCents) || amountCents < 0) throw new RangeError("amountCents must be >= 0");
  if (percent < 0 || percent > 100) throw new RangeError("percent must be between 0 and 100");
  const off = Math.min(Math.round((amountCents * percent) / 100), Math.max(0, capCents));
  return Math.max(0, amountCents - off);
}
