# tiny-ledger

Small money helpers for a shared household ledger. All amounts are integer
cents.

This is a sample repository for [Test Elf](https://github.com/gomyway/test-elf):
its open pull requests are there for Test Elf to check.

Requires Node 22 or newer.

```bash
npm install
npm test      # runs the Vitest suite
```

## Functions

- `formatCents(cents, symbol?)` formats cents as a currency string.
- `parseAmount(text)` parses a typed amount into cents.
