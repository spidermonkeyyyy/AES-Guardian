# SANAD Batch 0: Fresh Baseline and Preservation Audit

**Audit date:** 2026-11-30  
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`  
**Mode:** Read-only forensic audit  
**Evidence rule:** current source and Git state take precedence over historical reports.

## 1. Executive summary

The repository is on `migration/aes-guardian` at HEAD `490a302c3263c04d686ac85d0c96cc59220884ba`. It is not clean: 90 tracked files are unstaged-modified, 1 tracked file is deleted, no files are staged, and 484 files are untracked. The working copy also contains a second local worktree and numerous generated Android/Gradle artifacts.

The current application is a React Native SANAD nurse-first demonstration with substantial AES declaration, administrative review, occupational-health, notification, CAPA, nurse incident, clinician care-plan, localisation and Android-acceptance work. It is **not** yet a complete SANAD three-pillar implementation:

- Pillar 1 exposure documentation exists, including Option-A-style nurse incident capture and local drafts.
- Pillar 2 first-aid, personal care and clinician care-plan surfaces exist, but the clinical protocol is explicitly marked pending physician approval.
- Pillar 3 is not implemented as an Academy: the education tab is a placeholder with only an offline glossary entry.
- SQLite is mature through Migration 12, with care plans, milestones and reminders, and no current evidence of the proposed Academy or PFE research tables.
- The repository contains extensive historical, acceptance and device-evidence documentation, much of it valuable and none of it a substitute for current source verification.

**Readiness:** Not ready for implementation Batch 1 until owner decisions freeze the nurse/clinician data boundaries and first-aid content approval status. The repository can proceed with engineering-only Academy architecture after the clinical/content governance decision is made, but clinical safety content must remain blocked.

## 2. Exact Git baseline

| Item | Verified value |
|---|---|
| Branch | `migration/aes-guardian` |
| HEAD | `490a302c3263c04d686ac85d0c96cc59220884ba` |
| Latest commit subject | `feat(aes-guardian): complete theme migration, RTL/multilingual localization, and durable CAPA workflow` |
| Latest commit date | `2026-11-26T11:38:39+01:00` |
| Parent | `31b5582f113f86b4e609eb292d80d038b2bc5d9a` |
| Remote tracking state | 1 commit ahead of `origin/migration/aes-guardian` |
| Staged modifications | 0 |
| Unstaged modified tracked files | 90 |
| Deleted tracked files | 1 |
| Untracked files | 484 |

**Evidence classification:** All Git rows are verified through Git state.

The sole deleted tracked file is `src/components/RespiBadge.tsx`.

No staged files were found. The 90 unstaged modifications include application source, tests, database code, Android Gradle/native source and Android build caches. The aggregate tracked diff is 8188 insertions and 4308 deletions across 91 files.

### Worktrees

The primary worktree is the audited repository. Git also reports additional worktrees under `C:\Users\User\.copilot\repos\copilot-worktrees\AES-Guardian-phase0.2\`, including detached and feature branches. These copies are outside the audited working tree and must not be assumed to represent this branch or be cleaned.

## 3. Working-tree preservation inventory

### Modified or generated areas

- Application entry/config: `App.tsx`, `App.test.tsx`
- Database/core/auth and tests: extensive modifications under `src/core/`
- Feature/workflow/screens/tests: extensive modifications under `src/features/aes-guardian/`
- Navigation: `src/navigation/AppNavigator.tsx`, tab navigator and tests
- Theme/localisation: `src/localization/index.ts`, theme tests and tokens
- Android native/build residue: `android/.gradle/`, `android/app/build/`, `android/app/src/main/java/com/sanad/MainApplication.java`, `android/compat*/build/`
- Documentation/evidence: 476 untracked entries under `docs/` and 407 under `evidence/`
- Other untracked Android/generated and source artifacts

### Preservation classifications

| Path or area | Classification | Reason |
|---|---|---|
| `src/core/database/AesGuardianDatabase.ts` | PRESERVE | Implements migrations 1-12 and business workflows |
| `src/features/aes-guardian/` | PRESERVE | Main SANAD implementation and tests |
| `src/navigation/` | PRESERVE | Active route and role architecture |
| `src/localization/index.ts` | PRESERVE | French/English/Arabic implementation |
| `src/theme/` and `src/components/` | PRESERVE | Existing UI Kitten/Eva and SANAD design work |
| `src/assets/images/logo/` | PRESERVE | Existing SANAD branding; original logo and green identity |
| `docs/research/` and `docs/*.md` | HISTORICAL_DOCUMENTATION_PRESERVE | Historical evidence and approvals context |
| `docs/screenshots/`, APKs and XML dumps | PRESERVE_PENDING_REVIEW | Device evidence, not disposable build artifacts |
| `android/.gradle/`, `android/app/build/`, `android/compat*/build/` | INVESTIGATE | Generated or build-residue patterns; do not clean in Batch 0 |
| `evidence/` | INVESTIGATE | Untracked evidence tree; usefulness not established |
| `src/components/RespiBadge.tsx` | INVESTIGATE | Only deleted tracked file; no orphan cleanup assumed |

The deleted tracked file must be preserved as a historical/implementation question until its consumers and commit history are evaluated.

## 4. Repository architecture inventory

### Application identity and environment

| Item | Actual repository value |
|---|---|
| Package name | `sanad-rn`, version `0.1.0` |
| Android application ID / namespace | `com.sanad` |
| React Native | `0.76.9` |
| React | `18.3.1` |
| React Native CLI | `11.4.0` |
| TypeScript | `5.7.0` |
| Jest | `29.7.0` |
| React Native Testing Library | `12.9.0` |
| Android compile/target SDK | 35 |
| Android min SDK | 24 |
| Gradle wrapper | 8.11.1 |
| Android Gradle plugin | 8.6.0 |
| Kotlin | 1.9.25 |

Evidence: `package.json`, `package-lock.json`, `android/app/build.gradle`, `android/build.gradle`, `android/gradle/wrapper/gradle-wrapper.properties`.

### Important directories

| Path | Purpose |
|---|---|
| `src/features/aes-guardian/` | Main SANAD screens, components, database-facing workflows and tests |
| `src/core/database/` | Migration registry, SQLite service/adapters, types and workflow methods |
| `src/core/auth/` | Role boundaries and synthetic demo contexts |
| `src/navigation/` | Stack/tabs, routes and notification resolver |
| `src/components/` | Shared app components and saved recovery components |
| `src/theme/` | Theme provider, UI Kitten integration and design tokens |
| `src/localization/` | French/English/Arabic maps, RTL and persistence |
| `src/assets/images/logo/` | SANAD logos and welcome illustration |
| `src/services/` | Auth repositories |
| `src/hooks/` | Shared hooks |
| `src/core/audit/` | Audit logger |
| `android/` | Native app and generated build evidence |
| `docs/` | Reports, screenshots, acceptance evidence and research |
| `evidence/` | Untracked evidence tree; contents not assumed authoritative |

### Entry point and providers

`App.tsx:1-55` initializes locale and the local SQLite database, then mounts `ThemeProvider`, `SanadUiKittenProvider`, `SafeAreaProvider` and `AesToastProvider`. `AppNavigator.tsx:99-141` owns the active stack and role-dependent routes.

## 5. Dependency inventory

### Established implementation

- UI Kitten/Eva: `@ui-kitten/components` and `@ui-kitten/eva` 6.2.1
- Iconography: Hugeicons core/free/react-native
- Navigation: React Navigation native stack and bottom tabs
- SQLite: `@op-engineering/op-sqlite` 11.4.9
- State: Zustand 4.5.5
- Animation: Reanimated 3.16.1
- Local state: AsyncStorage 1.21.0
- Data state: TanStack Query 5.66.0
- Gesture and SVG support
- Supabase JS exists but no verified in-app source requirement was found in the audited feature areas

### Suspicious or incomplete dependency observations

- TanStack Query is declared but no direct usage was found in the targeted source search.
- Supabase is declared but no verified local SQLite conflict was found; this does not prove it is used.
- AsyncStorage is used as a mockable lazy native dependency for locale/preferences.
- UI Kitten is retained as part of the existing design architecture; no evidence supports a broad replacement migration.
- Hugeicons and local SVG/AppIcon implementations coexist. This is duplication to investigate, not an immediate cleanup mandate.
- `package.json` and `package-lock.json` agree at root.

**No dependencies were installed or modified.**

## 6. Three-pillar implementation audit

### Pillar 1: Structured AES exposure documentation

Directly verified:

- `NurseIncidentCaptureScreen.tsx:60-220` provides date, time, exposure type, anatomical location, device/mechanism, nursing activity, circumstances and source-context status.
- Migration 11 creates owner-scoped `nurse_incidents` with draft/recorded status and idempotency: `AesGuardianDatabase.ts:497-534`.
- The capture screen saves owner-scoped drafts after 350 ms and final validates required fields: `NurseIncidentCaptureScreen.tsx:199-216`.
- It stores the selected first-aid checklist JSON and migration 11 persists it: `NurseIncidentCaptureScreen.tsx:118-141`.
- Legacy `aes_declarations` remains implemented through migrations 1-5 and declaration screens.

The implementation is a local structured exposure record, not a full accident-at-work system. Legacy administrative declaration, review and OH coordination features coexist and must be preserved.

Status: **IMPLEMENTED_PARTIALLY** for the full Option A scope until privacy validation, draft ownership edge cases and first-aid clinical approval are resolved.

### Pillar 2: Care orientation and follow-up

Directly verified:

- `UrgentFirstAidScreen` in `NurseJourneyScreens.tsx:394-560` provides wash/rinse/antiseptic checklist actions and a 5-minute timer.
- The timer duration is configured in `clinicalProtocolConfig.ts:1-29` and the clinical protocol is globally `pending_physician_approval`.
- The same file states antiseptic validation and follow-up validation are pending; it does not represent published, approved clinical content.
- `PersonalCareScreen.tsx:49-220` provides care orientation, care plans, milestones and nurse reminder handling.
- Migration 12 creates confidential care plans, milestones and reminder records: `AesGuardianDatabase.ts:536-610`.
- Clinician queue/detail routes are role restricted: `AppNavigator.tsx:131-141`.
- Clinician plan detail implements clinician-private notes and plan/milestone editing: `ClinicianCarePlanScreens.tsx:29-220`.
- Reminder navigation resolves nurse-owned reminders to `personalCare`: `notification-navigation-resolver.ts:177 onward and NurseJourneyScreens.tsx:70-118`.

Potential clinical issue: `PersonalCareScreen.tsx:95-128` allows a nurse product role to update consultation status and J0 status. This is operationally separate in source from clinician-private notes, but the clinical authority boundary is not independently approved and no code proves eligibility determination is clinician-only.

The code does not contain a laboratory interpretation engine or PEP eligibility determination in the inspected areas. It does contain user-set `j0_serology_status` and fixed milestone defaults. They must be treated as workflow scaffolding, not a clinical decision engine.

Status: **IMPLEMENTED_PARTIALLY**; **BLOCKED_BY_APPROVAL** for clinical publication.

### Pillar 3: Independent educational Academy

Directly verified:

- The education tab is active for nurse product roles only: `AesGuardianTabNavigator.tsx:38-45, 67-125`.
- `NurseEducationHomeScreen` in `NurseJourneyScreens.tsx:258-280` contains only a notice and a glossary action.
- The notice says clinical content and learning modules await a supervising physician: `localization/index.ts:1090, 2079-2080, 2070 etc.`
- No source evidence was found for modules, micro-lessons, activity types `mcq`, `true_false`, `multi_select`, `ordering`, `matching` or `scenario_branch`, learning progress, or Activity/Migration 13 tables.
- Independent Academy access is blocked for the legacy roles and only a nurse context sees the education tab. The requirement is independent of AES declaration participation, but no declaration gate was found.

Status: **PRESENT_BUT_UNVERIFIED** for a glossary-only prototype; **NOT_IMPLEMENTED** for the Academy.

## 7. Database and migration audit

**Latest migration:** 12; `CURRENT_SCHEMA_VERSION = 12` at `AesGuardianDatabase.ts:109-113`.

| Migration | Purpose | Main schema |
|---|---|---|
| 1 | Initial schema | `schema_versions`, `demo_users`, `aes_declarations`, `audit_events` |
| 2 | Approved demo role model | Rebuilds `demo_users`, seeds five roles |
| 3 | Exposure fields | Incident date/type/circumstances/exposure/protection/department/notes |
| 4 | Administrative review | `administrative_reviews` |
| 5 | Correction lifecycle | Expanded declaration status, `correction_responses` |
| 6 | OH coordination | `oh_coordinations`, `oh_follow_up_events` |
| 7 | Prevention/CAPA | `prevention_actions` |
| 8 | Notification feed | `in_app_notifications` |
| 9 | CAPA idempotency | `capa_creation_operations` |
| 10 | CAPA acknowledgement | Adds `acknowledged_at` |
| 11 | Nurse incident capture | `nurse_incidents` |
| 12 | Confidential care and reminders | `care_plans`, `follow_up_milestones`, `care_follow_up_reminders` |

Migration registration is present in one append-only `MIGRATIONS` array. Native and file-backed migration tests exist, but test execution was not performed.

### Schema safety observations

- Migration 3 drops `aes_declarations_v1` without preserving FKs unless the migration sequence has already been valid.
- Migration 5 recreates the declaration table and explicitly copies data; tests cover foreign-key integrity.
- Migration 11 is owner-scoped and idempotency keyed.
- Migration 12 adds a composite FK between care owner and incident.
- Private clinician notes are stored in `care_plans.clinician_private_note`; source-level access boundaries require database/service verification for every projection.
- CAPA operation identity and entropy issues are explicitly covered by tests and a dedicated utility.
- No Academy or PFE research tables exist.
- No T0/T1 score tables or PFE attempt tables were found in SQLite source.

### Migration 13 assessment

The proposed Academy/research tables are not necessary yet. Migration 13 may be appropriate only after five-module/lesson/activity and research boundaries are approved. PFE T0/T1 knowledge scores must remain outside SANAD SQLite; no current code conflicts with that boundary, but no PFE storage implementation was found.

### CAPA issue

`createCapaCreationOperationId()` still exists and is implemented in `AesGuardianDatabase.ts:3560`. It is not a known resolved defect from source alone. Dedicated tests exist under `src/core/database/__tests__/capa-operation-*` and UI tests exist, but their pass/fail state was not executed in this read-only audit.

## 8. Navigation, role and access-control audit

### Active stack routes

Directly verified:

- Splash, access, language, disclaimer
- Workspace
- Declarations, new declaration, declaration details, submission confirmation
- Help/glossary/profile
- Notification centre
- Clinician care queue/detail/plan/follow-up
- Legacy OH coordination queue/detail
- Urgent first aid
- Incident capture
- Personal care

The route list is in `src/navigation/routes.ts:1-46` and registration is in `AppNavigator.tsx:99-141`.

### Role matrix

| Role | Nurse workspace/education/care | Declaration | Admin review | OH/clinician care | CAPA/surveillance |
|---|---|---|---|---|---|
| `exposed_professional` | Allowed | Allowed | Denied | Denied | Denied |
| `admin_reviewer` | Denied | Denied | Allowed | Legacy coordination allowed | Administrative/aggregate where implemented |
| `oh_professional` | Denied | Denied | Denied | Allowed | Read/aggregate only where implemented |
| `quality_staff` | Denied | Denied | Denied | Denied | Allowed for CAPA, surveillance allowed |
| `tech_admin` | Denied | Denied | Denied | Denied | Denied |

Evidence: `src/core/auth/boundaries.ts:53-230`.

### Route findings

- `declarations`, `newDeclaration`, `declarationDetails` are only registered in nurse mode.
- Clinician routes are only registered in clinician mode.
- `urgentFirstAid`, `personalCare` and `incidentCapture` are registered globally in the stack, while database/service operations still enforce the nurse role.
- Legacy OH route names remain registered and alias to clinician care components in `AppNavigator.tsx:131-136`.
- Orphan risk remains for legacy route components and screens; no route is automatically cleaned.
- Notification resolver authorizes `oh_coordination_created` to clinician and acknowledgement/completion/milestone events to nurse: `notification-navigation-resolver.ts:60-150`.
- Care-plan follow-up reminder routing goes to `personalCare`: `NurseJourneyScreens.tsx:89-118`.

### Security-sensitive gap

The architecture separates product roles at UI and database helper boundaries, but the demo role store is a local in-memory role switcher. It is not real production authentication. Any future real deployment requires server/database authorization; current source explicitly warns that UI checks are insufficient: `boundaries.ts:8-12`.

## 9. Localisation, design system and accessibility audit

### Design system

- App-level SANAD theme supports light/dark/system and green accent branding: `ThemeContext.tsx:1-62`.
- UI Kitten/Eva is preserved and decorated with SANAD mappings: `SanadUiKittenProvider.tsx:1-140`.
- Existing logos remain under `src/assets/images/logo/`.
- Fonts are resolved through `src/theme/tokens/fontFamilies.ts`; no assumption about a specific historical font should be made beyond the source implementation.
- There is no evidence of a broad Gluestack or React Native Paper migration.

### French/English/Arabic

- Three locale maps exist: French, English and Arabic in `src/localization/index.ts`.
- RTL is resolved through `useLayoutDirection()` and the app root applies layout direction: `App.tsx:47-51`.
- Localisation uses `translations` keyed by locale and fallback to French.
- The source has extensive clinical and navigation translations.
- The exact key completeness between maps is not claimed as verified without an executed key-set comparison. Static source structure has a `TranslationKey` union and three maps.
- Hard-coded clinical text was not fully enumerated across all 200 source files.
- Clinical terminology requires approval by the Tunisian Arabic/French clinical owner.

### Accessibility

Source-level evidence includes:

- Accessibility labels, roles and hints in the nurse first-aid, education and care surfaces.
- RTL-aware text alignment and row direction.
- Dark mode support.
- Test coverage for theme, navigation and component accessibility patterns.
- Existing device reports and hierarchy XMLs show previous 200%/150% font and TalkBack attempts.

Not verifiable in this environment:

- Current TalkBack acceptance
- Current 200% font scaling after the latest modifications
- Touch target adequacy across every screen
- Automated contrast pass
- Reduced-motion support beyond static evidence
- Screen-reader UX on the current physical test devices

The historical reports under `docs/` may be preservation evidence, but they do not demonstrate the modified current working tree.

## 10. Test and quality baseline

No test, lint or typecheck command was executed. This was necessary to satisfy the strict read-only audit; in particular, Jest may write cache state and is therefore disallowed by this mission.

Available configuration:

- `jest.config.js`
- `jest.setup.js`
- `tsconfig.json`
- `eslint.config.js`
- `package.json` scripts:
  - `npm test`
  - `npm run lint`
  - `npm run lint:fix` (prohibited for audit)
  - `npm run typecheck`

Test areas found include:

- Unit/component tests
- Navigation tests
- Database and migration tests
- Notification tests
- Role boundary tests
- Nurse incident and care-plan tests
- Theme and localisation tests
- Academy only insofar as the education/glossary surface is represented
- Accessibility components/tests

Executed test status: **Not executed**.

Historical reports may claim passes, but these are `Derived from existing documentation`, not `Verified through an executed test`.

### CAPA historical issue

`createCapaCreationOperationId()` still exists in `AesGuardianDatabase.ts:3560-3564`. Its implementation is not known to remain broken or resolved by Batch 0. Dedicated CAPA idempotency tests exist, so resolution requires executing tests on the actual working tree in a future mutation-allowed verification batch.

## 11. Research requirement traceability matrix

Sources inspected: current source plus `docs/research/master-synthesis/`, research programme files and extracted archive inventory. The archive itself was not extracted.

| ID | Requirement | Source | Evidence | Status | Gap / acceptance |
|---|---|---|---|---|---|
| R01 | Three-pillar product | Master synthesis | Declaration, care and education surfaces | `IMPLEMENTED_PARTIALLY` | Academy missing |
| R02 | Option A exposure record | Master roadmap | Migration 11 and nurse capture | `IMPLEMENTED_PARTIALLY` | Final privacy and clinical scope freeze |
| R03 | Independent Academy access | Master requirements | Education tab nurse-only | `CONFLICTS_WITH_CURRENT_ARCHITECTURE` | Define whether every intended role or all nurse users access it; current tab is nurse-only |
| R04 | First-aid exposure branching | Research content | Generic checklist only | `NOT_IMPLEMENTED` | Exposure-type-specific first-aid branching absent |
| R05 | Medical consultation orientation | Personal care and disclaimers | `PersonalCareScreen.tsx:49-...` | `IMPLEMENTED_VERIFIED` | In-person orientation visible; approval remains pending |
| R06 | Clinician-defined follow-up | Care-plan tables | Clinician plan detail | `IMPLEMENTED_PARTIALLY` | Clinician authority and approval pending |
| R07 | Follow-up notification routing | Notification resolver | Nurse reminder and OH events | `IMPLEMENTED_PARTIALLY` | Routing is not Academy; correct owner/route tests needed |
| R08 | Five Academy modules | Master proposal | None found | `NOT_IMPLEMENTED` | Five approved modules and navigation |
| R09 | 19 micro-lessons | Master proposal | None found | `NOT_IMPLEMENTED` | Content architecture and 19 approved lessons |
| R10 | Six activity types | Master proposal | None found | `NOT_IMPLEMENTED` | Renderers and model definitions |
| R11 | Offline educational content | Existing glossary | No bundle architecture | `NOT_IMPLEMENTED` | Offline content pack and integrity |
| R12 | Local learning progress | Research proposal | No tables/models found | `NOT_IMPLEMENTED` | Requires separate migration and reset policy |
| R13 | Explanatory feedback | Research proposal | None found | `NOT_IMPLEMENTED` | Feedback per activity |
| R14 | French completeness | Localization | Extensive French map | `PRESENT_BUT_UNVERIFIED` | Executed key parity and clinical review |
| R15 | Arabic completeness | Localization | Extensive Arabic map | `PRESENT_BUT_UNVERIFIED` | Terminology review and RTL acceptance |
| R16 | Clinical content governance | Clinical register | Pending physician approval config | `BLOCKED_BY_APPROVAL` | Written approval of first aid, timer and follow-up |
| R17 | PFE T0/T1 outside SQLite | Research proposal | No PFE tables found | `IMPLEMENTED_PARTIALLY` | Boundary is present but no PFE implementation exists |
| R18 | Synthetic isolation | Demo seeder and is_synthetic fields | Migration 12 and seeder | `IMPLEMENTED_PARTIALLY` | Reset separation needs verification |
| R19 | Source-patient data minimisation | Nurse incident fields | source context status/ref null, no source identity field | `IMPLEMENTED_VERIFIED` | Source context is not currently a patient identity field |
| R20 | Role permissions | Auth boundaries | Five-role matrix | `IMPLEMENTED_PARTIALLY` | Real authentication/authorization remains absent |
| R21 | SQLite migration integrity | Migrations 1-12 | Migration tests exist | `PRESENT_BUT_UNVERIFIED` | Execution needed |
| R22 | Accessibility | Components/tests/reports | Many labels, dark/RTL work | `PRESENT_BUT_UNVERIFIED` | Physical-device acceptance after current changes |
| R23 | RTL | Localization/navigation | Direction providers and Arabic map | `PRESENT_BUT_UNVERIFIED` | Re-verify current working tree |
| R24 | Dark mode | Theme context/UI | System/light/dark support | `IMPLEMENTED_PARTIALLY` | Device and contrast verification |
| R25 | Repository hygiene | Git state | Dirty/generated/untracked state | `NOT_IMPLEMENTED` | Cleanup requires separate approval |
| R26 | Automated coverage | Test suites | Many test files | `PRESENT_BUT_UNVERIFIED` | No executed baseline |
| R27 | Android acceptance | Existing acceptance docs/APKs | Historical evidence only | `PRESENT_BUT_UNVERIFIED` | Re-execute on current HEAD modifications |
| R28 | PFE readiness | Research docs but no PFE study code | No T0/T1 tables or SDK | `NOT_IMPLEMENTED` | Requires a separate study environment and ethics decision |

## 12. Repository hygiene and preservation register

Preserve:

- User source modifications in `App.tsx`, database, screens and tests
- Existing SANAD logo assets and green theme
- Existing historical reports and test evidence
- Deleted `RespiBadge.tsx` for future ownership review
- Untracked work under `docs/`, `evidence/`, `src/` and `android/`
- Android APK, logcat, XML dump and screenshot evidence

Investigate:

- Whether untracked `evidence/` duplicates `docs/` reports
- Whether Android build/cache modifications came from prior builds
- Whether duplicate UI components are active or legacy
- Whether Supabase/TanStack dependencies are intentionally dormant
- Whether all 484 untracked files are tracked by a separate ignored policy
- Whether additional worktrees contain implementation differences relevant to future merging

No source or generated artifact was cleaned in this audit.

## 13. Verified defects and risks

1. **Academy is absent from functionality.** The education tab contains a notice and glossary only. `NurseJourneyScreens.tsx:258-280`.
2. **No exposure-specific first-aid branching.** The urgent first-aid screen is a fixed wash/rinse/antiseptic checklist, not a type-specific clinical branch. `NurseJourneyScreens.tsx:394-560`.
3. **Clinical content approval is unresolved.** Timer, antiseptic and follow-up sections all identify physician approval as pending. `clinicalProtocolConfig.ts:1-29`.
4. **The J0 and consultation workflow is nurse-editable.** `PersonalCareScreen.tsx:95-128` permits nurse status updates; clinical authority ownership is not approved in source.
5. **Local role switching is not production authentication.** `boundaries.ts:8-12` explicitly identifies this limitation.
6. **Automatic fixed follow-up schedules exist.** The clinician detail and config set J0/J15/M1.5/M3 intervals. They must remain clinician-configurable and cannot be represented as universal treatment decisions.
7. **Migration 12 is latest, with no Migration 13.** The proposed Academy/research tables do not exist.
8. **Test quality is unknown.** No test or typecheck command was executed.
9. **Working tree is heavily dirty.** 90 modified, 1 deleted and 484 untracked files create merge and rollback risk.
10. **Historical reports disagree with source only if unverified.** They are preserved, not used as implementation evidence.

## 14. Approval dependencies

Must be approved before clinical implementation:

- First-aid wash/rinse/antiseptic and timer content
- Fixed J0/J15/M1.5/M3 follow-up intervals
- J15 eligibility conditions
- Nurse versus clinician authority to record consultation/J0 outcomes
- Arabic and French clinical terminology
- Institutional patient/source-context privacy rules
- Academy content review and publication
- PFE ethics and institutional authorization

Can proceed without clinical approval:

- Academy navigation shell and generic model types
- Offline storage and progress architecture, if content remains placeholder
- Migration design, with explicit owner decision
- Test harness and regression coverage
- Route and role audit improvements
- Repository hygiene planning

Cannot proceed:

- Publishing clinical Academy modules
- Claiming PEP or eligibility recommendations
- Claiming T0/T1 score storage in SANAD
- Cleaning or discarding the dirty worktree

## 15. Revised implementation batch roadmap

The roadmap below starts with decision freeze and engineering foundations, not clinical publication.

### Batch 1: Decision freeze and clinical approval preparation

Objective: freeze Option A scope, role authority and clinical-content ownership.  
Likely files: `clinicalProtocolConfig.ts`, role boundaries, care-plan types/screens, master research register.  
Database: none unless approved.  
Dependencies: clinical reviewer, privacy owner, PFE supervisor.  
Acceptance: signed scope decision and unresolved items mapped.

### Batch 2: First-aid exposure-type safety branching

Objective: replace fixed generic content only after approval.  
Likely files: `NurseJourneyScreens.tsx`, `NurseIncidentCaptureScreen.tsx`, localization.  
Database: optional exposure subtype/first-aid branch fields.  
Blocked until: physician approval and Arabic/French copy.

### Batch 3: Independent Academy access/navigation

Objective: separate Academy entry from report/declaration workflow and preserve role access.  
Likely files: `AesGuardianTabNavigator.tsx`, `NurseJourneyScreens.tsx`, role boundaries.  
Owner decision: whether all five roles or only nurse/clinician can access.

### Batch 4: Follow-up notification routing

Objective: verify and harden care-plan reminder and clinician notification destinations.  
Likely files: notification resolver, reminder service and tests.  
Database: likely none initially.

### Batch 5: Exposure-record improvements

Objective: correct Option A data gaps and privacy/source-context handling.  
Likely files: incident capture/types/database.  
Database: migration only if schema change is required.

### Batch 6: Repository hygiene and Android accessibility foundations

Objective: inventory/segregate generated artifacts and preserve user work.  
Likely files: Android native/theme/component files.  
Dependencies: separate approved cleanup.

### Batch 7: Academy content architecture and local persistence

Objective: add offline content bundle and progress abstractions.  
Likely files: new `src/features/academy/`, migration 13 candidate.  
Database: decide only after PFE boundary review.

### Batch 8: Six activity renderers

Objective: implement the six approved activity types.

### Batch 9: Five-module Academy integration

Objective: integrate approved modules and approximately 19 lessons.

### Batch 10: French/Arabic content and glossary

Objective: bilingual parity, Arabic terminology and RTL verification.

### Batch 11: PFE research separation

Objective: keep T0/T1 outside SQLite and preserve synthetic isolation.

### Batch 12: Automated regression

Objective: execute and repair migrations, roles, navigation, Academy and accessibility tests.

### Batch 13: Android device/accessibility acceptance

Objective: re-run current-worktree physical acceptance, font scaling, RTL and TalkBack.

### Batch 14: Approved pilot and PFE evaluation

Objective: only after clinical, ethics and institutional approvals.

## 16. Unresolved owner decisions

1. Should all intended users access the Academy regardless of AES declaration or PFE participation?
2. Are `nurse` and `occupational_health_clinician` the final product roles, or should demonstration roles remain visible?
3. Which clinical authority may set consultation status, J0 status, J15 indication and milestone dates?
4. Is the existing J0/J15/M1.5/M3 sequence approved, or is it a prototype schedule?
5. What first-aid branching exists for percutaneous, mucocutaneous and other exposures?
6. Which five modules and approximately 19 lessons are canonical?
7. Should T0/T1 scores remain entirely external, and in which PFE system?
8. What is the production authentication and authorization architecture?
9. What level of synthetic data reset and learner-progress reset is required?
10. What clinical, ethics and institutional approvals exist or are still required?

## 17. Items explicitly deferred or excluded

- No implementation started.
- No migration 13 created.
- No PFE T0/T1 score implementation.
- No Academy content published.
- No clinical protocol approval inferred.
- No test suite executed.
- No Android build or APK installation.
- No source cleanup or deleted-file restoration.
- No Git mutation or dependency operation.

## 18. Final implementation-readiness assessment

**Repository baseline:** Strong technical foundation for declarations, roles, notifications, nurse capture and care workflows.

**Current limitation:** The audit is read-only and the working tree is heavily modified and untracked. A future implementation batch must begin with a clean baseline decision or an explicit preservation strategy.

**Safest next sequence:** freeze decisions and clinical ownership; then harden routes/reminders and exposure records; then add the Academy architecture; only publish clinical content after approval.

**No source code was modified. No dependencies were installed. No builds were executed. No Git mutations were performed. No files were deleted or moved.**
