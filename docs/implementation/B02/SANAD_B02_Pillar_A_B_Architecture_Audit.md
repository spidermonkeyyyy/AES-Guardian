# SANAD B02 — Pillar A and B Architecture Audit (Deliverable C)

**Programme:** SANAD Complete Implementation Programme  
**Batch:** B02 — Master Repository Discrepancy Audit & Architecture Mapping  
**Date:** 2026-12-14

---

## 1. Pillar A — AES Exposure Record (`aes_declarations`)

### 1.1 Persisted Field-Level Data Dictionary (`types.ts:170-218`, `AesGuardianDatabase.ts:266-295`, `DeclarationFormScreen.tsx`)

| Field | SQLite Type | Req/Opt | Default | Validation | Can Contain PII / Source ID? | Editable? | Spec Status (`P6-OQ-010`) |
|---|---|---|---|---|---|---|---|
| `id` | `INTEGER PK` | Auto | Auto | PK | No | No | Approved technical ID |
| `reference_number` | `TEXT NOT NULL UNIQUE` | Auto | `AES-YYYY-XXXXXX` | Unique | No | No | Approved |
| `declared_by_user_id` | `INTEGER NOT NULL FK` | Auto | Synthetic user ID | `demo_users(id)` | Synthetic only | No | Synthetic PFE only |
| `incident_date` | `TEXT NOT NULL` | **Required** | Today ISO `YYYY-MM-DD` | `isValidIsoDate` (`DeclarationFormScreen.tsx:406-415`) | No | Draft only | Pending `REQ-P1-07` |
| `incident_type` | `TEXT NOT NULL` | **Required** | `'percutaneous_exposure'` | `AES_INCIDENT_TYPES` (`'percutaneous_exposure' \| 'mucocutaneous_exposure' \| 'sexual_assault' \| 'other'`) | No | Draft only | **`sexual_assault` unverified** |
| `circumstances` | `TEXT` | Optional | `null` | Trimmed | **Yes (free-text risk)** | Draft only | Pending `P6-OQ-010` |
| `exposure_description` | `TEXT` | Optional | `null` | Trimmed | **Yes (free-text risk)** | Draft only | Pending `P6-OQ-010` |
| `protective_measures_taken` | `TEXT` | Optional | `null` | Trimmed | **Yes (free-text risk)** | Draft only | Pending `P6-OQ-010` |
| `department_code` | `TEXT` | Optional | `null` | Trimmed | Institutional context | Draft only | Pending `P6-OQ-010` |
| `notes` | `TEXT` | Optional | `null` | Trimmed | **Yes (free-text risk)** | Draft only | Pending `P6-OQ-010` |
| `status` | `TEXT NOT NULL` | Auto | `'draft'` | `VALID_TRANSITIONS` | No | Via transitions | **Contested** (review/closure states) |
| `submitted_at`, `created_at`, `updated_at` | `TEXT` | Auto | `null` / `now` | ISO 8601 | No | System | Approved technical metadata |

### 1.2 Lifecycle, Legacy Admin/CAPA & Unresolved Risks
- **Lifecycle (`AesGuardianDatabase.ts:663-670`):** `draft → submitted → under_review ↔ correction_requested → resubmitted → closed`.
- **Discrepancy (`EXP-002`):** `submitted`, `under_review`, `correction_requested`, `closed`, `administrative_reviews`, and `oh_coordinations` model an institutional administrative review workflow, which conflicts with the frozen Option A / `EXP-002` boundary (SANAD is a local personal record, not an official AT/CMI/CNAM declaration).
- **Route Status:** `adminReviewQueue`, `adminReviewAction`, `correctionResponse`, `surveillanceDashboard`, `preventionOverview`, `preventionRegister`, `preventionCreate`, `preventionActionDetail` are **unmounted in `AppNavigator.tsx`**, though their screens, DB tables, and `routes.ts` types remain in `src/`.
- **Deletion Gap:** `deleteAesDeclaration(id)` (`AesGuardianDatabase.ts:2363-2368`) executes `DELETE FROM aes_declarations WHERE id = ?` with no role or status check inside the method itself.
- **Unresolved Decisions Kept Open:** `P6-OQ-010` (field set), `P6-OQ-011` (A→B handoff), `P6-OQ-013` (retention/deletion), `P6-OQ-016` (PDF export), `REQ-P1-07` (validation relaxation), and `sexual_assault` removal (`DeclarationFormScreen.tsx:1419-1429` still renders it).

---

## 2. Pillar B — Care Orientation & Clinician-Defined Follow-Up

### 2.1 Consultation Preparation & Provenance (`nurse_incidents`, `care_plans`, `follow_up_milestones`)
- **Nurse Incident Capture (`NurseIncidentCaptureScreen.tsx`, Migration 11 & 13):** Supports `incident_date_precision` / `incident_time_precision` (`'exact' | 'approximate' | 'unknown' | 'legacy'`) and `circumstances_certainty` (`'known' | 'partial' | 'unknown' | 'unanswered'`), honoring the uncertainty principle (*"Ce que je ne sais pas, je ne l'invente pas"*). `source_context_status` (`'not_recorded' | 'unknown' | 'context_only'`) avoids source-patient identifiers.
- **Provenance Separation (`types.ts:305-326`, `AesGuardianDatabase.ts:536-573`):** `care_plans` tracks `consultation_provenance` and `j0_provenance` (`'nurse' | 'clinician' | null`), and `follow_up_milestones` tracks `updated_by_role` and `updated_by_user_id`. `NurseCarePlanProjection` strips `assigned_clinician_user_id` and `clinician_private_note`.
- **No PEP / Diagnosis / Risk Engine:** Verified absent across `src/features/aes-guardian/`.

### 2.2 Universal Scheduling Risk (`J0`, `J15`, `M1_5`, `M3`)
- **Verified Origin:** `clinicalProtocolConfig.ts:14-24` defines `J0: 0`, `J15: 15 (conditional: true)`, `M1_5: 45`, `M3: 90` with `validationStatus: 'pending_physician_approval'`, `validationReference: 'PV-7 / Audit Sections 8-9'`. These originate from the **Tunisian Guide National AES 2025**, not universal schedules.
- **Current Safeguard:** `AesGuardianDatabase.ts:1338-1345` enforces that `J15` remains `not_applicable` unless `j15_indicated === 1` is explicitly set by the assigned clinician (`setJ15Indication`). `care-follow-up-reminders.ts:32-49` evaluates reminders against already-entered `target_date` values (`upcomingSoonWindowDays: 7`) rather than auto-generating dates.
- **Open Tension (`P6-OQ-012`, `CARE-004`):** Eng Spec `P5.4.2` / `P6.6` specifies Pillar B follow-up views as transient by default, whereas the repo persists `care_plans`, `follow_up_milestones`, and `care_follow_up_reminders` in SQLite (Migration 12). Owner decision `P6-OQ-012` remains open.

### 2.3 Legacy `UrgentFirstAidScreen` Hazard (`ISS-012`)
- **Verified State:** `AppNavigator.tsx:321-323` **still mounts** `urgentFirstAid` → `UrgentFirstAidScreen` (`NurseJourneyScreens.tsx:785-930`).
- **Runtime Gate:** Inside `UrgentFirstAidScreen`, `clinicalContentApproved` checks `CLINICAL_PROTOCOL_CONFIG.validationStatus === 'approved' || 'published'` (currently `'pending_physician_approval'`), hiding the `['wash', 'rinse', 'antiseptic']` + 300-second countdown template.
- **Risk:** The route and 300s template remain in live code; per `ISS-012`, it must not be revived and should be unmounted/removed in B11/B12 unless separately authorized.
