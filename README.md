# bug-validation

Scratch repo used to validate platform behavior on the Testable Execution Assistant.

- `main` — minimal TypeScript project skeleton (so project-type detection succeeds).
- `jscpd-ts` — reproduction/retest branch for [TP-6682](https://testable.atlassian.net/browse/TP-6682):
  jscpd-ts scans `package-lock.json` / `package.json`, diluting TypeScript duplication metrics.
- `tp-6316-slnx-nested-csproj` — reproduction/retest branch for [TP-6316](https://testable.atlassian.net/browse/TP-6316):
  `.NET` language version not detected when the `.csproj` is nested one folder below the `.sln`/`.slnx`
  (`api/api.slnx` + `api/api/api.csproj`, `TargetFramework=net10.0`).
