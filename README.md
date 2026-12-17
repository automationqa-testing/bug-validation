# bug-validation

Scratch repo used to validate platform behavior on the Testable Execution Assistant.

- `main` — minimal TypeScript project skeleton (so project-type detection succeeds).
- `jscpd-ts` — reproduction/retest branch for [TP-6682](https://testable.atlassian.net/browse/TP-6682):
  jscpd-ts scans `package-lock.json` / `package.json`, diluting TypeScript duplication metrics.
