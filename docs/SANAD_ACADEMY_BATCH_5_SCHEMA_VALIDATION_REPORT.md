# SANAD Academy — Batch 5 Schema and Validation Report

## Outcome

Batch 5 schema and lifecycle hardening is complete. The Academy remains a bundled, static-content foundation: no screens, renderers, learner persistence, clinical teaching content, PFE workflows, or database migrations were added. The existing learner loader now exposes only validated published records. No author-preview API was added because repository inspection found no legitimate consumer.

## Repository baseline and preservation

| Check | Initial | Final |
|---|---|---|
| Branch | `migration/aes-guardian` | `migration/aes-guardian` |
| HEAD | `490a302c3263c04d686ac85d0c96cc59220884ba` | `490a302c3263c04d686ac85d0c96cc59220884ba` |
| Worktree status | 593 porcelain entries: 92 modified, 1 deleted, 500 untracked; no staged changes | 594 porcelain entries: 92 modified, 1 deleted, 501 untracked; no staged changes |

The pre-existing worktree was heavily dirty, including generated Android/Gradle state and unrelated application changes. Batch 4 Academy files were already untracked at the initial inspection and remain untracked; they were edited in place, not staged or replaced. The only new untracked file is this report. All pre-existing changes were preserved. No Git state-changing operation was run.

## Inspected files and consumers

Inspected the seven Batch 4 Academy files: `types.ts`, `activities.ts`, `modules.ts`, `loader.ts`, `validation.ts`, `index.ts`, and `__tests__/academy-content.test.ts`. Also inspected Academy runtime references, `academy-navigation-foundation.test.ts`, `AppNavigator.academy-security.test.tsx`, `package.json`, `tsconfig.json`, `jest.config.js`, `jest.setup.js`, and the revised master audit’s approval matrix and Batch 5 scope.

Repository search found no non-Academy runtime consumer of the Academy loader, validator, or content-pack types. Navigation/security tests exercise route access independently. The existing `index.ts` wildcard exports cover the added contracts and APIs, so it did not need modification.

## Files changed

**Modified in place (all were pre-existing untracked files):**

- `src/features/academy/types.ts`
- `src/features/academy/activities.ts`
- `src/features/academy/modules.ts`
- `src/features/academy/loader.ts`
- `src/features/academy/validation.ts`
- `src/features/academy/__tests__/academy-content.test.ts`

**Created:**

- `docs/SANAD_ACADEMY_BATCH_5_SCHEMA_VALIDATION_REPORT.md`

No dependency, navigation, Android, database, migration, or other application files were changed.

## Schema changes

- Added typed learning objectives with stable IDs, localized statements, cognitive levels, module/lesson relationships, prerequisite IDs, and assessment activity IDs. Existing localized objective arrays remain intact for Batch 4 compatibility.
- Retained the existing section types and added typed `learning_objective`, `image`, `comparison`, `action_sequence`, `reference_card`, `glossary_term`, and `reflection_prompt` sections. Each new kind has only its rendering/reference fields.
- Added optional static `FeedbackSpec` fields for outcome, rationale, distractor explanation, clinical boundary, retry guidance, glossary IDs, and source IDs. Existing localized `feedback` remains required and supported.
- Added structured source provenance with optional authority/author, date, section/page, context, limitations, URL, and local artifact fields. Unknown metadata remains absent.
- Added Academy glossary records and stable references from lessons, sections, activities, and feedback. The existing help glossary UI/data was not duplicated or modified.
- Extended `scenario_branch` additively with fictional-case indication, typed nodes, choices, choice-specific feedback, deterministic next-node IDs, terminal state, and localized debrief. Legacy branch fields remain available for existing draft content.
- Added category-based publication review evidence: reviewer reference, review date, content version, category, and approval status. No reviewer identities or approvals were fabricated.
- Kept new collections optional so the five Batch 4 module IDs, six activity contracts, lifecycle vocabulary, locale typing, and bundled pack remain compatible.

## Review and publication rules

Approved and published items require an explicit content category and item-level approval evidence. Required review categories are derived from that category:

- All published content requires technical evidence.
- Localized content also requires bilingual-linguistic evidence.
- Non-technical content requires editorial evidence.
- Educational and clinical content requires nursing/educational evidence.
- Clinical content additionally requires clinical evidence and at least one source reference.
- The pack itself requires technical evidence only; purely technical content does not require clinical approval.

Evidence must be approved, have a reviewer reference and valid date, and match the item’s `review.version`. Published content in a non-published pack is rejected. Publication evidence on a draft is not synthesized or inferred.

## Validation and learner boundary

Validation now checks cross-collection content IDs; lifecycle values and consistency; all required FR/EN/AR fields; module/lesson/activity/objective ownership and references; assessment mappings; source and glossary references; relevant withdrawn or unpublished references; and category-appropriate publication evidence. Activity answer references and ordering/matching contracts remain validated.

Scenario validation checks node and choice destinations, reachability, acyclicity, terminal nodes, localized terminal debriefs, and choice feedback. Approved/published scenarios must use the graph contract; legacy branch contracts remain accepted for pre-publication compatibility.

Unresolved lesson IDs are allowed only when explicitly repeated in a draft module’s `plannedLessonIds`. Published modules cannot contain planned placeholders and reject unresolved lesson references. No lesson records were fabricated.

`loadBundledAcademy()` remains the existing learner entry point; its options no longer include a general `includeDraft` flag. It delegates to `loadPublishedAcademyContent()`, which validates before filtering and returns only published modules, lessons, activities, objectives, glossary entries, and referenced sources. Validation failures are surfaced as `AcademyContentLoadError`; no silent fallback is used. Because no author-preview consumer exists, preview is deferred rather than exposed through navigation.

## Verification

| Command | Result |
|---|---|
| `npm run typecheck` | Passed (`tsc --noEmit`, exit code 0) |
| `npm test -- --runInBand src/features/academy/__tests__/academy-content.test.ts src/navigation/__tests__/academy-navigation-foundation.test.ts src/navigation/__tests__/AppNavigator.academy-security.test.tsx` | Passed: 3 suites, 50 tests |

Coverage includes the five-module draft pack and planned placeholders, published-only learner output across all lifecycle states, duplicate IDs, feedback locales, missing publication evidence, clinical-boundary/evidence requirements using synthetic fixtures, objective mappings, glossary/source references, scenario resolution/reachability/cycles/debriefs, all six activity contracts, and existing navigation/security regressions.

## Compatibility, deferrals, and exclusions

The Batch 4 loader entry-point name, module IDs, six activity types, lifecycle values, locale keys, static bundled-content approach, and existing localized feedback/objective fields are retained. The only intentionally removed loader capability is the draft-inclusion flag; no current consumer used it. Legacy scenarios remain valid before approval/publication; publication requires the graph contract.

Deferred: author preview, lesson records/content, rendering, learner progress and persistence, bookmarks, spaced review, clinical content, PFE data/workflows, and any migration. No dependencies were installed or changed. No Android build, database operation, migration, clinical answer/scenario authoring, PFE implementation, or Git mutation was performed.
