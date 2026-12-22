/** One person's net position in cents: positive means they are owed money. */
export interface Balance {
  readonly name: string;
  readonly cents: number;
}

/** One payment that settles part of the debts. */
export interface Transfer {
  readonly from: string;
  readonly to: string;
  readonly cents: number;
}

/**
 * Nets a list of expenses into balances. Each expense is paid by one person
 * and shared evenly by the listed people; the payer's leftover cent from an
 * uneven split stays with the payer.
 */
export function netBalances(
  expenses: readonly { payer: string; cents: number; sharedBy: readonly string[] }[],
): Balance[] {
  const totals = new Map<string, number>();
  const add = (name: string, cents: number) => totals.set(name, (totals.get(name) ?? 0) + cents);
  for (const expense of expenses) {
    if (expense.sharedBy.length === 0) {
      throw new RangeError("an expense must be shared by at least one person");
    }
    const share = Math.floor(expense.cents / expense.sharedBy.length);
    add(expense.payer, expense.cents);
    for (const name of expense.sharedBy) {
      add(name, -share);
    }
    add(expense.payer, -(expense.cents - share * expense.sharedBy.length));
  }
  return [...totals].map(([name, cents]) => ({ name, cents })).sort((a, b) => a.name.localeCompare(b.name));
}

/**
 * Settles balances with few transfers: repeatedly pays the largest creditor
 * from the largest debtor. Balances must add up to zero.
 */
export function settleUp(balances: readonly Balance[]): Transfer[] {
  const sum = balances.reduce((total, balance) => total + balance.cents, 0);
  if (sum !== 0) {
    throw new RangeError("balances must add up to zero");
  }
  const open = balances.filter((b) => b.cents !== 0).map((b) => ({ ...b }));
  const transfers: Transfer[] = [];
  while (open.length > 0) {
    open.sort((a, b) => a.cents - b.cents);
    const debtor = open[0]!;
    const creditor = open[open.length - 1]!;
    const cents = Math.min(-debtor.cents, creditor.cents);
    transfers.push({ from: debtor.name, to: creditor.name, cents });
    debtor.cents += cents;
    creditor.cents -= cents;
    for (let index = open.length - 1; index >= 0; index -= 1) {
      if (open[index]!.cents === 0) open.splice(index, 1);
    }
  }
  return transfers;
}
