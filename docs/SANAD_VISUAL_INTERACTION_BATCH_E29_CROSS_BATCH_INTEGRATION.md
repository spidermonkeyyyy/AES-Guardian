# SANAD — UX & Interaction Quality — Batch E29
## Consolidated Cross-Batch Integration Regression Audit (E22–E28)

**Outcome:** PASS WITH LIMITATIONS. Seven focused suites passed 130 tests,
covering capture/draft, care detail, clinician plan confirmation, guest
security, Academy publication filtering and Help/Education navigation. No
reproducible integration defect was found. Android runtime acceptance remains
NOT TESTABLE.

## 1. Repository preservation

- Repository:
  `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
- Repository: `spidermonkeyyyy/AES-Guardian`
- Branch: `migration/aes-guardian`
- HEAD: `6613859de9978f0de6ad048cfd758fcd26a70a35`
- Initial worktree: 63 modified/untracked entries matched by final status
  count.
- Existing modifications, untracked reports/artifacts and generated
  Android/Gradle files were preserved.
- No stage, commit, push, fetch, reset, clean, stash or branch switch occurred.
- No build, install or app-data/database operation occurred.
- No Welcome, Access, clinical protocol, SQLite, migration, fixture or incident
  record was changed.

No source correction was made in E29.

## 2. Cross-batch integration matrix

### A. Nurse capture and draft preservation

Evidence:

- Latest field values are stored in `fieldsRef.current`.
- The 350 ms debounce persists `fieldsRef.current`.
- Care navigation awaits `flushDraft()`.
- Navigation blur and app inactive/background states flush pending drafts.
- Save validates the latest ref and serializes drafts before recorded status.
- `updateNurseIncident()` rejects recorded-to-draft transitions.
- Restoration owner-filters incidents and chooses the newest draft.

Tests:

- rapid two-edit care navigation persists the latest circumstances,
- partial draft restore preserves date/time/choices/circumstances,
- pending draft save is ordered before record save,
- recorded incident is not restored or duplicated as draft,
- recorded-save failure remains visible.

Classification: **PASS**

Limitations:

- App-background/process-death and Android navigation timing remain
  NOT TESTABLE,
- multiple drafts remain visible but not individually selectable.

### B. Nurse incident detail and Personal Care

Evidence:

- Only `status === 'recorded'` incidents are selectable in the nurse hub.
- The detail calls `getNurseIncidentById(incidentId, ownerUserId)`.
- Draft and inaccessible incident IDs do not render recorded detail.
- Detail shows local status, date/time, exposure/circumstances and existing
  care-plan assigned/no-plan state.
- No clinical-review or clinical-completion state is invented.
- Personal Care is reachable from detail.

Tests:

- detail shows local saved status and `14:20`,
- detail shows synthetic circumstances,
- no sensitive source/employee sentinel is rendered,
- Personal Care route remains available.

Classification: **PASS**

### C. Clinician plan workflow

Evidence:

- Queue separates assigned plans and unassigned recorded incidents.
- Unassigned detail shows reference, date/time, exposure and circumstances.
- Real confirmation dialog appears before mutation.
- Cancel makes no `createCarePlan` call.
- Busy lock and confirmation dialog prevent repeated mutation.
- Creation receives `incident_id: unassigned.id`.
- Nurse care-plan loading can then expose the assigned plan.

Tests:

- exact selected incident context,
- cancellation/no mutation,
- confirmation/one mutation,
- replacement by created plan,
- assigned/unassigned coexistence.

Classification: **PASS**

Synthetic plan creation is not presented as an approved clinical
recommendation.

### D. First-aid publication gate

Evidence:

- `CLINICAL_PROTOCOL_CONFIG.validationStatus` is pending.
- Pending mode mounts no wash/rinse/antiseptic checklist,
- no timer progress, timer controls or timer interval is mounted,
- pending warning and protocol boundary remain visible,
- record action is available,
- capture handoff passes an empty first-aid array.

Tests:

- pending text visible,
- clinical nodes absent,
- timer nodes absent,
- no timer interval remains after unmount,
- capture handoff passes `[]`.

Classification: **PASS**

Android timer interruption behavior remains NOT TESTABLE.

### E. Academy and guest access

Evidence:

- Academy route inventory is public.
- Guest entry requires no incident, care plan, research code or clinical role.
- Bundled pack is `0.1.0-draft`.
- Loader filters published modules/lessons/activities/objectives/glossary only.
- Actual bundle has 5 draft modules and no published lessons/activities.
- Empty landing, search, glossary, progress and missions states are honest.
- Direct unpublished modules/lessions resolve unavailable/not-found.
- Guest navigation rejects urgent care, Personal Care, incident capture,
  clinician plan, coordination and surveillance routes.

Tests:

- 96 Academy/Help/navigation tests passed in the prior E26/E28 context,
- 130-test cross-batch result includes guest route and published filtering
  suites.

Classification: **PASS**

### F. Help and nurse Education

Evidence:

- Nurse Education retains Help/glossary action.
- Direct Academy action navigates to public `academy`.
- Existing Help origin uses `goBack()`.
- Direct guest Help fallback is Academy.
- Direct nurse Help fallback is nurse workspace.
- FR/EN/AR labels describe those fallback destinations.

Tests:

- Education retains both actions,
- Help origin Back calls `goBack`,
- direct guest/nurse fallback labels and routes,
- guest clinical-route restrictions,
- public Academy routes.

Classification: **PASS**

## 3. Integration risks

No reproducible cross-batch defect was found.

The following are remaining theoretical/operational risks, not confirmed defects:

- `AppState`/process termination Android timing,
- native Back and repeated Back sequences,
- keyboard and status-bar geometry,
- timezone/DST and date rollover,
- multiple-draft selection UX,
- direct Help `Back to Workspace` generic origin label,
- Education universality for clinicians/other roles,
- product policy for Education-to-Academy entry,
- clinical approval for any first-aid, glossary or follow-up content.

## 4. Test execution

Command:

```powershell
npm test -- --runInBand src/features/aes-guardian/__tests__/nurse-phase2.test.tsx src/features/aes-guardian/__tests__/clinician-care-plan-disambiguation.test.tsx src/features/aes-guardian/__tests__/help-glossary-profile.test.tsx src/features/academy/screens/__tests__/academy-screens.test.tsx src/features/academy/__tests__/academy-content.test.ts src/navigation/__tests__/AppNavigator.academy-security.test.tsx src/navigation/__tests__/origin-preserving-capture-navigation.test.tsx
```

Result:

- 7 suites passed
- 130 tests passed
- 0 snapshots failed

Existing Reanimated/React-Navigation `act(...)` warnings remain visible in test
console output but do not fail tests.

TypeScript:

```powershell
npm run typecheck
```

Result: PASS

Diff check:

```powershell
git diff --check
```

Result: PASS

## 5. Android acceptance

**NOT TESTABLE**

No emulator or physical Android device was connected.

Outstanding device checklist:

1. Enter nurse mode.
2. Open the Education home.
3. Open Help/glossary and return.
4. Open Academy and inspect the empty state.
5. Open first-aid and verify the pending state.
6. Enter incident capture and make synthetic edits.
7. Navigate away and return and verify draft preservation.
8. Open a recorded incident detail.
9. Open Personal Care.
10. Enter clinician demo mode.
11. Inspect an unassigned incident and context.
12. Test plan confirmation and cancellation.
13. Return to guest mode.
14. Verify Academy and Help access.
15. Verify guest restrictions on clinical routes.
16. Exercise native Android Back.

Use only synthetic data. Do not alter or delete existing records.

## 6. Integration defects and corrections

No correction is justified by E29 evidence.

No database, Welcome, Access, clinical protocol, navigation architecture,
Academy content or Help clinical definition change was made.

## 7. Outstanding decisions

### Product decisions

- explicit multi-draft selection/resume behavior,
- Education universality across roles,
- guest direct-Help copy and return target,
- whether Personal Care must show an explicit next-action label,
- which future non-clinical learning progress controls are acceptable.

### Clinical approvals

- first-aid washing/rinsing/antiseptic instructions,
- five-minute timer duration/relationship,
- PEP and hepatitis B wording,
- serology/follow-up schedule wording,
- exposure-specific ocular/oral/cutaneous guidance,
- clinical content and scenario approval for Academy,
- whether local care-plan data represents an approved clinical artifact.

## 8. Modified-file list

No source or test file was modified in E29.

Report added:

- `docs/SANAD_VISUAL_INTERACTION_BATCH_E29_CROSS_BATCH_INTEGRATION.md`

## 9. Prioritized recommendation for E30

E30 should be a device acceptance batch if Android hardware/emulator access is
provided.

Priority order:

1. capture/draft leave and reopen,
2. native Android Back from care-plan detail,
3. Education → Help origin return,
4. Education → Academy empty state,
5. direct guest Help fallback,
6. first-aid pending gate,
7. clinician plan confirmation/cancellation,
8. guest clinical-route restrictions.
