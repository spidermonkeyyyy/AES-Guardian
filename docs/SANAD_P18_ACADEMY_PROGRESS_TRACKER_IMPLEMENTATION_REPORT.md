# SANAD P18 — Academy Factual Learning Progress Tracker

**Disposition:** P18 source-level implementation is complete. Native/device visual acceptance remains pending; no device acceptance is claimed.

## Research materials consulted

- `docs/research/master-synthesis/SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md`
- `docs/research/master-synthesis/SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md`
- `docs/research/master-synthesis/SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md`
- `docs/research/master-synthesis/SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md`
- `docs/research/master-synthesis/SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md`
- `docs/research/master-synthesis/SANAD_REPOSITORY_REALITY_AND_ARCHITECTURE_AUDIT.md`
- `docs/research/SANAD_Academy_Complete_Learning_Engine_Compendium.md`
- `docs/research/SANAD_Programme_IV_Master_Research_Report.md`
- Academy implementation reports and mission/progress reports, including Batch 12–15 and A29/A37/A38/A40.
- `docs/SANAD_P03_COMPLETE_THEME_SYSTEM_IMPLEMENTATION_REPORT.md`
- `docs/SANAD_P04_PRACTICAL_ACCESSIBILITY_IMPLEMENTATION_REPORT.md`
- `docs/SANAD_P05_KEYBOARD_CONTROLLER_APP_WIDE_IMPLEMENTATION_REPORT.md`
- `docs/SANAD_P11_P27_INCIDENT_TIMELINE_AND_FOLLOW_UP_SUMMARY_REPORT.md`
- `docs/SANAD_P12_CLINICIAN_DASHBOARD_IMPLEMENTATION_REPORT.md`

Programme I remains absent and was not reconstructed.

No dedicated P18 feature decision document was found in the searched research corpus. P18 was reconciled with the existing published Academy implementation, session-only progress store and A29/A37/A38 progress semantics.

## Repository baseline

- Branch: `migration/aes-guardian`
- HEAD: `6613859de9978f0de6ad048cfd758fcd26a70a35`
- React Native 0.76.9 / React 18.3.1 / Reanimated 3.18.2
- P03 theme, P04 accessibility, P05 keyboard and P12/P11/P27 work remained active.
- No Android device or emulator was attached.
- No APK build or installation was performed.
- No Android/Gradle file was regenerated or deleted.
- No database, migration, AsyncStorage progress record or account identity was introduced.
- No clinical content or publication status was changed.

Existing tracked modifications, untracked files, generated files and Android/Gradle cache paths were preserved.

## Existing completion semantics

The live Academy store is session-only and keyed by `packId@packVersion`.

A lesson is completed only when every published activity in that lesson is present in `completedActivityIds`. The existing implementation:

- Marks graded submissions completed regardless of whether the response is correct or incorrect.
- Keeps correctness separately as A29 outcome evidence.
- Marks constructed-recall activities complete when the existing renderer emits `onCompleted`.
- Marks scenario activities complete only when a terminal scenario node emits `onCompleted`.
- Does not mark lessons complete when a lesson or module is opened.
- Does not mark activities or lessons complete merely by viewing a glossary or navigating screens.
- Records duplicate lesson completion idempotently.

An activity-less lesson is not completed by the lesson-status helper, because zero published activities is not a defensible activity-completion contract.

The P18 implementation preserves these contracts. It does not calculate mastery or infer clinical readiness.

## Implemented P18 behavior

P18 adds a compact, factual published-lesson summary to the existing Academy landing and progress screens.

The summary:

- Lists only unique published lessons.
- Includes published module lessons.
- Includes published supplementary lessons.
- Excludes draft, withdrawn and unpublished module/lesson/activity content.
- Counts completed lessons according to all published activities completed.
- Counts no lesson as complete solely because it was opened.
- Updates immediately when the Zustand progress snapshot changes.
- Uses a segmented bar with a textual `{completed} of {total}` count.
- Uses no XP, levels, streaks, ranks, timers, rewards, unlocks or mastery percentages.

The landing and progress screens now derive their totals from the currently loaded content pack rather than a global store count.

The lesson reader now derives completion from published activities in the active pack, so unpublished or withdrawn activity IDs cannot block or trigger completion accidentally.

## Session-only and pack-version behavior

Progress remains in `useAcademyProgressStore` memory.

- Pack key: `${pack.id}@${pack.version}`.
- Opening and activity completion remain pack-specific.
- Switching pack versions does not reuse the other version's completion.
- `clearSession()` clears all session progress.
- No SQLite table or AsyncStorage key was added.
- No role, incident or research identifier is associated with progress.

## Publication filtering

The reusable published-lesson helper filters:

- Modules: `status === 'published'`.
- Core lessons: module membership plus `lesson.status === 'published'`.
- Supplementary lessons: `lesson.status === 'published'`, `curriculumScope === 'supplementary'`, and membership in `supplementaryLessonIds`.
- Activities: `activity.status === 'published'` before completion calculation.
- Duplicate lesson IDs: de-duplicated for a factual single count.

The existing published-only loader and publication lifecycle remain unchanged.

## Screens and components covered

| Surface | P18 implementation |
|---|---|
| Academy landing | Compact published lesson count/bar using the current loaded pack |
| Academy progress screen | Aggregate factual summary plus existing per-module/lesson/activity detail |
| Academy lesson reader | Completion is finalized only across published activities |
| Session progress store | Existing store retained; no persistence added |

No new dashboard, mission, search or home-shortcut feature was added.

## Localization, theme and RTL

P18 reuses existing localized Academy progress strings:

- Module coverage/completed-total text.
- Lesson completed/in-progress/not-started labels.
- Existing FR/EN/AR dictionaries.

The summary uses P03 palette tokens and P04 48dp/contrast foundations. Existing RTL layout helpers control row direction. No non-directional icon or logo is mirrored.

## Files changed

- `src/features/academy/usePublishedAcademy.ts`
- `src/features/academy/screens/AcademyLessonReaderScreen.tsx`
- `src/features/academy/screens/AcademyProgressScreen.tsx`
- `src/features/aes-guardian/screens/AcademyLandingScreen.tsx`
- `src/features/academy/__tests__/academy-progress-tracker.test.ts`
- `docs/SANAD_P18_ACADEMY_PROGRESS_TRACKER_IMPLEMENTATION_REPORT.md`

`src/features/academy/learner-progress.ts` was inspected but required no semantic change; the existing status contract already rejects zero published activities.

No staged, committed, pushed, fetched, pulled, reset, cleaned, stashed or branch-switched operation was performed.

## Testing

Baseline before P18:

| Check | Result |
|---|---|
| Full Jest | 94 suites / 1,765 tests passed |
| P18-focused baseline | No P18-specific suite existed |
| TypeScript | `npm run typecheck` passed |
| ESLint | 0 errors / 376 warnings |
| `git diff --check` | Passed |
| Android devices | No devices/emulator attached |

Final P18 verification:

| Check | Result |
|---|---|
| Full Jest | 95 suites / 1,769 tests passed |
| P18/learner/Academy screen focused tests | 3 suites / 87 tests passed |
| P18 dedicated tracker tests | 4 tests passed |
| TypeScript | `npm run typecheck` passed |
| ESLint | 0 errors / 376 warnings |
| `git diff --check` | Passed |
| Android devices | No devices/emulator attached |

Focused P18 coverage verifies:

- Published-only eligible lesson counting.
- Draft exclusion.
- Opening a lesson without completion.
- Lessons with no published activities remaining uncompleted.
- Duplicate completion idempotency.
- Session reset clearing progress.
- Pack ID/version separation.
- Existing graded, ungraded and scenario completion semantics.
- Regression of Academy screens and missions.

## Baseline versus final failures

No baseline or final Jest failures remain. No baseline or final TypeScript failures remain. No lint errors remain. ESLint warning count remains 376.

## Unresolved limitations

- The only bundled Academy pack remains draft-only in this implementation state, so the live learner view may have no eligible published lessons until the existing publication lifecycle is satisfied.
- Device-level P03/P04/P05 behavior remains unverified.
- P18 does not provide persistent learner progress, learner accounts or cross-session history.
- P18 does not classify a lesson complete until every published activity is explicitly completed.
- P18 does not alter or add clinical content.

## Native/device verification limitations

No Android device or emulator was available and no APK was built or installed. Native verification remains pending for:

- Compact progress bar layout on narrow screens.
- Arabic RTL segment placement.
- P03 light/dark/system surfaces.
- P04 text and contrast behavior.
- P05 keyboard interaction in Academy lesson screens.
- Immediate visual update after completing an activity.

## Preservation check

Repository identity remained unchanged:

- Branch: `migration/aes-guardian`
- HEAD: `6613859de9978f0de6ad048cfd758fcd26a70a35`

No generated Android/Gradle file was modified. No APK or native configuration artifact was created.

## Recommended next step

Perform an authorized Android visual/touch acceptance run on the Academy landing, progress screen and a lesson whose activities are all published. Verify completed counts after real submissions, session reset, pack/version separation, narrow-screen layout and FR/AR RTL without activating gamification or persistent progress.
