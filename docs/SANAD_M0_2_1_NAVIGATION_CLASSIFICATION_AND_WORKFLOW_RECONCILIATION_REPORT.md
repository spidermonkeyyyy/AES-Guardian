# SANAD M0.2.1 — Navigation Classification and Workflow Evidence Reconciliation

**Mission type:** Focused read-only reconciliation audit  
**Parent:** SANAD M0.2 Navigation Integrity and Workflow Reconciliation Audit  
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`  
**Branch:** `migration/aes-guardian`  
**HEAD:** `77c4a7b49c82f55df2c6e849dd655298ca5171a9`  
**Audit date:** Sun Dec 20 2026  
**Report file:** `docs/SANAD_M0_2_1_NAVIGATION_CLASSIFICATION_AND_WORKFLOW_RECONCILIATION_REPORT.md`  
**Final verdict:** A — Audit complete; evidence-backed reconciliation produced; navigation implementation NOT yet authorized pending owner clarification.

---

## 1. Executive Verdict

M0.2 contained several internal contradictions and unsupported assumptions that this audit resolves. The principal corrections are:

1. **Route-count figures now reconciled:** 34 routes declared in `RootStackParamList`; 20 always-mounted, 14 conditionally mounted by role; **zero routes declared-but-never-mounted**. M0.1's "21 mounted / 11 unmounted" was incorrect; M0.2's "21 mounted" was also incorrect.

2. **`aesGuardianProfile` discrepancy resolved:** Declared `CLINICAL_SHARED` in `academy-access.ts` (line 56) but mounted only under `nurseMode` in `AppNavigator.tsx` (line 310, inside the `{nurseMode ? ...}` block). `CLINICAL_SHARED` does **not** grant runtime access to `quality_staff` or `tech_admin`; the conditional mount is the effective gate.

3. **`declarationDetails` reclassified:** Evidence shows `declarationDetails` → `DeclarationDetailsScreen` is a **legitimate personal AES record-detail workflow** (Pillar A), reached after submission (`SubmissionConfirmationScreen.tsx:150`) and from the personal declaration list (`DeclarationListScreen.tsx:310`). It is **not** rejected institutional Option B. M0.2's M0-NAV-01 incorrectly grouped it with Option B routes to unmount.

4. **Notification event semantics:** `oh_coordination_created` → `clinicianCareDetail` (legacy route → `OhCoordinationDetailScreen`). `coordinationId` identifies an **OH coordination record**, not a care plan or incident. `clinicianCareDetail` (`{ coordinationId }`) and `clinicianCarePlanDetail` (`{ carePlanId?, incidentId? }`) have **incompatible parameter contracts** and cannot be blindly redirected. Recommendation: **defer** the `clinicianCareDetail` → `clinicianCarePlanDetail` change pending explicit mapping/owner clarification.

5. **Academy test-count discrepancy resolved:** M0.1 claimed the academy suite was unchanged at 24/398. The **actual current count is 25 suites / 399 tests** — `AcademySourceCard.test.tsx` (under `src/features/academy/components/__tests__/`) is discovered by jest and adds 1 suite / 1 test. M0.1 failed to re-verify the academy count. The full suite (120 / 1,860) is correctly stated.

6. **Test assertions are shallow:** `BreathingAnimation.test.tsx` and `AcademySourceCard.test.tsx` verify rendering in both states but do **not** assert the claimed reduced-motion behavior change or the 48dp hitSlop touch area.

**No source code, tests, or routes were modified.** This is a read-only audit. Navigation route cleanup is **not authorized** in this batch; several findings require owner/supervisor clarification before any implementation.

---

## 2. Research-First Reconciliation

| # | Document | Status | Reconciliation note |
|---|----------|--------|---------------------|
| 1 | `SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md` | Present | REQ-P1-01 (unmount Option B UI routes) and REQ-P1-02 (fix notification navigation resolver) back M0-NAV-01/02. ADR-02 (education tab open to all roles) backs M0-NAV-03. |
| 2 | `SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md` | Present | Codebase evidence verified; route-count and access-class figures corrected here. |
| 3 | `SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md` | Present | No clinical content, approval states, or publication statuses touched. |
| 4 | `SANAD_REPOSITORY_REALITY_AND_ARCHITECTURE_AUDIT.md` | Present | Baseline was commit `490a302`; current HEAD `77c4a7b` is newer. Baseline route counts were from an older state. |
| 5 | `SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md` | Present | Stage 2 repository hygiene includes Option B route unmounting and notification resolver fix. Academy open-access (ADR-02) confirmed. |
| 6 | `SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md` | Present | Architecture D confirmed; no navigation architecture changes needed. |
| 7 | `SANAD_Programme_IV_Master_Research_Report.md` | Present | Research-only; no repo changes. Session-only Academy progress preserved. |
| 8 | `SANAD_Academy_Complete_Learning_Engine_Compendium.md` | Present | No gamification; no design-system replacement. Academy component reuse (`Questionnaire.tsx`, `CircleProgress`) confirmed unwired but not a navigation defect. |
| 9 | `SANAD_M0_FULL_APPLICATION_AUDIT_AND_REMAINING_WORK_ROADMAP.md` | Present | M0-NAV-01/02/03 documented; this report corrects several M0.2 figures. |
| 10 | `SANAD_M0_1_GLOBAL_UI_UX_AND_INTERACTION_REFINEMENT_REPORT.md` | Present | M0.1 implemented UI fixes, deferred route cleanup, and misstated the academy test count. |
| 11 | `SANAD_M0_2_NAVIGATION_INTEGRITY_AND_WORKFLOW_RECONCILIATION_AUDIT.md` | Present | Parent report; its route-count and `declarationDetails` classifications are corrected here. |

**Confirmed absent (not reconstructed):**
- `SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md` — absent.
- `SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.md` — absent.
- Research Programme I — absent; not reconstructed.

---

## 3. Repository Baseline and Dirty-State Preservation

Confirmed before analysis:

| Property | Value |
|---|---|
| Repository path | `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2` |
| Branch | `migration/aes-guardian` |
| HEAD commit | `77c4a7b49c82f55df2c6e849dd655298ca5171a9` |
| Pre-existing modified tracked files | 14 (12 academy + `AcademySourceCard.tsx` + `BreathingAnimation.tsx` from M0.1) |
| Pre-existing untracked artifacts | `.env`, A28–A50 reports, M0–M0.2 reports, `docs/superpowers/`, `replace_m401.ps1`, 2 new M0.1 test directories |
| Git operations performed | None |
| Source/test modifications performed | None (read-only audit) |

All pre-existing dirty work is preserved. The only new file is this report, placed directly under `docs/` as required.

---

## 4. Workstream A — Route Authorization Reconciliation

### 4.1 Declared access class vs root registration vs runtime reachability

`academy-access.ts` (`ROUTE_ACCESS_INVENTORY`, lines 32–67) assigns every declared route an access class. `AppNavigator.tsx` conditionally mounts routes based on `nurseMode` (`canAccessNurseWorkspace` === `exposed_professional`) and `clinicianMode` (`canAccessClinicianCare` === `oh_professional`). `canRoleEnterRoute` (lines 88–104) defines theoretical role access per class. The table below reconciles all three layers for every route.

**Canonical route access classification table:**

| Route | Declared access class (`academy-access.ts`) | Root registration condition (`AppNavigator.tsx`) | Runtime authorization | Guest access | Nurse access | OH clinician access | Quality staff access | Tech admin access |
|---|---|---|---|---|---|---|---|---|
| `aesSplash` | PUBLIC_ACCESS | Always (L258) | None (public entry) | Yes | Yes | Yes | Yes | Yes |
| `aesAccess` | PUBLIC_ACCESS | Always (L267) | None | Yes | Yes | Yes | Yes | Yes |
| `aesLanguageSelect` | PUBLIC_ACCESS | Always (L268) | None | Yes | Yes | Yes | Yes | Yes |
| `aesDisclaimer` | PUBLIC_ACCESS | Always (L269) | None | Yes | Yes | Yes | Yes | Yes |
| `aesDemoPicker` | PUBLIC_ACCESS | Always (L270) | None | Yes | Yes | Yes | Yes | Yes |
| `academy` | PUBLIC_ACADEMY | Always (L271) | None | Yes | Yes | Yes | Yes | Yes |
| `academyModule` | PUBLIC_ACADEMY | Always (L272) | None | Yes | Yes | Yes | Yes | Yes |
| `academyLesson` | PUBLIC_ACADEMY | Always (L273) | None | Yes | Yes | Yes | Yes | Yes |
| `academyGlossary` | PUBLIC_ACADEMY | Always (L274) | None | Yes | Yes | Yes | Yes | Yes |
| `academyFavorites` | PUBLIC_ACADEMY | Always (L275) | None | Yes | Yes | Yes | Yes | Yes |
| `academyProgress` | PUBLIC_ACADEMY | Always (L276) | None | Yes | Yes | Yes | Yes | Yes |
| `academySearch` | PUBLIC_ACADEMY | Always (L277) | None | Yes | Yes | Yes | Yes | Yes |
| `academyReferences` | PUBLIC_ACADEMY | Always (L278) | None | Yes | Yes | Yes | Yes | Yes |
| `academyRevision` | PUBLIC_ACADEMY | Always (L279) | None | Yes | Yes | Yes | Yes | Yes |
| `academyPractice` | PUBLIC_ACADEMY | Always (L280) | None | Yes | Yes | Yes | Yes | Yes |
| `aesGuardianWorkspace` | CLINICAL_SHARED | Always (L281–285) | Inner tab navigator gates to nurse tabs or `ClinicianModeHomeScreen`/`RestrictedModeScreen` | No (reset to academy) | Yes (nurse tabs) | Yes (ClinicianModeHomeScreen) | RestrictedModeScreen | RestrictedModeScreen |
| `declarations` | CLINICAL_NURSE | nurseMode only (L288–292) | `canAccessNurseWorkspace` (exposed_professional) | No | Yes | No | No | No |
| `newDeclaration` | CLINICAL_NURSE | nurseMode only (L293–297) | `canAccessNurseWorkspace` | No | Yes | No | No | No |
| `declarationDetails` | CLINICAL_NURSE | nurseMode only (L298–302) | `canAccessNurseWorkspace` | No | Yes | No | No | No |
| `submissionConfirmation` | CLINICAL_NURSE | nurseMode only (L303) | `canAccessNurseWorkspace` | No | Yes | No | No | No |
| `ohCoordinationQueue` | CLINICAL_PHYSICIAN | clinicianMode only (L318–319) | `canAccessClinicianCare` | No | No | Yes | No | No |
| `ohCoordinationDetail` | CLINICAL_PHYSICIAN | clinicianMode only (L321–322) | `canAccessClinicianCare` | No | No | Yes | No | No |
| `recordFollowUpEvent` | CLINICAL_PHYSICIAN | clinicianMode only (L323–324) | `canAccessClinicianCare` | No | No | Yes | No | No |
| `aesGuardianProfile` | CLINICAL_SHARED | **nurseMode only (L310)** | `canAccessNurseWorkspace` | No | Yes | **No** | **No** | **No** |
| `notificationCentre` | CLINICAL_SHARED | nurseMode \|\| clinicianMode (L313–315) | `canAccessNurseWorkspace` \|\| `canAccessClinicianCare` | No | Yes | Yes | No | No |
| `urgentFirstAid` | CLINICAL_NURSE | Always (L326–328) | Route wrapper checks `canAccessNurseWorkspace` (L393–398) | No | Yes | No | No | No |
| `incidentCapture` | CLINICAL_NURSE | Always (L335–337) | Route wrapper checks `canAccessNurseWorkspace` (L414–419) | No | Yes | No | No | No |
| `personalCare` | CLINICAL_NURSE | Always (L329–331) | Route wrapper checks `canAccessNurseWorkspace` (L400–405) | No | Yes | No | No | No |
| `consultationPreparation` | CLINICAL_NURSE | Always (L332–334) | Route wrapper checks `canAccessNurseWorkspace` (L407–412) | No | Yes | No | No | No |
| `nurseIncidentDetail` | CLINICAL_NURSE | nurseMode only (L304–308) | Route wrapper checks `canAccessNurseWorkspace` (L358–363) | No | Yes | No | No | No |
| `nurseIncidentList` | CLINICAL_NURSE | nurseMode only (L309) | Route wrapper checks `canAccessNurseWorkspace` (L365–370) | No | Yes | No | No | No |
| `clinicianCareQueue` | CLINICAL_PHYSICIAN | clinicianMode only (L318–319) | Route wrapper checks `canAccessClinicianCare` (L344–349) | No | No | Yes | No | No |
| `clinicianCareDetail` | CLINICAL_PHYSICIAN | clinicianMode only (L319–320) | Route wrapper checks `canAccessClinicianCare` (L351–356) | No | No | Yes | No | No |
| `clinicianCarePlanDetail` | CLINICAL_PHYSICIAN | clinicianMode only (L320–321) | Route wrapper checks `canAccessClinicianCare` (L372–377) | No | No | Yes | No | No |

### 4.2 Key discrepancies resolved

#### `aesGuardianProfile` — declared shared, actually nurse-only

**Finding:** `academy-access.ts:56` classifies `aesGuardianProfile` as `CLINICAL_SHARED`, and `canRoleEnterRoute` (lines 97–102) would return `true` for `exposed_professional`, `oh_professional`, `admin_reviewer`, and `quality_staff`. However, `AppNavigator.tsx:310` mounts `aesGuardianProfile` **only inside the `{nurseMode ? ...}` block** (L286–312), i.e., only when `canAccessNurseWorkspace` is true (i.e., `exposed_professional` / product role `nurse`).

**Root cause:** The access class in `academy-access.ts` is broader than the actual root registration. The conditional mount is the effective gate.

**Runtime impact:** `oh_professional`, `admin_reviewer`, and `quality_staff` cannot reach `aesGuardianProfile` via root navigation despite `canRoleEnterRoute` returning `true`. The declared class overstates actual access.

**Recommendation:** Either reclassify `aesGuardianProfile` to `CLINICAL_NURSE` in `academy-access.ts` to match the mount condition, or mount it under a broader condition. This is a P2 consistency issue, not a P0. No change attempted in this audit.

#### `notificationCentre` — declared shared, runtime nurse+clinician

**Finding:** Classified `CLINICAL_SHARED` (`academy-access.ts:57`) and mounted under `nurseMode \|\| clinicianMode` (`AppNavigator.tsx:313–315`). Runtime access = nurse OR OH clinician only; `quality_staff` and `admin_reviewer` cannot reach it despite `CLINICAL_SHARED` theoretically including them.

**Root cause:** Same as above — `canRoleEnterRoute` is broader than the conditional mount.

#### `aesGuardianWorkspace` — always mounted at root, gated inside

**Finding:** Mounted unconditionally at root (`AppNavigator.tsx:281–285`) but the inner `AesGuardianTabNavigator` (`AesGuardianTabNavigator.tsx:84–96`) returns `ClinicianModeHomeScreen` for OH clinicians, `RestrictedModeScreen` for non-nurse non-clinician roles, and the 5-tab nurse navigator (including `education`) only for nurses. So root registration is broad but inner content is role-gated.

---

## 5. Workstream B — `declarationDetails` Workflow Classification

### 5.1 Evidence gathered

| Evidence item | File:Lines | Relevance |
|---|---|---|
| Route `declarationDetails` → `DeclarationDetailsScreen` | `AppNavigator.tsx:298–302` | Mounted under `nurseMode` only |
| `DeclarationDetailsScreen` permitted roles | `DeclarationDetailsScreen.tsx:62`: `PERMITTED_ROLES = ['exposed_professional', 'admin_reviewer']` | Screen allows personal + reviewer |
| DeclarationListScreen access comment | `DeclarationListScreen.tsx:12–17`: "exposed_professional — sees own declarations only (getDeclarations scoped to userId)" | Personal record workflow |
| DeclarationListScreen navigates to `declarationDetails` on card press | `DeclarationListScreen.tsx:310` | Personal declaration viewing |
| SubmissionConfirmationScreen navigates to `declarationDetails` after submission | `SubmissionConfirmationScreen.tsx:149–150` | Post-submission personal record flow |
| `DeclarationDetailsScreen` navigates back to `declarations` | `DeclarationDetailsScreen.tsx:323` | Personal record list round-trip |
| `DeclarationDetailsScreen` navigates to `newDeclaration` (draft edit) | `DeclarationDetailsScreen.tsx:467` | Personal draft continuation |
| `declarationDetails` route param | `routes.ts:20`: `{ declarationId: number }` | Personal declaration identifier |

### 5.2 Classification

**`declarationDetails` is a legitimate personal AES record-detail workflow (Pillar A), NOT rejected institutional Option B.**

**Basis:**
1. `DeclarationListScreen` (the `declarations` route) explicitly scopes declarations to `userId` — "own declarations only" — which is the personal record model, not institutional filing.
2. `SubmissionConfirmationScreen` navigates to `declarationDetails` immediately after a submission, confirming it is the post-submission personal record view.
3. `DeclarationDetailsScreen` permits `exposed_professional` (the personal/nurse role) and `admin_reviewer` (reviewer oversight), consistent with a personal record with reviewer access — not an institutional AT/CMI/CNAM filing workflow.
4. The route is reached via personal workflow entry points (`DeclarationListScreen`, `SubmissionConfirmationScreen`), not institutional admin queues.

### 5.3 Correction to M0.2

M0.2's M0-NAV-01 classified `declarationDetails` as a "Legacy Option B route ... to unmount." This is **incorrect**. `declarationDetails` is part of the approved personal AES exposure-record workflow. Unmounting it without replacement would break:
- `SubmissionConfirmationScreen` post-submission "open declaration" flow (`SubmissionConfirmationScreen.tsx:149–150`)
- `DeclarationListScreen` card-press detail viewing (`DeclarationListScreen.tsx:310`)
- `DeclarationDetailsScreen` draft-edit continuation (`DeclarationDetailsScreen.tsx:467`)

**No route unmount should target `declarationDetails`.**

### 5.4 Note on `declarations` / `newDeclaration`

The same evidence applies: `DeclarationListScreen` ("own declarations only") and `DeclarationFormScreen` (reached from NurseJourneyScreens.tsx:156 home "new report" and AesGuardianWorkspaceScreen.tsx:672 workspace "newDeclaration" for `exposed_professional`) are personal record workflows, not institutional Option B. M0.2's grouping of `declarations`/`newDeclaration`/`declarationDetails` as Option B routes to unmount is **not supported by the current code**. The genuinely legacy Option B-flavored routes are the OH-coordination ones (`ohCoordinationQueue`, `ohCoordinationDetail` mounted under `clinicianMode` with `LegacyClinicianCare*` wrappers), discussed in Workstream D.

---

## 6. Workstream C — Notification Event and Destination Compatibility

### 6.1 Data flow trace for `oh_coordination_created`

| Step | Component | File:Lines | What happens |
|---|---|---|---|
| Event creation | OH coordination save | `OhCoordinationQueueScreen.tsx` / `OhCoordinationDetailScreen.tsx` (not fully traced) | An `oh_coordination` notification is persisted via `db.createNotification` (inferred) |
| Notification payload | `InAppNotification` | `notification-navigation-resolver.ts:2` | `event_type`, `entity_id`, `entity_type` fields |
| Stored notification read | `db.getNotificationById` | `notification-navigation-resolver.ts:112` | Verifies notification exists for user |
| Role check | `AUTHORIZED_ROLE_FOR_EVENT` | Line 63: `oh_coordination_created` → `occupational_health_clinician` | Only OH clinician can open |
| Entity resolution | `db.getOhCoordinationById` | Line 135 | Fetches OH coordination record by `entity_id` |
| Destination | `success('clinicianCareDetail', ...)` | Line 137 | Returns route `clinicianCareDetail` with `{ coordinationId: coordination.id }` |
| Navigation | `NotificationCentreScreen.tsx:374` | `navigation.navigate(result.route, result.params)` | Navigates to resolved route |

### 6.2 What `coordinationId` identifies

**`coordinationId` identifies an OH coordination record**, fetched via `db.getOhCoordinationById(entityId, authContext.userId)` at `notification-navigation-resolver.ts:135`. It is passed as the `coordinationId` parameter to `clinicianCareDetail`.

### 6.3 Can `coordinationId` identify a care plan or incident?

**No.** The resolver passes `coordinationId` as `coordinationId` to `clinicianCareDetail`, whose route param type is `{ coordinationId: number }` (`routes.ts:40`). The `clinicianCarePlanDetail` route expects `{ carePlanId?: number; incidentId?: number }` (`routes.ts:41`). There is **no code mapping** `coordinationId` → `carePlanId` or `incidentId`. Redirecting `oh_coordination_created` to `clinicianCarePlanDetail` would require:
1. A database lookup to derive `carePlanId` / `incidentId` from the OH coordination record, OR
2. Passing `coordinationId` into a parameter the care plan screen does not expect.

Neither exists. **Do not infer convertibility.**

### 6.4 Definitive recommendation

| Option | Verdict | Rationale |
|---|---|---|
| Keep `clinicianCareDetail` | **Recommended (status quo)** | `coordinationId` → `clinicianCareDetail` is consistent; the route and param contract match. |
| Redirect to `clinicianCarePlanDetail` | **Do not implement** | Incompatible param contract; no mapping exists; would break navigation. |
| Introduce explicit mapping step | **Defer** | Would require a DB query to derive carePlanId/incidentId from OH coordination; workflow not specified. |
| Defer (workflow underspecified) | **Accepted** | The relationship between OH coordination records and care plans is not defined in code; owner/clinical clarification required. |

### 6.5 Unreachable `NotificationDestinationRoute` members

The union type (lines 7–12) declares five destinations, but the `switch` (lines 130–158) returns only three:

| Declared in union | Returned by switch? | Status |
|---|---|---|
| `clinicianCareDetail` | Yes (`oh_coordination_created`) | Active |
| `nurseIncidentDetail` | **No** (only via `resolveFollowUpReminderNavigation`) | Dead in `resolveNotificationNavigation` |
| `personalCare` | Yes (`oh_coordination_acknowledged`, `oh_coordination_completed`, `oh_milestone_recorded`) | Active |
| `ohCoordinationDetail` | **No** | **Dead union member** |
| `declarationDetails` | **No** | **Dead union member** |

**Recommendation:** `ohCoordinationDetail` and `declarationDetails` are unreachable from `resolveNotificationNavigation` and should be removed from the `NotificationDestinationRoute` union (P2 type hygiene) — **but only if** they are truly never intended as notification targets. `nurseIncidentDetail` is returned by the separate `resolveFollowUpReminderNavigation` function, so it remains valid but not via the main resolver. No change attempted in this audit.

---

## 7. Workstream D — Option B Route Removal Safety

### 7.1 Caller analysis for each proposed-removal route

| Route | Screen component | Screen-level reachable via `navigate()`? | Indirect/external entry | Used by other screens? | Safe to unmount? |
|---|---|---|---|---|---|
| `declarations` | `DeclarationListScreen` | Yes: `AesGuardianWorkspaceScreen.tsx:643,702` | — | `DeclarationDetailsScreen.tsx:323` (nav back), `DeclarationListScreen.tsx` self | **No** — breaks `DeclarationDetailsScreen` back-nav and workspace entry |
| `newDeclaration` | `DeclarationFormScreen` | Yes: `AesGuardianWorkspaceScreen.tsx:672`, `DeclarationListScreen.tsx:289`, `NurseJourneyScreens.tsx:156`, `DeclarationDetailsScreen.tsx:467` | — | Multiple | **No** — breaks declaration creation flow |
| `declarationDetails` | `DeclarationDetailsScreen` | Yes: `DeclarationListScreen.tsx:310`, `SubmissionConfirmationScreen.tsx:150` | — | `SubmissionConfirmationScreen`, `DeclarationListScreen` | **No** — breaks post-submission and detail viewing |
| `ohCoordinationQueue` | `OhCoordinationQueueScreen` (via `LegacyClinicianCareQueueRoute`) | Yes: `AesGuardianWorkspaceScreen.tsx:645,696` | — | `OhCoordinationQueueScreen.tsx:154` navigates to `ohCoordinationDetail` | **Requires caller migration** |
| `ohCoordinationDetail` | `OhCoordinationDetailScreen` (via `LegacyClinicianCareDetailRoute`) | Yes: `OhCoordinationQueueScreen.tsx:154` | Notification resolver (type member, but `clinicianCareDetail` used) | — | **Requires caller migration** |
| `recordFollowUpEvent` | `OhFollowUpEventScreen` (via `ClinicianFollowUpRoute`) | Yes: `OhCoordinationDetailScreen.tsx:503` | — | `OhCoordinationDetailScreen` | **Requires caller migration** |

### 7.2 Routes safe to unmount vs requiring migration

**NOT safe to unmount (break approved personal workflow):**
- `declarations`, `newDeclaration`, `declarationDetails` — These are **personal record workflows** (Workstream B), not Option B. Unmounting breaks submission confirmation, declaration viewing, and draft editing.

**Requires caller migration (legacy OH coordination, clinicianMode only):**
- `ohCoordinationQueue`, `ohCoordinationDetail`, `recordFollowUpEvent` — These are mounted under `clinicianMode` with `LegacyClinicianCare*` wrappers. They have callers (`AesGuardianWorkspaceScreen`, `OhCoordinationQueueScreen`, `OhCoordinationDetailScreen`). Removing them requires migrating callers to current Option A care-plan routes or confirming the OH coordination workflow is retired.

**Requires owner clarification:**
- Whether the OH coordination (`ohCoordination*`) workflow is still active or fully superseded by clinician care plans (`clinicianCarePlanDetail`). If superseded, these legacy routes can be unmounted after caller migration. If active, they must remain.

**Routes that should remain mounted:**
- All personal-record routes (`declarations`, `newDeclaration`, `declarationDetails`, `incidentCapture`, `personalCare`, `urgentFirstAid`, `consultationPreparation`, `nurseIncidentDetail`, `nurseIncidentList`, `submissionConfirmation`) — approved Pillar A workflow.

### 7.3 Preservation constraints

- SQLite migrations v1–v12 must be preserved regardless of route unmounting (schema continuity). Route removal does not affect migrations.
- All historical data semantics preserved — no schema or data changes in this audit.

---

## 8. Workstream E — Academy Test-Count Reconciliation

### 8.1 Reported vs actual counts

| Scope | M0 baseline | M0.1 claimed | **Actual current (re-verified)** | Discrepancy |
|---|---|---|---|---|
| Full suite | 118 suites / 1,857 tests | 120 suites / 1,860 tests | **120 suites / 1,860 tests** | None (full suite correct) |
| Academy suite | 24 suites / 398 tests | 24 suites / 398 tests | **25 suites / 399 tests** | **+1 suite / +1 test** |

**Command used:** `npx jest src/features/academy --no-coverage` → `Test Suites: 25 passed, 25 total; Tests: 399 passed, 399 total`

### 8.2 Root cause of the academy count discrepancy

M0.1 added two test files:
- `src/features/authentication/__tests__/BreathingAnimation.test.tsx` (2 tests, 1 suite)
- `src/features/academy/components/__tests__/AcademySourceCard.test.tsx` (1 test, 1 suite)

Jest config (`jest.config.js`) has **no `testMatch`/`testRegex` restriction**, so the default React Native pattern discovers `**/__tests__/**` files. `AcademySourceCard.test.tsx` lives under `src/features/academy/components/__tests__/` and **is** discovered when running `npx jest src/features/academy`.

M0.1 claimed the academy suite was "unchanged at 24/398" but **did not re-verify** after adding `AcademySourceCard.test.tsx`. The actual academy suite is **25 suites / 399 tests** (+1 suite, +1 test). The full suite count (120/1,860 = 118+2 suites, 1857+3 tests) is correctly stated.

### 8.3 Assertion depth of the two new tests

| Test file | Test | What it asserts | Verifies claimed behavior? |
|---|---|---|---|
| `BreathingAnimation.test.tsx` | renders normally | `root` is defined | **No** — only checks render, not that animation plays |
| `BreathingAnimation.test.tsx` | renders static fallback (reduced motion) | `root` is defined with `mockReducedMotion = true` | **No** — only checks render, not that animation is disabled/static |
| `AcademySourceCard.test.tsx` | renders lesson chip + invokes onOpenLesson | Chip present; `onOpenLesson` called with `('module-1','lesson-1')` on press | **Partially** — verifies press wiring, **not** the 48dp hitSlop touch area |

**Finding:** Neither test deeply verifies the M0.1-claimed behavior change. `BreathingAnimation.test.tsx` does not assert that reduced motion actually disables the repeating animation (no check of `scale`/`opacity` shared values or that `withRepeat` is not called). `AcademySourceCard.test.tsx` does not assert the `hitSlop` expansion (touch-area testing is not easily done via `fireEvent.press`). Both are **smoke-level render tests**, not behavioral verification of the fixes.

---

## 9. Final Remediation Matrix

| Finding | Evidence status | Implementation readiness | Remaining dependency | Recommended action |
|---|---|---|---|---|
| M0-NAV-01: Unmount Option B routes (`declarations`, `newDeclaration`, `declarationDetails`, `ohCoordinationQueue`, `ohCoordinationDetail`) | **Partially incorrect** — `declarations`/`newDeclaration`/`declarationDetails` are personal record workflows, not Option B; `ohCoordinationQueue`/`ohCoordinationDetail` are legacy OH coordination with callers | **Not ready** | Owner clarification on whether OH coordination workflow is retired; caller migration for `ohCoordination*` routes | **Do not unmount** `declarations`/`newDeclaration`/`declarationDetails`. For `ohCoordination*`, confirm workflow retirement, then migrate callers (`AesGuardianWorkspaceScreen`, `OhCoordinationQueueScreen`, `OhCoordinationDetailScreen`) before unmount. Preserve v1–v12 migrations. |
| M0-NAV-02: Competing clinician care-detail routes (`clinicianCareDetail` legacy vs `clinicianCarePlanDetail` current) | **Verified** — different screens (`OhCoordinationDetailScreen` vs `ClinicianCarePlanDetailScreen`), different params (`coordinationId` vs `carePlanId?`/`incidentId?`) | **Not ready** | Parameter-mapping evidence; clinical workflow clarification | **Do not merge or redirect.** Keep both. Defer `clinicianCareDetail` → `clinicianCarePlanDetail` redirect pending explicit `coordinationId`→`carePlanId`/`incidentId` mapping. |
| M0-NAV-03: Education tab restricted to nurse role | **Verified** — `AesGuardianTabNavigator.tsx:64–67` mounts 5-tab navigator only under `canAccessNurseWorkspace`; OH clinician gets `ClinicianModeHomeScreen`, others get `RestrictedModeScreen` | **Not ready** | Supervisor approval (ADR-02) | **Defer.** Document code change at `AesGuardianTabNavigator.tsx:67` pending supervisor approval. Do not implement. |
| M0-NAV-04: `NotificationDestinationRoute` has dead members (`ohCoordinationDetail`, `declarationDetails`); `clinicianCarePlanDetail` absent; resolver targets legacy `clinicianCareDetail` | **Verified** — union type lines 7–12 vs switch lines 130–158 | **Partially ready** (type hygiene) / **Not ready** (redirect) | Owner clarification on `oh_coordination_created` destination; parameter compatibility | **Type hygiene:** remove `ohCoordinationDetail`/`declarationDetails` from union if never intended as targets (verify no other caller). **Redirect:** defer `clinicianCareDetail`→`clinicianCarePlanDetail` pending mapping evidence. |

### Classification key
- **Verified fact:** Confirmed by direct source inspection.
- **Assumption:** Inferred but not directly proven.
- **Unresolved question:** Requires owner/clinical clarification.
- **Approved decision:** From ADR / requirements register.

---

## 10. Safety Constraints

All constraints honored:
- **Read-only audit:** No source code, test, configuration, asset, or documentation modified (other than this report).
- **No Git mutations:** No add, commit, push, fetch, reset, clean, stash, restore, rebase, or branch switch.
- **No dependency installations or upgrades.**
- **No database schema or migration changes.**
- **No Android/native build, APK generation, emulator, or device testing.**
- **`.env` not read, printed, exposed, or modified.**
- **No files or routes removed.**
- **All pre-existing dirty work preserved.**
- **No institutional role access changed.**
- **No clinical workflows or notification semantics changed.**

---

## 11. Acceptance Criteria

| Criterion | Status |
|---|---|
| 34-route access classification internally consistent | ✅ Verified (canonical table in §4) |
| Root registration and actual access distinguished | ✅ Verified (table columns separate declared vs runtime) |
| `aesGuardianProfile` discrepancy resolved | ✅ Resolved — declared `CLINICAL_SHARED`, actually nurse-only via conditional mount |
| `declarationDetails` evidence-backed workflow classification | ✅ Classified as legitimate personal AES record-detail workflow (Pillar A) |
| Notification event semantics and destination compatibility established | ✅ Established — `coordinationId` = OH coordination record; `clinicianCareDetail` and `clinicianCarePlanDetail` contracts incompatible; redirect deferred |
| Every proposed legacy route removal has documented impact analysis | ✅ Provided (§7.1–7.2) — personal routes unsafe to unmount; OH routes require caller migration |
| Academy test-count discrepancy explained with actual Jest evidence | ✅ Explained — actual academy suite is 25/399, not 24/398; M0.1 failed to re-verify |
| No source or test files changed | ✅ Verified — `git status` shows only pre-existing modifications + this report |
| Final report saved directly under `docs/` | ✅ `docs/SANAD_M0_2_1_NAVIGATION_CLASSIFICATION_AND_WORKFLOW_RECONCILIATION_REPORT.md` |

---

## 12. Conclusion

M0.2's navigation findings require correction before implementation:
- **M0-NAV-01** is partially invalid: `declarations`/`newDeclaration`/`declarationDetails` are personal record workflows, **not** Option B routes to unmount.
- **M0-NAV-02** is valid but the routes are **not interchangeable** — different screens and parameter contracts; redirect deferred.
- **M0-NAV-03** requires supervisor approval (ADR-02) — not implemented.
- **M0-NAV-04** identifies real type/resolver inconsistencies; type hygiene is safe to do, redirect is deferred.

**Navigation route cleanup is not authorized in this batch.** The next implementation batch (M2) should proceed only after owner clarification on: (a) retirement of the OH coordination workflow, (b) `coordinationId`→`carePlanId`/`incidentId` mapping, and (c) supervisor approval for education-tab access expansion.

---
*End of report. Read-only reconciliation audit complete; no source code, tests, or routes modified.* 
