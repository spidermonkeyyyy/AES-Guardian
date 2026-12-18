# SANAD Wave 4-H — Academy and Whole-App Regression

## Academy boundary checks

Wave 4 did not edit Academy source, content, publication state, progress storage or navigation. Existing tests and Wave 2/Wave 3 evidence retain these boundaries:

| Requirement | Evidence / result |
|---|---|
| Guest access independent of AES | Public Academy access tests passed; no declaration, care plan or clinical role is required. |
| Nurse and clinician entry paths | Nurse Education and clinician-home access regressions passed. |
| Published-only loading | Content tests passed; draft and under-review core lessons remain excluded. |
| Preview handling | Preview content remains visibly labeled; no preview was promoted. |
| Session progress | Learner state remains in-memory and content-version isolated; no SQLite learner history was added. |
| No patient/Academy linkage | No AES record is required for Academy and no learner progress is joined to incident/care data. |
| Frozen A40 candidate | No candidate content, hash, status or publication field was modified. |

The user-facing Academy still has no published core curriculum; its current published supplementary lesson and empty states remain the existing product baseline. Passing tests do not imply clinical approval, bilingual review or educational effectiveness.

## Whole-app regression

The 13-suite focused run included:

- `academy-screens.test.tsx`
- `learner-progress.test.ts`
- `academy-content.test.ts`
- `academy-navigation-foundation.test.ts`
- `AppNavigator.academy-security.test.tsx`
- declaration and nurse capture workflows
- nurse-incident and care-plan database ownership/authority
- workspace and onboarding routes
- the two touch-target tests

All 13 suites and 353 tests passed. The full Jest run passed all 89 suites and 1,737 tests. TypeScript passed; repository lint retained 377 warnings and no errors. No Academy code or published content changed.

## Scope boundary

No P1/W2 learning-engine work was repeated. No core lesson was published, no content was approved, no learner profile or analytics were added, and no AES data was linked to Academy progress. Device-based Arabic RTL, offline launch and real OS-process lifecycle remain unverified.
