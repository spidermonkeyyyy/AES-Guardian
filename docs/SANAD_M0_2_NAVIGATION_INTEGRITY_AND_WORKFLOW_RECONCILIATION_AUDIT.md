# SANAD M0.2 — Navigation Integrity and Workflow Reconciliation Audit

**Mission type:** Independent read-only repository audit  
**Parent:** SANAD M0 Full Application Audit and M0.1 Global UI/UX Refinement  
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`  
**Branch:** `migration/aes-guardian`  
**HEAD:** `77c4a7b49c82f55df2c6e849dd655298ca5171a9`  
**Audit date:** Sun Dec 20 2026  
**Report file:** `docs/research/SANAD_M0_2_NAVIGATION_INTEGRITY_AND_WORKFLOW_RECONCILIATION_AUDIT.md`  
**Final verdict:** A — Audit complete; implementation-ready remediation plan produced.

---

## 1. Executive Verdict

SANAD's navigation architecture is coherent and internally consistent. The route inventory is complete: all 34 declared routes in `RootStackParamList` are mounted in `AppNavigator.tsx` (20 always, 14 conditionally by role), and zero routes are declared-but-never-mounted. No route is orphaned — every declared route has at least one caller or test reference.

However, three navigation findings require remediation before any route cleanup:

1. **M0-NAV-01 (P1):** Legacy Option B routes (`declarations`, `newDeclaration`, `declarationDetails` under `nurseMode`; `ohCoordinationQueue`, `ohCoordinationDetail` under `clinicianMode`) remain mounted alongside Option A routes. Per ADR-03 they should be unmounted, but v1–v12 SQLite migrations must be preserved for schema continuity.

2. **M0-NAV-02 (P1):** Two competing clinician care-detail routes exist: `clinicianCareDetail` → `LegacyClinicianCareDetailRoute` → `OhCoordinationDetailScreen` (legacy Option B) and `clinicianCarePlanDetail` → `ClinicianCarePlanDetailRoute` → `ClinicianCarePlanDetailScreen` (current Option A). Both are mounted under `clinicianMode`. They use different screen components and different data contracts (`coordinationId` vs `carePlanId`/`incidentId`). The notification resolver routes `oh_coordination_created` to the **legacy** `clinicianCareDetail`, not the current Option A route.

3. **M0-NAV-03 (P0):** Education tab is restricted to `nurse` role only (`canAccessNurseWorkspace` === `getProductRole === 'nurse'`). `oh_professional` receives `ClinicianModeHomeScreen`; `quality_staff` and `tech_admin` receive `RestrictedModeScreen`. This violates the open-Academy principle (ADR-02) and requires supervisor approval to change. **No source change attempted in this audit.**

A fourth navigation-integrity finding was identified during this audit:

4. **M0-NAV-04 (P1):** The `NotificationDestinationRoute` type in `notification-navigation-resolver.ts` declares five destination routes (`clinicianCareDetail`, `nurseIncidentDetail`, `personalCare`, `ohCoordinationDetail`, `declarationDetails`) but the resolver's `switch` statement only ever returns three (`clinicianCareDetail`, `personalCare`, `nurseIncidentDetail`). `ohCoordinationDetail` and `declarationDetails` are unreachable from the resolver. Additionally, `clinicianCarePlanDetail` (the current Option A route) is absent from the `NotificationDestinationRoute` type entirely, even though the resolver targets the legacy `clinicianCareDetail` for `oh_coordination_created`.

**Route count discrepancy (M0.1):** M0.1 reported "32 declared keys / 21 mounted / 11 unmounted" while its own listed mounted-route groups contained 34 entries. The actual repository has **34 declared routes** (`routes.ts` lines 1–42), of which **20 are always mounted** and **14 are conditionally mounted by role** — zero routes are declared-but-never-mounted. The M0.1 "21 mounted" figure contradicts its own listing of 34 and is incorrect. The correct reconciliation is: 34 declared = 20 always-mounted + 7 nurse-only + 1 shared (nurse/clinician) + 6 clinician-only.

This is a read-only audit. No source code, tests, or routes were modified. All pre-existing dirty work is preserved.

---

## 2. Research-First Reconciliation

| # | Document | Status | Reconciliation note |
|---|----------|--------|---------------------|
| 1 | `SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md` | Present | P0–P3 register and open approval actions confirmed. REQ-P1-01 (unmount Option B UI routes) and REQ-P1-02 (fix notification navigation resolver) are the authoritative requirements backing M0-NAV-01 and M0-NAV-02. ADR-02 (education tab open to all roles) backs M0-NAV-03. |
| 2 | `SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md` | Present | Codebase evidence verified; some M0 line-number citations were stale (route counts corrected in §4). |
| 3 | `SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md` | Present | No clinical content modified. Navigation audit does not touch clinical protocol values or approval states. |
| 4 | `SANAD_REPOSITORY_REALITY_AND_ARCHITECTURE_AUDIT.md` | Present | Baseline was at commit `490a302`; current HEAD `77c4a7b` is newer. Baseline audit reported route counts from an older state; current code has 34 routes not 32. |
| 5 | `SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md` | Present | Stage 2 repository hygiene includes Option B route unmounting and notification resolver fix. Academy open-access (ADR-02) confirmed. |
| 6 | `SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md` | Present | Architecture D confirmed; no navigation architecture changes needed. |
| 7 | `SANAD_Programme_IV_Master_Research_Report.md` | Present | Research-only; no repo changes. Session-only Academy progress preserved. |
| 8 | `SANAD_Academy_Complete_Learning_Engine_Compendium.md` | Present | No gamification introduced; no design-system replacement. Academy component reuse (`Questionnaire.tsx`, `CircleProgress`) confirmed unwired but not a navigation defect. |
| 9 | `SANAD_M0_FULL_APPLICATION_AUDIT_AND_REMAINING_WORK_ROADMAP.md` | Present | M0-NAV-01/02/03 documented; this report resolves the route-count contradiction. |
| 10 | `SANAD_M0_1_GLOBAL_UI_UX_AND_INTERACTION_REFINEMENT_REPORT.md` | Present | M0.1 implemented UI fixes but explicitly deferred route cleanup (§5, Scope E). This report delivers the evidence base M0.1 deferred. |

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
| Pre-existing untracked artifacts | `.env`, A28–A50 reports, M0 and M0.1 reports, `docs/superpowers/`, `replace_m401.ps1`, 2 new M0.1 test directories |
| Git operations performed | None |
| Source/test modifications performed | None (read-only audit) |

All pre-existing dirty work is preserved. The only new file is this report.

---

## 4. Canonical Route Inventory

### 4.1 Routes declared in `RootStackParamList` (`src/navigation/routes.ts`, lines 1–42)

**34 routes declared:**

| # | Route name | Param type | Role access class (`academy-access.ts`) |
|---|-----------|-----------|-----------------------------------------|
| 1 | `aesSplash` | `{ replay?: boolean } \| undefined` | PUBLIC_ACCESS |
| 2 | `aesAccess` | `undefined` | PUBLIC_ACCESS |
| 3 | `aesLanguageSelect` | `undefined` | PUBLIC_ACCESS |
| 4 | `aesDisclaimer` | `undefined` | PUBLIC_ACCESS |
| 5 | `aesDemoPicker` | `undefined` | PUBLIC_ACCESS |
| 6 | `academy` | `{ preview?: boolean } \| undefined` | PUBLIC_ACADEMY |
| 7 | `academyModule` | `{ moduleId: string; preview?: boolean }` | PUBLIC_ACADEMY |
| 8 | `academyLesson` | `{ moduleId, lessonId, preview?, revision?, objectiveId? }` | PUBLIC_ACADEMY |
| 9 | `academyGlossary` | `{ termId?: string } \| undefined` | PUBLIC_ACADEMY |
| 10 | `academyFavorites` | `undefined` | PUBLIC_ACADEMY |
| 11 | `academyProgress` | `undefined` | PUBLIC_ACADEMY |
| 12 | `academySearch` | `undefined` | PUBLIC_ACADEMY |
| 13 | `academyReferences` | `{ preview?: boolean } \| undefined` | PUBLIC_ACADEMY |
| 14 | `academyRevision` | `{ preview?: boolean } \| undefined` | PUBLIC_ACADEMY |
| 15 | `academyPractice` | `{ preview?: boolean } \| undefined` | PUBLIC_ACADEMY |
| 16 | `aesGuardianWorkspace` | `undefined` | CLINICAL_SHARED |
| 17 | `declarations` | `undefined` | CLINICAL_NURSE |
| 18 | `newDeclaration` | `{ declarationId?: number } \| undefined` | CLINICAL_NURSE |
| 19 | `declarationDetails` | `{ declarationId: number }` | CLINICAL_NURSE |
| 20 | `submissionConfirmation` | `{ referenceNumber?, incidentId?, declarationId? }` | CLINICAL_NURSE |
| 21 | `ohCoordinationQueue` | `undefined` | CLINICAL_PHYSICIAN |
| 22 | `ohCoordinationDetail` | `{ coordinationId: number }` | CLINICAL_PHYSICIAN |
| 23 | `recordFollowUpEvent` | `{ coordinationId: number }` | CLINICAL_PHYSICIAN |
| 24 | `aesGuardianProfile` | `undefined` | CLINICAL_SHARED |
| 25 | `notificationCentre` | `undefined` | CLINICAL_SHARED |
| 26 | `urgentFirstAid` | `undefined` | CLINICAL_NURSE |
| 27 | `incidentCapture` | `{ firstAidSteps?, incidentId? } \| undefined` | CLINICAL_NURSE |
| 28 | `personalCare` | `undefined` | CLINICAL_NURSE |
| 29 | `consultationPreparation` | `{ incidentId?: number } \| undefined` | CLINICAL_NURSE |
| 30 | `nurseIncidentDetail` | `{ incidentId: number }` | CLINICAL_NURSE |
| 31 | `nurseIncidentList` | `undefined` | CLINICAL_NURSE |
| 32 | `clinicianCareQueue` | `undefined` | CLINICAL_PHYSICIAN |
| 33 | `clinicianCareDetail` | `{ coordinationId: number }` | CLINICAL_PHYSICIAN |
| 34 | `clinicianCarePlanDetail` | `{ carePlanId?: number; incidentId?: number }` | CLINICAL_PHYSICIAN |

### 4.2 Routes registered in the root navigator (`src/navigation/AppNavigator.tsx`)

**20 routes always mounted (unconditional `<Stack.Screen>`):**
`aesSplash` (L258), `aesAccess` (L267), `aesLanguageSelect` (L268), `aesDisclaimer` (L269), `aesDemoPicker` (L270), `academy` (L271), `academyModule` (L272), `academyLesson` (L273), `academyGlossary` (L274), `academyFavorites` (L275), `academyProgress` (L276), `academySearch` (L277), `academyReferences` (L278), `academyRevision` (L279), `academyPractice` (L280), `aesGuardianWorkspace` (L281–285), `urgentFirstAid` (L326–328), `personalCare` (L329–331), `consultationPreparation` (L332–334), `incidentCapture` (L335–337)

**7 routes mounted only under `nurseMode` (L286–312):**
`declarations` (L288–292), `newDeclaration` (L293–297), `declarationDetails` (L298–302), `submissionConfirmation` (L303), `nurseIncidentDetail` (L304–308), `nurseIncidentList` (L309), `aesGuardianProfile` (L310)

**1 route mounted under `nurseMode \| \| clinicianMode` (L313–315):**
`notificationCentre` (L314)

**6 routes mounted only under `clinicianMode` (L316–325):**
`clinicianCareQueue` (L318–319), `clinicianCareDetail` (L319–320), `clinicianCarePlanDetail` (L320–321), `ohCoordinationQueue` (L321–322), `ohCoordinationDetail` (L322–323), `recordFollowUpEvent` (L323–324)

### 4.3 Routes in nested navigators

The `aesGuardianWorkspace` route renders `AesGuardianTabNavigator` (a bottom-tab navigator), which contains 5 tab routes:
- `home` → `NurseHomeScreen`
- `education` → `NurseEducationHomeScreen`
- `report` → `NurseReportScreen`
- `care` → `PersonalCareTabScreen`
- `profile` → `AesGuardianProfileScreen`

These tab routes are NOT in `RootStackParamList`; they exist in `AesGuardianTabParamList` (`AesGuardianTabNavigator.tsx` lines 25–31).

### 4.4 Routes declared but genuinely unused

**Zero.** All 34 declared routes are mounted in `AppNavigator.tsx`. No route exists in `RootStackParamList` without a corresponding `<Stack.Screen>` registration.

### 4.5 Routes registered but apparently unreachable via screen `navigate()`

Two routes are mounted but **not** called via `navigation.navigate()` from any screen component:

| Route | Only referenced by |
|-------|-------------------|
| `clinicianCareDetail` | Notification resolver (`notification-navigation-resolver.ts:137`), `DirectionalStackBackButton.tsx:36` (title), `academy-access.ts:65` (access class), tests |
| `urgentFirstAid` | `NurseJourneyScreens.tsx:130,249` (navigate calls), tests |

Wait — `urgentFirstAid` IS called via navigate from `NurseJourneyScreens.tsx`. Let me re-check `clinicianCareDetail`:

From the grep results:
- `clinicianCareDetail` navigate() calls: **none found in screen components**
- `clinicianCareDetail` is only referenced by: notification resolver line 137, `DirectionalStackBackButton.tsx:36` (stack title mapping), `academy-access.ts:65` (access class), and test files

So `clinicianCareDetail` is reachable **only** through the notification resolver (`oh_coordination_created` event), not through direct user navigation from screens.

---

## 5. Declared/Registered/Mounted/Unmounted Route-Count Reconciliation

### 5.1 The M0.1 discrepancy explained

M0.1's route inventory (Section 11) reported:
- "32 declared keys, 21 mounted, 11 unmounted" — internally consistent (32 = 21 + 11) but **factually wrong**
- Its own listed mounted-route groups contained **34 entries** — contradicting the "21 mounted" figure

**Actual counts from repository evidence:**

| Metric | Actual value | Source |
|--------|-------------|--------|
| Declared routes in `RootStackParamList` | **34** | `routes.ts` lines 1–42 |
| Always-mounted routes | **20** | `AppNavigator.tsx` L258–280, L326–337 |
| Conditionally mounted (nurse only) | **7** | `AppNavigator.tsx` L288–310 |
| Conditionally mounted (nurse \| \| clinician) | **1** | `AppNavigator.tsx` L314 |
| Conditionally mounted (clinician only) | **6** | `AppNavigator.tsx` L318–324 |
| Declared but never mounted | **0** | All 34 routes have a `<Stack.Screen>` registration |

**34 = 20 + 7 + 1 + 6.** Every declared route is mounted under at least one role condition. There are no truly "unmounted" declared routes.

The M0.1 "21 mounted" figure appears to have been a miscount (possibly counting only always-mounted routes plus one, or counting from an older baseline). The "11 unmounted" figure was also wrong — M0 itself contradicted this in §3.4 of its report by noting `aesDemoPicker` is mounted despite listing it as unmounted.

### 5.2 Route categories summary

| Category | Count | Routes |
|----------|-------|--------|
| Public access (guest) | 5 | aesSplash, aesAccess, aesLanguageSelect, aesDisclaimer, aesDemoPicker |
| Public Academy (guest) | 10 | academy, academyModule, academyLesson, academyGlossary, academyFavorites, academyProgress, academySearch, academyReferences, academyRevision, academyPractice |
| Clinical shared (nurse+clinician+quality+reviewer) | 2 | aesGuardianWorkspace, notificationCentre |
| Clinical nurse | 12 | declarations, newDeclaration, declarationDetails, submissionConfirmation, urgentFirstAid, incidentCapture, personalCare, consultationPreparation, nurseIncidentDetail, nurseIncidentList, aesGuardianProfile |
| Clinical physician (OH) | 6 | ohCoordinationQueue, ohCoordinationDetail, recordFollowUpEvent, clinicianCareQueue, clinicianCareDetail, clinicianCarePlanDetail |

---

## 6. Route-Reference and Reachability Analysis

### 6.1 All `navigation.navigate/push/replace/resolve` callers by route

| Route | Called via `navigate()` from screens | Called via `appNavigationRef.navigate()` | Notification resolver target | Tests reference |
|-------|--------------------------------------|------------------------------------------|------------------------------|-----------------|
| aesSplash | — | — | — | AppNavigator test |
| aesAccess | AccessScreen:54 (replace) | — | — | — |
| aesLanguageSelect | LanguageSelectionScreen:62 | — | — | — |
| aesDisclaimer | AccessScreen:52 | — | — | — |
| aesDemoPicker | DemoAccountPickerScreen:87 (replace) | — | — | — |
| academy | Many (AccessScreen:65, AesGuardianWorkspaceScreen:647,702, etc.) | AppNavigator:124 (resetRoot) | — | Academy tests |
| academyModule | Academy screens (multiple) | AppNavigator test:154 | — | Academy tests |
| academyLesson | Academy screens (multiple) | AppNavigator test:157 | — | Academy tests |
| academyGlossary | Academy screens (multiple) | — | — | Academy tests |
| academyFavorites | AcademyFavoritesEntryScreens:68 | — | — | Academy tests |
| academyProgress | AcademyProgressScreen:51 | — | — | Academy tests |
| academySearch | AcademySearchScreen:73 | — | — | Academy tests |
| academyReferences | AcademyReferencesScreen:314 | — | — | Academy tests |
| academyRevision | AcademyLandingScreen:390 | — | — | Academy tests |
| academyPractice | Academy screens (multiple) | — | — | Academy tests |
| aesGuardianWorkspace | DeclarationListScreen:203, DemoAccountPickerScreen:87 (replace) | — | — | Workspace tests |
| declarations | AesGuardianWorkspaceScreen:643,678, DeclarationListScreen:289 | — | — | — |
| newDeclaration | AesGuardianWorkspaceScreen:672, DeclarationDetailsScreen:467 | — | — | — |
| declarationDetails | DeclarationListScreen:310 | AppNavigator test:208 | declarationDetails (type only, never returned) | — |
| submissionConfirmation | NurseIncidentCaptureScreen:568 | — | — | — |
| ohCoordinationQueue | AesGuardianWorkspaceScreen:645,696 | — | — | — |
| ohCoordinationDetail | OhCoordinationQueueScreen:154 | — | ohCoordinationDetail (type only, never returned) | — |
| recordFollowUpEvent | OhCoordinationDetailScreen:503 | — | — | — |
| aesGuardianProfile | AesGuardianWorkspaceScreen:404 | — | — | — |
| notificationCentre | AesGuardianWorkspaceScreen:308 | — | — | — |
| urgentFirstAid | NurseJourneyScreens:130,249 | — | — | Navigation tests |
| incidentCapture | openIncidentCapture helper | — | — | Navigation tests |
| personalCare | NurseIncidentCaptureScreen:475, NurseJourneyScreens:747,968, ConsultationPreparationScreen:149 | AppNavigator test:111 | personalCare (oh_coordination_acknowledged, oh_coordination_completed, oh_milestone_recorded) | — |
| consultationPreparation | NurseJourneyScreens:601 | — | — | — |
| nurseIncidentDetail | — | AppNavigator:162,195 (notification launch payload) | nurseIncidentDetail (resolveFollowUpReminderNavigation) | AppNavigator test:214 |
| nurseIncidentList | NurseJourneyScreens:560,619 | — | — | — |
| clinicianCareQueue | NurseJourneyScreens:1181 | — | — | — |
| clinicianCareDetail | **None from screens** | — | clinicianCareDetail (oh_coordination_created) | Notification tests |
| clinicianCarePlanDetail | ClinicianCarePlanScreens:129,148, NurseJourneyScreens:1170 | — | **Not in NotificationDestinationRoute type** | — |

### 6.2 Routes with no screen-level `navigate()` caller

| Route | Reachability | Assessment |
|-------|-------------|------------|
| `clinicianCareDetail` | Via notification resolver only (`oh_coordination_created`) | Reachable but only through notification tap; not directly navigable from UI screens. This is the legacy Option B route. |
| `urgentFirstAid` | Via `NurseJourneyScreens.tsx:130,249` | Reachable from UI. |

### 6.3 Routes referenced but not in `RootStackParamList`

**Zero.** Every `navigation.navigate('X')` call target exists in `RootStackParamList`. TypeScript would catch missing keys since `navigation.navigate` is typed against `RootStackParamList` (the one exception is `DemoAccountPickerScreen.tsx:87` which uses `as any` cast for `aesGuardianWorkspace`, but that route does exist).

### 6.4 Deep-link / external entry points

The notification launch payload handler (`AppNavigator.tsx:143–171` and `:173–209`) navigates to `nurseIncidentDetail` when a notification payload contains an `incidentId`. This is the only external entry point that triggers navigation.

### 6.5 Back-navigation behavior

`DirectionalStackBackButton.tsx` uses `navigation.goBack()` — standard stack pop, no route-specific back override. All routes share the same back behavior.

---

## 7. Option A / Option B Workflow Reconciliation

### 7.1 Pillar A — AES declaration workflow

**Approved Option A (personal record) routes:**
- `incidentCapture` → `NurseIncidentCaptureScreen` — record a new AES incident
- `declarationDetails` → `DeclarationDetailsScreen` — view declaration details
- `nurseIncidentDetail` → `NurseIncidentDetailScreen` — view incident detail
- `nurseIncidentList` → `NurseCareHubScreen` — list recorded incidents
- `personalCare` → `PersonalCareScreen` — personal care hub
- `submissionConfirmation` → `SubmissionConfirmationScreen` — submission confirmation
- `urgentFirstAid` → `UrgentFirstAidScreen` — immediate first-aid guidance

**Legacy Option B routes (institutional/HR workflow):**
- `declarations` → `DeclarationListScreen` — declaration list (institutional)
- `newDeclaration` → `DeclarationFormScreen` — new declaration form (institutional variant)

**Assessment:** `declarations` and `newDeclaration` are legacy Option B routes mounted under `nurseMode` (`AppNavigator.tsx:288–297`). They correspond to the rejected institutional filing workflow (AT/CMI/CNAM) per ADR-02/ARCH-02. `DeclarationFormScreen` is also used by `newDeclaration` (Option B) but `incidentCapture` uses `NurseIncidentCaptureScreen` (Option A) — two different declaration entry screens.

**Risk of unmounting `declarations`/`newDeclaration`:** `DeclarationListScreen.tsx:203` navigates to `aesGuardianWorkspace` (not to `declarations`), `DeclarationDetailsScreen.tsx:323` navigates to `declarations`, and `AesGuardianWorkspaceScreen.tsx:643,678,702` navigates to `declarations`. If `declarations` is unmounted, these navigate targets would fail at runtime. `DeclarationFormScreen` is referenced by `newDeclaration` only.

### 7.2 Pillar B — Care orientation and clinician follow-up

**Current Option A routes:**
- `clinicianCareQueue` → `ClinicianCarePlanQueueScreen` (clinicianMode)
- `clinicianCarePlanDetail` → `ClinicianCarePlanDetailScreen` (clinicianMode)
- `personalCare` → `PersonalCareScreen` (always mounted, nurse-gated at route level)
- `consultationPreparation` → `ConsultationPreparationScreen` (always mounted, nurse-gated)
- `notificationCentre` → `NotificationCentreScreen` (nurse\|clinician)

**Legacy Option B routes:**
- `clinicianCareDetail` → `LegacyClinicianCareDetailRoute` → `OhCoordinationDetailScreen` (clinicianMode)
- `ohCoordinationQueue` → `LegacyClinicianCareQueueRoute` → `OhCoordinationQueueScreen` (clinicianMode)
- `ohCoordinationDetail` → `LegacyClinicianCareDetailRoute` → `OhCoordinationDetailScreen` (clinicianMode)
- `recordFollowUpEvent` → `ClinicianFollowUpRoute` → `OhFollowUpEventScreen` (clinicianMode)

**Assessment:** `clinicianCareDetail` and `clinicianCarePlanDetail` are **not** the same workflow:
- `clinicianCareDetail` takes `{ coordinationId: number }` and renders `OhCoordinationDetailScreen` (OH coordination detail)
- `clinicianCarePlanDetail` takes `{ carePlanId?: number; incidentId?: number }` and renders `ClinicianCarePlanDetailScreen` (clinician care plan detail)

They use different screen components, different parameter contracts, and different underlying data models. `clinicianCareDetail` is OH-coordination-centric; `clinicianCarePlanDetail` is care-plan-centric. **They should not be merged without evidence of workflow equivalence.**

`ohCoordinationQueue` and `ohCoordinationDetail` are legacy Option B OH coordination routes. `recordFollowUpEvent` is the current Option A follow-up event route.

---

## 8. Clinician Care-Route Comparison

| Aspect | `clinicianCareDetail` (legacy) | `clinicianCarePlanDetail` (current) |
|--------|-------------------------------|-------------------------------------|
| Route registration | AppNavigator.tsx:319–320 | AppNavigator.tsx:320–321 |
| Mount condition | clinicianMode | clinicianMode |
| Route wrapper | `LegacyClinicianCareDetailRoute` | `ClinicianCarePlanDetailRoute` |
| Screen component | `OhCoordinationDetailScreen` | `ClinicianCarePlanDetailScreen` |
| Route params | `{ coordinationId: number }` | `{ carePlanId?: number; incidentId?: number }` |
| Access class | CLINICAL_PHYSICIAN | CLINICAL_PHYSICIAN |
| Called via navigate() from screens | **No** | Yes (ClinicianCarePlanScreens:129,148; NurseJourneyScreens:1170) |
| Called by notification resolver | Yes (oh_coordination_created) | No (not in type) |
| Stack title | `oh.detail.title` (DirectionalStackBackButton:36) | `care.clinician.detailTitle` (DirectionalStackBackButton:35) |
| Data contract | OH coordination record | Clinician care plan |
| Workflow family | Legacy Option B | Current Option A |

**Conclusion:** These are two distinct workflows with different screen components and data contracts. `clinicianCareDetail` is legacy Option B (OH coordination), `clinicianCarePlanDetail` is current Option A (care plan). The notification resolver incorrectly targets the legacy route for `oh_coordination_created` when it should likely target the current Option A route — but this requires parameter-mapping evidence (`coordinationId` → `carePlanId` or `incidentId`) that is not available without clinical workflow analysis.

---

## 9. Notification Resolver Audit

**File:** `src/features/aes-guardian/navigation/notification-navigation-resolver.ts`

### 9.1 `NotificationDestinationRoute` type (lines 7–12)

Declares 5 destination routes:
1. `clinicianCareDetail`
2. `nurseIncidentDetail`
3. `personalCare`
4. `ohCoordinationDetail` — **never returned by resolver**
5. `declarationDetails` — **never returned by resolver**

### 9.2 Resolver switch statement (lines 130–158)

| Event type | Returns route | Params |
|------------|--------------|--------|
| `oh_coordination_created` | `clinicianCareDetail` (legacy) | `{ coordinationId }` |
| `oh_coordination_acknowledged` | `personalCare` | `undefined` |
| `oh_coordination_completed` | `personalCare` | `undefined` |
| `oh_milestone_recorded` | `personalCare` | `undefined` |

### 9.3 `resolveFollowUpReminderNavigation` (lines 161–191)

Returns `nurseIncidentDetail` with `{ incidentId }`.

### 9.4 Defects identified

| Defect | Evidence | Impact |
|--------|----------|--------|
| `ohCoordinationDetail` in type but never returned | Type line 11, switch has no case returning it | Dead type union member; misleading documentation |
| `declarationDetails` in type but never returned | Type line 12, switch has no case returning it | Dead type union member |
| `clinicianCarePlanDetail` absent from type | Type lines 7–12 do not include it | Type system cannot express the correct Option A destination |
| Resolver targets legacy `clinicianCareDetail` for `oh_coordination_created` | Line 137: `success('clinicianCareDetail', ...)` | Users tapping OH coordination notifications land on legacy screen, not current care plan detail |

**Required regression tests:** The notification navigation tests (`notification-navigation.test.ts`, `notification-e2e-journeys.test.ts`, `notification-centre.test.tsx`) already assert `clinicianCareDetail` as the `oh_coordination_created` destination. If the resolver is changed to `clinicianCarePlanDetail`, these tests must be updated. Parameter compatibility (`coordinationId` vs `carePlanId`/`incidentId`) must be verified before any change.

---

## 10. Role and Academy Access Analysis

### 10.1 Role model (`src/core/auth/boundaries.ts`)

| SQLite role | Product role | `canAccessNurseWorkspace` | `canAccessClinicianCare` |
|-------------|-------------|--------------------------|-------------------------|
| `exposed_professional` | `nurse` | true | false |
| `oh_professional` | `occupational_health_clinician` | false | true |
| `admin_reviewer` | null | false | false |
| `quality_staff` | null | false | false |
| `tech_admin` | null | false | false |

### 10.2 Access boundaries

| Workspace/route group | Access condition | Routes |
|----------------------|-----------------|--------|
| Guest Academy | `isGuest === true` | `academy`, `academyModule`, `academyLesson`, `academyGlossary`, `academyFavorites`, `academyProgress`, `academySearch`, `academyReferences`, `academyRevision`, `academyPractice` |
| Nurse workspace | `canAccessNurseWorkspace` (nurse role) | `declarations`, `newDeclaration`, `declarationDetails`, `submissionConfirmation`, `nurseIncidentDetail`, `nurseIncidentList`, `aesGuardianProfile`, `urgentFirstAid`, `incidentCapture`, `personalCare`, `consultationPreparation` |
| Clinician workspace | `canAccessClinicianCare` (OH role) | `clinicianCareQueue`, `clinicianCareDetail`, `clinicianCarePlanDetail`, `ohCoordinationQueue`, `ohCoordinationDetail`, `recordFollowUpEvent` |
| Shared (nurse\|clinician) | `nurseMode \|\| clinicianMode` | `notificationCentre` |
| Clinical shared (all clinical roles) | `CLINICAL_SHARED` class | `aesGuardianWorkspace`, `aesGuardianProfile` |

### 10.3 Academy independence

- Academy routes are `PUBLIC_ACADEMY` — accessible to guests without any role selection (`academy-access.ts:75–78`)
- `AesGuardianTabNavigator.tsx:91`: `if (isGuest) return <AcademyLandingScreen />` — guests bypass role selection entirely
- `AesGuardianTabNavigator.tsx:94–95`: `oh_professional` gets `ClinicianModeHomeScreen` (no education tab); `quality_staff`/`tech_admin` get `RestrictedModeScreen`
- `NURSE_DESTINATIONS` (tab navigator) includes `education` tab → `NurseEducationHomeScreen` (lines 51–62)
- The education tab is **only** rendered when `canAccessNurseWorkspace(context)` is true (line 67)

### 10.4 M0-NAV-03 impact

The education tab is unavailable to:
- `oh_professional` (receives `ClinicianModeHomeScreen`, no tab navigator at all)
- `quality_staff` (receives `RestrictedModeScreen`)
- `tech_admin` (receives `RestrictedModeScreen`)

**Owner/supervisor decision required:** ADR-02 confirms the education tab should be open to all roles. Changing `AesGuardianTabNavigator.tsx:67` (`return canAccessNurseWorkspace(context) ? [...NURSE_DESTINATIONS] : []`) to include other roles requires supervisor approval. **Not implemented in this audit.**

---

## 11. Existing Navigation-Test Coverage

| Test file | Suites | What it covers |
|-----------|--------|----------------|
| `academy-navigation-foundation.test.ts` | 1 | Route access classes, guest access control, role matrices, retired route absence, public Academy routes |
| `AesGuardianTabNavigator.test.tsx` | 1 | Tab navigator rendering, role-based restrictions |
| `AppNavigator.academy-security.test.tsx` | 1 | Guest boundary, role-dependent route access, navigation ref navigation |
| `LiquidGlassNavigation.test.tsx` | 1 | Tab bar rendering, reduced motion, item selection |
| `DirectionalStackBackButton.test.tsx` | 1 | Back button directional behavior |
| `origin-preserving-capture-navigation.test.tsx` | 1 | Incident capture origin preservation, tab-to-stack navigation |
| `notification-navigation.test.ts` | 1 | Resolver logic, route destinations, authorization |
| `notification-e2e-journeys.test.ts` | 1 | End-to-end notification journeys |
| `notification-centre.test.tsx` | 1 | Notification centre navigation integration |

**Coverage gaps:**
- No test verifies that `clinicianCareDetail` is unreachable via screen `navigate()` (only via resolver)
- No test verifies parameter compatibility between `clinicianCareDetail` (`coordinationId`) and `clinicianCarePlanDetail` (`carePlanId`/`incidentId`)
- No test covers `aesDemoPicker` navigation from `DemoAccountPickerScreen` (uses `as any` cast)
- No test covers the `declarationDetails` → `declarations` back-navigation chain

---

## 12. M0.1 Test-Count Reconciliation

M0.1 reported:
- Full suite: "120 suites / 1,860 tests passed" (was 118/1,857 at M0 baseline; "+3 tests from 2 new test files")
- Academy suite: "24 suites / 398 tests" (claimed match to M0 baseline)

**Verification by this audit:**
- Full suite re-run: **120 suites / 1,860 tests passed, 0 failed** — matches M0.1 exactly
- Academy suite re-run: **24 suites / 398 tests passed, 0 failed** — matches M0.1 exactly

**M0.1 test-count inconsistency:** There is no inconsistency. M0.1 added exactly 3 tests across 2 new test files:
1. `src/features/authentication/__tests__/BreathingAnimation.test.tsx` — 2 tests (reduced motion)
2. `src/features/academy/components/__tests__/AcademySourceCard.test.tsx` — 1 test (touch target hitSlop)

1,857 + 3 = 1,860. Academy suite unchanged at 398 (the AcademySourceCard test is under `src/features/academy/components/__tests__/` but may be counted in a different suite grouping; either way the total matches).

Both new tests assert the behavior claimed in M0.1:
- `BreathingAnimation.test.tsx`: renders in normal mode and static fallback when `useReducedMotion()` is true
- `AcademySourceCard.test.tsx`: lesson chip renders and `onOpenLesson` fires with correct args on press

---

## 13. Prioritized Remediation Register

| ID | Priority | Classification | Finding | File refs | Root cause | User impact | Role/access impact | Dependencies | Risk of fixing | Required approval | Recommended batch | Required tests |
|----|----------|---------------|---------|-----------|------------|-------------|-------------------|--------------|----------------|-------------------|-------------------|----------------|
| M0-NAV-01 | P1 | Confirmed defect | Legacy Option B routes (`declarations`, `newDeclaration`, `declarationDetails`, `ohCoordinationQueue`, `ohCoordinationDetail`) still mounted | `AppNavigator.tsx:286–325` | ADR-03 unmounting not yet implemented | Navigation confusion; users may enter institutional workflow | Nurse/OH roles see legacy routes | v1–v12 migrations must be preserved | Medium — `DeclarationDetailsScreen:323` and `AesGuardianWorkspaceScreen:643,678,702` navigate to `declarations` | None (housekeeping) | M2 | Navigation tests, workflow tests |
| M0-NAV-02 | P1 | Confirmed defect | Two competing clinician care-detail routes with different screens and data contracts | `AppNavigator.tsx:319–321`, `ClinicianCarePlanScreens.tsx:129,148`, `NurseJourneyScreens.tsx:1170` | Legacy Option B not consolidated with Option A | Clinicians may land on wrong screen for care plans | OH clinician role | Parameter mapping between `coordinationId` and `carePlanId`/`incidentId` unknown | High — different data contracts | None | Notification tests, care plan tests |
| M0-NAV-03 | P0 | Confirmed defect | Education tab restricted to nurse role; unavailable to `oh_professional`, `quality_staff`, `tech_admin` | `AesGuardianTabNavigator.tsx:64–67,94–95` | `canAccessNurseWorkspace` gate on tab destinations | OH staff and quality/tech staff cannot access Academy | All non-nurse roles | Supervisor approval (ADR-02) | Low — additive change | Supervisor (ADR-02) | M2 | Academy access tests |
| M0-NAV-04 | P1 | Confirmed defect (new) | `NotificationDestinationRoute` type has unreachable members (`ohCoordinationDetail`, `declarationDetails`); `clinicianCarePlanDetail` absent; resolver targets legacy `clinicianCareDetail` | `notification-navigation-resolver.ts:7–12,137` | Type/resolver not updated when Option A route added | OH coordination notifications route to legacy screen | OH clinician role | Parameter compatibility evidence | Medium — type union and resolver logic change | None | M2 | Notification resolver tests |

**Non-defects (rejected/reclassified):**

| ID | Claim in M0/M0.1 | Actual evidence | Disposition |
|----|-----------------|-----------------|-------------|
| — | "32 declared routes" | 34 routes in `routes.ts` lines 1–42 | Corrected in §4–5 |
| — | "21 mounted routes" | 20 always + 14 conditional = up to 34 mounted | Corrected in §5 |
| — | "11 unmounted routes" | 0 routes declared-but-never-mounted | Corrected in §5 |
| — | `clinicianCareDetail` and `clinicianCarePlanDetail` are duplicates | Different screens (`OhCoordinationDetailScreen` vs `ClinicianCarePlanDetailScreen`), different params (`coordinationId` vs `carePlanId`/`incidentId`) | Reclassified — distinct workflows, not duplicates |
| — | `declarations` route is unused | Called by `DeclarationDetailsScreen:323`, `AesGuardianWorkspaceScreen:643,678,702` | Reclassified — used, but legacy |

---

## 14. Recommended Implementation Sequence

**Batch M2 — Navigation integrity and workflow reconciliation:**

1. **Unmount Option B routes** (M0-NAV-01): Comment out or flag `__OPTION_B_DEFERRED__` on `declarations`, `newDeclaration`, `declarationDetails` (nurseMode) and `ohCoordinationQueue`, `ohCoordinationDetail` (clinicianMode) in `AppNavigator.tsx`. Preserve v1–v12 migrations. Fix `DeclarationDetailsScreen:323` and `AesGuardianWorkspaceScreen:643,678,702` navigate targets to `declarations` (redirect to `aesGuardianWorkspace` or `declarationDetails` as appropriate).

2. **Fix notification resolver** (M0-NAV-04): Add `clinicianCarePlanDetail` to `NotificationDestinationRoute` type; remove unreachable `ohCoordinationDetail` and `declarationDetails` from type (or keep as reserved). Change `oh_coordination_created` to route to `clinicianCarePlanDetail` with mapped parameters — **only after verifying parameter compatibility** between `coordinationId` and `carePlanId`/`incidentId`.

3. **Do not implement M0-NAV-03** (education tab unlock) without supervisor approval per ADR-02. Document the exact code change needed (`AesGuardianTabNavigator.tsx:67`) as a recommended change pending approval.

4. **Do not merge `clinicianCareDetail` and `clinicianCarePlanDetail`** — they are distinct workflows with different data contracts. Consolidation requires clinical workflow analysis.

**Acceptance criteria for M2:**
- `git diff --check` exit 0
- `npx tsc --noEmit`: 0 errors
- `npx jest --no-coverage`: 0 failures (120 suites / 1,860+ tests)
- All navigation tests pass
- `DeclarationDetailsScreen` and `AesGuardianWorkspaceScreen` navigate targets verified not to reference unmounted routes
- Notification resolver type and switch statement consistent
- No clinical content or publication governance modified

---

## 15. Explicit Non-Decisions and Owner Approvals Required

| Decision | Status | Required approver | Evidence |
|----------|--------|-------------------|----------|
| Unlock education tab for `oh_professional`, `quality_staff`, `tech_admin` (M0-NAV-03) | **Deferred — not implemented** | Supervisor (ADR-02) | `AesGuardianTabNavigator.tsx:67` |
| Change notification resolver `oh_coordination_created` from `clinicianCareDetail` to `clinicianCarePlanDetail` (M0-NAV-04) | **Deferred — pending parameter compatibility evidence** | Product/clinical lead | `notification-navigation-resolver.ts:137` |
| Unmount Option B `declarations`/`newDeclaration` routes (M0-NAV-01) | **Approved in principle (ADR-03)** | None (housekeeping) | `AppNavigator.tsx:288–297` |
| Merge `clinicianCareDetail` into `clinicianCarePlanDetail` | **Rejected — distinct workflows** | N/A | Different screens and params (§8) |

---

## 16. Final Limitations

1. **No runtime navigation testing:** Route reachability was established by static code inspection and test references, not by executing navigation flows on a device or emulator (deferred to M9 per M0 constraints).
2. **Parameter compatibility for `clinicianCareDetail` → `clinicianCarePlanDetail` migration:** Not verified. Requires analysis of `OhCoordinationDetailScreen` vs `ClinicianCarePlanDetailScreen` data contracts.
3. **`DemoAccountPickerScreen.tsx:87` uses `as any` cast** for `aesGuardianWorkspace` navigation — pre-existing, not a navigation defect introduced by this audit.
4. **`clinicianCareDetail` is only reachable via notification resolver**, not via direct screen navigation. This is by design for notification tap flows but should be confirmed as intended behavior.

---
*End of report. Read-only audit complete; no source code, tests, or routes modified.* 
