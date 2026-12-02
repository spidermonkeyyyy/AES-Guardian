# SANAD Academy Batch 10 — Glossary Report

## Objective and outcome

Added an independently accessible Academy glossary using the existing `AcademyGlossaryTerm` schema. Learners can browse published terms, search the selected locale's term and aliases, open a stable-ID detail view, and navigate to a term referenced from a lesson. Draft terms and terms missing the selected locale's term or definition are not displayed. Search is local, accent-insensitive for common combining marks, Arabic-safe, and preserves authored text for display.

The bundled Academy pack currently has no glossary records (`modules.ts` contains no `glossaryTerms` or `sourceReferences` entries); therefore the real bundled experience correctly shows the localized empty state until approved/published content is added. No educational definitions were invented.

## Preflight findings

- Branch: `migration/aes-guardian`
- HEAD: `490a302c3263c04d686ac85d0d96cc59220884ba`
- Initial porcelain: 599 entries; 0 staged; 94 tracked unstaged (93 modified, 1 deleted); 505 untracked.
- Existing Academy content already defined localized terms, optional localized aliases, definitions and source IDs. Glossary section references were validated and the loader returned published terms only.
- Academy was independently accessible. Existing glossary access linked into the AES Guardian help/glossary screen, not an Academy-schema-backed standalone experience.
- All seven requested report filenames were absent at preflight.

## Files inspected

- `src/features/academy/types.ts`
- `src/features/academy/validation.ts`
- `src/features/academy/loader.ts`
- `src/features/academy/modules.ts`
- `src/features/academy/usePublishedAcademy.ts`
- `src/features/academy/screens/AcademyLessonReaderScreen.tsx`
- `src/features/aes-guardian/screens/AcademyLandingScreen.tsx`
- `src/features/aes-guardian/index.ts`
- `src/navigation/routes.ts`
- `src/navigation/academy-access.ts`
- `src/navigation/AppNavigator.tsx`
- `src/navigation/DirectionalStackBackButton.tsx`
- `src/navigation/__tests__/academy-navigation-foundation.test.ts`
- `src/localization/index.ts`
- `src/features/academy/screens/__tests__/academy-screens.test.tsx`

## Files modified or created

- Modified `src/features/academy/validation.ts` to reject malformed localized alias arrays without requiring aliases.
- Modified `src/features/academy/screens/AcademyLessonReaderScreen.tsx` to make existing glossary section references open the Academy glossary detail by stable ID and to show its existing localized unavailable message for a missing reference.
- Created `src/features/academy/screens/AcademyGlossaryScreen.tsx` for published-only browsing, local search, alias matching, localized detail, empty/no-result states, and source-title display where source metadata is available.
- Modified `src/features/aes-guardian/screens/AcademyLandingScreen.tsx` to link directly to the new independent glossary route.
- Modified `src/features/aes-guardian/index.ts` and `src/navigation/AppNavigator.tsx` to register/export the route.
- Modified `src/navigation/routes.ts`, `src/navigation/academy-access.ts`, and `src/navigation/DirectionalStackBackButton.tsx` to type, classify, and title the public Academy glossary route.
- Modified `src/localization/index.ts` with glossary UI strings in French, English and Arabic.
- Modified `src/features/academy/screens/__tests__/academy-screens.test.tsx` and `src/navigation/__tests__/academy-navigation-foundation.test.ts` with synthetic glossary and guest-access tests.
- Created `docs/SANAD_ACADEMY_BATCH_10_GLOSSARY_REPORT.md`.

## Implementation and content behavior

The screen consumes `AcademyContentPack.glossaryTerms`; it adds no parallel model. Content is loaded through `usePublishedAcademy`, which uses the validating published-only loader. Search indexes only the selected locale's display term and aliases; definitions are not searched. A missing locale is not replaced with French. Search normalization lowercases and removes common Latin combining marks, Arabic diacritics and tatweel for comparison only. Original localized terms, definitions and aliases remain unchanged when rendered.

Navigation uses `termId`, not translated text. Lesson glossary sections remain embedded for context and are actionable links to the glossary detail. A missing detail ID or unavailable localized term renders a localized unavailable state. There is no relationship field between glossary terms in the current contract, so no related-term navigation was added. Existing source IDs are shown only as source titles; source transparency details are covered by Batch 11.

## Tests and verification

- `npm test -- --runInBand --silent src/features/academy src/navigation/__tests__/academy-navigation-foundation.test.ts` — **passed**, 3 suites, 85 tests.
- `npm run typecheck` — **passed** (`tsc --noEmit`).
- `git diff --check` — **passed**.
- Git emitted existing line-ending warnings for unrelated `src/components/AppText.tsx` and `src/features/aes-guardian/prevention-date-format.ts`.
- No Android build, device check, dependency change, database change or migration was performed.

## Limitations and exclusions

There are no currently bundled published glossary terms to display. The screen and behavior are covered with clearly synthetic test fixtures; no real educational or clinical definitions, approvals, or source references were authored. Existing glossary data is displayed only if it passes the existing content validation and publication boundary. Search is offline and has no external service dependency.

## Final repository state

- Branch: `migration/aes-guardian`
- HEAD: `490a302c3263c04d686ac85d0d96cc59220884ba` (unchanged)
- Final porcelain: 600 entries; 0 staged; 94 tracked unstaged (93 modified, 1 deleted); 506 untracked.
- No stage, commit, reset, clean, stash, checkout, branch switch, fetch, push, Android build, dependency install, migration, or other repository-state operation was performed.
