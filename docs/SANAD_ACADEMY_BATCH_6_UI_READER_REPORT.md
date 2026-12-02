# SANAD Academy - Batch 6 UI and Reader Report

## Outcome

Batch 6 adds a published-content Academy catalogue, module detail/lesson list, and static lesson reader. All content is loaded through the existing validated, published-only learner loader. The current bundled pack contains five draft modules and no lesson records, so learners see the localized "content is being prepared" empty state; no draft titles, objectives, review notes, or other draft content are exposed.

## Repository baseline and preservation

| Check | Initial | Final |
|---|---|---|
| Branch | `migration/aes-guardian` | `migration/aes-guardian` |
| HEAD | `490a302c3263c04d686ac85d0c96cc59220884ba` | `490a302c3263c04d686ac85d0c96cc59220884ba` |
| Worktree status | 594 porcelain entries: 92 modified, 1 deleted, 501 untracked; no staged changes | 596 porcelain entries: 93 modified, 1 deleted, 502 untracked; no staged changes |

The initial worktree already contained extensive unrelated changes, including generated Android/Gradle state. Those changes and all pre-existing Academy files were preserved. The final status includes the one tracked-file modification introduced by this batch in `AesScreenHeader.tsx`, plus this new report. Academy implementation files under the already-untracked Academy directory remain untracked and unstaged. The branch tracking state remains ahead by one commit. No Git state-changing operation was run.

## Inspected files and architecture

Inspected the Batch 4/5 Academy contracts and consumers: `src/features/academy/types.ts`, `activities.ts`, `modules.ts`, `loader.ts`, `validation.ts`, `index.ts`, and `__tests__/academy-content.test.ts`; the Batch 5 report; the existing Academy landing and glossary; `src/navigation/routes.ts`, `academy-access.ts`, `AppNavigator.tsx`, and the Academy navigation/security tests; screen components, `AppText`, `AppIcon`, theme palette, localization and `AesScreenHeader`; plus the repository's package, TypeScript, and Jest conventions.

The existing Batch 5 contracts were sufficient. No schema, loader, or bundled content changes were needed. `loadBundledAcademy({ locale })` remains the sole content entry point used by the learner UI. It validates the pack and exposes published content only; the UI has no draft flag or author-preview path.

## Files changed

**Modified:**

- `src/features/aes-guardian/screens/AcademyLandingScreen.tsx`
- `src/features/aes-guardian/components/AesScreenHeader.tsx`
- `src/features/aes-guardian/index.ts`
- `src/localization/index.ts`
- `src/navigation/routes.ts`
- `src/navigation/academy-access.ts`
- `src/navigation/AppNavigator.tsx`
- `src/navigation/__tests__/academy-navigation-foundation.test.ts`
- `src/navigation/__tests__/AppNavigator.academy-security.test.tsx`

**Created:**

- `src/features/academy/usePublishedAcademy.ts`
- `src/features/academy/screens/AcademyLoadStateView.tsx`
- `src/features/academy/screens/AcademyModuleScreen.tsx`
- `src/features/academy/screens/AcademyLessonReaderScreen.tsx`
- `src/features/academy/screens/__tests__/academy-screens.test.tsx`
- `docs/SANAD_ACADEMY_BATCH_6_UI_READER_REPORT.md`

## Catalogue, module detail, and content filtering

The existing `academy` route is the catalogue. It sorts available published modules using the stable `ACADEMY_MODULE_IDS` order and renders their localized titles, descriptions, and published status from the content pack. It does not invent module metadata, lesson counts, or learner progress. When no modules are available, it displays a localized empty state and keeps the existing glossary and guest exit paths accessible.

`academyModule` shows only a published module and its published lessons, in `module.lessonIds` order. It displays the localized module title/description and lesson title; estimated minutes appear only when present. An empty published lesson list and an unknown or unpublished module have explicit states.

The shared Academy hook calls only the published learner loader. Screens also defensively check publication status, module ownership, and lesson membership before rendering. The reader verifies both the module and lesson and their relationship; missing or unpublished records show an explicit not-found state rather than bypassing loader validation. Draft and withdrawn records are absent from learner output and are not rendered by the screens.

## Lesson reader and deferred functionality

`academyLesson` renders the localized lesson title and sections in their content order within a scroll view. Static content support includes all current section kinds: legacy explanatory/concept/definition/warning/scenario/summary/source-note text, structured lists, learning objectives, comparisons, action sequences, reference cards, glossary terms, and reflection prompts. Objective, glossary, and source records are displayed only when resolved in the validated learner pack. References are static metadata; the reader does not fetch remote URLs.

There is no Academy image asset registry in the existing application. Image sections therefore render an accessible, localized unavailable placeholder with available alt text and caption, rather than attempting a remote fetch or inventing an asset. Activity references show a localized not-yet-supported notice only; prompts, options, answers, scoring, and interactions are never rendered. Reflection prompts remain static text. No activity renderer, scenario interaction, completion state, or learner progress was added.

## Navigation, localization, RTL, and accessibility

Added typed routes `academyModule` (`moduleId`) and `academyLesson` (`moduleId`, `lessonId`) and registered their screens in the existing stack. Both are explicitly classified as `PUBLIC_ACADEMY`, preserving guest access without a clinical role, AES declaration, or research participation. No author-preview route was added.

All new UI messages are localized in French, English, and Arabic using the existing localization system. Academy content selects the requested FR/EN/AR field directly and does not silently fall back to French. Existing theme palette, `AppText`, `AppIcon`, `AesButton`, and `AesScreenHeader` are reused. Academy layouts use the existing direction helpers and explicit text alignment/writing direction. The header gained opt-in wrapping for long Academy titles/subtitles while retaining its previous default line limits on other screens.

Long content is scrollable, text is not clipped by fixed-height lesson sections, and lesson/module cards and primary controls have accessible labels or roles. Empty/error states are summaries/alerts; images expose alt text and unavailable status. The header back button retains its existing 40dp visual size with 8dp hit slop. No device-level or 200% font-scale visual acceptance was performed.

## Verification

| Command | Result |
|---|---|
| `npm test -- --runInBand src/features/academy/screens/__tests__/academy-screens.test.tsx src/features/academy/__tests__/academy-content.test.ts src/navigation/__tests__/academy-navigation-foundation.test.ts src/navigation/__tests__/AppNavigator.academy-security.test.tsx` | Passed: 4 suites, 60 tests |
| `npm run typecheck` | Passed (`tsc --noEmit`, exit code 0) |
| `git diff --check` | Passed (exit code 0; Git emitted existing line-ending conversion warnings for unrelated files) |

The synthetic UI tests cover the published and empty catalogue states, hidden draft/withdrawn content, module lesson filtering and ordering, static section order, Arabic layout, missing references, loader errors, accessibility controls, and activity answer non-disclosure. Existing Academy content validation and navigation/security suites also passed.

## Limitations and deferred work

The production catalogue is empty until content is approved and published; this batch intentionally does not create lessons or publish modules. Image rendering remains deferred pending an established local Academy asset mapping. Activity rendering and interactive scenarios, learner progress/persistence, bookmarks, CMS/network loading, editorial preview, clinical content, and PFE workflows remain out of scope. The static reader's accessibility and large-text behavior was covered by code-level layout choices and tests, not device testing.

No dependencies, content schema, database, migrations, or application persistence were added. No clinical content, PFE data, Android build, or device acceptance claim was introduced. No files were staged or committed.
