# SANAD P23 — Visual Glossary Foundation and Governed Illustration Support

**Disposition:** P23 source-level implementation is complete. Production visual publication remains intentionally blocked because P07 currently has no published terms and no approved glossary visuals. The visual foundation is verified with isolated published test fixtures; no production term or asset was promoted.

## Research materials consulted

- `docs/research/master-synthesis/SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md`
- `docs/research/master-synthesis/SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md`
- `docs/research/master-synthesis/SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md`
- `docs/research/master-synthesis/SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md`
- `docs/research/master-synthesis/SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md`
- `docs/research/master-synthesis/SANAD_REPOSITORY_REALITY_AND_ARCHITECTURE_AUDIT.md`
- `docs/research/SANAD_Programme_IV_Master_Research_Report.md`
- `docs/research/SANAD_Academy_Complete_Learning_Engine_Compendium.md`
- Academy visual, bilingual, publication and glossary research.
- `docs/SANAD_P07_GLOSSARY_FOUNDATION_IMPLEMENTATION_REPORT.md`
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
- P03, P04, P05, P07, P11/P27, P12, P18, P19 and P20 work remained active.
- No Android device or emulator was attached.
- No APK build or installation was performed.
- No Android/Gradle file was regenerated or deleted.
- P07 still has 28 draft/under-review terms and zero published terms.
- No P07 term or visual approval state was changed.

Existing tracked modifications, untracked files, generated files and Android/Gradle cache paths were preserved.

## P07 asset/model audit

P07 already provides:

- `AcademyGlossaryTerm` for localized term and definition fields.
- `sourceReferenceIds` for traceable sources.
- Published-term lookup and alphabetical ordering.
- P19 localized search integration.
- `glossary_term` explicit lesson-section links.
- P07 contextual tap-to-define behavior.
- Publication filtering in `loadPublishedAcademyContent`.

There was no existing visual asset model or asset registry. The existing image section is a generic unavailable-image placeholder; it is not a published glossary visual model.

P23 adds no remote fetch or new image dependency. The implementation supports local, registered asset references and ordinary React Native fallback rendering.

## Visual content model

P23 extends `AcademyGlossaryTerm` with an optional `visual` field.

Each visual entry supports:

- Stable `id`.
- Asset type: `illustration`, `diagram`, or `sequence`.
- Local asset reference: `bundled://<registry-key>`.
- Localized title.
- Localized caption.
- Localized alternative text.
- Optional localized labels.
- Optional source references.
- The existing `ReviewableContent` lifecycle and review evidence.

The initial implementation registers four local test/contract references:

- `bundled://ppe-components`
- `bundled://sharps-container`
- `bundled://exposure-routes`
- `bundled://hand-hygiene`

No corresponding production clinical illustration file was fabricated or published. Unknown asset references produce a safe fallback without hiding the term definition.

## Publication rules

P23 enforces both sides of the parent/visual relationship:

- A visual is learner-visible only when its parent term is published and its own visual status is published.
- A published visual cannot remain attached to an unpublished term.
- Draft, under-review, approved-only and withdrawn visuals are excluded.
- Missing/unknown local asset references return a fallback, not a remote or broken load.
- Withdrawn terms and terms without localized term/definition fields are excluded.
- No approval state is changed automatically.
- P19 does not add duplicate visual search results; a visual belongs to one glossary term entry.

The validation layer now verifies visual lifecycle, asset reference, localized alt text, review evidence and visual source references.

## Visual glossary UI

The existing glossary detail screen now renders an approved visual, if present, below the term definition and source information.

The contextual P07 definition modal now also renders a compact approved visual with:

- Localized title/caption/labels.
- Alternative descriptive text.
- Narrow-screen-safe layout.
- Theme-aware surface/border colors.
- A clear missing-asset fallback.
- No progress-store interaction.

Educational images are presented as interface content, not automatically mirrored in RTL. The surrounding layout follows existing logical direction helpers.

No actual clinical illustration was added; P23 uses ordinary RN components only for registered test/contract visuals.

## Test-preview isolation

The synthetic Academy content pack used by Jest is the only fixture that currently attaches a published visual to a published test term.

The production bundled pack:

- Contains zero P07 glossary terms.
- Contains zero visual assets.
- Cannot expose test-visual data through ordinary learner navigation or search.

The test fixture is not an external preview route and does not alter `loadBundledAcademy` or `loadPublishedAcademyContent`.

## P19/P18 integration

- P19 search continues to return the term once. Visual data does not create extra stable IDs or search entries.
- P18 progress state is unchanged.
- Opening a visual or closing the contextual modal does not call completion or progress APIs.

## P03/P04/P05 verification

- P03 theme colors drive visual surfaces, borders and text.
- P04 P23 visual and close controls retain practical 48dp touch targets where interactive.
- P05 keyboard behavior is unchanged because glossary visuals do not introduce an input surface.
- RTL affects surrounding labels/layout, while the visual component does not reverse anatomical/illustrative content.

## Files changed

- `src/features/academy/types.ts`
- `src/features/academy/glossary.ts`
- `src/features/academy/visual-assets.ts`
- `src/features/academy/components/AcademyGlossaryVisual.tsx`
- `src/features/academy/screens/AcademyGlossaryScreen.tsx`
- `src/features/academy/screens/AcademyLessonReaderScreen.tsx`
- `src/features/academy/validation.ts`
- `src/features/academy/index.ts`
- `src/features/academy/screens/__tests__/academy-screens.test.tsx`
- `src/features/academy/__tests__/glossary-foundation.test.ts`
- `docs/SANAD_P23_VISUAL_GLOSSARY_IMPLEMENTATION_REPORT.md`

No P07 term was marked published and no P07 visual was approved or published.

## Testing

Baseline before P23:

| Check | Result |
|---|---|
| Full Jest | 96 suites / 1,783 tests passed |
| P23/visual fixture baseline | No P23-specific suite existed |
| TypeScript | `npm run typecheck` passed |
| ESLint | 0 errors / 376 warnings |
| `git diff --check` | Passed |
| Android devices | No devices/emulator attached |

Final P23 verification:

| Check | Result |
|---|---|
| Full Jest | 96 suites / 1,786 tests passed |
| P23/P07/P19 focused tests | 3 suites / 83 tests passed |
| TypeScript | `npm run typecheck` passed |
| ESLint | 0 errors / 376 warnings |
| `git diff --check` | Passed |
| Android devices | No devices/emulator attached |

Coverage includes:

- Term without visual remains readable.
- Published term/published visual combination.
- Draft/withdrawn visual with published term.
- Published visual with unpublished/withdrawn term.
- Missing asset registry and unknown references.
- Localized alt, title and caption fields.
- Dedicated detail and contextual modal rendering.
- P19 search stable IDs and no duplicate visual result.
- P18 progress preservation.
- Production bundled pack containing no visual assets.

## Baseline versus final failures

No baseline or final Jest failures remain. No baseline or final TypeScript failures remain. No lint errors remain. ESLint warning count remains 376.

## Remaining limitations

- No production-approved glossary visual asset exists.
- No P07 term is published, so ordinary learners see no live P23 content.
- Registered asset references currently render governed RN diagrams/placeholders, not approved clinical raster/SVG artwork.
- Missing asset fallback is source-safe but visually restrained.
- Native image sizing and device layout remain unverified.
- P23 does not implement P10 preview mode or persistent visual history.

## Native/device verification limitations

No Android device or emulator was available and no APK was built or installed. Native verification remains pending for:

- Narrow-screen visual sizing.
- Arabic RTL control placement.
- Image/diagram non-mirrored presentation.
- Modal dismissal and lesson scroll-position preservation.
- P03/P04 visual contrast and touch behavior.
- P05 glossary-search keyboard behavior.

## P23 disposition

**P23 source-level foundation is complete.** It is backward-compatible with P07 terms, uses a shared published-only lookup and search, renders test-only published visuals, and fails safely for missing assets or unpublished parent/visual pairs. Production learner visuals remain blocked until P07/P23 clinical/editorial approval and approved local asset files exist.

## Preservation check

Repository identity remained unchanged:

- Branch: `migration/aes-guardian`
- HEAD: `6613859de9978f0de6ad048cfd758fcd26a70a35`

No generated Android/Gradle file was modified. No APK or native configuration artifact was created.

## Recommended next step

Complete P07/P23 bilingual clinical/editorial review and add only approved local asset files. Then publish a selected visual together with its already-published parent term through the existing lifecycle and verify it with P19 search and P18 progress guards. No other feature batch should precede this approval gate.
