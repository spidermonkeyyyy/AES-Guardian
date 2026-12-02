# SANAD Batch 2: Independent Academy Access Implementation Report

**Implementation date:** 2026-11-30  
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`  
**Expected branch:** `migration/aes-guardian`

## 1. Actual repository baseline

### Before Batch 2

- Branch: `migration/aes-guardian`
- HEAD: `490a302c3263c04d686ac85d0c96cc59220884ba`
- The repository remained ahead of `origin/migration/aes-guardian` by 1 commit.
- Batch 1 baseline: 90 unstaged tracked modifications, 1 deleted tracked file and 484 untracked files.
- No staged modifications.
- The dirty state included application source, tests, Android build artifacts and historical reports.

### After Batch 2

- Branch: `migration/aes-guardian`
- HEAD remains `490a302c3263c04d686ac85d0c96cc59220884ba`.
- No commit, branch switch, reset, stash or staging operation occurred.
- One additional tracked source modification is present beyond the Batch 1/Batch 0 working state for each touched existing file.
- The final Git porcelain snapshot reports 91 modified tracked entries, 1 deleted tracked file and 491 untracked entries, including new source/test/report files and pre-existing untracked work.

The 91 modified count reflects the pre-existing 90 modified entries plus the Batch 2 source/test modifications. The deleted and untracked totals are not used to classify individual files as disposable.

## 2. Preservation and conflict assessment

The following existing modified files were inspected and edited only where necessary:

- `App.test.tsx`
- `src/core/auth/index.ts`
- `src/core/index.ts`
- `src/features/aes-guardian/index.ts`
- `src/features/aes-guardian/screens/AccessScreen.tsx`
- `src/features/aes-guardian/screens/DemoAccountPickerScreen.tsx`
- `src/features/aes-guardian/screens/PrototypeDisclaimerScreen.tsx`
- `src/localization/index.ts`
- `src/navigation/AesGuardianTabNavigator.tsx`
- `src/navigation/AppNavigator.tsx`
- `src/navigation/routes.ts`
- `src/navigation/__tests__/AesGuardianTabNavigator.test.tsx`

Focused diffs were inspected before edits. No existing modified content was discarded or reset. The implementation adds a separate guest state and route guards without changing the existing demo-role store or clinical database methods.

Protected files remained unchanged:

- `src/core/database/AesGuardianDatabase.ts`
- `android/app/build.gradle`
- `android/build.gradle`
- `android/app/src/main/AndroidManifest.xml`
- Clinical first-aid and follow-up configuration and screens

## 3. Existing authentication and navigation architecture

There is no real authentication or AuthGate in the application. The launch path is:

1. `SplashScreen` at `src/features/aes-guardian/screens/SplashScreen.tsx:33-65`
2. `AccessScreen` at `src/features/aes-guardian/screens/AccessScreen.tsx`
3. Demo or disclaimer/onboarding workflow
4. `aesGuardianWorkspace`
5. `AesGuardianTabNavigator`

The `useDemoRoleStore` in `src/core/auth/use-demo-role.ts:32-123` is an in-memory synthetic role switcher. It does not provide credentials or real authorization. Clinical authorization is additionally enforced through `src/core/auth/boundaries.ts`.

Before Batch 2:

- `AesGuardianTabNavigator` restricted content to nurse or clinician product roles.
- Protected stack routes were conditionally registered only for nurse/clinician modes, while `urgentFirstAid`, `personalCare` and `incidentCapture` were registered globally.
- `NurseEducationHomeScreen` existed only inside the nurse tab and contained a glossary link plus a review notice.
- The app had no public guest entry separate from a synthetic clinical demo role.

## 4. Exact files inspected

- `App.tsx`
- `src/navigation/AppNavigator.tsx`
- `src/navigation/AesGuardianTabNavigator.tsx`
- `src/navigation/routes.ts`
- `src/core/auth/use-demo-role.ts`
- `src/core/auth/boundaries.ts`
- `src/features/aes-guardian/screens/SplashScreen.tsx`
- `src/features/aes-guardian/screens/AccessScreen.tsx`
- `src/features/aes-guardian/screens/DemoAccountPickerScreen.tsx`
- `src/features/aes-guardian/screens/PrototypeDisclaimerScreen.tsx`
- `src/features/aes-guardian/screens/LanguageSelectionScreen.tsx`
- `src/features/aes-guardian/screens/NurseJourneyScreens.tsx`
- `src/features/aes-guardian/screens/HelpGlossaryScreen.tsx`
- `src/features/aes-guardian/index.ts`
- `src/localization/index.ts`
- `src/navigation/DirectionalStackBackButton.tsx`

## 5. Exact files created or modified

### Created

- `src/core/auth/academy-access.ts`
- `src/navigation/academy-access.ts`
- `src/features/aes-guardian/screens/AcademyLandingScreen.tsx`
- `src/navigation/__tests__/academy-navigation-foundation.test.ts`

### Modified

- `src/core/auth/index.ts`
- `src/core/index.ts`
- `src/features/aes-guardian/index.ts`
- `src/features/aes-guardian/screens/AccessScreen.tsx`
- `src/features/aes-guardian/screens/DemoAccountPickerScreen.tsx`
- `src/features/aes-guardian/screens/PrototypeDisclaimerScreen.tsx`
- `src/localization/index.ts`
- `src/navigation/AppNavigator.tsx`
- `src/navigation/AesGuardianTabNavigator.tsx`
- `src/navigation/routes.ts`
- `src/navigation/__tests__/AesGuardianTabNavigator.test.tsx`
- `App.test.tsx`

## 6. Academy entry and guest implementation

### Public entry

`AccessScreen` now presents an Academy button that:

- Sets a separate guest flag.
- Assigns no demo role.
- Navigates to the public `academy` stack route.

The guest state is stored in `useAcademyAccessStore` in `src/core/auth/academy-access.ts`. It is intentionally independent of `useDemoRoleStore` and clinical data.

### Academy landing

`AcademyLandingScreen`:

- Uses existing `AesScreenHeader`, `AesButton`, `AppText`, `AppIcon`, locale hooks and theme palette.
- Displays the Academy title and independent-access explanation.
- Lists five structural placeholders:
  - Comprendre les AES
  - Réagir immédiatement
  - Consulter sans délai
  - Comprendre le suivi
  - Prévenir les AES
- Marks every module `En préparation` / `Under preparation` / `قيد الإعداد`.
- Opens the existing glossary without requiring a clinical role.
- Provides a 48dp-capable glossary control and accessible button semantics.

No clinical lesson text, answer key, PEP advice or treatment schedule was added.

## 7. Security boundaries and protected-route verification

Guest precedence is enforced in `AppNavigator.tsx`:

- `nurseMode` and `clinicianMode` are false whenever `isGuest` is true.
- `aesGuardianWorkspace` resolves guest state to `AcademyLandingScreen` in `AesGuardianTabNavigator.tsx`.
- `urgentFirstAid`, `personalCare` and `incidentCapture` render `RestrictedRoleRoute` when guest mode is active.
- Clinician/nurse-only routes are not registered while guest mode is active.
- A public educational glossary route is registered independently.

`src/navigation/academy-access.ts` defines a pure protected-route list and public-route helper. Tests cover direct protected route names and public routes.

Guest mode has no role field and does not call `useDemoRoleStore.setRole()`. Clinical database and role boundaries remain unchanged.

### Direct navigation limitation

React Navigation may emit an unknown-route warning if a guest calls `navigate()` for a protected route that is not registered. The route is not rendered; the application remains on the current public screen or navigation container reports the unregistered route. The route guard also protects the three historically global clinical routes.

This is safer than adding a fake clinical role, and no deep-link configuration was present to add beyond the stack route guards.

## 8. French, Arabic and RTL

French, English and Arabic keys were added to `src/localization/index.ts` for:

- Academy entry
- Academy title and independent-access notice
- Five module placeholders
- Preparation status
- Glossary entry
- Back-to-access action

`isRTL('ar')` remains true. The landing screen uses `useLayoutDirection()`, `getLayoutRowDirection()` and `getLayoutTextAlign()` for RTL-aware layout.

No clinical terminology was published or changed.

## 9. Automated test results

### Exact commands

```text
npm test -- --runInBand --watch=false --no-cache App.test.tsx src/navigation/__tests__/AesGuardianTabNavigator.test.tsx src/navigation/__tests__/academy-navigation-foundation.test.ts
npm run typecheck
```

### Test outcome

- `AesGuardianTabNavigator.test.tsx`: passed
- `App.test.tsx`: passed
- `academy-navigation-foundation.test.ts`: passed
- Test suites: 3 passed, 3 total
- Tests: 12 passed, 12 total
- TypeScript: `tsc --noEmit` passed

There was a test-console warning from `AesGuardianTabNavigator.test.tsx` concerning `AppIcon` updates outside `act(...)`; it did not fail the suite and was not treated as a change to unrelated tests.

The tests cover:

1. Academy guest tab rendering without a clinical role
2. Public/protected route classification
3. French and Arabic Academy labels
4. Arabic RTL detection
5. Existing nurse tab navigation
6. Existing occupational-health navigation isolation

## 10. Existing clinical navigation regression assessment

The existing nurse tab list remains unchanged:

- `home`
- `education`
- `report`
- `care`
- `profile`

Existing demo-role and tab tests pass. Clinical route registration remains conditional on nurse or clinician mode and guest mode is checked first. The existing demo-role store and disclaimer now explicitly exit guest mode before entering a clinical demo workflow.

No declaration, incident, care-plan, notification, clinician-private-note or clinical database code was modified.

## 11. Remaining limitations and blockers

- Real authentication is not implemented.
- Guest access is a public navigation state, not a production security identity.
- Domain/database authorization remains the authoritative clinical boundary.
- Direct deep-link configuration was not expanded; unregistered protected routes remain navigation-container blocked and should receive explicit route-link tests in a later batch.
- Academy module content, activity renderers and progress persistence are intentionally absent.
- No clinical approval is inferred.
- No migration or PFE research storage was added.
- Device-level, 200% font and TalkBack acceptance are not claimed.

## 12. Batch 2 mutations

The following operations did not occur:

- No migration or database modification
- No dependency installation or package upgrade
- No Android build or APK generation
- No commit, stage, reset, stash, branch switch or fetch
- No source deletion or restoration
- No file move or destructive cleanup

## 13. Recommendation for Batch 3

Add explicit route-link/deep-link tests and a reusable public-route guard to the navigation container, then implement the approved Academy content architecture without creating clinical content or Migration 13. Keep clinical routes protected and continue using the existing UI Kitten/Eva and localization foundations.
