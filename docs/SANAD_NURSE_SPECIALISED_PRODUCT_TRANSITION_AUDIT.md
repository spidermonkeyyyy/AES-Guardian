# SANAD Nurse-Specialised Product Transition Audit

## 1. Executive summary and revised product definition

**Audit Disposition: PASS**

**Revised product definition.** SANAD should become an offline-first nurse AES education and care companion: urgent, physician-validated first-aid guidance; a focused nurse-authored exposure record; orientation to in-person occupational-health care; a personal follow-up timeline; and structured, separately tracked learning. It must not be a HR workflow, incident approval system, clinical decision tool, remote-care service, or institutional surveillance/CAPA product.

**Decisions for subsequent phases**

| Decision | Recommendation |
|---|---|
| Principal user | Nurse / exposed healthcare worker; one coherent personal experience |
| Clinical role | Retain one restricted occupational-health physician/medical-referent role only for clinician-owned confirmations, protocol-dependent scheduling, and confidential clinical workflow |
| Other current roles | Remove `admin_reviewer` and `quality_staff` from product navigation and operational workflows; remove `tech_admin` from normal product navigation. Keep legacy role identifiers only as long as needed for safe migration/compatibility; separately protect any maintenance tooling |
| Target tabs | Five tabs: `home`, `education`, `report`, `care`, `profile`. Put urgent first aid above the fold on Home and expose it as an immediate action; do not make a form, sign-in or HR action a prerequisite |
| Clinical protocol | No content, exact timing, antiseptic, schedule or decision logic is shipped until approved and versioned by a supervising physician |
| Storage | Preserve SQLite; introduce new nurse, care-plan/milestone and education-progress domain data additively. Do not drop legacy tables as a side effect of hiding screens |
| Reminder scope | Persist due dates and show in-app reminders while the app runs/opens. Current dependencies do not provide OS local notification scheduling; do not promise background alarms without a separately approved native capability decision |

This is a product transition recommendation, not a clinical protocol validation. It is grounded in the inspected source at the required branch and commit. Existing architecture provides useful offline persistence, role checks, FR/EN/AR localization, RTL, theme and accessibility foundations, but its principal workflow is currently an exposed-professional declaration that enters administrative review; five synthetic roles and related OH/CAPA/surveillance workflows shape navigation. That conflicts with the stated nurse-centred product direction.

## 2. Physician-requirement traceability matrix

| Requirement | Observed source evidence | Gap / transition decision | Required physician approval |
|---|---|---|---|
| A1: Remove administrative accident-at-work workflows, HR approval/correction, CMI/AT paperwork, direct filing and medical care gated on review | `src/features/aes-guardian/screens/DeclarationFormScreen.tsx`, `AdminReviewQueueScreen.tsx`, `AdminReviewActionScreen.tsx`, `CorrectionResponseScreen.tsx`; `src/core/database/AesGuardianDatabase.ts` migrations 3–5; `src/core/database/types.ts` declaration/review types; current tab mapping in `src/navigation/AesGuardianTabNavigator.tsx` | Remove the review/correction prerequisite and HR-oriented features from the core product. The incident record becomes a nurse-owned care companion record, not administrative submission. No CMI/AT, filing, HR approval, inter-hospital billing, lab routing or institutional integration is present as a nurse care need. Administrative digitisation belongs only in a future-perspectives statement | Confirm clinical intake requirements and what, if any, administrative export is appropriate as a non-core future perspective |
| A1: No teleconsultation, remote diagnosis/prescription, automated PEP or automated clinical decision | `src/features/aes-guardian/screens/OhCoordinationDetailScreen.tsx`, `OhFollowUpEventScreen.tsx`; `src/core/database/types.ts` OH event taxonomy deliberately avoids lab values/diagnoses/PEP; `src/localization/index.ts`; `phase2d1-corrective-verification.test.ts` checks unsupported deadlines and prescription claims | Retain explicit education-only boundaries; physician role is for human-owned care coordination/milestone confirmation, not telemedicine or decision support. Never add PEP scoring, diagnosis or serology interpretation | Approve all educational clinical wording and confirm the explicit non-prescriptive boundary |
| A2: Immediate first aid warning and steps | `DeclarationFormScreen.tsx` is a five-step record wizard. `HelpGlossaryScreen.tsx` has eight general help sections, but source inspection found no dedicated urgent first-aid flow or validated wash/rinse/antiseptic checklist | Create a separately reachable urgent first-aid screen before incident capture. Display « Attention : ne pas faire saigner la plaie. » prominently, then only the approved sequence: wash with soap and water, rinse, apply the physician-approved antiseptic for the physician-approved duration. Record each step completed/not completed without inferring compliance or clinical risk | Physician must approve the exact wording, order, antiseptic and application duration before release |
| A2: Interactive 5-minute countdown, protocol caveat | Current `package.json` has no alarm/notification scheduling library; no first-aid timer exists in the inspected screens or database | A foreground 5-minute timer may be implemented only after approval. Label duration/protocol as pending physician confirmation until then. Handle pause/background/expiry honestly; do not let an app timer replace actual care or present it as validated treatment | Explicitly confirm whether 5 minutes is clinically correct, what action it times, and how interruptions are handled. Do not independently validate it |
| A3: Nurse incident capture | `DeclarationFormScreen.tsx` captures an incident date, type, department code, notes, circumstances, exposure description and protective-measures free text. `src/core/database/types.ts` `AesDeclaration` has `incident_date` but no dedicated time, anatomical location, device/mechanism, nurse activity or source context | Adapt to exact date and exact time; exposure type and protocol-required anatomical location; device/mechanism; nursing activity/circumstances. Avoid unnecessary free text and department/HR fields. Source-patient context only as a non-identifying reference and minimum clinically relevant context routed to authorised care; no names, identifiers or contact details | Approve required field set, exposure taxonomy, body-site categories, whether source context is necessary, and approved minimum content |
| A4: In-person occupational-health orientation and consultation confirmation | `CreateCoordinationScreen.tsx` and OH workflows exist, but coordination is initiated by `admin_reviewer`; `OhFollowUpEvent` categories include `consultation_recorded`; exposed users get a status-only coordination projection through `DeclarationCoordinationStatusScreen.tsx` | Make direct, clear orientation to in-person occupational-health physician/designated referent available to the nurse immediately after first aid and/or capture. Capture “consultation took place” with actor/source distinguished between nurse-entered confirmation and clinician confirmation | Validate wording, routing destination/contact process and who may assert each consultation status |
| A4: J0 serology completion, private results | No J0 serology-completion field or lab-result table in current schema. OH event notes are administrative and should not become lab result storage. `AesGuardianDatabase` blocks direct declaration retrieval for `oh_professional` and exposes limited projections by role | Add only completion status / date / provenance if approved; do not collect or surface lab values in nurse, HR, quality or supervisor views. If results are not needed for this product, do not store them | Confirm whether J0 completion is needed, data owner, permitted actors, exact representation and retention |
| A4: conditional J15; M1.5; M3 and personal timeline | No typed J0/J15/M1.5/M3 schedule or reminder plan in `src/core/database/types.ts`; OH coordination is a general acknowledgement/completion workflow. Existing notifications are synchronous in-app SQLite workflow events, not scheduled reminders | A physician-authorized plan must be instance-specific and context-sensitive. Support a conditional J15 milestone only when enabled by the approved protocol and source context; M1.5 and M3 only when approved for the case. Show planned vs completed milestones on a nurse personal timeline without exposing confidential notes/results | Approve interval definitions, date calculation, J15 eligibility rules, time zone/date semantics, cancellation/change rules and reminder text |

## 3. Proposed user roles and permissions

**Minimum viable operational role model: two roles, with a single nurse-first primary experience.**

| Target role | Can access | Must not access |
|---|---|---|
| `nurse` (principal) | Their own incidents; urgent educational first aid; care orientation; their own appointment/consultation confirmations and approved milestone status; own education progress; profile/preferences | Another nurse’s incident; clinician-only confidential fields; source-person identity; laboratory results; admin decisions; quality analytics or another user’s education results |
| `occupational_health_clinician` (restricted) | Assigned/authorised care case; clinician confirmation of consultation/milestone status; protocol-approved schedule/J15 activation; confidential fields only if a documented clinical workflow genuinely requires them | HR review, administrative correction, staff-wide surveillance/CAPA, unrelated nurse records, technical maintenance |

Do not expose a role switcher or synthetic account picker in the normal product. Current `src/core/auth/boundaries.ts` expressly says its `AuthContext` is not an authentication implementation; `src/core/auth/use-demo-role.ts` is an in-memory Zustand store with five hardcoded synthetic contexts and user IDs. Those are prototype mechanisms, not production identity. Any real release needs authenticated identities, secure session lifecycle, server/device authorization policy appropriate to its deployment, ownership/assignment checks at repository boundaries, and privacy review. A UI-hidden screen is not authorization.

`admin_reviewer`, `quality_staff`, and `tech_admin` must not appear as operational roles in the nurse-first application. Retire current administrative review and quality functions from product flows. Keep old role values only while they are needed to migrate/read existing local DBs safely; do not silently relabel old users as nurses or clinicians. A separate maintenance surface, if required, is not a clinical role and must not be reachable through the product’s ordinary navigation. Continue least privilege, purpose limitation, access logging, and testing, without describing the SQLite audit log as legally immutable.

## 4. Complete education-module architecture

Implement education as a separate domain from incident/care records. Completion, answers, scores and progress belong to the education profile, not to an incident, occupational-health case, employment record or clinical decision. `HelpGlossaryScreen.tsx` already defines eight generic expandable help sections, 14 glossary terms and FR/EN/AR rendering. Reuse its offline content pattern, but restructure and physician-review content rather than treating the existing HR workflow guide as approved nursing education. `Questionnaire`, `ProgressIndicator`, `CircleProgress`, and `AnimatedProgressCard` already provide composable learning/progress UI and accessibility-aware motion behavior.

| Pillar | Learning objective and format | Screen/components and interaction | Example knowledge check | Progress/localization | Physician gate |
|---|---|---|---|---|---|
| 1. Understanding AES | Explain the term, potential exposure routes and purpose/limits of SANAD. Short illustrated cards and glossary | `educationPillar` intro, `HelpGlossaryScreen` patterns, glossary search, labelled illustration | Select which scenario meets the locally approved AES definition; feedback explains scope, not personal risk | Store pillar viewed/complete and assessment attempt separately from care records; FR/EN/AR strings and terminology glossary | **PV-1:** physician validates definitions and any clinical distinctions |
| 2. Modes and circumstances of exposure | Recognise percutaneous and mucocutaneous exposure circumstances and distinguish non-exposure scenarios | Scenario cards, optional diagram, category choice; avoid severity score | Short case: identify route and what facts are missing | Translation-keyed scenario metadata, no real cases; per-locale completeness tests | **PV-2:** validate exposure categories and examples |
| 3. Standard precautions and prevention | Recall approved prevention concepts in the nurse’s workplace | Illustrated lesson, concise checklist, optional completion reflection | Match situation to the approved standard precaution; no incident-level risk scoring | Local learning progress only; no employer reporting | **PV-3:** infection-prevention/occupational-health review |
| 4. PPE and safe sharps handling | Identify approved PPE and safe sharps-handling principles | Step-by-step visual lesson; interactive “what would you do?” scenario | Choose the safe action in a sharps disposal scenario; feedback cites approved lesson | Do not imply equipment feature guarantees safety; FR/EN/AR review for PPE terms | **PV-4:** approve PPE/sharps instructions and localized terminology |
| 5. Immediate actions following exposure | Recall the approved immediate steps and distinguish education from care/prescription | Reuse `AesFormControl`, cards, checklist state, `AesConfirmDialog` if needed; link to urgent first aid; timer only behind approval | Order approved steps and identify the warning “do not make the wound bleed”; no diagnosis/PEP choice | Learning answers kept in `education_attempts`, not clinical records | **PV-5 — release blocker:** approve warning, sequence, rinse, antiseptic, duration and timer |
| 6. Medical consultation and prise en charge | Understand why to contact an in-person occupational-health physician/designated medical referent and what the app cannot do | Care-orientation explainer and contact/appointment navigation; no video consult | Choose the appropriate human point of care from locally approved choices | Never say the app diagnoses, prescribes or replaces clinician assessment; translated by clinical linguists/reviewer | **PV-6:** approve terminology, orientation path and boundaries |
| 7. Follow-up and surveillance | Understand case-specific planned milestones J0, conditional J15, M1.5 and M3 and how status is displayed | Personal timeline using `AesEventTimeline`; `CircleProgress`/`AnimatedProgressCard` only for education progress, not clinical risk | Determine whether a displayed milestone is planned, conditional, completed or awaiting confirmation from an example plan | Store the approved plan ID/version and planned/completed facts separately from education completion; reminders subject to platform capability | **PV-7 — release blocker:** approve all timing, date math and J15 activation conditions |
| 8. Knowledge assessments and clinical scenarios | Demonstrate learning through formative quizzes and scenarios; clearly separate score from care | `Questionnaire`, `ProgressIndicator`, result/review screen; retry and answer review | Multiple-choice, multi-select and short scenario with feedback; never recommend a treatment choice | `education_progress` + `education_attempts`; per-locale content parity; no consequence for incident/care access | **PV-8:** physician validates every clinical vignette, answer key and feedback |

**Localization/accessibility implementation requirements:** declare a complete translation map for every learning string in `src/localization/index.ts`; test parity for `fr`, `en`, and `ar`; review health terms by fluent clinical reviewers; use `useLayoutDirection`, text-alignment helpers and LTR isolation for dates/reference codes; use IBM Plex Sans, IBM Plex Sans Arabic and Readex Pro already declared in `src/theme/tokens/fontFamilies.ts`; respect `useTheme()`/`useAesThemePalette()`, WCAG AA contrast and reduced motion. Ensure every interactive control is at least 48 dp high, has a meaningful localized accessibility label/state, and is usable at supported font scaling.

## 5. Proposed screen/navigation architecture

`src/navigation/AesGuardianTabNavigator.tsx` currently maps different role-dependent components into five keys (`home`, `declare`, `followup`, `prevention`, `profile`); it is not one coherent nurse journey. Preserve `LiquidGlassNavigation.tsx`, its RTL reversal, selected-tab accessibility state, reduced-motion handling, safe-area layout and 48 dp minimum item sizing. Replace the role-dependent destinations with these nurse destinations:

| Target tab key | Label | Root screen | Core purpose |
|---|---|---|---|
| `home` | Accueil | `nurseHome` | Immediate action and first-aid entry, personal next step, quick path to care |
| `education` | Éducation | `educationHome` | Eight-pillar learning, search/glossary, progress |
| `report` | Signaler un AES | `incidentCapture` | Nurse’s own structured event capture, save/resume |
| `care` | Ma prise en charge | `personalCare` | Care orientation, consultation confirmation, personal timeline and approved milestones |
| `profile` | Profil | `nurseProfile` | Language/theme, privacy and app information, authenticated identity/session |

Use typed stack destinations (suggested names; preserve route parameter type safety): `urgentFirstAid`, `incidentCapture`, `incidentDetails`, `careOrientation`, `personalCare`, `educationPillar`, `educationLesson`, `educationAssessment`, `educationResults`, `privacyInformation`, and restricted clinician destinations `clinicianCareQueue`/`clinicianCareDetail`. `urgentFirstAid` must be available from Home with one immediate action and never depend on creating/submitting an incident or a clinician/admin approval. No deep link or notification payload can grant access; destination data loads must re-check current identity, ownership/assignment and role.

Consolidate appointment and follow-up into the `care` tab with segmented sections, not separate tabs. Do not carry `prevention` or institutional surveillance into normal navigation. Retain the current stack header direction utilities (`DirectionalStackBackButton.tsx`) and existing green identity/logo (`SanadLogo.tsx`); do not introduce RespiraCare or respiratory-monitoring branding.

## 6. Nurse AES journey (urgent-first flow end-to-end)

1. **Open Home:** show an always-visible, high-priority “Urgent exposure? First aid” action. It opens locally available, approved first-aid content immediately, irrespective of form completion, role switching or network. If protocol content has not been approved, do not present invented instructions; show a safe locally approved general orientation and contact a human clinician.
2. **First aid:** present the physician-approved warning and steps, explicit education-only boundary and (only if physician-approved) the interactive five-minute timer. Provide a checklist marking each action completed/not completed; “not completed” remains a factual entry, not a risk score. Give a clear in-person care orientation at this point.
3. **Record incident:** nurse enters exact date/time, route/type, protocol-required location, device/mechanism and nursing circumstances/activity. Validate completeness without blocking access to care. Autosave locally only with visible saved/error state; source-person fields are absent unless a physician confirms a minimum non-identifying need. No HR attestation, transmission or review queue.
4. **Orient to care:** provide the designated occupational-health physician/medical referent contact/path, appointment status and whether consultation took place. Keep nurse-entered confirmation distinct from clinician confirmation, with source/time provenance.
5. **Care plan:** show J0 completion as a status only if approved; planned and completed follow-up on a personal timeline. J15 is explicitly conditional on the approved protocol and source context; do not calculate it for every nurse. Display M1.5/M3 only when an authorised plan says they apply. Never expose laboratory results, clinician notes or interpretations in a nurse/HR/manager screen.
6. **Reminders:** store approved due dates offline and show reminders in-app at launch/focus. `in_app_notifications` today supports durable read/unread workflow events but not scheduled reminders. Do not claim OS background alerting; validate native capability, permission UX, timezone, reboot and delivery before promising it.
7. **Learn independently:** accessible 8-pillar education and optional final assessment. Preserve progress when care or incident state changes, and never make education completion a precondition to care.
8. **Exit/resume:** reopen only the current authenticated nurse’s records and education; if role/session changes, clear old screen state and reload under current access. Give recoverable offline/local-database errors without exposing internal IDs.

## 7. Existing-code disposition matrix (screens, components, core services, tests)

Dispositions are architectural recommendations; no implementation was performed. **RETAIN** keeps the existing responsibility; **ADAPT** changes its domain/content; **REMOVE** takes it out of the nurse-first operational product; **REPLACE** introduces a new target for a materially different responsibility; **DEFER** keeps it outside this transition unless a later validated need arises.

### Screens (`src/features/aes-guardian/screens/`)

| File | Disposition | Reason / destination |
|---|---|---|
| `AccessScreen.tsx` | ADAPT | Replace demo-entry presentation with a real, privacy-reviewed identity/session path if deployment requires sign-in; not needed to access urgent offline guidance |
| `AdminReviewActionScreen.tsx` | REMOVE | HR review and administrative decision loop are explicitly outside core product |
| `AdminReviewQueueScreen.tsx` | REMOVE | No HR queue or administrative review prerequisite |
| `AesGuardianProfileScreen.tsx` | ADAPT | Nurse profile/preferences, language/theme and privacy controls; remove five-role capability matrix and demo reset |
| `AesGuardianWorkspaceScreen.tsx` | REPLACE | Role-centric dashboard becomes nurse Home with immediate first-aid action |
| `CorrectionResponseScreen.tsx` | REMOVE | Administrative correction-response loop removed |
| `CreateCoordinationScreen.tsx` | REMOVE | Admin-initiated coordination removed; nurse self-orientation and clinician-owned care replace it |
| `DeclarationCoordinationStatusScreen.tsx` | ADAPT | Reframe as privacy-limited nurse personal care/milestone projection after schema and ownership redesign |
| `DeclarationDetailsScreen.tsx` | ADAPT | Personal incident detail; remove HR review history, administrative controls and unneeded free text |
| `DeclarationFormScreen.tsx` | ADAPT | Replace “declaration” semantics with structured nurse capture; exact date/time and approved fields; urgent care never waits for submission |
| `DeclarationListScreen.tsx` | ADAPT | Nurse-only personal incident history, secure ownership and safe empty/error states |
| `DemoAccountPickerScreen.tsx` | REMOVE | Synthetic account picker must not be a normal product credential flow; keep only in a clearly isolated research/demo build if still required |
| `HelpGlossaryScreen.tsx` | ADAPT | Retain useful offline expandable help/search and glossary mechanics; restructure into the approved 8 nursing education pillars and remove HR-centric content |
| `LanguageSelectionScreen.tsx` | RETAIN | Preserve FR/EN/AR; validate persisted preference, parity and Arabic RTL |
| `NotificationCentreScreen.tsx` | ADAPT | Convert eligible nurse-facing items to case-scoped reminder/status notices; no administrative/CAPA notices or clinical results; read state remains recipient-scoped |
| `OhCoordinationDetailScreen.tsx` | ADAPT | Restricted clinician-assigned case view; strip admin role and separate confidential clinician information from nurse projection |
| `OhCoordinationQueueScreen.tsx` | ADAPT | Restricted clinician care queue only if workflow is necessary; no HR-created gate |
| `OhFollowUpEventScreen.tsx` | ADAPT | Clinician confirmation of approved milestones; remove administrative narrative; no result/diagnosis/PEP content |
| `PreventionActionCreateScreen.tsx` | REMOVE | CAPA creation is not nurse care companion behavior |
| `PreventionActionDetailScreen.tsx` | REMOVE | CAPA detail outside target product |
| `PreventionActionRegisterScreen.tsx` | REMOVE | Internal quality register outside target navigation |
| `PreventionOverviewScreen.tsx` | REMOVE | Quality/CAPA overview outside target product |
| `PrototypeDisclaimerScreen.tsx` | ADAPT | Keep transparent academic/synthetic prototype and non-clinical disclaimer; align wording with nurse-care-companion boundaries |
| `SplashScreen.tsx` | ADAPT | Preserve SANAD brand and safe offline startup; urgent first aid should not be blocked by nonessential onboarding |
| `SubmissionConfirmationScreen.tsx` | REPLACE | Confirmation becomes “saved locally / care next steps,” not administrative transmission/submission |
| `SurveillanceDashboardScreen.tsx` | REMOVE | Staff-level aggregate surveillance is outside normal nurse-first product |

### Feature components (`src/features/aes-guardian/components/`)

| File(s) | Disposition | Reason |
|---|---|---|
| `AesButton.tsx`, `AesCard.tsx`, `AesScreenContainer.tsx`, `AesScreenHeader.tsx` | RETAIN | Existing accessible, themed primitives for new screens; verify 48 dp targets and contrast |
| `AesOptionCard.tsx` | RETAIN | Useful for exposure type and learning choices; localize and ensure selection accessibility |
| `AesStatusBadge.tsx`, `AesLifecycleVisual.tsx` | ADAPT | Reuse for safe care-plan statuses/learning only; remove administrative lifecycle vocabulary and never visually imply clinical risk |
| `AesRoundArrowButton.tsx` | RETAIN | Existing directional/action control; verify label, RTL and target size |
| `DashboardMetricCard.tsx` | ADAPT | May support non-clinical personal education progress only; do not use aggregate HR/CAPA metrics |
| `index.ts` | ADAPT | Re-export only maintained components/screens; remove unused administrative surfaces when migrated |

### Shared components, services and state

| File(s) | Disposition | Reason |
|---|---|---|
| `src/components/SanadLogo.tsx`, `AppIcon.tsx`, `AnimatedAppIcon.tsx` | RETAIN | Preserve original SANAD mark, icon registry, animated icon foundation and existing reduced-motion handling |
| `src/components/AppButton.tsx`, `AppCard.tsx`, `AppHeader.tsx`, `AppInput.tsx`, `AppText.tsx`, `AppTextInput.tsx`, `styled.ts` | RETAIN | Shared presentation primitives; validate language, dark/light palette, text scaling and 48 dp actionable controls |
| `src/components/RespiBadge.tsx` | REMOVE | Source search found no runtime use beyond its export in `src/components/index.ts`; remove the unused respiratory-oriented component/export rather than carrying misleading branding |
| `src/components/index.ts` | ADAPT | Keep exports for retained/adapted components; remove obsolete public exports only after reference audit |
| `src/components/saved/AesCalendar.tsx`, `AesDatePicker.tsx`, `dateOnly.ts` | RETAIN | Reuse for exact date/local date handling; add a separately validated time input and timezone semantics |
| `src/components/saved/AesConfirmDialog.tsx`, `AesFormControl.tsx`, `AesToast.tsx`, `Alert.tsx`, `Empty.tsx` | RETAIN | Reusable accessible confirmations, validation, recoverable status/error and toast primitives |
| `src/components/saved/AesEventTimeline.tsx` | ADAPT | Reuse for nurse milestone timeline; ensure only nurse-permitted fields are projected |
| `src/components/saved/Questionnaire.tsx`, `ProgressIndicator.tsx` | RETAIN | Compound assessment and wizard components; use for education and structured capture without coupling to medical state |
| `src/components/saved/CircleProgress.tsx`, `AnimatedProgressCard.tsx` | ADAPT | Restrict progress values to education completion; no treatment response, risk score or medical outcome visualization |
| `src/components/saved/AesSearchBar.tsx` | RETAIN | Reusable locally searchable education/glossary control |
| `src/components/saved/AesPagination.tsx` | DEFER | Preserve if a real long local list requires it; not required for initial nurse flow |
| `src/core/database/DatabaseService.ts`, `NativeSQLiteAdapter.ts` | RETAIN | Keep SQLite as authoritative offline persistence; evaluate backup/encryption threat model separately |
| `src/core/database/AesGuardianDatabase.ts` | ADAPT | Maintain historical migration/read support; add nurse/care/education repositories and role/ownership guards; remove old workflow APIs only after compatibility and data-retention review |
| `src/core/database/types.ts` | ADAPT | Add typed nurse/care/education state; deprecate HR/CAPA concepts; never conflate clinical status with education progress |
| `src/core/database/demo-scenario-seeder.ts` | REPLACE | Replace production-style multi-role seed with clearly synthetic, minimal nurse/clinician test/demo fixtures, isolated from real-user mode |
| `src/core/database/capa-operation-utils.ts` | REMOVE | CAPA-only operation identity/hash support leaves product when CAPA workflow is retired; retain generic security primitive only if another reviewed use exists |
| `src/core/database/index.ts` | ADAPT | Keep local SQLite initialization and explicit seeding mode; do not auto-seed synthetic operational records into a real-user release |
| `src/core/auth/boundaries.ts`, `use-demo-role.ts`, `src/core/auth/index.ts` | REPLACE | Existing role store is demonstrative, not authentication. Define nurse and restricted clinician permissions over authenticated identities; revalidate access at repository/data boundary |
| `src/core/audit/AuditLogger.ts` | ADAPT | Retain privacy-minimal local operational audit trail; never log clinical content; state plainly that records are not immutable, signed or tamper-proof |
| `src/navigation/AppNavigator.tsx`, `routes.ts` | ADAPT | Replace obsolete stack destinations with typed nurse-first routes and restricted clinician stack; preserve route validation and RTL header behavior |
| `src/navigation/AesGuardianTabNavigator.tsx`, `LiquidGlassNavigation.tsx` | ADAPT | Retain visual navigation primitive; replace role-dependent destinations with exact five target tabs |
| `src/navigation/DirectionalStackBackButton.tsx` | RETAIN | Keep localized back labels and RTL placement |
| `src/features/aes-guardian/navigation/notification-navigation-resolver.ts` | REPLACE | Current resolver maps 11 admin/OH/CAPA events; replace with allowlisted care/reminder targets, current identity and case authorization checks |
| `src/localization/index.ts`, `demoNarratives.ts`, `search.ts` | ADAPT | Preserve translation APIs, locale state, RTL helpers and FR/EN/AR; rewrite HR workflows and demonstration narratives; clinical translations need review |
| `src/theme/ThemeContext.tsx`, `SanadUiKittenProvider.tsx`, `useAesThemePalette.ts`, `src/theme/tokens/**` | RETAIN | Preserve system-driven themes, palette, token and bilingual typography foundations; audit every new surface in light and dark |
| `App.tsx`, `index.js`, `src/features/aes-guardian/index.ts` | ADAPT | Preserve providers, SQLite startup, error handling and branding; remove unneeded demo/legacy exports after consumers are migrated |
| Android `SanadSecureRandomModule.java` / `SanadSecureRandomPackage.java` | RETAIN | Existing secure-random native capability; do not remove or assume it supplies local alarms or encrypted storage |

### Persisted tables and types

Current declared tables in `src/core/database/AesGuardianDatabase.ts` migrations v1–v10 are `schema_versions`, `demo_users`, `aes_declarations`, `audit_events`, `administrative_reviews`, `correction_responses`, `oh_coordinations`, `oh_follow_up_events`, `prevention_actions`, `in_app_notifications`, and `capa_creation_operations`.

| Table / type family | Disposition | Safe transition rule |
|---|---|---|
| `schema_versions` / `SchemaVersion` | RETAIN | Migration ledger; append only, do not rewrite history |
| `demo_users` / `DemoUser`, `AesGuardianRole` | ADAPT | Keep legacy rows/role values while referenced; introduce correct authenticated identity mapping rather than role relabelling; cleanup only after migration, FK and retention signoff |
| `aes_declarations` / `AesDeclaration`, `AesIncidentType`, `DeclarationStatus` | ADAPT | Existing incident fields are incomplete for nurse capture and coupled to submission statuses; map deliberately to new nurse incident records, preserve provenance and legacy IDs during migration |
| `audit_events` / `AuditEvent` | RETAIN, then ADAPT | Preserve local trace/retention policy; not legally immutable. Add new event types only with data-minimizing content |
| `administrative_reviews` / `AdministrativeReview`, `ReviewOutcome` | DEFER legacy read, then REMOVE after retention review | No new operational writes once HR review is retired. Do not drop: `correction_responses` references it and existing records/history may be subject to retention obligations |
| `correction_responses` / `CorrectionResponse` | DEFER legacy read, then REMOVE after retention review | No new correction workflow; retain while linked records/data are needed, resolve foreign keys and export/retention before any deletion |
| `oh_coordinations` / `OhCoordination`, `AdminOhCoordinationSummary`, `ExposedOhCoordinationSummary`, `OhCoordinationStatus/Reason` | ADAPT or legacy-read | Current role projections and coordination reasons need replacement with case assignment and medically approved care-plan abstractions. Preserve existing rows until mapped/retention approved |
| `oh_follow_up_events` / `OhFollowUpEvent`, `OhFollowUpEventCategory` | ADAPT | Reuse only as migration source if event semantics fit; preserve authored-by provenance; no narratives/results; new typed milestone plan should avoid unsafe inference from generic event strings |
| `prevention_actions` / CAPA types | DEFER legacy read, then REMOVE after dependency review | Not part of nurse care workflow. It has creator/user relationships and audit/history consumers; hide/retire writes first and never assume screen deletion makes rows safe to drop |
| `in_app_notifications` / `InAppNotification`, notification event/entity types | ADAPT | Preserve offline read state only if nurse reminder/status utility remains. Existing event/entity CHECK constraints and routing are admin/OH/CAPA-specific; additive replacement and deprecation must consider FK recipient rows, unread counts and read timestamps |
| `capa_creation_operations` / `CapaCreationOperation` | DEFER then REMOVE after reconciliation | Resolve pending/unacknowledged operations before retiring; preserve idempotency/recovery evidence and linked `prevention_actions`; do not strand pending durable operations |
| `MutationResult`, query/transaction types, `Surveillance*`, CAPA operation types | ADAPT/REMOVE by consumer | Keep generic transaction/query infrastructure; retire surveillance/CAPA domain types when references and stored-data plan are safely closed |

**`src/core/database/types.ts` type-level disposition detail**

| Types | Disposition | Rule |
|---|---|---|
| `QueryRow`, `MutationResult`, `QueryResult`, `SchemaVersion`, `SqlQueryExecutor`, `TransactionExecutor`, `TransactionalDatabase`, `DatabaseOptions` | RETAIN / ADAPT | Keep persistence contracts; replace `QueryRow = any` with bounded typed rows during implementation without broadening this audit |
| `SeedResult`, `ResetDemoScenarioResult` | ADAPT / REMOVE | Seed result belongs to isolated demo fixtures; reset result must not remain a production-user database reset API |
| `AesGuardianRole`, `DemoUser` | REPLACE / ADAPT | Replace five-role demo identity with authenticated nurse and restricted clinician; retain old role model for legacy migration only |
| `DeclarationStatus`, `AesDeclaration`, `AesIncidentType`, `AES_INCIDENT_TYPES` | ADAPT | New typed nurse incident entity and independent incident lifecycle; explicitly reassess unverified legacy category |
| `ReviewOutcome`, `REVIEW_OUTCOMES`, `AdministrativeReview`, `CorrectionResponse` | REMOVE from active domain / DEFER legacy | No HR review or correction transitions; historical types remain available only to migration/read compatibility |
| `OhCoordinationStatus`, `OH_COORDINATION_STATUSES`, `OhCoordinationReason`, `OH_COORDINATION_REASONS`, `OhFollowUpEventCategory`, `OH_FOLLOW_UP_EVENT_CATEGORIES`, `OhCoordination`, `OhQueueFilterOptions`, `ExposedOhCoordinationSummary`, `AdminOhCoordinationSummary`, `OhFollowUpEvent` | ADAPT | Replace role-specific coordination abstractions with assigned case, safe nurse projection and clinician-owned typed milestone plan; preserve legacy read mapping |
| `AuditEvent` | RETAIN / ADAPT | Local minimal operational audit; no sensitive narratives or immutability guarantee |
| `SurveillanceFilters`, `SurveillanceDashboardMetrics` | REMOVE from active domain | Staff-level surveillance dashboard is out of core scope |
| `PreventionActionStatus`, `PREVENTION_ACTION_STATUSES`, `PreventionActionType`, `PREVENTION_ACTION_TYPES`, `ContributingFactorCategory`, `CONTRIBUTING_FACTOR_CATEGORIES`, `PreventionAction`, `CreatePreventionActionInput`, `PreventionActionFilters`, `PreventionOverview`, `PreventionActionDetail` | REMOVE from active domain / DEFER legacy | CAPA is outside target; preserve old rows and migration compatibility until approved disposal |
| `CapaCreationOperationStatus`, `CapaCreationOperation` | DEFER then REMOVE | Reconcile durable pending/committed/acknowledgement state before retiring CAPA operation code |
| `NotificationEventType`, `NOTIFICATION_EVENT_TYPES`, `EVENT_RECIPIENT_ROLE`, `NotificationEntityType`, `NOTIFICATION_ENTITY_TYPES`, `InAppNotification`, `CreateNotificationInput`, `NotificationFilters` | ADAPT | Replace old role/workflow events with purpose-limited nurse reminder/status types; retain recipient scoping, idempotency and persisted read state where used |

**Destructive-migration warning.** Existing migrations v2, v3 and v5 rebuild/drop tables (v2 role filtering/drop, v3 declaration rebuild/drop, v5 declaration rebuild/drop); initialization also repairs `audit_events` via a temporary `audit_events_fixed` table. Future transition migrations must be append-only and reviewed with real-file backup/restore and foreign-key tests. Do not use a screen or TypeScript type disposition as a database deletion authorization.

### Existing test suites (70 files under `src/**`)

The baseline cited by the prior project work is 71 Jest suites / 1,484 tests; direct source inventory found 70 test files under `src`. The distinction is reported rather than inferred. Keep tests that protect generic foundations; adapt tests tied to the changed workflows; retire product behavior that is explicitly removed only after migration/data compatibility coverage exists.

| Test file(s) | Disposition | Target |
|---|---|---|
| `src/components/__tests__/aes-confirm-dialog.test.tsx`, `aes-date-picker.test.tsx`, `aes-event-timeline.test.tsx`, `aes-form-control.test.tsx`, `aes-pagination.test.tsx`, `aes-toast.test.tsx`, `AnimatedAppIcon.test.tsx`, `AppIcon.test.tsx`, `saved-components.test.tsx`, `saved-progress-components.test.tsx`, `saved-questionnaire-components.test.tsx` | RETAIN / ADAPT | Keep component interaction, accessibility, date and reduced-motion tests; adapt timeline/progress fixtures away from medical outcome claims |
| `src/core/auth/__tests__/boundaries.test.ts` | REPLACE | Test authenticated nurse/clinician least privilege, user ownership, case assignment, session changes and no admin/quality/tech operational access |
| `src/core/database/__tests__/audit-repair.test.ts`, `database-service.test.ts`, `database.test.ts` | RETAIN / ADAPT | Preserve SQLite initialization, transaction, repair and generic service guarantees |
| `src/core/database/__tests__/migration5.test.ts`, `migration6.test.ts`, `migration7.test.ts`, `migration8.test.ts`, `migration9.test.ts` | RETAIN | Keep historical migration/upgrade fixtures permanently; add v10-to-v11 and file-backed upgrade/rollback tests, rather than deleting old migration evidence |
| `src/core/database/__tests__/file-backed-workflow-persistence-wave9.test.ts`, `workflow-integration-wave8.test.ts` | ADAPT | Replace old domain scenario with file-backed nurse incident, care plan, milestone and segregated education progress persistence |
| `src/core/database/__tests__/capa-operation-entropy.test.ts`, `capa-operation-idempotency.test.ts` | REMOVE after CAPA retirement / migration coverage | CAPA-only operation semantics no longer product behavior; continue testing any shared secure-random API if reused |
| `src/core/database/__tests__/demo-notification-seeding.test.ts`, `notification-workflow-hardening.test.ts`, `notification-workflow.test.ts`, `notifications.test.ts` | REPLACE | Validate new reminder ownership, safe content, persisted read/unread state and no scheduled-notification claims; keep DB migration compatibility coverage |
| `src/core/database/__tests__/demo-reset.test.ts` | REMOVE from production scope | Production must not expose synthetic full-database reset; if a demo-only reset remains, isolate and test its FK-safe behavior in demo target |
| `src/features/aes-guardian/__tests__/admin-review-batch5-acceptance.test.tsx`, `admin-review-workflow.test.tsx`, `correction-workflow.test.tsx` | REMOVE | Retire HR queues, decisions and correction loop; preserve old row migration tests elsewhere |
| `src/features/aes-guardian/__tests__/capa-workflow-integration.test.tsx`, `prevention-action-create-ui.test.tsx`, `prevention-action-detail-ui.test.tsx`, `prevention-action-register-ui.test.tsx`, `prevention-action-workflow.test.ts`, `prevention-overview-ui.test.tsx`, `surveillance-dashboard-ui.test.tsx`, `surveillance-dashboard.test.ts` | REMOVE | CAPA and staff surveillance are explicitly outside target core |
| `src/features/aes-guardian/__tests__/declaration-coordination-status.test.tsx`, `oh-coordination-batch6-acceptance.test.tsx`, `oh-coordination-detail-screen.test.tsx`, `oh-coordination-workflow.test.ts` | ADAPT | Verify clinician-only fields/actions, nurse safe projection, appointment confirmation provenance and milestone authorization; remove admin-created gate |
| `src/features/aes-guardian/__tests__/declaration-list-details-batch4.test.tsx`, `declaration-list-migration.test.tsx`, `declaration-workflow.test.tsx` | ADAPT | Nurse-owned incident capture/history, exact date/time, allowed field validation, offline resume, safe errors and no HR submission |
| `src/features/aes-guardian/__tests__/wave1b-workflow-continuity.test.tsx`, `wave2-date-and-register-search.test.tsx`, `wave3-draft-continuity-ownership.test.tsx` | ADAPT | Retain race/ownership/date lessons; replace declaration/CAPA-specific acceptance with nurse incidents and real auth context |
| `src/features/aes-guardian/__tests__/help-glossary-profile.test.tsx`, `phase2d1-corrective-verification.test.ts`, `phase2d1-2-final-verification.test.ts` | ADAPT | Rebuild as physician-approved content/version safety, 8-pillar FR/EN/AR parity, removal of administrative claims and audit disclaimers |
| `src/features/aes-guardian/__tests__/notification-centre.test.tsx`, `notification-e2e-journeys.test.ts`, `notification-localization.test.ts`, `notification-navigation.test.ts` | REPLACE | Test case-scoped reminder/status deep links, current authorization, missing/stale target recovery, read state, locale and no private clinical payloads |
| `src/features/aes-guardian/__tests__/onboarding-demo-entry.test.tsx` | REPLACE | Nurse-first entry, locale selection, offline startup and urgent content accessibility; demo picker only in isolated demo configuration |
| `src/features/aes-guardian/__tests__/prevention-date-format.test.ts` | RETAIN if shared; otherwise DEFER | Reuse only if date semantics apply to care milestones; otherwise replace with approved due-date/timezone calculations |
| `src/features/aes-guardian/__tests__/theme-aware-components.test.tsx`, `theme-foundation.test.ts` | RETAIN | Keep theme responsiveness and contrast requirements for all new nurse/clinician surfaces |
| `src/features/aes-guardian/__tests__/workspace-integration.test.ts`, `workspace-screen.test.tsx` | REPLACE | Remove role-carousel assumptions; test nurse Home, immediate urgent entry, role-appropriate restricted clinician access |
| `src/hooks/__tests__/useTriggerOnRisingEdge.test.tsx` | RETAIN | Generic hook behavior |
| `src/navigation/__tests__/AesGuardianTabNavigator.test.tsx` | REPLACE | Assert exact five nurse tabs and non-navigation of admin/quality/tech roles |
| `src/navigation/__tests__/DirectionalStackBackButton.test.tsx`, `LiquidGlassNavigation.test.tsx` | RETAIN / ADAPT | Keep RTL back placement, labels, selected state and accessible 48 dp tab controls; update five keys |
| `src/theme/__tests__/bilingual-typography.test.tsx`, `SanadUiKittenProvider.test.tsx` | RETAIN | Preserve language font mapping and theme provider tests |
| `src/features/authentication/__tests__/auth-store.test.ts` | ADAPT | Replace demo identity assumptions with real session lifecycle contract and fail-closed state; keep only if this store becomes the approved auth integration |

## 8. Database and state-machine transition analysis (MIGRATIONS v1–v10 assessment + proposed v11+ additive plan)

| Migration | Current contents | Disposition |
|---|---|---|
| v1 | `schema_versions`, initial demo users, minimal `aes_declarations`, `audit_events` | Historical base; retain exact migration |
| v2 | Rebuild `demo_users` for five roles, filters incompatible old role rows, drops old table, inserts synthetic role users | Historical only; do not repeat role conversion or assume every persisted record has a valid current owner |
| v3 | Rebuild `aes_declarations` with incident fields and indexes | Historical only; date is a single string field and there is no dedicated time/location/device model |
| v4 | `administrative_reviews` and indexes | Stop new operational writes; retain existing records until retention and FK review |
| v5 | Rebuild declaration status enum and create `correction_responses` with indexes | Keep legacy correction history; no future HR correction state machine |
| v6 | `oh_coordinations` and `oh_follow_up_events` with role-workflow indexes | Source for assessed care data, not a complete plan/milestone model; do not silently reinterpret generic events |
| v7 | `prevention_actions` CAPA table and indexes | Retire operational feature; preserve rows until CAPA references/history retention and FK plan approved |
| v8 | `in_app_notifications` with event/entity CHECK constraints, recipient, read timestamp and idempotency key | Existing local workflow notifications; adapt or introduce separately typed nurse reminders with no remote service assumption |
| v9 | Durable CAPA creation-operation payload/hash and linked row | Reconcile pending/committed/unacknowledged records before stopping writes or removing CAPA services |
| v10 | `acknowledged_at` for committed CAPA operations | Preserve historical upgrade behavior; no new CAPA write logic in future product |

**Proposed future additive path (not implemented):**

- **v11 — nurse incident foundation:** new typed nurse incident table with owner identity, exposure date/time (unambiguous local offset/timezone policy), approved exposure category, optional approved anatomical site, device/mechanism, nursing activity, first-aid completed/not-completed flags, created/updated provenance and explicit draft/saved state. Add checks/indexes/FKs. Do not add a source-patient name/ID; any authorized non-identifying reference needs physician/privacy approval.
- **v12 — care plan and milestone model:** separate clinician-owned plan/version and milestone rows for J0, conditional J15, M1.5 and M3. Persist applicability reason/authorization and due date only as necessary; state is `planned`, `completed`, `not_applicable`, or `deferred` with provenance and actor. Nurse projection excludes clinician-only notes and any results. Do not store laboratory values or interpretation in any new table.
- **v13 — education data isolation:** independent education module/catalog version, per-pillar completion and quiz attempts/answers/score. Enforce learner ownership and do not FK learning progress to an AES incident or care case. Store no clinical encounter facts in learning attempts.
- **v14+ — reminder/read-state evolution only if approved:** decide whether current SQLite in-app notifications can represent schedule prompts safely or a dedicated local reminder table is needed. A table containing due date alone is not OS background scheduling. Keep reminder payloads minimum-data; never place clinical results, source context or internal IDs in visible notification text.

Each migration must be append-only, transactional, idempotency-tested where practical, and exercised against an actual file-backed SQLite DB with foreign-key checks, crash/rollback simulation, old schema upgrade, repeated initialization, and restoration from a pre-migration copy. Do not increment version numbers until data ownership, field definitions and physician approval are settled. Any deletion/archival is a separately approved data lifecycle operation—not part of UI cleanup.

Current declaration status transitions in `AesGuardianDatabase.ts` encode draft → submitted → administrative review/correction/resubmission/closed. Prevention has a separate proposed/in-progress/completed/cancelled machine. OH uses pending-acknowledgement → acknowledged → completed/cancelled. The new care plan must not inherit those workflows: define a minimal per-milestone state machine with clinician/nurse source provenance, conditional applicability and no automatic clinical conclusions.

## 9. Security and medical-confidentiality assessment

- **Offline-first:** `src/core/database/index.ts` initializes `aes_guardian.db`; `DatabaseService.ts` uses `@op-engineering/op-sqlite`, enables WAL and foreign keys, and provides transactions. This is a local SQLite architecture. Source search found no Supabase, `fetch`, axios, WebSocket or HTTP use under `src`; `@supabase/supabase-js` is nevertheless declared in `package.json`, so separately confirm whether it is intentionally unused before a later dependency decision. No cloud integration should be introduced by this transition.
- **No alarm guarantee:** dependencies include React Native, Reanimated, navigation, SQLite, AsyncStorage and UI libraries, but no push/local notification scheduling package. Native Android modules are `MainActivity`, `MainApplication`, `SanadSecureRandomModule` and its package; there is no observed alarm/notification module. Foreground timer/reminder UI is not a background notification capability.
- **Synthetic-only current identity:** `use-demo-role.ts` stores a synthetic role in memory. Role checks and local DB user IDs are useful for a prototype boundary but do not establish production identity. Never treat role-switch UI as authorization; migrate to authenticated principal and repository-level owner/assignment authorization.
- **Least privilege exists but is product-misaligned:** `boundaries.ts` denies `tech_admin` clinical/review access, and DB methods enforce role/user checks and role-specific OH projections. Preserve and retest these principles with the smaller role model. `quality_staff` is designed for de-identified aggregate access and should have no nurse-record route after transition.
- **Data minimization:** no `lab_results` table or dedicated source-patient data model was found. Keep that absence; do not introduce results or identifiers for convenience. A care schedule should store milestone completion, not the result that led to a clinician decision. Minimize notes; clinician-only notes, if necessary, must have a distinct type/table, access path and retention policy.
- **Notification privacy:** current notifications are SQLite rows scoped to a recipient, canonical event type/entity, read state and idempotency key; resolver revalidates the active context, persisted role and recipient ownership. Preserve these technical protections if adapting reminder navigation; visible content must be generic and not disclose diagnosis, results, source-person context or role-only details.
- **Encryption/backup:** inspected SQLite setup enables WAL and foreign keys; these do not constitute encryption at rest. The source does not establish DB encryption, key lifecycle or encrypted backup behavior. Complete a platform threat model and privacy review before storing real sensitive records; do not claim protection not evidenced by implementation.
- **Audit:** `src/core/audit/AuditLogger.ts` explicitly says local records are not legally immutable, cryptographically signed or tamper-proof. Preserve that honest framing. Do not log full incident payload, patient details, lab data or free-text clinical content; allow authorized retention/export/clearance under a defined policy.
- **Synthetic content:** `demo-scenario-seeder.ts` seeds synthetic data outside test mode; clearly isolate demo records from real-user mode and never seed sample patient/care data into a real account.
- **UI/privacy:** mask private information in notifications, app-switcher previews if applicable, and shared devices; clear stale screen state when identity changes; require data-load authorization at the repository boundary; ensure nurse/clinician access distinctions survive deep links and offline cache reads.

## 10. Proposed migration phases and dependencies (Phases 1–4 aligned cleanly)

Separate presentation/navigation work from schema/domain work. No schema removal may precede a referential/data retention plan.

| Phase | UI/navigation work | Domain/schema work | Dependency / exit gate |
|---|---|---|---|
| 1 — Roles & Nav | Establish nurse-first Home and five tabs; remove admin/quality/tech from normal navigation; preserve a restricted clinician surface; ensure urgent action is immediately reachable | Define role/identity and authorization contracts first; initially no destructive schema edits. Inventory persisted users/legacy rows and consumers | Approved product owner role decision, real-auth scope, privacy model, route access matrix, data retention/FK inventory; tests prove no alternate/deep-link bypass |
| 2 — Urgent First Aid & Incident Capture | Add urgent guidance screen and timer only after approval; restructure nurse incident capture and save/resume; add exact date/time and approved fields | Additive nurse incident schema and repositories; explicit compatibility strategy for `aes_declarations`; no HR/CMI/AT fields in new writes | **Physician must approve** steps, warning, antiseptic/duration/timer and capture fields; failure-safe offline-first flow; data export/restore and migration tests |
| 3 — Care Orientation & J0/J15/M1.5/M3 Timeline/Reminders | Add in-person care orientation, nurse confirmation, personal timeline and reminder UI; restricted clinician confirmation interface | Additive care plan/milestone schema with plan version, conditional J15, source and completion provenance; no lab results; reminder persistence is not background scheduling | Physician approves schedule rules/J15 logic; data confidentiality and actor separation reviewed; native background reminder capability assessed separately before any alarm claim |
| 4 — 8-Pillar Education & Final Test/APK Acceptance | Build eight education pillars, assessments and completion experience; FR/EN/AR RTL, light/dark, accessibility and offline acceptance | Add isolated education catalog/progress/attempt persistence; no linkage to medical case; resolve legacy tables only under approved migration/retention policy | Every clinical lesson/question approved and versioned; translation and accessibility acceptance; file-backed migration/regression suite; APK acceptance in all supported roles/locales/themes |

Retire UI features first only after routes and consumers are migrated. Keep old types/repository methods behind a clearly deprecated compatibility boundary during data migration; no test gets removed before equivalent file-backed legacy-data and authorization coverage exists. Subsequent implementation phases must not expand to remote integrations, push systems, HR digitisation or protocol automation.

## 11. Test and acceptance strategy

**Do not run existing tests during this read-only audit.** Future implementation acceptance should include:

- **Physician content gate:** release checklist keyed to PV-1…PV-8; content version, approver, approval date and localization approval; tests reject unapproved/empty clinical content in production configuration. The 5-minute duration and J15 condition must not default to approved values.
- **Urgent pathway:** from cold launch/offline, Home → first aid in one action; no sign-in/form/HR gate; checklist records done/not done; timer start/pause/expiry tests only after approval; app interruption, rotation, reduced-motion and recoverable failure cases.
- **Incident capture:** exact date/time round-trip/time-zone behavior, required/optional approved fields, no PII, ownership-bound save/resume, duplicate taps, draft crash recovery, no “submitted to HR” transitions.
- **Role/privacy:** test with real file-backed SQLite and authenticated principal fixtures. Nurse owns only own incident and safe milestone projection; clinician only assigned/authorized case and approved confidential fields; no HR/quality/tech access; role/session switching invalidates stale screens and in-flight loads; deep links never bypass authorization.
- **Care plans:** J0 completion status without results; J15 only when explicitly applicable in approved plan; M1.5/M3 exact schedule behavior; nurse-entered vs clinician-confirmed provenance; changed/cancelled plan handling; no schedule inference from untrusted source context.
- **Reminder/read state:** offline persistence, due-date display, current-context resolution, stale/missing record safe fallback, read/unread/unread-count consistency, repeated tap idempotency. Validate no OS-delivery claim unless native capability is separately built and accepted.
- **Migration:** v10 file-backed DB upgrade, rollback/failure recovery, existing FK relationships/history, no unintended drop/truncation, test repeated startup, pending CAPA operation reconciliation, orphan check and audit-ledger integrity. Keep v1–v10 historical migration suites.
- **Education:** eight pillars and complete FR/EN/AR key parity, accessible Questionnaire role/state, result privacy and segregation from care tables, learning progress unaffected by incident deletion/status.
- **Localization/accessibility/theme:** FR/EN/AR (including RTL direction, chevrons, mixed LTR codes/dates), light/dark contrast, 48 dp hit targets, reduced motion, large text supported by project scope, meaningful localized labels and error announcements. Manual device acceptance remains required.
- **Offline/security:** confirm zero network dependency in urgent and care flows; verify local DB file/backup threat model, secure identity, data minimization, audit log redaction and no private payload in logs/notification text.

**Suite disposition execution rule:** carry forward the explicit RETAIN/ADAPT/REMOVE/REPLACE/DEFER mapping in Section 7. Do not mass-delete tests based on feature removal: migration, FK, local storage, theme, locale, accessibility, race/ownership and notification authorization invariants remain relevant.

## 12. Risks, unresolved clinical questions, and decisions requiring physician approval

1. **First-aid protocol is not verified by this audit.** Is the exact warning and sequence approved for the applicable jurisdiction and workplace? Which antiseptic and duration? What precisely does “5 minutes” time? What if the timer is interrupted? No implementer should answer these independently.
2. **Exposure taxonomy:** are current percutaneous/mucocutaneous types sufficient? Is anatomical site required, and which options avoid unnecessary sensitive detail? Current legacy `sexual_assault` type is explicitly marked unverified/backwards compatibility in `types.ts`; do not carry it forward without explicit clinical approval.
3. **Source context:** does the clinical workflow need any source-patient context at all? If yes, what minimum non-identifying reference/context is necessary, how is it authorized, and what is the retention period? Do not create patient names/identifiers on assumption.
4. **Consultation authority:** can the nurse record their own consultation occurred, or must a clinician confirm? Define reconciliation when they disagree and who may see the difference.
5. **Serology:** is J0 completion needed as a status? Who may mark it? Must any test/result exist in SANAD? Recommendation is no result storage or interpretation unless a separate approved clinical purpose and data model are formally authorized.
6. **Schedule:** what starts J0; are J15, M1.5 and M3 required or conditional; what source context switches J15 on/off; how are missed, moved, duplicate or interrupted milestones represented? Resolve timezone/calendar semantics before calculating due dates.
7. **Reminder capability:** current app has no OS scheduled local notification library. Decide whether foreground-only in-app reminders meet user need or whether a native feature should be evaluated in a later approved scope. Permission, reboot, time changes and privacy-on-lock-screen behavior all need acceptance.
8. **Identity/security:** demo roles are synthetic and not user accounts. Define authentication, offline unlock, device loss, shared-device session timeout, encryption-at-rest and backup policy before real data. Local SQLite/WAL alone does not establish encryption.
9. **Legacy retention and migration:** policy for old declaration/review/correction/OH/CAPA/notification rows, users, pending CAPA operations and local audit records is unknown. Establish retention, access, export, backup and disposal rules; then design a migration with no accidental owner changes.
10. **Clinical content localization:** FR/EN/AR translations can alter clinical meaning. Require clinical reviewer signoff for each locale, not only key presence. Preserve Arabic direction helpers and approved font family stack.
11. **Use of synthetic narratives:** demo seed text currently includes administrative/clinical-sounding events. Ensure future synthetic scenarios are visibly synthetic, medically reviewed if educational, and never mistaken for real patient outcomes.

## 13. Explicit recommendation for the first implementation phase

Start **Phase 1 — Roles & Nav**, and keep it UI/navigation plus authorization-contract work only until the role and data inventory gates are approved. Replace the role-switched workspace with the five nurse-first tabs, place the urgent first-aid entry at the top of Home, make nurse-facing navigation independent of HR/quality/technical roles, and define the restricted clinician route boundary. Preserve the current SQLite schema unchanged in this first implementation phase; do not write new medical schedule or learning data until the field model and v11+ migration plan are approved.

Before Phase 2, obtain a supervising physician’s explicit approval for first-aid wording, antiseptic/duration, timer, incident fields and care orientation. In parallel, complete the real-authentication/offline confidentiality threat model and legacy-table retention/FK map. This sequencing reduces the risk of digitizing the current HR workflow under a new visual label or prematurely persisting unvalidated clinical content.

### Preflight & Zero-Modification Git Verification

| Verification | Result |
|---|---|
| Repository path | `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2` accessible |
| Branch | `migration/aes-guardian` |
| HEAD | `490a302c3263c04d686ac85d0c96cc59220884ba` |
| Initial porcelain-v2 status count | **1,171 records** |
| Initial full status snapshot | `C:\Users\User\.copilot\session-state\548c076b-e93a-49c4-acd1-dafa1769ecc9\files\transition-prompt1-initial-status.txt` |
| Expected approximate count | ~1,148; actual is 23 records higher because this repository already contains the prior Run 2 evidence/report additions and other preserved worktree entries |
| Permitted audit change | This report only |
| Final status expected | **1,172 records**: initial 1,171 plus this one untracked report |
| Source/test/schema/config/Android/dependency modifications | NONE |
| Build/test/install run | NONE |
| Stage/commit/push/fetch/reset/clean/stash/branch switch | NONE |
