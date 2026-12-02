# SANAD Academy Batch 13R — Mission Semantics Repair Report

## Outcome

Mission completion now reflects educational engagement rather than navigation:

- Opening a module only records the existing module view; it does not complete its mission. A published module mission is generated only when it has eligible published activities, completes after submission of at least one such activity, and may be in progress after opening a linked lesson or attempting an activity.
- A lesson mission retains Batch 12 semantics: every eligible published activity in that lesson must be submitted. Activity correctness is not required.
- Scenario missions remain in progress during non-terminal branches and complete only when the existing scenario renderer records terminal completion.
- Glossary terms are no longer missions or progress events. Published, localized terms are shown as optional related resources; opening a term does not create completion.
- Progress remains in the existing in-memory, session-only store. Reset clears derived mission completion; no persistence, database, or new progress store was added.
- Missions remain optional and non-linear. FR, EN, and AR labels and suggestions are localized.

Mission and suggestion builders filter their respective content for publication status and selected-locale text. Draft, under-review, approved-but-unpublished, and withdrawn activities do not qualify for mission completion.

## Files changed

- `src/features/academy/missions.ts` — separated optional glossary suggestions from missions and derived module status from linked published educational activity progress.
- `src/features/academy/learner-progress.ts` — removed glossary-term viewing from the session progress model.
- `src/features/academy/screens/AcademyGlossaryScreen.tsx` — stopped recording a glossary detail view as progress.
- `src/features/academy/screens/AcademyMissionsScreen.tsx` — rendered glossary suggestions as optional resources without a completion state.
- `src/features/academy/screens/AcademySearchScreen.tsx` — removed the obsolete glossary-mission navigation branch while retaining glossary search navigation.
- `src/features/academy/__tests__/missions.test.ts` — covered module and lesson status, publication filtering, locale handling, scenario terminal semantics, optional glossary suggestions, and reset.
- `src/features/academy/screens/__tests__/academy-screens.test.tsx` — covered glossary navigation without completion and confirmed an incorrect submitted answer completes its activity mission.
- `src/localization/index.ts` — revised mission descriptions and added FR/EN/AR suggestion copy.
- `docs/SANAD_ACADEMY_BATCH_13R_MISSION_SEMANTICS_REPAIR_REPORT.md` — this report.

## Verification

- Focused Jest suites: **3 passed, 54 tests passed** (`missions.test.ts`, `academy-screens.test.tsx`, and `learner-progress.test.ts`).
- `npm run typecheck`: **passed**.
- Targeted ESLint on the changed Academy, test, and localization files: **passed**.
- `git diff --check`: **passed**. Git emitted only existing line-ending normalization warnings for unrelated files.
- The full Jest suite was not run for this focused repair.

## Repository preservation

- Branch: `migration/aes-guardian` (unchanged).
- HEAD: `490a302c3263c04d686ac85d0c96cc59220884ba` (unchanged).
- No branch switch, staging, commit, reset, clean, stash, dependency change, database change, migration, or persistence change was performed.
- The worktree was already substantially dirty before this repair: 606 porcelain entries, including 94 tracked unstaged changes, 512 untracked entries, and one deleted tracked file; no staged changes. The Academy feature tree and many existing reports were already part of that dirty state. This report adds one untracked file. Unrelated worktree changes were left untouched.

Batch 13R is complete. No work on Batch 14 was started.
