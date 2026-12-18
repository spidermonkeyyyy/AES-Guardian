# SANAD Wave 4-G — Regression and Baseline Failures

## Baseline before Wave 4 changes

| Baseline check | Result |
|---|---|
| Focused declaration / incident / care | 5 suites, 65 tests passed. |
| Touch-target regression tests | 2 suites; 38 passed and 2 failed of 40. Both failures received `undefined` from `.height`. |
| Full Jest | 89 suites: 87 passed, 2 failed; 1,731 passed and 2 failed of 1,733 tests. The same two touch-target assertions failed. |

Both touch failures were in `prevention-action-register-ui.test.tsx` and `prevention-overview-ui.test.tsx`. Their controls use the shared `AesButton`'s 48dp `minHeight`; the assertions incorrectly read only `height`. Wave 4 updates the assertions to measure `height ?? minHeight >= 48`. The component and threshold were not weakened.

## Final validation

| Check | Command / scope | Final result |
|---|---|---|
| Focused cross-pillar regression | 13 suites covering declaration, incident, database ownership/authority, onboarding/workspace navigation, touch targets, Academy and public route boundaries | **13 suites passed; 353 tests passed.** |
| Existing Wave 3 draft-continuity compatibility | `npx jest --runInBand --silent src/features/aes-guardian/__tests__/wave3-draft-continuity-ownership.test.tsx src/features/aes-guardian/__tests__/declaration-workflow.test.tsx` | **2 suites passed; 55 tests passed.** |
| Full Jest | `npx jest --runInBand --silent` | **89 suites passed; 1,737 tests passed; 0 failed.** |
| TypeScript | `npm run typecheck` | **Passed** (`tsc --noEmit`). |
| Repository lint | ESLint over repository, JSON summary | **260 files; 0 errors; 377 warnings.** |
| Changed-file lint | ESLint over 9 Wave 4-touched TS/TSX files | **0 errors; 9 warnings.** Warnings remain, so this is not described as warning-free. |
| Whitespace | `git diff --check` | **Passed**; Git emitted a line-ending notice for `prevention-overview-ui.test.tsx` (LF may be converted to CRLF). |

## Failure classification

- **Baseline failures:** the two incorrect `.height` assertions were reproduced before edits.
- **Fixed:** both touch-target suites now pass using the actual explicit `height` or `minHeight`.
- **Newly introduced failures remaining:** none in the final full or focused runs.
- **Interim failures resolved:** an external-route test initially overconstrained the declaration fixture list; it now asserts only the target synthetic record. The first full run also found legacy navigation mocks without `addListener`; the listener is now optional, preserving compatibility. Final reruns passed.
- **Warnings:** repository and changed-file ESLint warnings remain as counted above; no claim is made that every warning is pre-existing.
- **Not run:** Android device acceptance, process-death/restart, APK build/install, external clinical/content review or real-participant testing.

## Academy regression scope

The focused command included Academy screen, learner-progress, content and route-boundary suites. Full Jest also passed all Academy tests. This verifies code regressions only; it does not approve content or establish learner outcomes.
