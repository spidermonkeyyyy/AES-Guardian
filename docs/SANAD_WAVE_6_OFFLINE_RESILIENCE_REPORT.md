# SANAD Wave 6 — Offline Resilience, Persistence Recovery & Restart Safety

## Summary

Wave 6 found database initialization races and failure paths that could make initialization appear successful or leave the startup screen without a recovery action. The changes serialize connection setup and schema initialization, preserve initialization errors for retry, and provide localized startup recovery without displaying raw SQLite details. SQLite remains the authoritative offline store; the schema version remains 10.

No new operation-ID framework, workflow transition, role permission, remote dependency, or migration was introduced.

## Existing lifecycle and findings

- `App.tsx` initializes SQLite before the splash screen enables entry. `getDatabase()` already rejects access before the global database is ready.
- `DatabaseService.open()` exposed its connection before WAL/foreign-key PRAGMAs completed. Concurrent callers could return before setup completed, and a setup failure left the connection cached.
- `initializeDatabase()` assigned the global database only after migrations and seeding, but did not share its in-flight work. Concurrent calls could open and initialize competing database instances.
- `AesGuardianDatabase.initialize()` likewise did not serialize concurrent calls. A completed-promise cache was considered during implementation but was intentionally limited to in-flight work so callers can still apply later migrations on the same instance.
- `getSchemaVersion()` treated every query failure as a new database. Initialization could therefore proceed into migrations after disk or SQLite errors. Only SQLite's “no such table: schema_versions” condition is now treated as a fresh database.
- The legacy `audit_events` foreign-key repair caught all failures, which could hide a failed repair. Repair failures now propagate; its changes remain transactionally rolled back, and foreign-key enforcement is restored in `finally`.
- Startup stored and rendered raw initialization error text and offered no retry. The screen now displays a localized generic error and a localized retry action.

The audit found no Wave 6 change necessary in the existing declaration draft, OH follow-up, CAPA operation-ID, or notification persistence paths. Declaration drafts already serialize saves and track revisions/ownership; CAPA creation already persists its operation identity and associated records transactionally; Wave 5 OH/CAPA transitions and histories remain covered by their regression suites. Existing notification and unread-count persistence was left unchanged.

## Changes and guarantees

- `initializeDatabase()` shares one in-flight promise among callers. It publishes the global database only after opening, migrations, and configured seeding complete; a rejected attempt clears the in-flight promise so a retry can run.
- `DatabaseService.open()` shares connection setup while PRAGMAs are pending. A setup failure closes and clears the failed connection and propagates the error, allowing a fresh open attempt.
- `AesGuardianDatabase.initialize()` serializes concurrent initialization calls without caching a completed call. Migration transaction errors and audit-repair errors propagate. Migration and repair transactions restore foreign-key enforcement in `finally`.
- A missing schema-version table still supports fresh initialization. Other query errors are not converted into version zero.
- The startup retry clears failure state and reruns initialization. Raw error details are not passed to the screen or rendered. FR/EN/AR retry labels are present; the retry target has a 48-point minimum height.
- Existing migration order and transaction boundaries remain in place. No migration or schema-version increment was added.

## Regression coverage

Added or extended tests verify concurrent initialization sharing, retry after initialization failure, connection setup serialization and retry, migration rollback followed by successful retry, propagation of non-schema SQLite errors, audit-repair rollback/error propagation, and localized startup retry without exposing raw error content. Existing migration, Wave 3 draft-continuity, OH/CAPA, notification, and workspace tests were included in the complete Jest run.

## Validation

| Command | Result |
|---|---|
| `npm test -- --runInBand src/core/database/__tests__/database.test.ts src/core/database/__tests__/database-service.test.ts src/core/database/__tests__/audit-repair.test.ts src/features/aes-guardian/__tests__/onboarding-demo-entry.test.tsx` | 4 suites passed; 140 tests passed. |
| `npm test -- --runInBand src/core/database/__tests__/migration5.test.ts src/core/database/__tests__/migration6.test.ts src/core/database/__tests__/migration7.test.ts src/core/database/__tests__/migration8.test.ts src/core/database/__tests__/migration9.test.ts src/core/database/__tests__/database.test.ts src/core/database/__tests__/database-service.test.ts src/core/database/__tests__/audit-repair.test.ts` | 8 suites passed; 124 tests passed. |
| `npm test -- --runInBand` | 67 suites passed; 1,397 tests passed; 0 snapshots. |
| `npm run typecheck` | Passed (`tsc --noEmit`). |
| `npx eslint App.tsx src/core/database/index.ts src/core/database/DatabaseService.ts src/core/database/AesGuardianDatabase.ts src/navigation/AppNavigator.tsx src/features/aes-guardian/screens/SplashScreen.tsx src/localization/index.ts src/core/database/__tests__/database.test.ts src/core/database/__tests__/database-service.test.ts src/core/database/__tests__/audit-repair.test.ts src/features/aes-guardian/__tests__/onboarding-demo-entry.test.tsx` | Exit 0; 0 errors and 48 warnings, mostly existing unused-symbol/`any` findings in the touched legacy files. |
| `git diff --check` | Exit 0; no whitespace errors. Git emitted a line-ending notice for the pre-existing `src/features/aes-guardian/prevention-date-format.ts` worktree change. |

The first full Jest run exposed an implementation regression: caching a fulfilled `AesGuardianDatabase.initialize()` promise prevented callers from applying later migrations on that instance (5 suites / 23 tests failed). The cache was narrowed to in-flight work; the migration-focused rerun and final complete Jest run then passed.

## Recovery limits

Restart behavior was not tested as a true process or device restart. Existing draft-continuity tests exercise simulated screen remount/focus behavior only. This wave did not simulate abrupt process termination, storage-device failure, or power loss. No Android build or device acceptance was performed.

## Baseline and repository safety

- Baseline branch: `migration/aes-guardian`
- Baseline HEAD: `490a302c3263c04d686ac85d0c96cc59220884ba`
- Baseline `git status --porcelain=v2 --untracked-files=all`: 687 entries (34 tracked modifications and 653 untracked paths).
- Final comparison: all 687 baseline paths remain with unchanged status; final status contains 696 entries. The 9 additional entries are 7 newly modified tracked files, the new database-service regression test, and this report.
- No baseline path was removed or reverted. Existing Wave 4 and Wave 5 reports were preserved.
- No staging, commit, push, fetch, branch switch, reset, clean, or stash was performed. No Android build was run, and no generated Android artifacts were changed.
