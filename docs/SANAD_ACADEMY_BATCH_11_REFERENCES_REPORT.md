# SANAD Academy Batch 11 — References Report

## Objective and outcome

Expanded the existing learner-facing `reference_card` presentation to expose the source metadata already supported by `SourceReference`: title, source classification, author/authority, publication date, section/page, relevant context, stated limitations, and optional resource metadata. An existing HTTPS URL is offered as a manually activated external resource with an offline warning. No external URL is fetched or opened automatically.

The UI explicitly explains that listing a source in educational content does not itself constitute clinical approval. It does not expose review evidence, reviewer identifiers, approval records, or internal review metadata.

## Preflight findings

- Branch: `migration/aes-guardian`
- HEAD: `490a302c3263c04d686ac85d0d96cc59220884ba`
- Initial porcelain: 600 entries; 0 staged; 94 tracked unstaged (93 modified, 1 deleted); 506 untracked.
- Existing source records support `evidenceClassification`, title, authority/author, publication date, section/page, relevant context, limitations, URL, and local artifact metadata.
- Learner-visible source association is provided by explicit reference-card source IDs and glossary source IDs. Review metadata also has source IDs, but those were not treated as learner-facing citations.
- The bundled Academy content contains no source records or published reference cards. The current schema has no localized source title, issuer description, document-type field separate from evidence classification, or actual local-resource resolver.
- The Batch 11 report path did not exist at preflight.

## Files inspected

- `docs/SANAD_ACADEMY_BATCH_5_SCHEMA_VALIDATION_REPORT.md`
- `docs/SANAD_ACADEMY_BATCH_10_GLOSSARY_REPORT.md`
- `src/features/academy/types.ts`
- `src/features/academy/validation.ts`
- `src/features/academy/loader.ts`
- `src/features/academy/screens/AcademyLessonReaderScreen.tsx`
- `src/features/academy/screens/AcademyGlossaryScreen.tsx`
- `src/features/academy/screens/__tests__/academy-screens.test.tsx`
- `src/features/academy/__tests__/academy-content.test.ts`
- `src/localization/index.ts`

## Files modified or created

- Modified `src/features/academy/screens/AcademyLessonReaderScreen.tsx` to render complete supported source metadata, clearly label a listed reference, present an optional HTTPS link with offline disclosure, open only after explicit user action, and show a localized error if opening fails.
- Modified `src/features/academy/validation.ts` to reject malformed/non-HTTPS source URLs and blank optional metadata values when supplied. This is additive validation; no publication evidence requirements were weakened.
- Modified `src/localization/index.ts` with source-type, offline, external-link, context, limitations and non-approval wording in FR/EN/AR.
- Modified `src/features/academy/screens/__tests__/academy-screens.test.tsx` to exercise metadata, offline behavior, explicit external opening/failure, and missing-source behavior using synthetic data.
- Modified `src/features/academy/__tests__/academy-content.test.ts` to validate URL scheme restrictions.
- Created `docs/SANAD_ACADEMY_BATCH_11_REFERENCES_REPORT.md`.

## Implementation details and boundaries

The reader resolves source IDs only from the current published pack and renders sources at their explicit `reference_card` location. Existing glossary source titles remain available in the glossary detail. Review-only source references are not rendered as educational citations. The UI presents the authored source title/metadata as stored; it does not claim that classification or inclusion represents review, endorsement, or clinical approval.

Optional external URLs are constrained to valid HTTPS by content validation and the renderer's runtime check. The user must activate an accessible, at-least-48dp control to invoke `Linking.openURL`. An offline limitation is visible beside the control; no link preview, download or background request is made. Local-artifact identifiers are displayed only as authored metadata and are not opened because the repository has no safe resolver for them.

The schema stores source title and descriptive metadata as plain strings, not localized text. This batch preserves those values and localizes the UI around them; it does not fabricate translations or introduce a new source schema. There are no current production sources to validate or browse offline.

## Tests and verification

- `npm test -- --runInBand --silent src/features/academy src/navigation/__tests__/academy-navigation-foundation.test.ts` — **passed**, 3 suites, 88 tests.
- `npm run typecheck` — **passed** (`tsc --noEmit`).
- `git diff --check` — **passed**.
- Git emitted existing line-ending warnings for unrelated `src/components/AppText.tsx` and `src/features/aes-guardian/prevention-date-format.ts`.
- No Android build or device test was run.

## Limitations and exclusions

There are no bundled source records/reference cards, no localized source metadata in the current contract, and no local artifact resolver. No real clinical content, external destination, approval, reviewer identity, or recommendation was authored. No dependency, database, migration, network service, CMS, or Android change was introduced.

## Final repository state

- Branch: `migration/aes-guardian`
- HEAD: `490a302c3263c04d686ac85d0d96cc59220884ba` (unchanged)
- Final porcelain: 601 entries; 0 staged; 94 tracked unstaged (93 modified, 1 deleted); 507 untracked.
- No stage, commit, reset, clean, stash, checkout, branch switch, fetch, push, Android build, dependency install, migration, or other repository-state operation was performed.
