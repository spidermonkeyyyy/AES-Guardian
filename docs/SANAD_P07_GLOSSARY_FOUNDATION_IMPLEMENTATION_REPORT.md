# SANAD P07 — Glossary Foundation and Tap-to-Define

**Disposition:** Partially complete. P07's shared published-term lookup, dedicated glossary integration and contextual tap-to-define modal are implemented. Live learner glossary content remains blocked because the 28-term initial inventory is draft or under clinical review and no published glossary entry is currently authorized; no unreviewed term was promoted.

## Research materials consulted

- `docs/research/master-synthesis/SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md`
- `docs/research/master-synthesis/SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md`
- `docs/research/master-synthesis/SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md`
- `docs/research/master-synthesis/SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md`
- `docs/research/master-synthesis/SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md`
- `docs/research/master-synthesis/SANAD_REPOSITORY_REALITY_AND_ARCHITECTURE_AUDIT.md`
- `docs/research/SANAD_Programme_IV_Master_Research_Report.md`
- `docs/research/SANAD_Academy_Complete_Learning_Engine_Compendium.md`
- Academy A1–A40 implementation/audit reports and terminology/publication reports.
- `docs/SANAD_P03_COMPLETE_THEME_SYSTEM_IMPLEMENTATION_REPORT.md`
- `docs/SANAD_P04_PRACTICAL_ACCESSIBILITY_IMPLEMENTATION_REPORT.md`
- `docs/SANAD_P05_KEYBOARD_CONTROLLER_APP_WIDE_IMPLEMENTATION_REPORT.md`
- `docs/SANAD_P11_P27_INCIDENT_TIMELINE_AND_FOLLOW_UP_SUMMARY_REPORT.md`
- `docs/SANAD_P12_CLINICIAN_DASHBOARD_IMPLEMENTATION_REPORT.md`
- `docs/SANAD_P18_ACADEMY_PROGRESS_TRACKER_IMPLEMENTATION_REPORT.md`
- `docs/SANAD_P19_ACADEMY_SEARCH_IMPLEMENTATION_REPORT.md`
- `docs/SANAD_P20_HOME_SHORTCUTS_IMPLEMENTATION_REPORT.md`

Programme I remains absent and was not reconstructed.

## Repository baseline

- Branch: `migration/aes-guardian`
- HEAD: `6613859de9978f0de6ad048cfd758fcd26a70a35`
- React Native 0.76.9 / React 18.3.1 / Reanimated 3.18.2
- P03, P04, P05, P11/P27, P12, P18, P19 and P20 work remained active.
- No Android device or emulator was attached.
- No APK build or installation was performed.
- No Android/Gradle file was regenerated or deleted.
- No clinical content publication status was changed for existing content.

Existing tracked modifications, untracked files, generated files and Android/Gradle cache paths were preserved.

## Existing glossary foundation audited

The live repository already had:

- `AcademyGlossaryTerm` with localized `term`, `definition`, aliases and source-reference fields.
- `GlossaryTermContentSection` for explicit lesson-section links.
- `lesson.glossaryTermIds` and activity/feedback `glossaryTermIds`.
- Published-only glossary filtering in `AcademyGlossaryScreen`.
- Independent Academy glossary route and detail view.
- P19 search indexing of published terms, aliases and definitions.
- Validation rejecting unknown or non-published glossary references from published lessons/activities/sections.
- Published-only filtering in `filterActiveAcademyContent`.

The audit found that contextual glossary sections were already rendered inline in lesson text, rather than in a compact definition modal. The live bundled pack had `glossaryTerms: []`.

No NLP or automatic term matching was present or needed.

## Initial glossary inventory

A 28-term governed inventory was added to the bundled Academy pack at draft or under-clinical-review status. It covers:

- AES, occupational exposure and percutaneous/mucocutaneous exposure.
- Biological fluid and source person.
- PPE and standard precautions.
- Sharps container and needle recapping.
- Post-exposure first aid and medical consultation/follow-up.
- Serology and declaration/reporting concepts.
- Hand hygiene and care-space organization.
- Prevention and educational navigation terms.

The clinical terminology register was used for terminology direction and the guide-national source was attached where relevant. Disputed or protocol-specific terms were not promoted.

The inventory includes no PEP product decisions, risk scores, treatment decisions, follow-up timing or antiseptic protocol guidance.

## Publication governance

The inventory is currently:

- 28 entries total.
- 14 clinical or clinical-adjacent entries in `under_clinical_review`.
- 14 educational/editorial entries in `draft`.
- 0 published entries.

No entry was marked `approved` or `published`. The live glossary and P19 search therefore expose no bundled P07 term until a named approval/review process supplies publication evidence.

The existing lifecycle and loader remain authoritative:

- `draft -> under_clinical_review -> approved -> published`.
- `withdrawn` remains terminal.
- The published-only loader removes draft, approved-only and withdrawn glossary terms.

## Shared lookup implementation

Added `src/features/academy/glossary.ts` with:

- `isPublishedGlossaryTerm`.
- `getPublishedAcademyGlossaryTerms`.
- `findPublishedAcademyGlossaryTerm`.
- `resolveLocalizedGlossaryTerm`.

The dedicated glossary screen now uses the shared published-term lookup. P19 search also uses the same published-term lookup. Contextual lesson rendering uses the same lookup with the live pack and active locale.

This prevents dedicated, search and contextual entry points from applying divergent publication rules.

## Dedicated glossary screen

The existing `AcademyGlossaryScreen` remains the independent dedicated glossary destination. It retains:

- Published-only filtering.
- P19 substring and accent/diacritic search.
- Alphabetical locale-aware term ordering.
- Empty/no-results states.
- Stable navigation to term details.
- FR/AR/EN localized title, definition and aliases.
- P03 theme and P04 touch foundations.
- P05 keyboard-aware result scrolling.

## Contextual tap-to-define

Existing explicit `glossary_term` lesson sections now behave as tappable term controls instead of inline definitions.

Opening a term shows a compact themed modal containing:

- Localized term title.
- Localized published definition.
- 48dp close control.
- Backdrop dismissal and Android back dismissal through `onRequestClose`.

The modal is state-only; it does not call the learner-progress store or mark lesson/activity completion. Backdrop/close dismissal leaves the lesson reader mounted and does not navigate away.

## P19/P18/P03/P04/P05 verification

- P19 search uses the shared published glossary lookup.
- P18 progress store is unchanged and is not called by glossary interactions.
- P03 theme colors cover glossary cards, modal and close control.
- P04 touch targets and text contrast foundations are retained.
- P05 keyboard behavior is unchanged for glossary search.
- RTL uses the existing locale layout direction.

## Files changed

- `src/features/academy/glossary.ts`
- `src/features/academy/index.ts`
- `src/features/academy/screens/AcademyGlossaryScreen.tsx`
- `src/features/academy/search-index.ts`
- `src/features/academy/screens/AcademyLessonReaderScreen.tsx`
- `src/features/academy/modules.ts`
- `src/features/academy/__tests__/glossary-foundation.test.ts`
- `src/features/academy/screens/__tests__/academy-screens.test.tsx`
- `docs/SANAD_P07_GLOSSARY_FOUNDATION_IMPLEMENTATION_REPORT.md`

No existing publication status was changed.

## Tests

Baseline before P07:

| Check | Result |
|---|---|
| Full Jest | 95 suites / 1,777 tests passed |
| TypeScript | `npm run typecheck` passed |
| ESLint | 0 errors / 376 warnings |
| `git diff --check` | Passed |
| Android devices | No devices/emulator attached |

Final P07 verification:

| Check | Result |
|---|---|
| Full Jest | 96 suites / 1,783 tests passed |
| P07 glossary/search/lesson focused tests | 3 suites / 81 tests passed |
| TypeScript | `npm run typecheck` passed |
| ESLint | 0 errors / 376 warnings |
| `git diff --check` | Passed |
| Android devices | No devices/emulator attached |

Focused tests cover:

- Shared published-term lookup.
- FR/AR localized resolution.
- Draft/under-review/approved/withdrawn exclusion.
- A bounded 28-term inventory.
- No published live inventory until approval.
- P19 search integration.
- Contextual modal opening/dismissal.
- No progress completion from glossary interaction.
- Existing published static lesson section regression.

## Baseline versus final failures

No baseline or final Jest failures remain. No baseline or final TypeScript failures remain. No lint errors remain. ESLint warning count remains 376.

## Remaining limitations

- The live bundled glossary inventory has no published entries.
- Clinical and educational review/approval evidence was not fabricated.
- The 28-term inventory remains `draft` or `under_clinical_review`.
- The dedicated glossary screen is available but shows no live P07 terms until publication approval.
- Contextual terms can work in synthetic/approved preview packs, but no live bundled section currently publishes a glossary term.
- Native modal scroll and device interaction remain unverified.

## Native/device verification limitations

No Android device or emulator was available and no APK was built or installed. Native verification remains pending for:

- Compact modal size and backdrop dismissal.
- Lesson scroll-position preservation after close.
- Arabic RTL modal and text placement.
- P03 theme appearance.
- P04 touch target and contrast.
- P05 keyboard behavior on glossary search.

## P07 disposition

**P07 is partially complete.** The glossary foundation, shared lookup, dedicated screen integration, explicit contextual section support and tap-to-define modal are implemented. P07 is not fully learner-complete until the 28-term inventory receives documented bilingual and clinical/editorial approval and eligible terms are moved to `published`.

## Preservation check

Repository identity remained unchanged:

- Branch: `migration/aes-guardian`
- HEAD: `6613859de9978f0de6ad048cfd758fcd26a70a35`

No generated Android/Gradle file was modified. No APK or native configuration artifact was created.

## Recommended next step

Complete bilingual clinical/editorial approval for the 28-term inventory, then publish selected entries through the existing lifecycle. P23 visual glossary can then extend the same lookup/content model once P07 has published terms and P23 illustrations are separately approved.
