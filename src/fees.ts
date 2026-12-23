/** Late fee in cents: a flat fee plus `ratePercent` percent of the overdue amount, rounded to the nearest cent. */
export function lateFee(overdueCents: number, flatCents: number, ratePercent: number): number {
  if (overdueCents <= 0) return 0;
  return flatCents + Math.round((overdueCents * ratePercent) / 100);
}

/** Number of whole days between two ISO dates (due date and payment date); 0 if paid on time or early. */
export function daysLate(dueIso: string, paidIso: string): number {
  const ms = Date.parse(paidIso) - Date.parse(dueIso);
  return ms <= 0 ? 0 : Math.floor(ms / 86_400_000) + 1;
}
