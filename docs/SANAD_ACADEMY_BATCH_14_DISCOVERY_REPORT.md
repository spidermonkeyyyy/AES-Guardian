# SANAD Academy Batch 14 — Search and Discovery

## Outcome

Implemented memoized, local search and a public Academy search screen. Results cover published modules, lessons, glossary terms, lesson-linked references, and available mission summaries; navigation uses stable content IDs.

## Preflight findings

- The existing bundled pack remains draft-only, with no published modules, lessons, glossary terms, activities, or source references. The search screen therefore presents an honest no-published-content/no-result state for the real bundled pack.
- The glossary already had locale-specific local search over published terms and aliases. Its accent- and Arabic-safe normalization has been extracted into a shared helper and reused by cross-Academy search.
- Lesson contracts have no dedicated localized summary field. This implementation indexes a published `summary` section when present; otherwise, lesson results use the parent module title as brief context and search only the lesson title.
- Source-reference titles and metadata are plain strings rather than localized fields. The search preserves them exactly as authored; it does not invent translations or fall back to another locale.
- A source is indexed only when a published lesson explicitly exposes it through a learner-facing `reference_card`. Review-only source IDs and approval metadata are not indexed.

## Implementation

- Added a typed local search index with stable result IDs and targets for modules, lessons, glossary terms, references, and missions.
- The index uses only published content and the selected locale. It omits missing localized module, lesson, glossary, and mission values rather than falling back to French.
- Search fields include module title/description, lesson title and published summary, glossary term/aliases/definition, visible reference title/description, and mission title/purpose. It never indexes activity answer keys, reviewer notes, draft content, withdrawn content, or hidden clinical review metadata.
- Reference results open the published lesson containing the reference card; glossary, module, lesson, and mission results open their stable associated destinations.
- Search uses local accent/case normalization, Arabic-safe comparison, deterministic type/title/ID ordering, and deduplication by type plus stable ID. A memoized index pre-normalizes fields so each keystroke filters prepared data instead of rebuilding and normalizing the content index.
- Added search and clear controls, localized prompt/no-result states, visible result types, accessible labels/hints, target sizes, and RTL-aware layout. Search remains offline with no new dependency or network request.
- Added a public Academy search route and independent Academy landing entry point. Existing glossary search now shares the same normalization utility.

## Verification

- `npm test -- --runInBand --silent src/features/academy src/navigation/__tests__/academy-navigation-foundation.test.ts` — passed, 6 suites / 105 tests.
- `npm run typecheck` — passed.
- Targeted ESLint on changed Academy, navigation, localization, and test files — passed.
- `git diff --check` — passed. Existing line-ending warnings remain in unrelated `src/components/AppText.tsx` and `src/features/aes-guardian/prevention-date-format.ts`.
- A first search-index assertion expected one mission result, but the fixture correctly generated one for each available mission category; the test was updated to cover all generated mission categories. No product behavior was weakened.
- No Android build, dependency operation, migration, Git staging, or commit was performed.

## Limitations

- The current bundled pack is draft-only, so current users see no live search results until educational content is published.
- Lesson summaries are represented only by existing published summary sections; there is no standalone lesson-summary contract.
- Existing source metadata is not localized. It is shown and searched verbatim, as authored, with no fabricated locale translation.
- Search does not recommend content based on learner risk or competence, and adds no runtime network dependency.

## Repository state at completion

- Branch: `migration/aes-guardian`
- HEAD: `490a302c3263c04d686ac85d0c96cc59220884ba` (unchanged)
- HEAD subject/date: `feat(aes-guardian): complete theme migration, RTL/multilingual localization, and durable CAPA workflow` / `2026-11-26`
- Immediately before saving this report: 603 porcelain entries, 0 staged, 94 tracked unstaged, 509 untracked, and 1 deleted tracked file. The report file itself may affect the final untracked count depending on the existing `docs/` tracking state. Pre-existing dirty files were preserved.
