# SANAD — UX & Interaction Quality — Batch E28
## Authorized Education Entry and Contextual Help Navigation

**Outcome:** the nurse Education home now offers both the existing
Help/glossary action and a direct public Academy action. Direct Help fallback
labels now match Academy or nurse-workspace destinations. No Academy content or
clinical content was added.

## 1. Product-decision conflict check

No conflicting decision was found.

Frozen product register entries confirm:

- three-pillar scope,
- Academy independence from incident/declaration/care/research,
- Academy access is not restricted to a clinical role,
- offline-only PFE and no institutional authentication,
- local demo role and clinical route separation.

`ADR-02` in the master register is a recommendation that Education may become
visible to all roles. E28 does not make it universal; it implements the
authorized nurse Education-home action described by this batch.

The proposed defaults therefore do not conflict with a registered decision.

## 2. Repository preservation

### Baseline and final

- Repository:
  `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
- Repository: `spidermonkeyyyy/AES-Guardian`
- Branch: `migration/aes-guardian`
- HEAD: `6613859de9978f0de6ad048cfd758fcd26a70a35`
- Initial and final branch/HEAD matched.
- Pre-existing modified/untracked files and generated Android/Gradle files
  were preserved.
- No stage, commit, push, fetch, reset, clean, stash or branch switch occurred.
- No build, install or app-data operation occurred.
- No Welcome, Access, clinical protocol, SQLite, migration, fixture or incident
  record was changed.

## 3. Nurse Education home navigation

### Before

`NurseEducationHomeScreen` showed:

- Education title and description,
- a pending clinical/learning review notice,
- one action card for the Help/glossary destination.

### After

The existing Help/glossary action remains:

- test ID: `nurse-education-glossary`
- title: `nurse.education.glossaryTitle`
- description: `nurse.education.glossaryDescription`
- destination: `helpGlossary` with `initialSection: 'glossary'`

The compact direct Academy action is added:

- test ID: `nurse-education-academy`
- title: `nurse.education.academyTitle`
- description: `nurse.education.academyDescription`
- icon: existing `book-open`
- destination: public root route `academy`

The bottom tab architecture and labels are unchanged.

Academy access remains independent of nurse role state inside the direct route;
`academy` is public in the route inventory.

## 4. Help Back behavior and localization

### Origin-aware behavior

When `navigation.canGoBack()` is true, Help preserves
`navigation.goBack()`. The origin screen remains the destination.

### Direct guest fallback

When Help has no previous entry and guest mode is active:

- destination: `academy`
- label: `helpGlossary.backToAcademy`
- FR: “Retour à l’Académie”
- EN: “Back to Academy”
- AR: “العودة إلى الأكاديمية”

### Direct nurse fallback

When Help has no previous entry and the nurse context is active:

- destination: `aesGuardianWorkspace`
- label: `helpGlossary.backToNurseWorkspace`
- FR: “Retour à l’espace infirmier”
- EN: “Back to Nurse Workspace”
- AR: “العودة إلى مساحة التمريض”

### Origin entry label

When a previous entry exists, the existing Back behavior and generic workspace
label remain in use. The task's direct-entry labels are only used when no
previous stack entry exists.

The change does not alter guest route guards or clinical route restrictions.

## 5. FR/EN/AR and RTL checks

Added complete localization keys:

- `nurse.education.academyTitle`
- `nurse.education.academyDescription`
- `helpGlossary.backToAcademy`
- `helpGlossary.backToNurseWorkspace`

No affected user-facing label is hard-coded.

The existing `useLayoutDirection()` and text-direction hooks remain in use.
Arabic values are concise and RTL-compatible.

No Help glossary clinical definitions were rewritten.

## 6. Exact modified-file list

### Source

- `src/features/aes-guardian/screens/NurseJourneyScreens.tsx`
  - retained existing Help/glossary action,
  - added direct public Academy action.
- `src/features/aes-guardian/screens/HelpGlossaryScreen.tsx`
  - context-sensitive direct-entry Back labels,
  - preserves origin `goBack()`,
  - retains guest Academy and nurse workspace fallbacks.
- `src/localization/index.ts`
  - added Education Academy labels,
  - added guest/nurse contextual Back labels.

### Tests

- `src/features/aes-guardian/__tests__/help-glossary-profile.test.tsx`
  - retains Help/glossary access assertion,
  - verifies direct Academy navigation,
  - verifies origin-preserving Back,
  - verifies guest and nurse direct fallbacks,
  - verifies complete FR/EN/AR localization keys.

No bottom-tab, Welcome, Access, clinical, database or migration file changed.

## 7. Focused tests

### Commands

```powershell
npm test -- --runInBand src/features/aes-guardian/__tests__/help-glossary-profile.test.tsx
npm test -- --runInBand src/features/aes-guardian/__tests__/help-glossary-profile.test.tsx src/navigation/__tests__/AppNavigator.academy-security.test.tsx src/features/academy/screens/__tests__/academy-screens.test.tsx
npm run typecheck
git diff --check
```

### Results

- Final Help suite: 1 suite, 10 tests passed
- Combined Academy/Help/navigation suite:
  - 3 suites passed
  - 72 tests passed
  - 0 snapshots failed
- TypeScript: PASS
- `git diff --check`: PASS

Existing React Navigation/Reanimated console warnings remain but do not fail
tests.

## 8. Android acceptance

**NOT TESTABLE**

No emulator or physical Android device was connected. No real-device journey or
screenshots were produced.

Not claimed:

- native Android Back,
- direct Education-to-Academy navigation,
- guest direct-Help fallback,
- Help origin return,
- RTL visual fit,
- Academy empty-state display.

## 9. Remaining product decisions and risks

No conflict blocked E28.

Remaining decisions:

- whether Education should become visible to clinician/other roles,
- whether guest direct Help should offer an explicit visible label separate
  from the existing origin Back label,
- whether a future product release should replace the pending Education
  notice with a published Academy entry state,
- whether the nurse Education screen should provide additional direct links
  beyond Help and Academy.

No clinical content, learning analytics or gamification was introduced.

## 10. Recommendation for E29

E29 should remain audit-first unless Android/device access is provided.

With device availability, E29 may verify:

1. nurse Education home,
2. Help/glossary entry and origin Back,
3. direct Academy entry,
4. guest Academy and Help,
5. direct guest/nurse Help fallback labels,
6. Academy empty state,
7. FR/EN/AR and RTL label fit,
8. native Android Back.

No Academy content population or clinical publication should occur until
separate clinical and product approvals are available.
