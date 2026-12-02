# SANAD Academy Batch 12 — Learner Progress and Privacy-Safe Offline State

## Outcome

Implemented a session-only educational progress layer and public Academy progress overview. No durable storage, learner identity, database migration, clinical-role coupling, or research-data integration was introduced.

## Preflight and architecture decision

- The application has no genuine authenticated Academy learner identity. Existing guest access is in-memory; demo-role and synthetic user contexts are not suitable learner identities.
- The existing SQLite database is at schema version 12. Its records and role-based workflows do not establish safe, isolated Academy learners on shared devices.
- Therefore, progress is held only in a Zustand in-memory store for the current app process/session. The UI explicitly states that progress is temporary, not account-, role-, or research-linked, and should be cleared before sharing the device.
- A confirmation-protected reset clears all session progress. No personal, clinical, participant, or research identifiers are stored. No export or network behavior exists.
- Progress is keyed by the bundled content pack ID and version. Durable persistence and stronger content-change identity semantics remain out of scope until an approved learner-isolation design exists.

## Implementation

- Added typed progress state for module views, opened lessons, attempted/completed activities, and completed scenarios. Updates are idempotent and held only in memory.
- Module views are recorded when a published module screen opens; lesson openings are recorded only for valid published module/lesson relationships.
- Standard activities are marked attempted and completed on submission, independent of correctness. A lesson is complete only when it has at least one currently published activity and every such activity has been submitted. Opening alone is not completion; lessons with no published activities are not marked complete.
- Scenarios record an attempt only after a confirmed branch choice and completion only after a terminal node is reached.
- Added a public progress route and Academy entry point, with module/lesson/activity coverage, explicit session/privacy messaging, and reset confirmation. Modules and lessons remain unlocked.
- The overview reads only the validated published content pack and only its published modules, lessons, and activities.
- Added French, English, and Arabic UI strings and RTL-aware layout. No learner progress is connected to clinical roles, auth/demo state, SQLite, or PFE research.

## Verification

- `npm test -- --runInBand --silent src/features/academy src/navigation/__tests__/academy-navigation-foundation.test.ts` — passed, 4 suites / 95 tests.
- `npm run typecheck` — passed.
- Targeted ESLint on changed Academy, navigation, localization, and test files — passed.
- `git diff --check` — passed. Existing line-ending warnings remain in unrelated `src/components/AppText.tsx` and `src/features/aes-guardian/prevention-date-format.ts`.
- No build, migration, dependency operation, Git staging, or commit was performed.

## Limitations and follow-up

- Progress is not durable and is not isolated across people using the same running app session. Learners must clear it before sharing the device; a future persistent design requires an approved anonymous-profile or authenticated-identity strategy.
- Content-version separation relies on the bundled pack's ID/version contract. Material content changes must increment the version to avoid carrying completion forward.
- Progress indicates educational coverage only. It does not measure correctness, knowledge, clinical competence, readiness, or certification.

## Repository state at completion

- Branch: `migration/aes-guardian`
- HEAD: `490a302c3263c04d686ac85d0c96cc59220884ba`
- HEAD subject/date: `feat(aes-guardian): complete theme migration, RTL/multilingual localization, and durable CAPA workflow` / `2026-11-26`
- The pre-existing dirty tree remains intact. At the final pre-report inspection: 601 porcelain entries, 0 staged, 94 tracked unstaged, 507 untracked, and 1 deleted tracked file. The report file itself may affect the final untracked count depending on the existing `docs/` tracking state.
