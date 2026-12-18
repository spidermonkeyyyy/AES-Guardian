# SANAD Internal Nurse UI Audit Fixes Report

## 1. Objective and scope

This internal-only pass addressed six remaining source-level UI, Dark Mode, Arabic RTL, and navigation defects in the Nurse flow: direct Personal Care stack back navigation, Academy favorites canvas/padding, Declaration Step 5 RTL and Modifier alignment, Declaration List header/localization, Help/Glossary top back navigation, and Profile semantic biometric border cleanup.

No APK build, emulator, physical-device, `adb`, screenshot, dependency, or native build operation was performed.

## 2. Documentation and research consulted

Consulted repository continuity and audit context:
- `docs/SANAD_STEP3_INCIDENT_UNCERTAINTY_AND_UX_POLISH_REPORT.md`
- `docs/SANAD_STEP4_AUDIT_AND_CLOSURE_REPORT.md`
- `docs/SANAD_WHOLE_APP_RESEARCH_CONSOLIDATED_FINDINGS_REGISTER.md`
- `docs/screenshots/SANAD_FULL_UI_AUDIT_GROUND_ZERO/MANIFEST.md`

Live source inspected included `AppNavigator.tsx`, `PersonalCareScreen.tsx`, `AcademyFavoritesEntryScreens.tsx`, `DeclarationFormScreen.tsx`, `DeclarationListScreen.tsx`, `HelpGlossaryScreen.tsx`, and `AesGuardianProfileScreen.tsx`.

## 3. Initial repository baseline

- Branch: `migration/aes-guardian`
- HEAD: `6613859de9978f0de6ad048cfd758fcd26a70a35`
- Existing dirty worktree changes and earlier Step 1–4 / Ground Zero edits were preserved.
- No Git staging, commit, push, fetch, pull, reset, clean, stash, branch, checkout, or history operation was performed.

## 4. Findings and decisions

- Direct Personal Care needed a visible stack back control while tab-hosted Personal Care remained dock-only.
- Academy wrappers needed the shared themed canvas and a padded bottom Favorites action position.
- Declaration Step 5 needed consistent RTL rows, RTL text alignment, and compact inline Modifier actions.
- Declaration List duplicated navigation chrome in the live stack and retained untranslated/mixed locale calls.
- Help/Glossary needed a top back action while preserving the existing bottom `help-glossary-back` contract.
- Profile's unavailable biometric treatment should use the existing palette instead of a hardcoded Dark border.

## 5. Implementation performed

- Added directional `AesScreenHeader` back navigation to standalone `PersonalCareScreen`.
- Applied `colors.background` canvas styling to all three Academy favorites wrapper screens and wrapped the landing Favorites shortcut in `contentActionPosition` padding.
- Added RTL row direction, text alignment, and compact `fullWidth={false}` Step 3/4 Modifier buttons to Declaration Step 5 recap blocks.
- Hid the React Navigation stack header for `declarations` and preserved the internal `AesScreenHeader`; passed explicit locale to Declaration List translations and directional Arabic date/type labels.
- Added a top `AesScreenHeader` to Help/Glossary while preserving the existing bottom back testID and fallback behavior.
- Replaced the hardcoded Profile biometric unavailable border with `palette.borderSubdued`.
- Restored visible Back navigation on `DeclarationListScreen` by passing `onBack` to `AesScreenHeader`; the control uses `navigation.goBack()` when available and falls back to `navigation.navigate('aesGuardianWorkspace')`.
- Added a Declaration List mock-navigation Back assertion in `declaration-list-details-batch4.test.tsx`.

## 6. Files changed

- `src/navigation/AppNavigator.tsx`
- `src/features/aes-guardian/screens/PersonalCareScreen.tsx`
- `src/features/academy/screens/AcademyFavoritesEntryScreens.tsx`
- `src/features/aes-guardian/screens/DeclarationFormScreen.tsx`
- `src/features/aes-guardian/screens/DeclarationListScreen.tsx`
- `src/features/aes-guardian/screens/HelpGlossaryScreen.tsx`
- `src/features/aes-guardian/screens/AesGuardianProfileScreen.tsx`
- `src/features/aes-guardian/__tests__/nurse-phase2.test.tsx`
- `src/features/aes-guardian/__tests__/help-glossary-profile.test.tsx`
- `src/features/aes-guardian/__tests__/declaration-list-details-batch4.test.tsx`
- `docs/SANAD_INTERNAL_NURSE_UI_AUDIT_FIXES_REPORT.md`

## 7. Tests and exact results

**Source/Mock-tested**

Targeted Jest selection:

```text
npx jest src/features/aes-guardian/__tests__/onboarding-demo-entry.test.tsx src/features/aes-guardian/__tests__/declaration-workflow.test.tsx src/features/aes-guardian/__tests__/declaration-list-details-batch4.test.tsx src/features/aes-guardian/__tests__/help-glossary-profile.test.tsx src/features/aes-guardian/__tests__/nurse-phase2.test.tsx src/features/academy/__tests__/favorites.test.tsx src/features/academy/__tests__/academy-screens.test.tsx --runInBand --no-coverage

Test Suites: 6 passed, 6 total
Tests:       206 passed, 206 total
Snapshots:   0 total
```

Declaration List restoration verification:

```text
npx jest src/features/aes-guardian/__tests__/declaration-list-details-batch4.test.tsx src/features/aes-guardian/__tests__/declaration-workflow.test.tsx src/features/academy/screens/__tests__/academy-screens.test.tsx --runInBand --no-coverage

Test Suites: 3 passed, 3 total
Tests:       143 passed, 143 total
Snapshots:   0 total
```

Full Jest suite:

```text
npx jest --runInBand
Test Suites: 105 passed, 105 total
Tests:       1908 passed, 1908 total
Snapshots:   0 total
Time:        209.222 s
```

Typecheck:

```text
npm run typecheck
```

Exit code: `0`.

Lint:

```text
npm run lint
✖ 379 problems (0 errors, 379 warnings)
```

Diff check:

```text
git diff --check
```

Exit code: `0`. Existing LF/CRLF and build artifact whitespace warnings were emitted only.

## 8. Known limitations

APK build and all emulator, physical-device, `adb`, screenshot, UI hierarchy, share sheet, and visual spacing verification remain deferred until the single final APK rebuild.

## 9. Unresolved blockers

None source-level blockers were found. Visual acceptance for Android canvas, RTL layout, modal/dock spacing, and real navigation behavior requires emulator/device verification.

## 10. Acceptance status

Source-level acceptance is achieved:
- All six source defects were implemented without dependency or database changes.
- Declaration List now exposes a visible top directional Back control without restoring React Navigation's native header.
- The Back assertion verifies `navigation.goBack()` in the stack-with-history mock path.
- Targeted and full Jest suites passed.
- Typecheck passed.
- Lint has 0 errors.
- `git diff --check` passed.
- Git `HEAD` remains unchanged.

## 11. Recommended next action

Perform one final debug APK build/install/emulator or phone route pass to verify the new Declaration List Back control, the remaining top back controls, Academy padding, Declaration RTL recap, Help back navigation, and Profile palette treatment, then update Ground Zero/closure evidence if applicable.
