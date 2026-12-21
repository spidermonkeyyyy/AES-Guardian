# SANAD M0.2.2 — Navigation Authorization and Notification Contract Final Verification

**Mission type:** Focused read-only source verification  
**Parent:** SANAD M0.2 / M0.2.1 Navigation Reconciliation  
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`  
**Branch:** `migration/aes-guardian`  
**HEAD:** `77c4a7b49c82f55df2c6e849dd655298ca5171a9`  
**Audit date:** Sun Dec 20 2026  
**Report file:** `docs/SANAD_M0_2_2_NAVIGATION_AUTHORIZATION_AND_NOTIFICATION_CONTRACT_FINAL_VERIFICATION.md`  
**Final verdict:** A — Audit complete; remediation-readiness matrix produced; no navigation/authorization behavior changed.

---

## 1. Executive Verdict

M0.2.2 is a narrowly scoped, read-only verification of four remaining uncertainties from M0.2/M0.2.1. All four workstreams were resolved against the actual repository, and several previously assumed facts were corrected:

1. **Route authorization (Workstream A):** `aesGuardianProfile` is declared `CLINICAL_SHARED` in `academy-access.ts` (line 56) but is **mounted only under `nurseMode`** in `AppNavigator.tsx` (line 310, inside the `{nurseMode ? ...}` block at L286–312). For `oh_professional`, `AesGuardianTabNavigator.tsx` returns `ClinicianModeHomeScreen` (line 94) and never reaches the tab navigator containing `aesGuardianProfile`. `notificationCentre` is declared `CLINICAL_SHARED` but mounted only under `nurseMode || clinicianMode` (L313–315), so `admin_reviewer` and `quality_staff` have theoretical access per `canRoleEnterRoute` but no runtime reachability. `declarationDetails` screen permits `admin_reviewer` at screen level (`PERMITTED_ROLES`, line 62) but the route is mounted only under `nurseMode` (L298–302), and `admin_reviewer` maps to `getProductRole = null` → `nurseMode = false`, so the route is **not mounted** for `admin_reviewer` at all. Effective reachability for `declarationDetails` = nurse only.

2. **Notification lifecycle (Workstream B):** `createOhCoordination` (`AesGuardianDatabase.ts:3525`) persists an `oh_coordination_created` notification with `entity_type = 'oh_coordination'` and `entity_id = coordId` (lines 3576–3588). `resolveNotificationNavigation` verifies entity_type, fetches via `db.getOhCoordinationById(entityId, userId)` (line 135), and returns `success('clinicianCareDetail', { coordinationId: coordination.id })` (line 137). **CRITICAL DISCREPANCY:** the resolver returns `clinicianCareDetail`, but `notification-navigation.test.ts:848` asserts `oh_professional routes to ohCoordinationDetail for oh_coordination_created` — the test expectation does **not** match the implementation. `createOhCoordination` is called **only in tests and demo seeding**, not from any runtime screen, so the user-action → event-creation link is unverified in the current build.

3. **Notification union usage (Workstream C):** The `NotificationDestinationRoute` union is declared only in `notification-navigation-resolver.ts` (lines 7–12) and re-exported from `index.ts` (line 108–109). It is **not** shared by multiple resolvers/consumers. Members classified:
   - `clinicianCareDetail`: RETURNED by switch (oh_coordination_created, line 137) — ACTIVE and reachable.
   - `personalCare`: RETURNED (oh_coordination_acknowledged/completed, oh_milestone_recorded) — ACTIVE and reachable.
   - `nurseIncidentDetail`: NOT returned by `resolveNotificationNavigation`, but returned by `resolveFollowUpReminderNavigation` (line 190) — used by another resolver.
   - `ohCoordinationDetail`: NOT returned by any switch — declared but genuinely unused by this resolver.
   - `declarationDetails`: NOT returned by any switch — declared but genuinely unused by this resolver.
   
   Test expectations at `notification-navigation.test.ts:587` (`route: 'declarationDetails'`) and :592 (`route: 'ohCoordinationDetail'`) and :848 (`ohCoordinationDetail`) are **not satisfied** by the current switch statement, which never returns these routes.

4. **Option B requirements (Workstream D):** The authoritative documents (REQ-P1-01, ADR-03) describe Option B as "hospital occupational health administrative routing, out of scope" but **do not enumerate specific routes**. Routes with strong contextual evidence of being legacy OH-coordination: `ohCoordinationQueue`, `ohCoordinationDetail`, `recordFollowUpEvent` (grouped under "// Phase 2C.4: Occupational-health coordination" in routes.ts lines 22–25), and `clinicianCareDetail` (wrapper named `LegacyClinicianCareDetailRoute`). However, per mission instructions, the precise route-level Option B mapping is **unresolved / requires owner clarification** — the documents do not define it precisely.

**No navigation or authorization behavior was changed.** This is a read-only audit.

---

## 2. Repository Baseline and Dirty-State Preservation

Confirmed before analysis:

| Property | Value |
|---|---|
| Repository path | `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2` |
| Branch | `migration/aes-guardian` |
| HEAD commit | `77c4a7b49c82f55df2c6e849dd655298ca5171a9` |
| Pre-existing modified tracked files | 14 (12 academy + `AcademySourceCard.tsx` + `BreathingAnimation.tsx` from M0.1) |
| Pre-existing untracked artifacts | `.env`, A28–A50 reports, M0–M0.2.1 reports, `docs/superpowers/`, `replace_m401.ps1`, 2 new M0.1 test directories |
| Git operations performed | None |
| Source/test modifications performed | None (read-only audit) |

All pre-existing dirty work is preserved. The only new file is this report, placed directly under `docs/` as required.

---

## 3. Research-First Document Reconciliation

| # | Document | Status | Reconciliation note |
|---|----------|--------|---------------------|
| 1 | `SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md` | Present | REQ-P1-01 (Unmount Option B UI Routes, ADR-03): "Legacy Option B routes remain mounted in AppNavigator.tsx... hospital occupational health administrative routing... out of scope... must be unmounted... without removing or modifying v1–v12 migration logic." REQ-P1-02 (Fix Notification Navigation Resolver, ADR-04): "currently routes follow-up notification taps to an incorrect screen. The correct target is clinicianCarePlanDetail." ADR-02: Academy open and unlocked (recommended). ADR-03: Unmount Option B UI routes (keep v1–v12 migrations, recommended). |
| 2 | `SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md` | Present | Codebase evidence verified; route-count and access-class figures corrected across M0.2/M0.2.1/M0.2.2. |
| 3 | `SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md` | Present | No clinical content, approval states, or publication statuses touched. |
| 4 | `SANAD_REPOSITORY_REALITY_AND_ARCHITECTURE_AUDIT.md` | Present | Baseline was commit `490a302`; current HEAD `77c4a7b` is newer. Baseline audit used older state. |
| 5 | `SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md` | Present | Stage 2 repository hygiene includes Option B route unmounting and notification resolver fix. Academy open-access (ADR-02) confirmed. |
| 6 | `SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md` | Present | Architecture D confirmed; no navigation architecture changes needed. |
| 7 | `SANAD_Programme_IV_Master_Research_Report.md` | Present | Research-only; no repo changes. Session-only Academy progress preserved. |
| 8 | `SANAD_Academy_Complete_Learning_Engine_Compendium.md` | Present | No gamification; no design-system replacement. Academy component reuse confirmed unwired but not a navigation defect. |
| 9 | `SANAD_M0_FULL_APPLICATION_AUDIT_AND_REMAINING_WORK_ROADMAP.md` | Present | M0-NAV-01/02/03 documented. |
| 10 | `SANAD_M0_1_GLOBAL_UI_UX_AND_INTERACTION_REFINEMENT_REPORT.md` | Present | M0.1 implemented UI fixes; deferred route cleanup. |
| 11 | `SANAD_M0_2_NAVIGATION_INTEGRITY_AND_WORKFLOW_RECONCILIATION_AUDIT.md` | Present | Parent report; route-count corrected in M0.2.1. |
| 12 | `SANAD_M0_2_1_NAVIGATION_CLASSIFICATION_AND_WORKFLOW_RECONCILIATION_REPORT.md` | Present | Immediate parent; corrected `declarationDetails` as personal workflow, not Option B. |

**Confirmed absent (not reconstructed):**
- `SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md` — absent.
- `SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.md` — absent.
- Research Programme I — absent; not reconstructed.

---

## 4. Workstream A — Route Authorization Discrepancy Findings

### 4.1 Authorization model layers

For every route, four layers were distinguished:

| Layer | Mechanism | File |
|---|---|---|
| Declared access class | `ROUTE_ACCESS_INVENTORY` value | `academy-access.ts:32–67` |
| Theoretical role access | `canRoleEnterRoute()` return value | `academy-access.ts:88–104` |
| Root registration | Conditional mount in `AppNavigator.tsx` | `AppNavigator.tsx:286–337` |
| Screen-level authorization | `PERMITTED_ROLES` / role checks inside screen | Screen components |
| Effective runtime reachability | Intersection of all layers above | Derived |

### 4.2 Route-access discrepancy table

| Route | Declared access class | Root registration condition | Screen-level authorization | Effective roles | Verified inconsistency | Recommended correction category | Owner approval required? |
|---|---|---|---|---|---|---|---|
| `aesGuardianProfile` | `CLINICAL_SHARED` (L56) | `nurseMode` only (L310) | Unverified — not inspected | Nurse only | Declared shared but effectively nurse-only; `oh_professional` gets `ClinicianModeHomeScreen` instead (`AesGuardianTabNavigator.tsx:94`) | Reclassify to `CLINICAL_NURSE` or broaden mount | Yes (access change) |
| `notificationCentre` | `CLINICAL_SHARED` (L57) | `nurseMode \| \| clinicianMode` (L313–315) | Unverified — not inspected | Nurse, OH clinician | Declared shared but `admin_reviewer`/`quality_staff` theoretically permitted yet not mounted | Reclassify or broaden mount | Yes (access change) |
| `declarationDetails` | `CLINICAL_NURSE` (L51) | `nurseMode` only (L298–302) | `PERMITTED_ROLES = ['exposed_professional', 'admin_reviewer']` (`DeclarationDetailsScreen.tsx:62`); screen allows `admin_reviewer` but route never mounted for them | Nurse only | Screen permits `admin_reviewer` but root registration blocks (admin_reviewer → `getProductRole=null` → not nurseMode → route not mounted) | Align screen permission with mount, or mount under reviewer mode | Yes (access change) |
| `clinicianCareDetail` | `CLINICAL_PHYSICIAN` (L65) | `clinicianMode` only (L319–320) | Wrapper checks `canAccessClinicianCare` (L351–356) | OH clinician only | None — consistent | None | No |
| `clinicianCarePlanDetail` | `CLINICAL_PHYSICIAN` (L66) | `clinicianMode` only (L320–321) | Wrapper checks `canAccessClinicianCare` (L372–377) | OH clinician only | None — consistent | None | No |
| `ohCoordinationQueue` | `CLINICAL_PHYSICIAN` (L53) | `clinicianMode` only (L318–319) | Wrapper checks `canAccessClinicianCare` (L379–384) | OH clinician only | None — consistent | None | No |
| `ohCoordinationDetail` | `CLINICAL_PHYSICIAN` (L54) | `clinicianMode` only (L321–322) | Wrapper checks `canAccessClinicianCare` (L351–356) | OH clinician only | None — consistent | None | No |
| `recordFollowUpEvent` | `CLINICAL_PHYSICIAN` (L55) | `clinicianMode` only (L323–324) | Wrapper checks `canAccessClinicianCare` (L386–391) | OH clinician only | None — consistent | None | No |

### 4.3 Key resolved findings

**`aesGuardianProfile`:** Declared `CLINICAL_SHARED` (theoretical access: nurse, OH clinician, admin reviewer, quality staff) but mounted only under `nurseMode`. `AesGuardianTabNavigator.tsx:94` returns `ClinicianModeHomeScreen` for `oh_professional` and never renders the tab navigator containing `aesGuardianProfile`. `quality_staff`/`tech_admin`/`admin_reviewer` get `RestrictedModeScreen` (L95). **Effective reachability: nurse only.** The `CLINICAL_SHARED` classification overstates actual access.

**`notificationCentre`:** Declared `CLINICAL_SHARED` but mounted under `nurseMode \| \| clinicianMode` (L313–315). `admin_reviewer` and `quality_staff` pass `canRoleEnterRoute` but the route is not mounted for their mode (neither nurse nor clinician). **Effective reachability: nurse and OH clinician only.**

**`declarationDetails`:** The screen itself permits `admin_reviewer` (`PERMITTED_ROLES` line 62; `isPermitted` check line 154), but `admin_reviewer` maps to `getProductRole = null` (`boundaries.ts:53–61`), so `nurseMode = false` and the route is **never mounted** for `admin_reviewer` (`AppNavigator.tsx:286–312` is the `nurseMode` block). Screen-level permission is defensive/future-looking; effective reachability is nurse-only. The notification resolver's switch statement never returns `declarationDetails` either (Workstream C), so there is no notification path for `admin_reviewer` either.

---

## 5. Workstream B — Complete Notification Event Lifecycle

### 5.1 Event semantics (B1)

`oh_coordination_created` is emitted when an OH coordination record is **created** (not updated, acknowledged, or completed):

| Step | Component | File:Lines | Behavior |
|---|---|---|---|
| Role check for creation | `createOhCoordination` | `AesGuardianDatabase.ts:3538` | `requireWorkflowRole(tx, input.created_by_user_id, 'admin_reviewer', 'createOhCoordination')` — only `admin_reviewer` can create |
| Record insert | `createOhCoordination` | `AesGuardianDatabase.ts:3525–3591` | Creates OH coordination record, returns `coordId` |
| Notification persistence | `insertNotification` | `AesGuardianDatabase.ts:3576–3588` | `event_type='oh_coordination_created'`, `entity_type='oh_coordination'`, `entity_id=coordId`, `recipient_user_id=ohProfessionalId` |
| Notification retrieval | `resolveNotificationNavigation` | `notification-navigation-resolver.ts:112` | `db.getNotificationById(notification.id, authContext.userId)` |
| Auth/role check | `resolveNotificationNavigation` | `notification-navigation-resolver.ts:117–123` | `AUTHORIZED_ROLE_FOR_EVENT['oh_coordination_created'] = 'occupational_health_clinician'` |
| Entity lookup | `resolveNotificationNavigation` | `notification-navigation-resolver.ts:135` | `db.getOhCoordinationById(entityId, authContext.userId)` |
| Route resolution | `resolveNotificationNavigation` | `notification-navigation-resolver.ts:137` | Returns `success('clinicianCareDetail', { coordinationId: coordination.id })` |
| Navigation execution | `NotificationCentreScreen` | `NotificationCentreScreen.tsx:374` | `navigation.navigate(result.route, result.params)` |
| Screen data retrieval | `OhCoordinationDetailScreen` | `OhCoordinationDetailScreen.tsx:56,63` | Uses `route.params.coordinationId` |

**Event emission trigger:** Confirmed as **creation of an OH coordination record** by an `admin_reviewer`. Not emitted on update/acknowledge/complete (those are separate event types: `oh_coordination_acknowledged`, `oh_coordination_completed`, `oh_milestone_recorded`).

**Identifier semantics:** `entity_id` = the OH coordination record's primary key (`coordId`), confirmed at `AesGuardianDatabase.ts:3582–3585` and test `notification-navigation.test.ts:263`. User scoping is consistently enforced: `getOhCoordinationById(entityId, authContext.userId)` at resolver line 135, and `insertNotification` recipient is `ohProfessionalId`.

### 5.2 Unverified links (explicitly flagged)

| Link | Status | Reason |
|---|---|---|
| User action → `createOhCoordination` call | **Unverified** | `createOhCoordination` is called **only in tests and demo seeding** (grep: all matches are `__tests__/` files or `AesGuardianDatabase.ts` definition). No runtime screen calls it. The event exists in the DB only via seeding/migration. |
| `oh_coordination_created` → `clinicianCareDetail` vs test expectation | **Contradiction found** | Resolver returns `clinicianCareDetail` (line 137); test `notification-navigation.test.ts:848` expects `ohCoordinationDetail`. |

### 5.3 Parameter contract incompatibility (B3)

| Route | Screen | Params type | Data-fetching |
|---|---|---|---|
| `clinicianCareDetail` | `OhCoordinationDetailScreen` (via `LegacyClinicianCareDetailRoute`) | `{ coordinationId: number }` (`routes.ts:40`) | `useRoute<RouteProp<ParamList, 'ohCoordinationDetail'>>()` → `coordinationId` (`OhCoordinationDetailScreen.tsx:56,63`) |
| `clinicianCarePlanDetail` | `ClinicianCarePlanDetailScreen` (via `ClinicianCarePlanDetailRoute`) | `{ carePlanId?: number; incidentId?: number }` (`routes.ts:41`) | `useRoute<RouteProp<...>>()` → `carePlanId`/`incidentId` |

**These contracts are incompatible.** `clinicianCareDetail` passes `coordinationId`; `clinicianCarePlanDetail` expects `carePlanId` or `incidentId`. There is **no code mapping** `coordinationId` → `carePlanId`/`incidentId`. Redirecting `oh_coordination_created` from `clinicianCareDetail` to `clinicianCarePlanDetail` (as REQ-P1-02 suggests) would break unless a derivation step is added. Per mission instructions: **do not infer convertibility.**

---

## 6. Workstream C — Notification Destination Union Usage Analysis

### 6.1 Union declaration and consumers

`NotificationDestinationRoute` is declared **only** in `notification-navigation-resolver.ts:7–12`:

```ts
export type NotificationDestinationRoute =
  | 'clinicianCareDetail'
  | 'nurseIncidentDetail'
  | 'personalCare'
  | 'ohCoordinationDetail'
  | 'declarationDetails';
```

It is consumed in the same file by the `success<R extends NotificationDestinationRoute>` generic (line 69–74) and re-exported from `src/features/aes-guardian/index.ts:108–109`. It is **not** imported or used by any other resolver or consumer in the repository.

### 6.2 Member classification

| Member | Returned by `resolveNotificationNavigation` switch? | Returned by `resolveFollowUpReminderNavigation`? | Used elsewhere? | Classification |
|---|---|---|---|---|
| `clinicianCareDetail` | Yes (line 137, `oh_coordination_created`) | No | No | **Active and reachable** |
| `personalCare` | Yes (lines 146, 154 for ack/completed/milestone) | No | No | **Active and reachable** |
| `nurseIncidentDetail` | No | Yes (line 190) | No | **Used by another resolver** |
| `ohCoordinationDetail` | No | No | No | **Declared but genuinely unused** |
| `declarationDetails` | No | No | No | **Declared but genuinely unused** |

### 6.3 Test expectations vs implementation

`notification-navigation.test.ts` contains expectations that the current switch does **not** satisfy:
- Line 587: `route: 'declarationDetails'` — switch never returns `declarationDetails`
- Line 592: `route: 'ohCoordinationDetail'` — switch never returns `ohCoordinationDetail`
- Line 848: `test('oh_professional routes to ohCoordinationDetail for oh_coordination_created')` — resolver actually returns `clinicianCareDetail` (line 137)

These are **test-implementation mismatches**, not implementation bugs per se, but they indicate the union type and tests may reflect an intended design that was not fully implemented.

### 6.3 Type-cleanup recommendation

`ohCoordinationDetail` and `declarationDetails` are candidates for removal from the union (P2 type hygiene) — but only if confirmed they are never intended as notification targets. Since `clinicianCareDetail` is the active destination for `oh_coordination_created` and `declarationDetails` is a personal-record route (not an OH-coordination destination), removing them from the union is low-risk **if** no other consumer imports the type. Verified: the type is imported only in `notification-navigation-resolver.ts` and re-exported from `index.ts`. No screen or other resolver imports it.

---

## 7. Workstream D — Option B Requirement-to-Route Reconciliation

### 7.1 Authoritative wording

| Source | Exact wording | Provenance |
|---|---|---|
| REQ-P1-01 | "Legacy Option B routes remain mounted in AppNavigator.tsx. These routes correspond to a workflow variant (hospital occupational health administrative routing) that is out of scope for the current product. They must be unmounted (comment out or flag `__OPTION_B_DEFERRED__`) without removing or modifying v1–v12 migration logic, which must be preserved for schema continuity." | `SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md`, Source: ADR-03 |
| REQ-P1-02 | "`notification-navigation-resolver.ts` currently routes follow-up notification taps to an incorrect screen. The correct target is `clinicianCarePlanDetail`." | Same register, Source: ADR-04 |
| ADR-02 | "Education tab visible to all roles" — "Current role restriction contradicts open Academy requirement" | Same register |
| ADR-03 | "Unmount Option B UI routes (keep v1–v12 migrations)" — "Option B scope rejected; legacy routes create navigation confusion" | Same register |

### 7.2 Route-by-route assessment

| Route | Phase grouping (routes.ts) | Mount condition | Wrapper/component | Option B evidence | Covered by explicit retirement decision? |
|---|---|---|---|---|---|
| `declarations` | (none — Pillar A) | `nurseMode` (L288–292) | `DeclarationListScreen` | No — personal record workflow (M0.2.1 confirmed) | No |
| `newDeclaration` | (none — Pillar A) | `nurseMode` (L293–297) | `DeclarationFormScreen` | No — personal record workflow | No |
| `declarationDetails` | (none — Pillar A) | `nurseMode` (L298–302) | `DeclarationDetailsScreen` | No — personal record workflow | No |
| `submissionConfirmation` | (none — Pillar A) | `nurseMode` (L303) | `SubmissionConfirmationScreen` | No — personal record workflow | No |
| `ohCoordinationQueue` | Phase 2C.4 OH coordination (L22–24) | `clinicianMode` (L318–319) | `LegacyClinicianCareQueueRoute` → `OhCoordinationQueueScreen` | Strong contextual (OH coordination + "Legacy" wrapper) | **No** — documents don't name it |
| `ohCoordinationDetail` | Phase 2C.4 OH coordination (L22–24) | `clinicianMode` (L321–322) | `LegacyClinicianCareDetailRoute` → `OhCoordinationDetailScreen` | Strong contextual | **No** |
| `recordFollowUpEvent` | Phase 2C.4 OH coordination (L22–25) | `clinicianMode` (L323–324) | `ClinicianFollowUpRoute` → `OhFollowUpEventScreen` | Strong contextual | **No** |
| `clinicianCareDetail` | (none) | `clinicianMode` (L319–320) | `LegacyClinicianCareDetailRoute` → `OhCoordinationDetailScreen` | Strong contextual ("Legacy" wrapper) | **No** |
| `clinicianCarePlanDetail` | (none) | `clinicianMode` (L320–321) | `ClinicianCarePlanDetailRoute` → `ClinicianCarePlanDetailScreen` | No — current Option A | No |
| `clinicianCareQueue` | (none) | `clinicianMode` (L318–319) | `ClinicianCareQueueRoute` → `ClinicianCarePlanQueueScreen` | No — current Option A | No |

### 7.3 Option B determination

The authoritative documents (REQ-P1-01, ADR-03) describe Option B conceptually as **"hospital occupational health administrative routing"** but **do not enumerate specific routes**. Therefore:

- Routes with **strong contextual evidence** of being legacy OH-coordination (candidates for Option B): `ohCoordinationQueue`, `ohCoordinationDetail`, `recordFollowUpEvent`, `clinicianCareDetail` (legacy wrapper).
- Routes **not** Option B: all Pillar A personal routes (`declarations`, `newDeclaration`, `declarationDetails`, `submissionConfirmation`, `incidentCapture`, `personalCare`, `urgentFirstAid`, `consultationPreparation`, `nurseIncidentDetail`, `nurseIncidentList`) and current Option A clinician routes (`clinicianCarePlanDetail`, `clinicianCareQueue`).
- **Precise route-level mapping to "Option B" is unresolved** — the documents do not define it precisely. Per mission instructions: "If the authoritative documents do not define the mapping precisely, mark it unresolved. Do not create a new interpretation of the product requirements."

---

## 8. Evidence Limitations and Unresolved Decisions

| Limitation / Decision | Description | Severity |
|---|---|---|
| `createOhCoordination` runtime call site | Called only in tests/demo seeding, not from any runtime screen. The `oh_coordination_created` event lifecycle cannot be traced from a real user action in the current build. | High — event creation path unverified in production code |
| `clinicianCareDetail` vs test expectation | Resolver returns `clinicianCareDetail` (line 137); test `notification-navigation.test.ts:848` expects `ohCoordinationDetail`. Mismatch unresolved. | Medium — test or implementation may be stale |
| `clinicianCareDetail` → `clinicianCarePlanDetail` redirect | REQ-P1-02 says correct target is `clinicianCarePlanDetail`, but param contracts are incompatible (`coordinationId` vs `carePlanId?`/`incidentId?`); no mapping exists. | High — cannot safely redirect without derivation evidence |
| Option B route-level mapping | Documents describe Option B conceptually but don't name routes. `ohCoordination*`/`clinicianCareDetail` have strong contextual evidence but no explicit designation. | High — cannot safely unmount specific routes without owner confirmation |
| `declarationDetails` admin_reviewer reachability | Screen permits `admin_reviewer` but route never mounted for that role; no notification path either. Effective = nurse only. | Medium — screen permission may be defensive/future-looking |
| `aesGuardianProfile` / `notificationCentre` over-broad classification | Declared `CLINICAL_SHARED` but effectively nurse/nurse+clinician only. | Low — classification vs mount mismatch |

---

## 9. Final Remediation-Readiness Matrix

| Finding | Evidence status | Implementation readiness | Remaining dependency | Recommended action |
|---|---|---|---|---|
| M0-NAV-01: Unmount Option B routes (`declarations`, `newDeclaration`, `declarationDetails`, `ohCoordinationQueue`, `ohCoordinationDetail`, `recordFollowUpEvent`) | **Partially incorrect** — `declarations`/`newDeclaration`/`declarationDetails` are personal record workflows (M0.2.1), not Option B. `ohCoordinationQueue`/`ohCoordinationDetail`/`recordFollowUpEvent` have strong contextual evidence but no explicit Option B designation in documents. | **Not ready** | Owner confirmation on which routes are Option B; caller migration for `ohCoordination*` routes (called by `AesGuardianWorkspaceScreen.tsx:645,696`, `OhCoordinationQueueScreen.tsx:154`, `OhCoordinationDetailScreen.tsx:503`) | **Do not unmount** personal routes. For OH-coordination routes, obtain owner confirmation, then migrate callers before unmount. Preserve v1–v12 migrations. |
| M0-NAV-02: Competing clinician care-detail routes | **Verified** — `clinicianCareDetail` → `OhCoordinationDetailScreen` (`coordinationId`) vs `clinicianCarePlanDetail` → `ClinicianCarePlanDetailScreen` (`carePlanId?`/`incidentId?`). Different screens, incompatible params. | **Not ready** | Parameter-mapping evidence; clinical workflow clarification | **Do not merge or redirect.** Keep both. |
| M0-NAV-03: Education tab role restriction | **Verified** — `AesGuardianTabNavigator.tsx:64–67` mounts 5-tab navigator only under `canAccessNurseWorkspace`; `oh_professional` → `ClinicianModeHomeScreen`; others → `RestrictedModeScreen`. | **Not ready** | Supervisor approval (ADR-02) | **Defer.** Document change at `AesGuardianTabNavigator.tsx:67` pending approval. Do not implement. |
| M0-NAV-04: Notification union dead members (`ohCoordinationDetail`, `declarationDetails`); `clinicianCarePlanDetail` absent; resolver targets legacy `clinicianCareDetail` | **Verified** — union lines 7–12 vs switch lines 130–158; `clinicianCarePlanDetail` absent from union. | **Partially ready** (type hygiene) / **Not ready** (redirect) | Owner clarification on `oh_coordination_created` destination; parameter compatibility | **Type hygiene:** safe to remove `ohCoordinationDetail`/`declarationDetails` from union if confirmed never intended (verified single consumer). **Redirect:** defer `clinicianCareDetail`→`clinicianCarePlanDetail` pending mapping evidence. |

---

## 10. Final Conclusion

### Safe technical cleanup (independently verified, low-risk)
- **Remove `ohCoordinationDetail` and `declarationDetails` from the `NotificationDestinationRoute` union** in `notification-navigation-resolver.ts:7–12`. Verified: the union has a single consumer (`success<R extends NotificationDestinationRoute>` in the same file + index.ts re-export), and neither member is returned by any switch in `resolveNotificationNavigation` or `resolveFollowUpReminderNavigation`. No screen or other resolver imports the type. This is a metadata/type cleanup with no behavior change.

### Implementation-ready navigation changes (complete evidence + existing approval)
- **None.** Every navigation/authorization change identified requires either owner confirmation (Option B route mapping), parameter-mapping evidence (`coordinationId`→care plan), or supervisor approval (education tab access). No change meets the "complete evidence + existing approval" threshold.

### Owner/supervisor decisions required (unresolved)
1. **Option B route mapping** — Which specific routes (`ohCoordinationQueue`, `ohCoordinationDetail`, `recordFollowUpEvent`, `clinicianCareDetail`?) are "Option B" per REQ-P1-01/ADR-03? Documents describe it conceptually but don't name routes.
2. **`oh_coordination_created` destination** — Keep `clinicianCareDetail` (current implementation) or redirect to `clinicianCarePlanDetail` (REQ-P1-02)? If redirect, a `coordinationId`→`carePlanId`/`incidentId` mapping must be defined.
3. **Education tab access** — Unmount role restriction for `oh_professional`/`quality_staff`/`tech_admin` per ADR-02? Requires supervisor approval.
4. **`aesGuardianProfile` / `notificationCentre` access class** — Align `CLINICAL_SHARED` declaration with actual mount conditions, or broaden mounts.

### Deferred changes (must not proceed yet)
- Unmounting `ohCoordinationQueue`/`ohCoordinationDetail`/`recordFollowUpEvent`/`clinicianCareDetail` — pending owner confirmation of Option B mapping + caller migration.
- Redirecting `oh_coordination_created` from `clinicianCareDetail` to `clinicianCarePlanDetail` — pending parameter-mapping evidence.
- Changing `aesGuardianProfile`/`notificationCentre` access classes — pending access-change approval.
- Unmounting `declarations`/`newDeclaration`/`declarationDetails` — **must not proceed**; confirmed personal-record workflows.

---

## 11. Explicit Confirmation

- **No source files modified:** `git status` confirms only pre-existing modifications (14 tracked files) plus this new report.
- **No test files modified.**
- **No Git mutations:** no add, commit, push, fetch, reset, clean, stash, restore, rebase, or branch switch.
- **No database schema or migration changes.**
- **No Android/native builds, APK generation, emulator, or device testing.**
- **`.env` not read, printed, exposed, or modified.**
- **No files or routes removed.**
- **All pre-existing dirty work preserved.**
- **Single final report saved directly under `docs/`:** `docs/SANAD_M0_2_2_NAVIGATION_AUTHORIZATION_AND_NOTIFICATION_CONTRACT_FINAL_VERIFICATION.md`

---
*End of report. Read-only verification complete; M0.2.2 is the final evidence-verification batch before bounded remediation.* 
