# SANAD Batch 1: Product Decision and Architecture Register

**Audit date:** 2026-11-30  
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`  
**Branch:** `migration/aes-guardian`  
**HEAD:** `490a302c3263c04d686ac85d0c96cc59220884ba`  
**Status:** Read-only decision preparation  
**Authority:** Product-owner decisions in this batch are frozen. Research and clinical items remain recommendations or approvals until the stated authority signs them.

## 1. Executive decision summary

SANAD remains a three-pillar React Native PFE application: structured AES exposure documentation, clinician-oriented care and follow-up, and an independent educational Academy.

The authoritative product decisions below are not reopened. The main remaining product choice is whether neutral educational milestones are included; this is genuinely unresolved and already identified in the master research register. The remaining clinical choices require external approval. The remaining academic choices require supervisor/institution approval.

## 2. Frozen product decisions

| ID | Frozen requirement | Evidence |
|---|---|---|
| PD-01 | Application name is SANAD. Preserve the original logo and green identity. | Product-owner mandate for Batch 1 |
| PD-02 | Three pillars are retained: Option A documentation, care/follow-up, independent Academy | `SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md:11-35` |
| PD-03 | AES Guardian is the project/domain designation, not the application name | Product-owner mandate |
| PD-04 | Option A is a structured AES exposure record for medical assessment and follow-up, not a full AT/CMI/CNAM/HR filing system | `SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md:30-35` |
| PD-05 | Administrative declaration, administrative review and CAPA are not prerequisites for the core nurse workflow | Product-owner mandate |
| PD-06 | Academy access is independent of incident, declaration, care-plan or research participation | Product-owner mandate |
| PD-07 | Academy access is not restricted to a clinical role | Product-owner mandate |
| PD-08 | Clinical permissions remain role-based and separate from educational access | Product-owner mandate |
| PD-09 | PFE prototype is offline-first, bundled, local-SQLite where appropriate and synthetic | Product-owner mandate |
| PD-10 | No live hospital server, real AES patient records or institutional authentication is required for the PFE | Product-owner mandate |
| PD-11 | No cloud CMS, OTA content fetch or cloud synchronisation is required | Product-owner mandate |
| PD-12 | PFE title and research-question framing use the approved working text until supervisor changes it | Batch 1 mandate; formal wording remains external supervisor approval |
| PD-13 | T0/T1 knowledge scores remain outside SANAD SQLite | Product-owner mandate and master synthesis `SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md:183-183` |
| PD-14 | No backend/cloud architecture is introduced without explicit owner approval | Product-owner mandate |
| PD-15 | Preserve historical migrations and current role/navigation implementations unless separately authorised | Batch 0 preservation requirement |

## 3. Three-pillar workflow specification

### 3.1 Pillar 1: Exposure documentation

**Intended workflow**

1. The exposed professional opens the exposure-record function independently of declaration or care workflow.
2. Capture exposure type and circumstances.
3. Support approximate or unknown date/time where approved.
4. Save drafts and resume them within the same owner context.
5. Record only worker-reported facts and necessary context.
6. Avoid source-patient identifiers and capture source-context status rather than identity unless clinically approved.
7. Immediate first aid and medical consultation remain ahead of documentation completion.

Current evidence:

- Current nurse incident fields are date/time, type, anatomical location, device/mechanism, activity, circumstances and source context: `AesGuardianDatabase.ts:497-534`.
- `NurseIncidentCaptureScreen.tsx:118-141` records first-aid steps and builds a structured draft.
- The screen performs draft persistence after 350 ms: `NurseIncidentCaptureScreen.tsx:199-220`.
- The record is owner-scoped and draft/recorded status is preserved: `AesGuardianDatabase.ts:497-534`.

**Mandatory/optional field default**

The currently enforced recorded-state fields are incident date, incident time, exposure type, anatomical location, device/mechanism, nursing activity and circumstances: `NurseIncidentCaptureScreen.tsx:210-220`. The research and Batch 0 indicate approximate or unknown time and optional circumstances may be appropriate. The owner decision is only whether to relax optionality, and the recommended default is:

- Mandatory: date or explicit unknown/approximate status, exposure type, first-aid sequence, consent/disclaimer acknowledgement if study mode.
- Optional with unknown: exact time, source context details, device/mechanism and nursing activity.
- Always optional: source-patient identity and direct identifiers.

Privacy review is required before changing mandatory fields.

### 3.2 Pillar 2: Care orientation and follow-up

**Intended responsibilities**

| Responsibility | Exposed professional | Occupational-health physician/designated physician | Other authorised clinical staff |
|---|---|---|---|
| Record incident facts | Owns worker report | May verify clinically | May add within assigned authority |
| Record that consultation occurred | May record notification/self-report only if owner policy approves | Final clinical confirmation | Only if explicitly authorised |
| Establish J0 assessment status | No clinical determination | Clinician-defined | Only with delegated clinical authority |
| Define follow-up dates | No | Authorised physician | No unless delegated |
| Record clinical findings | No | Authorised | Only with delegation |
| Access clinician-private note | No | Yes | Only permitted clinical role |

Current evidence:

- `PersonalCareScreen.tsx:95-128` currently exposes nurse-editable consultation and J0 status controls.
- `ClinicianCarePlanScreens.tsx:29-220` exposes clinician care-plan/detail functionality.
- Migration 12 separates `clinician_private_note` in `care_plans`: `AesGuardianDatabase.ts:536-610`.
- Clinical config is marked pending physician approval: `clinicalProtocolConfig.ts:1-29`.

Recommended authority: the nurse may record that a consultation was scheduled or attended based on worker/department information, but cannot establish clinical completion or serology status. J0 and all follow-up milestones remain clinician-defined. Nurse projections must continue to exclude clinician-private findings.

### 3.3 Pillar 3: Independent Academy

The five proposed modules are:

1. Comprendre les AES
2. Réagir immédiatement
3. Consulter sans délai
4. Comprendre le suivi
5. Prévenir les AES

Approximate research target: 19 micro-lessons and six activity types. This is a research proposal, not an implemented or published requirement.

Navigation decision: education is a primary destination available independently of all clinical workflows and to all intended users.

Current evidence:

- The education tab is nurse-only in `AesGuardianTabNavigator.tsx:38-125`.
- `NurseEducationHomeScreen` contains only a review notice and glossary link: `NurseJourneyScreens.tsx:258-280`.
- The Academy activity types and migration tables do not exist in the current source.

## 4. Owner decision register

| ID | Question | Recommended default | Approval | Status |
|---|---|---|---|---|
| OD-01 | Include neutral Academy milestones/badges after PFE? | Exclude from PFE and initial publication; consider non-competitive completion markers only after PFE | Product owner + supervisor | `REQUIRES_OWNER_DECISION` |
| OD-02 | Relax exposure draft/recorded mandatory fields to support approximate/unknown time? | Unknown time allowed; required identity fields remain restricted | Product owner + privacy/clinical review | `REQUIRES_OWNER_DECISION` |
| OD-03 | Should future real institutional authentication be outside PFE scope? | Yes; remains Scenario 4+ | Product owner (already aligned) | `FROZEN` |
| OD-04 | Are any legacy Option B administrative routes to be preserved or unmounted? | Preserve code/migrations; unmount only active routes after separate hygiene approval | Product owner | `REQUIRES_OWNER_DECISION` |
| OD-05 | Is the five-module subject breakdown final? | Use as proposed title framework only; final lesson content remains clinical/research approval | Supervisor + owner | `REQUIRES_OWNER_DECISION` |

No owner reconfirmation is needed for name, identity, three-pillar scope, independent Academy access, offline PFE boundary, or T0/T1 separation.

## 5. Technical decision register

| ID | Decision | Current evidence | Available options | Recommended option | Migration implications | Status |
|---|---|---|---|---|---|---|
| TD-01 | Content model | No Academy content model exists | Static TypeScript/JSON, generic JSON DSL, CMS | Typed static FR/AR content packs, no dynamic CMS | None in first phase | Recommended |
| TD-02 | Offline bundling | Android APK and Metro assets; existing app offline | Remote fetch, bundled static assets | Bundle only approved content in APK; no network fetch | None | Recommended |
| TD-03 | Activity engine | `Questionnaire.tsx` and saved progress components exist under `src/components/saved/` | Direct UI-specific implementations, generic typed renderer | Single generic ActivityRenderer with six typed variants | Activity outcomes table later | Recommended |
| TD-04 | Local learning progress | No Academy progress tables | Memory only, AsyncStorage, SQLite | SQLite by learner key for PFE | Migration 13 candidate | Recommended |
| TD-05 | Progress privacy/reset | Demo reset exists for clinical demo data | Coupled demo reset, separate Academy reset | Separate learner-progress reset from clinical incident deletion | Requires explicit reset functions | Owner + technical |
| TD-06 | Review queue | No implementation | Daily/interval review, immediate retry, none | Defer review queue to post-PFE | No table for initial PFE | Recommended |
| TD-07 | Educational milestones | Optional neutral model | XP/badges, neutral completion markers, none | No gamification in PFE | No table until approved | Deferred |
| TD-08 | Navigation | Nurse-only education tab | Gate, role-only, universal | Universal independent access; clinical routes remain restricted | No migration | Owner decision frozen |
| TD-09 | UI Kitten/Eva | Existing provider and integration | Replace UI kit, retain Eva, duplicate kits | Retain Eva/UI Kitten and existing app components | None | Recommended |
| TD-10 | Hugeicons | Existing core/react-native packages and AppIcon wrappers | Replace icon library, extend registry | Retain and extend existing AppIcon/Hugeicons integration | None | Recommended |
| TD-11 | French/Arabic/RTL | Three locale maps and layout-direction hooks | Per-screen rewrites, shared providers | Reuse existing `t()`, `useLocale()` and `useLayoutDirection()` | None | Recommended |
| TD-12 | Accessibility | Existing labels/tests/device evidence | Screen-specific patches, shared foundation | Shared 48dp and accessibility components | None | Engineering foundation |
| TD-13 | Testing | Jest/RNTL/native SQLite test suites | Unit only, end-to-end only, layered | Unit + migration + role + navigation + activity tests | New migration tests if migration occurs | Recommended |
| TD-14 | Role boundaries | Synthetic five-role boundaries | Real auth now, local demo only | Preserve demo role simulation for PFE; real auth deferred | No migration | Frozen |
| TD-15 | Synthetic data | `is_synthetic` exists for nurse incidents | Mixed/real data, synthetic-only PFE | Keep synthetic-only PFE data and label every scenario | No migration unless data provenance expands | Recommended |

## 6. Migration 13 assessment

### 6.1 Proposed tables

| Table | PFE need | Recommendation |
|---|---|---|
| `academy_lesson_progress` | Independent learner progress | Include in the smallest PFE migration if progress persistence is approved |
| `academy_activity_outcomes` | Outcome and retry information | Include only if activity attempts and reset/privacy requirements are defined; otherwise memory-only |
| `academy_review_queue` | Not needed for initial PFE | Defer |
| `academy_milestones` | Optional gamification/neutral milestones | Defer pending OD-01 |
| `research_study_attempts` | Proposed PFE metadata only | Do not store T0/T1 scores; paper/external study is sufficient |

### 6.2 Smallest safe PFE persistence design

Recommended initial migration content:

- `academy_lesson_progress`
- `academy_activity_outcomes`
- No `academy_review_queue`
- No `academy_milestones`
- No `research_study_attempts`

The research can be conducted separately through opaque SND-XXX participant codes and paper T0/T1 instruments. If progress is required, it should be keyed by a local learner key, never by clinical incident or source-patient identity. Activity outcomes should store only attempt metadata, not free-text clinical information or research scores.

No Migration 13 is created in Batch 1.

### 6.3 When further tables become justified

- Review queue: when spaced retrieval is part of the approved PFE intervention and tested.
- Milestones: only after OD-01 and supervisor approval.
- Research attempts: not in SANAD SQLite unless a future approved protocol explicitly separates metadata from clinical and learning records.

## 7. Role and universal Academy access decision

Current architecture is nurse/clinician role-oriented; `AesGuardianTabNavigator.tsx:67-125` restricts bottom-tab destinations to nurse or clinician product modes.

Recommended transition:

1. Keep clinical record routes role-restricted.
2. Add a universal Academy entry at app navigation level rather than only inside the nurse tab.
3. Do not require authentication, consent, AES incident or care-plan status for Academy access.
4. PFE role switching may remain for synthetic clinical demos, but it must not determine education visibility.

This decision is already frozen by the product owner. It is not awaiting reconfirmation.

## 8. PFE architecture boundary

### Permitted for PFE

- Synthetic users and AES data
- Offline bundled Academy content
- Local learning progress
- Paper or external T0/T1 instruments
- SND-XXX pseudonymous participant codes
- SUS/AIM usability assessment
- French/Arabic content

### Prohibited or deferred

- Real hospital patient AES records
- Live institutional authentication
- Supabase, React Query activation or OTA/CMS
- Cloud synchronisation
- Background OS alarms
- PEP drug names/risk calculators
- Research scores in SANAD SQLite
- Milestones as study-effect measurement

Source: `SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md:30-56, 284-288`.

## 9. Implementation readiness matrix

| Work item | Status | Gate |
|---|---|---|
| Universal Academy navigation shell | Can proceed | None beyond preserving clinical routes |
| Typed module/lesson/content models | Can proceed | Generic placeholders only |
| Offline content loader | Can proceed | No clinical content publication |
| Generic activity renderer | Can proceed | No disputed answer key |
| Local progress design | Can proceed | Privacy/reset decision and migration approval |
| Repository regression tests | Can proceed | Existing dirty worktree preserved |
| UI Kitten/Eva reuse | Can proceed | No redesign |
| RTL/accessibility foundation | Can proceed | Device acceptance later |
| Clinical first-aid copy | Blocked | Physician approval |
| Ocular/cutaneous branching | Blocked | Physician approval |
| Follow-up schedules | Blocked | Physician approval |
| PEP guidance and answer keys | Blocked | Physician approval |
| Participant recruitment | Blocked | Ethics/institution/supervisor approval |
| T0/T1 execution | Blocked | Instrument/content/ethics approval |
| Migration 13 | Blocked | Schema scope and progress/privacy decision |

## 10. Outstanding product decisions

1. Whether neutral milestones are included after PFE.
2. Whether approximate/unknown incident time and optional circumstances become accepted data-entry defaults.
3. Whether legacy Option B route components should remain mounted until later cleanup approval.
4. Which five modules and nineteen-lesson breakdown are final for the PFE, subject to clinical review.

No further product-owner reconfirmation is required for SANAD identity, independent Academy access or PFE research separation.

## 11. Reconciliation of conflicting sources

- The approved roadmap proposes five isolated Academy tables; this register recommends a smaller PFE migration. The smaller design is a product safety choice and does not imply those tables are permanently rejected.
- Existing historical reports say a notification resolver is incorrect for care-plan detail; Batch 0 source inspection found a follow-up reminder resolver already routes to `personalCare`, not necessarily the proposed `clinicianCarePlanDetail`. This needs a future route-specific acceptance test before changing.
- Historical reports describe 19 lessons and 5 modules as a PFE plan. Current source implements no lessons or activities.
- The master clinical register says M6 is absent and should not be universal. The current code's M1.5/M3 schedule is fixed in configuration and should remain blocked.

## 12. Batch 1 completion statement

This register freezes product scope and provides the recommended technical/PFE architecture. It does not publish clinical content, create migration 13, implement Academy code or authorize research participants.
