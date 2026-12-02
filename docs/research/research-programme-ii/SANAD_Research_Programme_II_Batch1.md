# SANAD — RESEARCH PROGRAMME II
## BATCH 1: AES DOCUMENTATION, DECLARATION, PRISE EN CHARGE & FOLLOW-UP

**Research date:** 29 November 2026  
**Status:** Complete — awaiting project-owner review before Batch 2

---

## Programme Acknowledgement

This research programme comprises five sequential batches:

| Batch | Scope | Status |
|---|---|---|
| **1** | AES documentation, prise en charge & follow-up | ✅ **This report** |
| **2** | Open-access educational experience & nursing curriculum | ⏳ Pending approval |
| **3** | Gamification, serious games & real application workflow analysis | ⏳ Pending |
| **4** | React Native game architecture & implementation feasibility | ⏳ Pending |
| **5** | Final integrated SANAD product & implementation blueprint | ⏳ Pending |

**Approach:** Each batch is treated as an independent research deliverable grounded in primary sources (INRS, CDC, WHO, USPHS, EPINet, Tunisian legislation), verified against the existing SANAD codebase, and separated into evidence, recommendations, and questions requiring approval. No implementation is performed.

---

# Deliverable 1 — Functional Scope of AES Documentation

## 1.1 Functional Distinction

Seven distinct functions exist in the domain of occupational blood/body-fluid exposure. SANAD's scope must be carefully delimited to avoid legal, administrative, and clinical overreach.

### Taxonomy of functions

| # | Function | Definition | Who is responsible | Appropriate for SANAD? |
|---|---|---|---|---|
| 1 | **Exposure notification** | Alerting a supervisor or occupational-health service that an exposure has occurred | Exposed professional | ✅ Partial — SANAD can prompt the user to notify, but cannot replace the verbal/institutional notification chain |
| 2 | **Structured exposure documentation** | Recording the factual circumstances, mechanism, timing, and exposure characteristics for clinical assessment | Exposed professional (data entry), Clinician (review) | ✅ **Core scope** — this is SANAD's primary documentation function |
| 3 | **Medical consultation** | In-person clinical assessment by a physician to evaluate risk and determine management | Physician (Médecin du Travail or designated referent) | ⚠️ SANAD orients the user toward consultation. SANAD does not replace it |
| 4 | **Medical management** | PEP decisions, serological testing, prescriptions, clinical follow-up orders | Physician only | ❌ Excluded — SANAD must never automate PEP, diagnosis, or prescription |
| 5 | **Occupational-health follow-up** | Scheduled serology, clinical check-ins, monitoring for seroconversion | OH physician | ⚠️ SANAD can support clinician-directed reminders and milestone tracking. SANAD does not define the schedule |
| 6 | **Administrative accident-at-work declaration** | Formal legal filing under Tunisian Law 94-28 (private) or Law 95-56 (public sector) within 24–48h | Employer/administration | ❌ **Explicitly excluded** — SANAD is not an HR or CMI platform |
| 7 | **Institutional incident reporting & prevention surveillance** | Aggregate data collection for quality improvement, root-cause analysis, CAPA tracking | Quality/safety committee | ⚠️ Already partially implemented in existing codebase (surveillance dashboard, CAPA). Remains a secondary function |

### Key architectural principle

> [!IMPORTANT]
> **SANAD documents the clinical exposure event to support the exposed professional and their treating physician. It does not file the administrative accident-at-work declaration, and it does not make medical decisions.**

These functions can coexist in a single application **only if** the UI, data model, and user journey enforce strict separation between:
- Personal exposure documentation (owned by the professional)
- Clinical assessment information (owned by the treating clinician)
- Administrative coordination (owned by the institution)

The existing SANAD codebase already enforces this separation through role-based boundaries (`exposed_professional`, `admin_reviewer`, `oh_professional`, `quality_staff`, `tech_admin`) with explicit authorization checks at the domain layer. This architecture is sound and should be preserved.

**Sources:**
- INRS (France), *Conduite à tenir en cas d'AES* — distinguishes immediate first aid, medical assessment, and administrative declaration as separate steps [inrs.fr]
- Tunisian Law 94-28 (21 Feb 1994) — private-sector occupational accidents; Law 95-56 (28 Jun 1995) — public-sector [justice.gov.tn]
- CDC/USPHS, *Updated U.S. Public Health Service Guidelines for the Management of Occupational Exposures to HBV, HCV, and HIV* [cdc.gov]

---

# Deliverable 2 — Proposed Exposure-Record Data Dictionary

The following data dictionary defines every field SANAD should consider for structured exposure documentation. It is informed by EPINet (International Safety Center), CDC reporting standards, INRS guidelines, and the existing SANAD data model.

## 2.1 Fields verified as already implemented

The existing `NurseIncident` interface in [types.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/core/database/types.ts#L228-L248) already captures:

| Field | Existing implementation | Adequate? |
|---|---|---|
| Incident date | `incident_date` | ✅ |
| Incident time | `incident_time` | ✅ |
| Timezone | `timezone_id`, `timezone_offset_minutes` | ✅ Excellent — handles UTC offset |
| Exposure type | `exposure_type` (percutaneous / mucocutaneous / other) | ✅ |
| Anatomical location | `anatomical_location` | ✅ |
| Device/mechanism | `device_or_mechanism` | ✅ |
| Nursing activity | `nursing_activity` | ✅ |
| Circumstances | `circumstances` | ✅ |
| Source context | `source_context_status`, `source_context_ref` | ⚠️ See §1.3 |
| First aid steps | `first_aid_steps_json` | ✅ |
| Status | `status` (draft / recorded) | ✅ |
| Owner | `owner_user_id` | ✅ |
| Idempotency | `idempotency_key` | ✅ |

## 2.2 Complete proposed data dictionary

The table below includes both existing and proposed fields. Fields already implemented are marked (✓ EXISTING).

| # | Field | Type | Mandatory | Who provides | Who accesses | Sensitive? | Local storage appropriate? | Rationale |
|---|---|---|---|---|---|---|---|---|
| **Event metadata** |
| 1 | `incident_id` | Auto-increment PK | System | System | All authorized roles | No | Yes | Unique record identifier |
| 2 | `reference_number` | Generated string | System | System | All authorized roles | No | Yes | Human-readable reference (e.g., AES-2026-001) |
| 3 | `incident_date` ✓ | ISO date | **Yes** | Exposed professional | Professional + Clinician | Moderate | Yes | Essential for clinical timeline and PEP window |
| 4 | `incident_time` ✓ | ISO time | **Yes** | Exposed professional | Professional + Clinician | Moderate | Yes | Critical for PEP urgency assessment (4-hour window) |
| 5 | `timezone_id` ✓ | IANA timezone | **Yes** | System (auto) | System | No | Yes | Ensures unambiguous timestamps |
| 6 | `timezone_offset_minutes` ✓ | Integer | System | System | System | No | Yes | Offline resilience |
| 7 | `created_at` | ISO datetime | System | System | System | No | Yes | Audit trail |
| 8 | `updated_at` | ISO datetime | System | System | System | No | Yes | Modification tracking |
| **Exposure characteristics** |
| 9 | `exposure_type` ✓ | Enum | **Yes** | Exposed professional | Professional + Clinician | Moderate | Yes | Determines first-aid protocol and risk category |
| 10 | `exposure_mechanism` | Enum (see below) | **Yes** | Exposed professional | Professional + Clinician | Moderate | Yes | Distinguishes piqûre, coupure, projection, etc. |
| 11 | `device_or_mechanism` ✓ | Enum + free text | Recommended | Exposed professional | Professional + Clinician | Moderate | Yes | Identifies device type for risk stratification and prevention |
| 12 | `device_had_safety_feature` | Boolean + null | Optional | Exposed professional | Clinician + Quality | No | Yes | EPINet field — informs prevention (CAPA) |
| 13 | `safety_feature_activated` | Boolean + null | Optional (if above = yes) | Exposed professional | Quality | No | Yes | EPINet field — safety device failure tracking |
| 14 | `anatomical_location` ✓ | Enum + free text | Recommended | Exposed professional | Professional + Clinician | Moderate | Yes | Location affects risk (depth, vascularity) |
| 15 | `injury_depth` | Enum (superficial / moderate / deep) | Optional | Exposed professional | Clinician | Moderate | Yes | CDC/EPINet severity indicator |
| 16 | `visible_blood_on_device` | Boolean + null | Optional | Exposed professional | Clinician | Moderate | Yes | Key risk factor for transmission (CDC) |
| 17 | `gloves_worn` | Boolean + null | Optional | Exposed professional | Clinician + Quality | No | Yes | PPE compliance — prevention |
| **Context** |
| 18 | `nursing_activity` ✓ | Enum + free text | Recommended | Exposed professional | Professional + Clinician | No | Yes | Procedure context for risk assessment |
| 19 | `circumstances` ✓ | Free text | Optional | Exposed professional | Professional + Clinician | Moderate | Yes | Narrative context — must not contain patient identifiers |
| 20 | `department_code` | String | Optional | Exposed professional | Authorized roles | No | Yes | Location for epidemiological tracking |
| **Source context** |
| 21 | `source_context_status` ✓ | Enum | **Yes** | Exposed professional | Professional + Clinician | **Yes** | See §1.3 | Whether source patient is known, unknown, or abandoned sharp |
| 22 | `source_context_ref` ✓ | Encrypted reference | Optional | Clinician only | Clinician only | **Yes** | With encryption | See §1.3 — requires institutional approval |
| **First aid** |
| 23 | `first_aid_steps_json` ✓ | JSON | **Yes** | Exposed professional | Professional + Clinician | No | Yes | Records immediate response compliance |
| 24 | `first_aid_completed_at` | ISO datetime | System | System | Professional + Clinician | No | Yes | Timestamps first-aid completion |
| **Workflow** |
| 25 | `status` ✓ | Enum | System | System | All authorized | No | Yes | Lifecycle state |
| 26 | `owner_user_id` ✓ | FK | System | System | System | No | Yes | Ownership and access control |
| 27 | `is_synthetic` ✓ | Boolean | System | System | System | No | Yes | Demo data flag |
| 28 | `idempotency_key` ✓ | UUID | System | System | System | No | Yes | Duplicate prevention |

### Proposed exposure_mechanism enum values

```
'needlestick_hollow_bore'      -- Piqûre aiguille creuse
'needlestick_solid'            -- Piqûre aiguille pleine (suture)
'cut_scalpel'                  -- Coupure par scalpel/lame
'cut_other_sharp'              -- Coupure autre objet tranchant
'splash_eye'                   -- Projection oculaire
'splash_mucous_oral_nasal'     -- Projection muqueuse buccale/nasale
'splash_skin_non_intact'       -- Projection cutanée sur peau lésée
'bite_scratch'                 -- Morsure/griffure
'other'                        -- Autre (free text required)
```

> [!NOTE]
> This enum is derived from EPINet categories, INRS classification, and the existing SANAD `exposure_type` field. It provides finer granularity than the current `percutaneous_exposure` / `mucocutaneous_exposure` binary while remaining manageable on a mobile form. The existing `exposure_type` can be computed from `exposure_mechanism` as a derived field.

### Fields proposed for deferral or exclusion

| Field | Reason for deferral/exclusion |
|---|---|
| Employee HBV vaccination status | Clinical information — belongs in clinician assessment, not in nurse self-report |
| Source patient HIV/HBV/HCV status | Clinical decision data — must not be recorded by the exposed professional. See §1.3 |
| PEP regimen details | Medical management — excluded from SANAD scope |
| OSHA/RIDDOR compliance fields | Not applicable to Tunisian context |
| Shift hours / fatigue indicators | Useful for prevention research but adds form burden — defer to P1 |
| Original user of sharp device | EPINet field — useful but adds complexity — defer to P1 |

---

# Deliverable 3 — Proposed Exposure Documentation User Journey

```mermaid
flowchart TD
    A["User opens SANAD"] --> B{"Has active draft?"}
    B -- Yes --> C["Resume draft"]
    B -- No --> D["Tap 'New Incident'"]
    
    D --> E["Step 1: When?\n• Date picker\n• Time picker\n• Auto timezone"]
    E --> F["Step 2: What happened?\n• Exposure type\n• Exposure mechanism\n• Device/instrument"]
    F --> G["Step 3: Where on body?\n• Anatomical location\n• Injury depth (optional)\n• Blood visible? (optional)"]
    G --> H["Step 4: Context\n• Nursing activity\n• Circumstances (free text)\n• Department\n• PPE worn?"]
    H --> I["Step 5: Source context\n• Source known/unknown/abandoned\n• NO patient identifiers"]
    I --> J["Step 6: First Aid\n• Guide + checklist\n• Record each step\n• Timer (if percutaneous)"]
    J --> K["Review & Save Draft"]
    
    K --> L{"All mandatory\nfields complete?"}
    L -- No --> M["Highlight missing\nfields"]
    L -- Yes --> N["Save as Draft\n(local SQLite)"]
    N --> O["Option: Mark\nas Recorded"]
    
    C --> E
    
    style E fill:#e8f5e9
    style F fill:#e8f5e9
    style G fill:#e8f5e9
    style H fill:#e8f5e9
    style I fill:#fff3e0
    style J fill:#ffebee
```

### Design principles

1. **Progressive disclosure**: The form is broken into 6 focused steps, not one long scrolling page. Each step fits on one mobile screen.
2. **Draft-first**: Every interaction saves locally. The user can close the app at any step and resume.
3. **No patient identifiers**: Step 5 records whether a source is known, unknown, or an abandoned sharp — but does not collect patient names, MRNs, or identifiers.
4. **First-aid integration**: Step 6 combines documentation with actionable guidance (see Deliverable 4).
5. **Offline-only**: All data remains in local SQLite. No cloud submission is required or implemented.

> [!TIP]
> The existing codebase already implements a step-based incident capture flow with `urgentFirstAid` → `incidentCapture` → `personalCare` navigation (verified in [routes.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/navigation/routes.ts#L33-L40)). The proposed journey refines and extends this existing pattern rather than replacing it.

---

# Deliverable 4 — Immediate-Response Workflow

## 4.1 First-Aid Checklist Investigation

### Authoritative sources consulted

| Source | Reference | Key recommendations |
|---|---|---|
| INRS (France) | *Conduite à tenir en cas d'AES*, INRS.fr | Wash + soap → Rinse → Antiseptic ≥5 min (Dakin, Javel 1/5, Bétadine, alcohol 70°). Eye/mucous: rinse ≥5 min with water/saline |
| CDC (USA) | *Updated USPHS Guidelines for Management of Occupational Exposures* | Wash wound with soap and water. Flush mucous membranes with water. Do not squeeze aggressively |
| WHO | *Post-Exposure Prophylaxis to Prevent HIV Infection* | Wash wound immediately. Do not apply caustics. PEP within 72h (ideally <4h for HIV) |
| SFHH / infectiologie.com (France) | *Recommandations nationales AES* | Confirms INRS protocol. Dakin preferred; Bétadine or alcohol 70° acceptable alternatives |
| Tunisian ISST | Ministerial instructions on universal precautions | Aligns with French INRS protocol (wash → rinse → antiseptic ≥5 min) |

### Analysis of proposed checklist elements

| Element | Source support | SANAD recommendation | Requires approval? |
|---|---|---|---|
| **«Ne pas faire saigner»** | ✅ Strongly supported by INRS, CDC, WHO. Squeezing or incising increases viral penetration risk | ✅ **Include** as prominent warning | No — universally accepted |
| **Wash with soap and water** | ✅ Universal consensus (INRS, CDC, WHO) | ✅ **Include** | No |
| **Rinse** | ✅ Universal consensus | ✅ **Include** | No |
| **Antiseptic application** | ✅ Supported, but the **specific antiseptic varies** by institutional availability | ⚠️ **Include** with configurable product list. Do not hardcode "Dakin" as the only option | **Yes** — the supervising physician must validate the institutional list |
| **5-minute contact time** | ✅ Supported by INRS and French protocols for percutaneous exposure with antiseptic | ⚠️ **Include timer**, but label it as "recommended minimum contact time per [source]" not as a universal clinical instruction | **Yes** — physician validation needed |
| **1-hour deadline for medical consultation** | ⚠️ INRS states "dans l'heure". CDC says "as soon as possible, ideally <4h". WHO says "within 72h, ideally <24h" for PEP initiation | ⚠️ **Include urgency guidance** but do not enforce a rigid 1-hour timer. Use language like "Consultez le plus rapidement possible" | **Yes** — varies by institutional capacity |

### Exposure-type differentiation

The first-aid protocol **must** differentiate between exposure types:

| Exposure type | First-aid protocol |
|---|---|
| **Percutaneous** (needlestick, cut) | 1. Do NOT squeeze. 2. Wash with soap and water. 3. Rinse thoroughly. 4. Apply antiseptic ≥5 min contact time. 5. Seek medical consultation urgently |
| **Eye/ocular** | 1. Remove contact lenses if worn. 2. Rinse with water or saline ≥5 min. 3. Do NOT apply antiseptic to eyes. 4. Seek ophthalmological + medical consultation |
| **Oral/nasal mucosal** | 1. Rinse mouth/nose with water or saline ≥5 min. 2. Do NOT apply antiseptic to oral mucosa (Dakin is for skin only). 3. Seek medical consultation |
| **Non-intact skin** | 1. Wash with soap and water. 2. Rinse. 3. Apply antiseptic ≥5 min if skin is broken. 4. Seek medical consultation |

> [!WARNING]
> The existing first-aid steps in `NurseFirstAidStepRecord` ([types.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/core/database/types.ts#L222-L226)) record `'wash' | 'rinse' | 'antiseptic'` uniformly. This does not distinguish eye from skin exposure. The antiseptic step is **contraindicated** for eye exposure. SANAD must branch the checklist based on `exposure_mechanism` before entering the first-aid flow.

### Proposed first-aid step recording model

```typescript
type FirstAidProtocol = 'percutaneous' | 'ocular' | 'mucosal_oral_nasal' | 'skin_non_intact';

interface FirstAidStepRecord {
  step: string;              // 'do_not_squeeze' | 'wash' | 'rinse' | 'antiseptic' | 'flush_saline' | 'remove_lenses'
  applicable: boolean;       // Whether this step applies to the protocol
  status: 'completed' | 'skipped' | 'not_applicable';
  recordedAt: string;        // ISO 8601
  durationSeconds?: number;  // For timed steps (antiseptic contact, eye flush)
}
```

### Timer recommendation

- A countdown timer (5 minutes) for the antiseptic contact step is clinically supported for **percutaneous** exposure.
- A countdown timer (5 minutes) for eye/mucosal flushing is also supported.
- The timer should be **optional to start** (the user may have already begun first aid before opening the app).
- The timer should **not block** the user from proceeding — it is an educational aid, not a clinical gate.
- If the user dismisses the timer, record the actual elapsed time, not a forced 5:00.

---

# Deliverable 5 — Medical Consultation & Follow-Up Workflow

## 5.1 Consultation referral pathways

| Step | Action | SANAD's role | NOT SANAD's role |
|---|---|---|---|
| 1 | Complete first aid | ✅ Guide and record | — |
| 2 | Notify supervisor | ✅ Remind the user to notify | Cannot send institutional notifications |
| 3 | Consult physician urgently | ✅ Display orientation information: who to contact, where, urgency | Cannot schedule appointments, teleconsult, or triage |
| 4 | J0 baseline evaluation | ✅ Record that consultation occurred (provenance: nurse or clinician) | Cannot order labs, interpret results, or prescribe |
| 5 | Clinician creates care plan | ✅ Clinician enters follow-up milestones in SANAD | SANAD does not define the milestone schedule |
| 6 | Follow-up reminders | ✅ Trigger reminders based on clinician-entered target dates | Does not create milestones autonomously |

### Referent physician

The existing codebase supports two referent types (verified in [types.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/core/database/types.ts#L293)):
- `'occupational_health_physician'` — Médecin du Travail
- `'designated_medical_referent'` — Another designated physician

This is correct and should be retained. In the Tunisian context, the Médecin du Travail is the primary referent, but some institutions may designate an infectious disease specialist or emergency physician.

## 5.2 Follow-up milestone analysis

The supervising encadrante proposed J15, M1.5, and M3 milestones. These align broadly with established follow-up protocols, but are **not universal**:

### Evidence from authoritative sources

| Milestone | CDC/USPHS (2024 updated) | WHO | INRS/France | Tunisian practice | SANAD recommendation |
|---|---|---|---|---|---|
| **J0 (Day 0)** | ✅ Baseline serology (HIV Ag/Ab, anti-HBs, anti-HCV, HCV RNA) | ✅ Baseline testing | ✅ Bilan initial | ✅ Universally required | ✅ **Include** — record whether consultation and baseline testing occurred |
| **J15 (Day 15)** | ⚠️ Not a standard CDC milestone. CDC recommends 4–6 week interim check only if PEP was delayed or doses missed | ⚠️ Not standard | ⚠️ Some French protocols include an early clinical check at ~2 weeks, primarily for PEP tolerance monitoring | ⚠️ Used in some Tunisian hospitals | ⚠️ **Include as optional/conditional** — flag `j15_indicated` with clinician note. Already implemented in codebase |
| **M1.5 (6 weeks)** | ✅ 4–6 week interim testing recommended (HCV RNA PCR, HIV if concern) | ✅ 6-week HIV test | ✅ Sérologie à 6 semaines | ✅ Common | ✅ **Include** as a standard milestone |
| **M3 (3 months)** | ✅ Definitive HIV test at 12 weeks with 4th-gen assay. HCV antibody/RNA at 3–6 months | ✅ 3-month HIV test | ✅ Sérologie à 3 mois | ✅ Standard | ✅ **Include** as a standard milestone |
| **M6 (6 months)** | ⚠️ Only if 3rd-gen HIV assay used (rare) or for HCV if no earlier RNA testing | ⚠️ Optional | ⚠️ Optional in some protocols | ⚠️ Variable | ⚠️ **Defer to P1** — allow clinician to add manually |

### Existing codebase implementation

The `CareMilestoneCode` type already supports `'J0' | 'J15' | 'M1_5' | 'M3'` with statuses `'planned' | 'completed' | 'not_applicable' | 'deferred'` (verified in [types.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/core/database/types.ts#L271-L273)).

The `NurseCarePlanProjection` interface already includes `j15_indicated` as a boolean with `j15_condition_note` for clinician justification.

**Recommendation:** This design is sound. The milestones are clinician-entered, not system-generated. The `j15_indicated` flag correctly treats J15 as conditional. No changes needed to the data model, but the **UI must clearly communicate that the clinician sets the schedule, not SANAD**.

## 5.3 Follow-up reminder system

The existing codebase implements `FollowUpReminder` with categories `'upcoming_soon' | 'due_today' | 'overdue'` and a notification system through `InAppNotification` entities.

**Key architectural constraint:** Reminders must be:
- Clinician-initiated (target dates set by OH physician)
- Local-only (no push notifications without institutional infrastructure)
- Non-prescriptive (reminders say "Follow-up milestone approaching" not "You need an HIV test")
- Dismissible and deferrable

---

# Deliverable 6 — Privacy and Access-Control Requirements

## 6.1 Tunisian legal framework

| Law/Regulation | Requirement | SANAD implication |
|---|---|---|
| **Organic Law 2004-63** (Protection of Personal Data) | Health data is "sensitive" — processing prohibited except with explicit consent, vital interest, or scientific research exemption | SANAD must obtain explicit consent before recording any health-related data. Scientific research use requires separate informed consent |
| **Article 14** (Sensitive data) | Direct or indirect health status data requires heightened security | All exposure data must be encrypted at rest. No cloud transfer without INPDP authorization |
| **Articles 18 & 19** (Security) | Controllers must prevent unauthorized read, copy, modify, destroy | SQLite encryption, role-based access in domain layer |
| **Article 23** (Confidentiality) | Anyone handling data is bound to absolute confidentiality, persisting after employment ends | Access audit logging (already implemented via `AuditLogger`) |
| **INPDP declaration** | Any entity processing personal data must register with INPDP | ⚠️ **Requires institutional decision** — if SANAD is deployed operationally, the institution must file with INPDP |
| **Cross-border transfer** | Requires INPDP prior authorization | No cloud storage outside Tunisia without authorization |
| **Law 94-28 / 95-56** (Occupational accidents) | Worker entitled to medical care and compensation | SANAD documentation may support the worker's rights but does not constitute the formal declaration |

## 6.2 Source-patient information

> [!CAUTION]
> This is the most sensitive design decision in SANAD's data model and requires institutional and legal approval.

### Analysis

| Approach | Description | Advantages | Risks |
|---|---|---|---|
| **A. No source data** | SANAD records only that a source exists (known/unknown/abandoned) | Maximum privacy. Simplest. No patient data stored | Clinician cannot reference source status in SANAD. Reduces clinical utility of the record |
| **B. Contextual clinical information only** | Record source serological status category (e.g., "source HIV+", "source HBV status unknown") without any patient identifier | Supports clinical decision-making. No PII stored. Data minimisation achieved | Still sensitive health information. Requires clinician to enter, not nurse |
| **C. Source patient identifier** | Record patient MRN or name linked to the exposure | Full traceability. Familiar to paper-based systems | Creates a patient database inside SANAD. Requires INPDP registration. Privacy risk if device is lost. Exceeds SANAD's scope |

### Recommendation

**Approach B is recommended for SANAD's scope:**
- The `source_context_status` field (already implemented) records whether the source is known, unknown, or an abandoned sharp.
- If clinician access is implemented, the clinician may record **categorical source status** (e.g., "Source VIH positif sous traitement", "Statut VHC inconnu") in a clinician-only field.
- **No patient identifiers** (name, MRN, room number) should be stored in SANAD.
- The existing `source_context_ref` field should be **repurposed or removed**. If retained, it must be encrypted, clinician-only, and its use must be approved institutionally.

### Questions requiring approval

1. **Who may enter source-related clinical information?** (Recommend: clinician only)
2. **Should `source_context_ref` be retained?** (Recommend: remove or restrict to encrypted clinician note)
3. **Is categorical source status (e.g., "VIH positif") acceptable without patient identifier?** (Requires physician + legal review)

## 6.3 Role-based access matrix

The existing codebase implements 5 roles. The access matrix below maps data access to roles:

| Data domain | `exposed_professional` | `admin_reviewer` | `oh_professional` | `quality_staff` | `tech_admin` |
|---|---|---|---|---|---|
| Own incident records | ✅ Read/Write | ❌ | ❌ | ❌ | ❌ |
| All submitted declarations | ❌ | ✅ Read | ❌ | ❌ | ❌ |
| Administrative review | ❌ | ✅ Read/Write | ❌ | ❌ | ❌ |
| OH coordination (full) | ❌ (status only) | ❌ (admin summary) | ✅ Read/Write | ❌ | ❌ |
| Care plan (nurse view) | ✅ Own only | ❌ | ✅ Full | ❌ | ❌ |
| Care plan (clinician view) | ❌ | ❌ | ✅ Full | ❌ | ❌ |
| Surveillance dashboard | ❌ | ✅ Aggregate | ✅ Aggregate | ✅ Aggregate | ❌ |
| Prevention/CAPA | ❌ | ✅ Read | ✅ Read | ✅ Read/Write | ❌ |
| Source clinical information | ❌ | ❌ | ✅ (if approved) | ❌ | ❌ |
| Technical administration | ❌ | ❌ | ❌ | ❌ | ✅ |

This matrix is already implemented in [boundaries.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/core/auth/boundaries.ts) and is architecturally sound.

### New role consideration: Nurse vs. Clinician product roles

The codebase already defines `ProductRole = 'nurse' | 'occupational_health_clinician'` with mapping functions. This dual-role system correctly separates:
- **Nurse**: Can document their own exposure, record first aid, view their care plan
- **Clinician**: Can create/manage care plans, record consultations, set follow-up milestones

---

# Deliverable 7 — Clinical Validation Register

Every clinical element in SANAD must be validated before deployment. The register below tracks validation status:

| # | Clinical element | Current status | Validation required from | Priority |
|---|---|---|---|---|
| 1 | First-aid steps (percutaneous): wash → rinse → antiseptic | Supported by INRS, CDC, WHO | Supervising physician confirmation | P0 |
| 2 | "Ne pas faire saigner" warning | Universally supported | Minimal — standard of care | P0 |
| 3 | Antiseptic product list | INRS recommends Dakin, Javel 1/5, Bétadine, Alcohol 70° | **Physician + institution**: which products are locally available? | P0 |
| 4 | 5-minute antiseptic contact time | Supported by INRS for percutaneous | Physician confirmation for local protocol | P0 |
| 5 | Eye exposure protocol (rinse, NO antiseptic) | Supported by INRS, CDC | Physician confirmation | P0 |
| 6 | Mucosal exposure protocol | Supported by INRS | Physician confirmation | P0 |
| 7 | Urgency of medical consultation | INRS: "dans l'heure"; CDC: "ASAP, <4h"; WHO: "<72h" | **Physician**: what timeframe to display? | P0 |
| 8 | J0 baseline serology | Universal standard | Physician confirmation of local test panel | P0 |
| 9 | J15 milestone | Conditional — not universal. French/Tunisian practice only | **Physician**: is J15 indicated? Under what conditions? | P1 |
| 10 | M1.5 (6-week) serology | Broadly supported | Physician confirmation | P0 |
| 11 | M3 (3-month) serology | Broadly supported as definitive | Physician confirmation | P0 |
| 12 | M6 (6-month) milestone | Optional — only if 3rd-gen assay or HCV concern | Physician decision | P2 |
| 13 | Referent physician designation | Médecin du Travail or designated referent | **Institution**: who is the designated referent? | P0 |
| 14 | Exposure mechanism taxonomy | Based on EPINet + INRS | Physician + institution review | P0 |
| 15 | Source context information scope | Approach B recommended | **Physician + legal + institution** | P0 |

---

# Deliverable 8 — Tunisian Institutional Approval Questions

The following questions **cannot be answered by research alone** and require explicit institutional or regulatory decisions:

### Clinical approvals (Supervising physician / Encadrante)

1. Which antiseptic products are available and approved at the target institution?
2. Is the 5-minute contact time the institutional standard, or does local protocol differ?
3. What urgency language should SANAD use for medical consultation referral?
4. Is J15 follow-up indicated as standard practice, or only under specific conditions?
5. Should SANAD display HBV vaccination status reminder, or is this out of scope?
6. Who is the designated medical referent at the target institution?

### Institutional / Legal approvals

7. Does the institution require INPDP registration for SANAD data processing?
8. Is explicit written consent required before exposure documentation? (Likely yes under Law 2004-63)
9. Can categorical source-patient clinical status be recorded without patient identifiers?
10. Who owns the data stored on the professional's device?
11. Is the institution's existing paper-based AES protocol compatible with SANAD's digital workflow?
12. Does the institution's safety committee (CHSCT or equivalent) need to approve SANAD?

### Academic / Research approvals

13. Does the PFE require ethics committee review?
14. Can SANAD be used with synthetic/demo data only for the PFE, avoiding real patient data?
15. Is the distinction between "educational tool" and "clinical medical device" clearly communicated?

### Technical decisions (Project owner)

16. Should `source_context_ref` be retained, restricted to clinician-only, or removed?
17. Should the existing administrative review workflow (`admin_reviewer`) be retained as-is, simplified, or deferred?
18. Should the surveillance dashboard and CAPA functionality remain in MVP or be deferred?

---

# Deliverable 9 — Features to Retain, Redesign, Defer, or Exclude

Based on codebase analysis and clinical research:

## ✅ Retain (validated and architecturally sound)

| Feature | Rationale |
|---|---|
| `NurseIncident` data model | Well-structured; matches EPINet/INRS fields. Extend, don't replace |
| Role-based authorization boundaries | 5-role model with explicit boundary functions is correct |
| SQLite local persistence with op-sqlite | Appropriate for offline-first, PFE-scope application |
| Idempotency keys | Prevents duplicate records; production-quality pattern |
| Audit logging | Required for data integrity and regulatory compliance |
| Draft → Recorded status lifecycle | Correct for documentation workflow |
| Nurse ↔ Clinician product role separation | Sound architectural distinction |
| Care plan with clinician-directed milestones | Correct — clinician owns the schedule |
| Follow-up reminder system | Sound — based on clinician-entered target dates |
| Notification system | Well-designed event-driven local notifications |
| Theme, typography, RTL, localization infrastructure | Mature and reusable |
| UI Kitten + Eva design system | No migration needed |

## ⚠️ Redesign (needs refinement)

| Feature | Issue | Recommendation |
|---|---|---|
| First-aid step recording | Does not differentiate exposure types. Antiseptic step is contraindicated for eyes | Branch checklist by `exposure_mechanism`. Add protocol-specific steps |
| `exposure_type` enum | Only 2 valid values + legacy `sexual_assault` | Introduce finer `exposure_mechanism` enum. Derive `exposure_type` as a category |
| `source_context_ref` field | Unclear purpose and access control | Restrict to clinician-only or remove. Requires institutional approval |
| `AesDeclaration` vs `NurseIncident` | Two parallel incident models exist. The older `AesDeclaration` has an administrative-review workflow | Clarify which model is the primary documentation record. Consider unifying or clearly demarcating roles |
| Timer for first aid | Not currently implemented with exposure-type awareness | Implement as educational aid (optional to start), not clinical gate |

## ⏳ Defer to P1

| Feature | Rationale |
|---|---|
| Safety-device tracking fields | Useful for prevention but adds MVP form complexity |
| `injury_depth` and `visible_blood_on_device` fields | Clinically valuable but optional for initial documentation |
| M6 (6-month) milestone | Rarely needed with modern assays |
| PPE compliance fields (gloves, gown) | Prevention-oriented — defer to quality module |
| Shift/fatigue indicators | Research-oriented — not core documentation |

## ❌ Exclude

| Feature | Rationale |
|---|---|
| Administrative AT/HR declaration | Explicitly out of scope per project owner |
| CMI paperwork or HR approval workflow | Not SANAD's function |
| Source-patient identifier database | Privacy risk; exceeds scope; requires INPDP registration |
| Automated PEP decisions | Medical decision — excluded |
| Laboratory result interpretation | Medical decision — excluded |
| Teleconsultation | Infrastructure requirement beyond PFE scope |
| Diagnosis or risk scoring | Clinical function — excluded from nurse-facing app |
| `sexual_assault` incident type | Not an occupational AES category per Tunisian hospital literature. Retained only for backward compatibility; should not appear in production UI |

---

# Deliverable 10 — Bibliography

## Primary regulatory and guideline sources

1. **INRS (France).** *Accident d'exposition au sang (AES) — Conduite à tenir.* Institut National de Recherche et de Sécurité. Available: https://www.inrs.fr/ [Accessed 29 Nov 2026]

2. **CDC/USPHS.** *Updated U.S. Public Health Service Guidelines for the Management of Occupational Exposures to HBV, HCV, and HIV and Recommendations for Postexposure Prophylaxis.* Centers for Disease Control and Prevention. Updated 2024. Available: https://www.cdc.gov/ [Accessed 29 Nov 2026]. Design: Clinical practice guideline (evidence-based consensus)

3. **WHO.** *Post-Exposure Prophylaxis to Prevent HIV Infection: Joint WHO/ILO Guidelines on Post-Exposure Prophylaxis (PEP) to Prevent HIV Infection.* World Health Organization. Available: https://www.who.int/ [Accessed 29 Nov 2026]. Design: International clinical guideline

4. **Kuhar DT, Henderson DK, Struble KA, et al.** Updated US Public Health Service guidelines for the management of occupational exposures to human immunodeficiency virus and recommendations for postexposure prophylaxis. *Infect Control Hosp Epidemiol.* 2013;34(9):875-892. Published by SHEA. Design: Systematic review and guideline. Note: Updated versions published through 2024.

5. **International Safety Center.** *EPINet: Exposure Prevention Information Network — Uniform Needlestick and Sharp Object Injury Report.* University of Virginia / International Healthcare Worker Safety Center. Available: https://internationalsafetycenter.org/ [Accessed 29 Nov 2026]. Design: Standardized surveillance instrument

## Tunisian legal and regulatory sources

6. **République Tunisienne.** *Loi organique n° 2004-63 du 27 juillet 2004 portant sur la protection des données à caractère personnel.* Journal Officiel de la République Tunisienne. Available via legislation-securite.tn [Accessed 29 Nov 2026]

7. **République Tunisienne.** *Loi n° 94-28 du 21 février 1994 portant régime de réparation des préjudices résultant des accidents du travail et des maladies professionnelles* (private sector). justice.gov.tn

8. **République Tunisienne.** *Loi n° 95-56 du 28 juin 1995 portant régime particulier de réparation des dommages résultant des accidents du travail et des maladies professionnelles dans le secteur public.* justice.gov.tn

9. **INPDP (Tunisia).** *Instance Nationale de Protection des Données Personnelles.* Established under Law 2004-63. Regulatory body for data protection.

10. **ISST (Tunisia).** *Institut de Santé et de Sécurité au Travail.* Ministerial instructions on universal precautions and AES management in healthcare settings.

## Clinical and epidemiological references

11. **SFHH.** *Recommandations pour la prévention des accidents d'exposition au sang.* Société Française d'Hygiène Hospitalière. infectiologie.com [Accessed 29 Nov 2026]

12. **NHS Scotland.** *Needlestick Injuries and Blood-borne Virus Post-Exposure Prophylaxis Guidelines.* NHS Lothian / NHS Scotland. nhslothian.scot [Accessed 29 Nov 2026]. Design: Clinical guideline

13. **Whittington Health NHS Trust.** *Occupational Exposure to Blood-Borne Viruses (BBV) Policy.* whittington.nhs.uk [Accessed 29 Nov 2026]. Design: Institutional protocol

## Application design and healthcare IT references

14. **RLDatix (formerly Datix/RL Solutions).** *DatixCloudIQ Incident Management System.* Healthcare incident reporting platform documentation. Various NHS trust implementation guides (Cornwall, Worcestershire, Doncaster & Bassetlaw). [Accessed 29 Nov 2026]. Design: Commercial product documentation

15. **DLA Piper.** *Data Protection Laws of the World — Tunisia.* dlapiperdataprotection.com [Accessed 29 Nov 2026]. Design: Legal analysis

16. **BK Associés.** *Protection des données personnelles en Tunisie.* bkassocies.tn [Accessed 29 Nov 2026]. Design: Legal commentary

## Existing SANAD codebase (verified sources)

17. **SANAD codebase.** `src/core/database/types.ts` — Database type definitions including `NurseIncident`, `NurseCarePlanProjection`, `FollowUpMilestone`, `AesDeclaration`, role model. React Native 0.76.9, React 18.3.1, TypeScript 5.7+, op-sqlite 11.4.9, UI Kitten 6.2.1

18. **SANAD codebase.** `src/core/auth/boundaries.ts` — Role-based authorization boundary functions. 5-role model with `ProductRole` mapping

19. **SANAD codebase.** `src/navigation/routes.ts` — Navigation route definitions including `urgentFirstAid`, `incidentCapture`, `personalCare`, `clinicianCareQueue`, `clinicianCarePlanDetail`

20. **SANAD codebase.** `package.json` — Verified dependencies including react-native-reanimated 3.16.1, react-native-gesture-handler 2.20.2, react-native-svg 15.12.1, zustand 4.5.5, @tanstack/react-query 5.66.0

---

> [!IMPORTANT]
> **End of Batch 1.** This report is complete. Batch 2 (Open-Access Educational Experience & Nursing Curriculum) will not begin until explicitly instructed by the project owner. All clinical elements marked as requiring approval in Deliverables 7 and 8 should be reviewed before proceeding.
