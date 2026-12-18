# SANAD P11 + P27 — Incident Timeline and Graphical Follow-up Summary

**Disposition:** P11 and P27 source-level implementation is complete. Native/device visual acceptance remains pending; no device acceptance is claimed.

## Research materials consulted

- `docs/research/master-synthesis/SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md`
- `docs/research/master-synthesis/SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md`
- `docs/research/master-synthesis/SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md`
- `docs/research/master-synthesis/SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md`
- `docs/research/master-synthesis/SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md`
- `docs/research/master-synthesis/SANAD_REPOSITORY_REALITY_AND_ARCHITECTURE_AUDIT.md`
- `docs/research/SANAD_Programme_IV_Master_Research_Report.md`
- `docs/research/SANAD_Academy_Complete_Learning_Engine_Compendium.md`
- Programme II and III architecture, clinical-validation, nursing-needs, bilingual-content and integrated-product audits.
- `docs/research/open-source/SANAD_COMPONENT_INTEGRATION_MASTER_ROADMAP.md`
- Existing follow-up and dashboard reports, including Wave 3/4 and OH/care implementation reports.
- `docs/SANAD_P03_COMPLETE_THEME_SYSTEM_IMPLEMENTATION_REPORT.md`
- `docs/SANAD_P04_PRACTICAL_ACCESSIBILITY_IMPLEMENTATION_REPORT.md`
- `docs/SANAD_P05_KEYBOARD_CONTROLLER_APP_WIDE_IMPLEMENTATION_REPORT.md`
- Existing event-timeline, care-plan, reminder and nurse/clinician test coverage.

Programme I remains absent and was not reconstructed.

No dedicated research document naming P11 or P27 was found in the searched master, Programme II–IV, approved-scope or open-source corpus. The live implementation was reconciled against the existing master follow-up authority, the component integration roadmap's incident-timeline deferral, and the current care-plan data model. P11/P27 were implemented only where the live model supplies a safe relationship and clinician-owned status.

## Live repository baseline

- Branch: `migration/aes-guardian`
- HEAD: `6613859de9978f0de6ad048cfd758fcd26a70a35`
- React Native 0.76.9 / React 18.3.1 / Reanimated 3.18.2
- P03 and P04 behavior remained active.
- P05 keyboard and existing nurse/declaration layouts remained unchanged.
- No Android device or emulator was attached.
- No APK build or installation was performed.
- No Android/Gradle file was regenerated or deleted.
- No database migration or schema change was made.
- No clinical schedule, protocol, PEP, diagnosis or clinical authority rule was changed.

Existing tracked modifications, untracked files, generated files and Android/Gradle cache paths were preserved.

## Existing data-model findings

The owning relationship is already explicit:

- A nurse incident is `nurse_incidents`/`NurseIncident`, owned by `owner_user_id`.
- A clinician care plan is `care_plans`, linked by `care_plans.incident_id`.
- `CarePlanDraft` and `NurseCarePlanProjection` carry `incident_id`, plan version, referent, consultation fields, J0 serology status, J15 indication and clinician-private note separation.
- `follow_up_milestones` stores one row per supported code (`J0`, `J15`, `M1_5`, `M3`) with `target_date`, `status`, `completed_at`, provenance and updated-by fields.
- The database permits milestone statuses `planned`, `completed`, `deferred`, and `not_applicable`.
- Clinician status updates set `completed_at` and clinician provenance only for completed milestones.
- Nurse access can view the care-plan projection and report consultation attendance/status, but cannot edit clinician-private plans or assert clinician completion.

The current model supports the feature without a schema change. It does not, however, store a separate nurse-reported attendance record with an event row; consultation attendance remains a care-plan field (`consultation_occurred`, `consultation_date`, `consultation_provenance`). The UI therefore does not infer attendance or clinical completion from dates, screen views or nurse navigation.

Missing-plan behavior is safe: nurses and clinicians receive an explicit no-plan or pending-plan state instead of fabricated milestones or dates.

J0/J15/M1.5/M3 values were not introduced or interpreted as new clinical intervals. Their display is limited to milestone labels already present in the live model.

## P11 incident timeline

Added `CarePlanTimeline`, backed by the existing `AesEventTimeline` shared component.

Milestones are rendered chronologically:

1. Valid target dates are ordered earliest to latest.
2. Missing-date milestones are placed after dated milestones.
3. Equal or unknown-date ties use the existing clinical code order.

Each milestone shows:

- Milestone title.
- Text state: completed, due, upcoming, planned/pending or not applicable.
- Localized meaningful date or an explicit “Date not set” state.
- Theme-aware success, warning, info or neutral icon/tone.

The timeline does not infer that a passed date occurred. A planned date in the past is labeled due; a future date is upcoming; a missing date is pending.

The existing clinician-defined plan can update the timeline by rerendering from the loaded plan after clinician actions. The nurse detail loads the plan associated only with the exact selected incident.

Timeline states:

- `completed`: explicit `completed` milestone status.
- `due`: explicit `planned` milestone with target date on or before the local reference date.
- `upcoming`: explicit `planned` milestone with target date after the local reference date.
- `pending`: explicit deferred status, missing target date, or incomplete plan representation.
- `not_applicable`: explicit model status and honestly identified.

## P27 graphical follow-up summary

Added reusable `CareFollowUpSummary` using ordinary React Native components.

The summary provides:

- A compact segmented row.
- Symbols in addition to color: completed check, due exclamation, upcoming arrow, pending dot.
- Text counts for completed, due, upcoming and pending.
- An explicit no-plan or no-milestone state.
- Equal-width segments without a fabricated clinical progress percentage.

The graphic excludes `not_applicable` rows from the segment counts and progress representation. It does not claim recovery or calculate a misleading clinical progress rate.

The summary uses the P03 theme and P04 48dp/contrast foundations. Segments remain narrow-screen/RTL safe and do not require charts or new dependencies.

## Clinical authority handling

- Nurse screens only display nurse-visible plan projections.
- Nurse incident detail and Personal Care preserve nurse read/report authority.
- Clinician detail remains the clinician-authorized place to edit plan statuses and target dates.
- `clinician_private_note` is not exposed through nurse care-plan projections.
- Consultation attendance remains distinct from milestone completion.
- A nurse's `yes/no/pending` consultation selection remains nurse provenance and is not relabeled as clinician completion.
- No milestone date or clinical interval is hard-coded.
- No J0/J15/M1.5/M3 completion is inferred from incident date, viewing, passed date or nurse navigation.

## Integration coverage

| Surface | P11/P27 integration |
|---|---|
| Nurse incident detail | Summary and owner-specific timeline shown below plan state. |
| Personal Care | Per-incident summary and timeline shown with the exact associated plan. No global cross-incident timeline flattening remains. |
| Clinician care-plan detail | Shared summary and ordered timeline replace the previous unsorted milestone-only timeline mapping. |
| Shared component layer | Reusable `CareFollowUpSummary` and `CarePlanTimeline` exported through the AES component barrel. |

Declaration and nurse incident capture workflows were not modified. Plan persistence and schema remained unchanged.

## Files changed

- `src/features/aes-guardian/care-plan-follow-up.ts`
- `src/features/aes-guardian/components/CarePlanFollowUp.tsx`
- `src/features/aes-guardian/components/index.ts`
- `src/features/aes-guardian/screens/NurseJourneyScreens.tsx`
- `src/features/aes-guardian/screens/PersonalCareScreen.tsx`
- `src/features/aes-guardian/screens/ClinicianCarePlanScreens.tsx`
- `src/features/aes-guardian/__tests__/care-plan-follow-up.test.tsx`
- `src/localization/index.ts`
- `docs/SANAD_P11_P27_INCIDENT_TIMELINE_AND_FOLLOW_UP_SUMMARY_REPORT.md`

No staged, committed, pushed, fetched, pulled, reset, cleaned, stashed or branch-switched operation was performed.

## Testing

Baseline before P11/P27:

| Check | Result |
|---|---|
| Full Jest | 92 suites / 1,753 tests passed |
| Focused care/timeline baseline | Existing care and clinician suites passed |
| TypeScript | `npm run typecheck` passed |
| ESLint | 0 errors / 376 warnings |
| `git diff --check` | Passed |
| Android devices | No devices/emulator attached |

Final P11/P27 verification:

| Check | Result |
|---|---|
| Full Jest | 93 suites / 1,759 tests passed |
| Focused P11/P27 and workflow tests | 4 suites / 40 tests passed |
| TypeScript | `npm run typecheck` passed |
| ESLint | 0 errors / 376 warnings |
| `git diff --check` | Passed |
| Android devices | No devices/emulator attached |

Focused coverage verifies chronological ordering, completed/due/upcoming/pending classification, missing dates, no-plan behavior, not-applicable exclusion, Arabic RTL, plan rerender changes, and existing nurse/clinician care-plan routes.

The tests do not prove native animation, physical layout, device touch size or actual calendar/date rendering.

## Baseline versus final failures

No baseline or final Jest failures remain. No baseline or final TypeScript failures remain. No lint errors remain. ESLint warning count remains 376.

## Unresolved limitations and blockers

- Consultation attendance and care milestones are represented in separate fields; P11 does not add an invented unified attendance event.
- The model cannot infer whether a nurse's “yes” consultation status is clinician-confirmed without provenance; the UI retains and displays provenance rather than normalizing it.
- A passed planned date is classified due, not attended/completed.
- No separate attendance date history or clinician completion history is stored beyond `completed_at`; P11 does not infer omitted history.
- P11/P27 do not add or reinterpret clinical intervals.
- No dedicated P11/P27 approved feature decision document was found in the researched corpus; implementation stayed within the existing live data model and clinical authority boundaries.

## Native/device verification limitations

No Android device or emulator was available and no APK was built or installed. Native verification is pending for:

- Narrow-screen layout and count wrapping.
- Arabic RTL row/segment placement.
- P04 touch-target geometry.
- P03 light/dark/system appearance.
- P05 keyboard interaction with surrounding care-plan forms.
- Chronological timeline readability on actual device displays.

## Preservation check

Repository identity remained unchanged:

- Branch: `migration/aes-guardian`
- HEAD: `6613859de9978f0de6ad048cfd758fcd26a70a35`

No generated Android/Gradle file was modified. No APK or native configuration artifact was created.

## Recommended next step

Perform an authorized Android visual/touch acceptance run on representative nurse incident-detail, Personal Care and clinician care-plan-detail screens. Verify FR/EN/AR labels and RTL, narrow-screen summary wrapping, and P03 theme behavior without adding clinical events or changing plan authority.
