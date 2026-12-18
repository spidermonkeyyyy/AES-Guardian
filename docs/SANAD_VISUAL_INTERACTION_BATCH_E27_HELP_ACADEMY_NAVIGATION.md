# SANAD — UX & Interaction Quality — Batch E27
## Help/Academy Navigation Coherence and Learning Entry Decisions

**Outcome:** Help has a direct-entry fallback for guest and nurse contexts.
No Academy or clinical content was added. The Education tab remains a Help/
glossary education home until a product decision authorizes adding an Academy
entry.

## 1. Repository preservation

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
- No Welcome, Access, clinical protocol, SQLite schema, migration, fixture or
  incident record was changed.
- E26/E27 report files are the only new documentation from this batch.

## 2. Help entry-point and Back matrix

The explicit Help screen Back control now:

1. uses `navigation.goBack()` when the stack can return,
2. falls back to `academy` when direct entry is in guest mode,
3. falls back to `aesGuardianWorkspace` for direct nurse/clinical entry.

Native-directional stack headers already hide their Back control when
`navigation.canGoBack()` is false, while the explicit Help button provides the
direct-entry fallback.

| Entry | Originating route | Previous stack entry | Back behavior | Fallback |
|---|---|---|---|---|
| Direct root `helpGlossary` as guest | Guest root/Access-to-Academy workflow | Usually no Help-specific origin | If no previous entry, open Academy | `academy` |
| Direct root `helpGlossary` as nurse | Direct/deep entry or workspace | Unknown | If no previous entry, open nurse workspace | `aesGuardianWorkspace` |
| `initialSection: 'glossary'` | Nurse Report or Education origin | Usually Report/Education | Return to origin with `goBack()` | No fallback unless no previous entry |
| Nurse Report entry | `NurseReportScreen` | Report tab/root stack origin | `goBack()` | Nurse workspace fallback |
| Nurse Education/workspace entry | `NurseEducationHomeScreen` | Education tab/root stack origin | `goBack()` | Nurse workspace fallback |
| Guest/public Help | Public stack or guest Academy | Academy or direct guest entry | Return to origin if available | `academy` |

**Classification: REPRODUCED**

The source defect was a direct entry with no fallback route. It was corrected
without changing existing-origin `goBack()` behavior.

## 3. Education-tab destination trace

The nurse Education bottom-tab destination is
`NurseEducationHomeScreen`.

It renders:

- an Education page title and description,
- a nurse education review notice,
- one real action:
  - “Glossary” / the localized `nurse.education.glossaryTitle`,
- navigation to `helpGlossary` with `initialSection: 'glossary'`.

It does not currently:

- open Academy,
- offer a published-module list,
- provide a direct Academy route,
- duplicate the bottom Help route,
- expose an unpublished module.

### Coherent arrangement assessment

The current Education tab is internally coherent as a Help-focused education
entry:

- it opens the workflow Help glossary,
- it does not imply that an Academy module is published,
- it is independent of incident capture and Personal Care.

However, it does not provide a direct Education-to-Academy action. Whether that
is required is a product-policy decision, not a demonstrated navigation defect.

No bottom-tab or navigation-label change was made because E27 does not have
explicit product authorization to alter the tab architecture.

**Classification: REQUIRES PRODUCT DECISION**

## 4. Help-versus-Academy relationship

### Help

- Application/workflow explanation,
- static legacy exposure glossary,
- independently accessible,
- local FR/EN/AR content,
- no Academy published lifecycle metadata.

### Academy

- Independent learning area,
- public guest route,
- bundled draft-only pack,
- loader filters public screens to `published`,
- no published lesson/module in the actual bundle.

The relationship is understandable in source:

- Help is a workflow and legacy glossary resource,
- Academy is a published-learning catalogue,
- the Help glossary does not leak Academy draft or approved states,
- Academy does not depend on Help or a care plan.

No circular navigation was found.

No legacy Help glossary definition was changed; it remains separate from the
Academy lifecycle.

**Classification: NOT REPRODUCED**

## 5. Guest-access regression matrix

Guest navigation remains blocked from clinical destinations and is permitted
through public Academy and Help routes.

| Destination | AES incident | Research code | Clinical role | Clinician authorization | Result |
|---|---|---|---|---|---|
| Academy landing | No | No | No | No | Allowed |
| Academy module | No | No | No | No | Allowed only if published |
| Academy lesson | No | No | No | No | Allowed only if published |
| Academy search | No | No | No | No | Allowed |
| Academy glossary | No | No | No | No | Allowed |
| Academy progress | No | No | No | No | Allowed/session-only |
| Academy missions | No | No | No | No | Allowed |
| Help | No | No | No | No | Allowed |

Guest navigation tests block:

- `urgentFirstAid`
- `personalCare`
- `incidentCapture`
- `clinicianCarePlanDetail`
- `ohCoordinationDetail`
- `surveillanceDashboard`

Guest mode clears clinical back-stack state and resets to the Academy landing
when entering guest mode.

**Classification: REPRODUCED**

## 6. Corrections made

### Source correction

Modified `HelpGlossaryScreen.tsx`:

- explicit Back now checks `navigation.canGoBack()`,
- existing origin uses `navigation.goBack()`,
- direct guest entry falls back to `academy`,
- direct nurse/other entry falls back to `aesGuardianWorkspace`.

The change is navigation-only and does not alter Help content or clinical text.

### Regression tests

Modified `help-glossary-profile.test.tsx`:

- origin-preserving Back test,
- direct guest fallback test,
- direct nurse fallback test.

## 7. Tests and evidence

### Commands

```powershell
npm test -- --runInBand src/features/aes-guardian/__tests__/help-glossary-profile.test.tsx src/navigation/__tests__/AppNavigator.academy-security.test.tsx src/features/academy/screens/__tests__/academy-screens.test.tsx
npm run typecheck
git diff --check
git --no-pager diff --stat -- src/features/aes-guardian/screens/HelpGlossaryScreen.tsx src/features/aes-guardian/__tests__/help-glossary-profile.test.tsx
```

### Results

- 3 suites passed
- 71 tests passed
- 0 snapshots failed
- TypeScript: PASS
- `git diff --check`: PASS

The tests reproduce:

- origin-preserving Help Back,
- direct guest Help fallback to Academy,
- direct nurse Help fallback to nurse workspace,
- guest restriction from clinical destinations,
- public Academy detail/search/glossary access,
- published-only Academy catalogue behavior.

Existing React Navigation/Reanimated console warnings remain but do not fail
tests.

## 8. Android acceptance

**NOT TESTABLE**

No emulator or physical Android device was connected. The required real
journey was not executed:

1. guest Academy,
2. Help,
3. Back,
4. Academy search,
5. Academy glossary,
6. nurse Education tab,
7. absence of published clinical content.

No Android runtime claim is made.

## 9. Product decisions required

1. Should the nurse Education tab expose an explicit Academy entry?
2. Should Help and Academy be separate tabs/cards or a combined education entry?
3. Should direct Help guest fallback return to Academy or to Access?
4. Should direct nurse Help fallback return to the nurse workspace root or to
   the last visited nurse tab?
5. Should a direct guest Help entry have an explicit “Back to Academy” control
   in its localized UI copy?

The fallback implementation currently preserves origin when available and
uses contextual roots only for direct/deep entries.

## 10. Remaining risks

- Native Android Back was not exercised.
- The Education tab may be considered Help-only even if product expects it to
  expose Academy.
- Direct guest Help copy still says “Back to Workspace” in the localization,
  even though guest fallback now returns to Academy. This wording may be
  misleading and is a product-policy decision.
- No published Academy clinical content exists.
- The legacy static Help glossary remains outside the Academy publication
  lifecycle.

## 11. Modified-file list

### Source

- `src/features/aes-guardian/screens/HelpGlossaryScreen.tsx`
  - added origin-preserving Back and direct-entry fallbacks.

### Tests

- `src/features/aes-guardian/__tests__/help-glossary-profile.test.tsx`
  - added direct-origin and guest/nurse fallback tests.

### Report

- `docs/SANAD_VISUAL_INTERACTION_BATCH_E27_HELP_ACADEMY_NAVIGATION.md`

No clinical content, database, migration, fixture, Welcome, Access or
bottom-tab label/architecture change was made.

## 12. Recommendation for E28

Before changing the Education tab or Help copy, obtain product authorization.

E28 should, only after approval:

1. decide whether nurse Education should include a direct Academy action,
2. localize a guest-specific Help Back label,
3. add a focused Education-to-Academy navigation test,
4. perform Android acceptance for guest, Help, Back, search, glossary and nurse
   Education.
