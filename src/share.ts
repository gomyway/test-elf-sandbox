/**
 * Splits a total (in cents) by weights, e.g. rent shared by room size.
 * The cents left over after rounding down go to the largest weights first, so the parts always add up to the total.
 */
export function shareByWeight(totalCents: number, weights: number[]): number[] {
  if (!Number.isInteger(totalCents)) throw new RangeError("totalCents must be an integer");
  if (weights.length === 0 || weights.some((w) => !(w >= 0))) throw new RangeError("weights must be non-negative");
  const sum = weights.reduce((a, b) => a + b, 0);
  if (sum === 0) throw new RangeError("weights must not all be zero");
  const parts = weights.map((w) => Math.floor((totalCents * w) / sum));
  let left = totalCents - parts.reduce((a, b) => a + b, 0);
  const order = weights.map((w, i) => i).sort((a, b) => weights[b] - weights[a] || a - b);
  for (let k = 0; left > 0; k = (k + 1) % order.length, left--) parts[order[k]] += 1;
  return parts;
}
