# SANAD Wave 3-G: Whole-Application Testing

## Baseline and final runs

| Check | Command | Result |
|---|---|---|
| Pre-change baseline | `npx jest --runInBand --silent` | 89 suites; 1,727/1,729 tests passed. Two touch-target tests failed because expected `height` values were `undefined`. |
| Focused cross-pillar regression | `npx jest --runInBand --silent src/features/academy/screens/__tests__/academy-screens.test.tsx src/features/academy/__tests__/learner-progress.test.ts src/navigation/__tests__/academy-navigation-foundation.test.ts src/features/aes-guardian/__tests__/declaration-workflow.test.tsx src/features/aes-guardian/__tests__/nurse-phase2.test.tsx src/features/aes-guardian/__tests__/workspace-screen.test.tsx src/core/database/__tests__/migration12-care-plans.test.ts` | 7 suites passed; 172 tests passed. |
| Full repository suite | `npx jest --runInBand --silent` | 89 suites; 87 passed, 2 failed; 1,731/1,733 tests passed. Both failures are the same baseline touch-target failures listed below. |
| TypeScript | `npm run typecheck` | Passed (`tsc --noEmit`). |
| Repository lint | `npm run lint` | Exit 0; 0 errors, 377 warnings. Warnings are reported, not represented as a clean lint result. |
| Changed-file lint | `npx eslint` on the eight changed implementation/test files | Exit 0; 0 errors, 23 warnings (in `AesGuardianDatabase.ts`). |
| Whitespace | `git diff --check` | Passed. |

The focused command covers Academy screen and session progress, public route classification, declaration workflow, nurse capture/care, clinician-home Academy navigation and care-plan database authority.

## Baseline-matched failures

1. `src/features/aes-guardian/__tests__/prevention-action-register-ui.test.tsx` - `filter and navigation controls meet the 48dp minimum target`: `createStyle.height` is `undefined`.
2. `src/features/aes-guardian/__tests__/prevention-overview-ui.test.tsx` - `keeps overview controls at accessible touch-target height`: the register button style `height` is `undefined`.

Both failed before Wave 3 with the same assertion and failed again in the final run. They are verified baseline failures and are outside the changed areas. They were not altered to make the suite appear green.

## Regression coverage added/updated

- Nurse J0 is read-only; clinician mutation is authorized and nurse mutation rejected.
- A failed draft save prevents care/back navigation and keeps the entered synthetic value.
- A successful draft save is completed before dispatching the original back action.
- Clinician-mode users have a direct Academy route.

No APK build/install, external evaluation, clinical validation or live participant workflow was run.
