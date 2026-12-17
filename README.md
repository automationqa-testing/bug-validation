# bug-validation

Scratch repo used to validate platform behavior on the Testable Execution Assistant.

- `main` — minimal TypeScript project skeleton (so project-type detection succeeds).
- `jscpd-ts` — reproduction/retest branch for [TP-6682](https://testable.atlassian.net/browse/TP-6682):
  jscpd-ts scans `package-lock.json` / `package.json`, diluting TypeScript duplication metrics.

## jscpd-ts branch contents

- `package-lock.json` — a real, generated lock file (lodash, express, moment, axios) with
  ~1000 lines of repetitive dependency metadata, matching the evidence in TP-6682 where
  most "duplicate" lines reported came from the lock file rather than real TS code.
- `src/orders.ts` and `src/invoices.ts` — contain one deliberately planted duplicate block
  (`calculateOrderTotal` / `calculateInvoiceTotal`) so real TS duplication exists to compare
  against the lock-file noise, mirroring the "3rd planted duplicate" experiment in the ticket.

Expected (buggy) behavior: the analyzer reports a large share of duplicate lines inside
`package-lock.json` / `package.json`, and the Structural Cleanliness score barely moves
when the planted TS duplicate is added.

Expected (fixed) behavior: only `src/orders.ts` / `src/invoices.ts` show up as clones, and
the score reacts proportionately to the real duplication.
