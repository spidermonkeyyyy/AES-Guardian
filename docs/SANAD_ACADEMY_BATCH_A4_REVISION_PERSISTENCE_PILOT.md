# SANAD Academy — Batch A4 Revision, Persistence and Pilot

**Status:** Implemented revision journey and a non-clinical synthetic pilot. Progress remains session-only; no SQLite migration or clinical content publication occurred.

## 1. Mandatory research review

Documents consulted:

- `docs/SANAD_BATCH_01_PRODUCT_DECISION_AND_ARCHITECTURE_REGISTER.md`
- `docs/research/master-synthesis/SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md`
- `docs/research/master-synthesis/SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md`
- `docs/research/master-synthesis/SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md`
- `docs/research/research-programme-ii/SANAD_Research_Programme_II_Batch_3_Gamification_Serious_Games.md`
- `docs/research/research-programme-iii/SANAD_Research_Programme_III_Batch_3_Nursing_Needs_UCD.md`
- `docs/SANAD_ACADEMY_BATCH_12_LEARNER_PROGRESS_REPORT.md`
- `docs/SANAD_ACADEMY_BATCH_13_MISSION_LEARNING_REPORT.md`
- `docs/SANAD_ACADEMY_BATCH_15_INTEGRATION_QA_REPORT.md`
- A1/A2/A3 reports for implementation continuity.

Governance conclusions:

- Academy access remains independent and unlocked; no incident, care-plan or research condition may gate it.
- 5 modules and approximately 19 micro-lessons remain the research target, not an implemented clinical claim.
- Gamification remains non-competitive and non-punitive; no leaderboard, punitive streak or clinical-competency score is allowed.
- First aid, PEP, antiseptics, serology, follow-up and clinical scenarios require named physician/institution approval.
- The 3–5-minute microlesson, retrieval practice and optional revision queue are supported.
- Progress should remain isolated from clinical and research records.

No governing contradiction required a direction change. ADR-11 gamification approval and durable learner identity remain unresolved.

## 2. Repository and preservation

- Branch: `migration/aes-guardian`
- HEAD: `6613859de9978f0de6ad048cfd758fcd26a70a35`
- Repository baseline was preserved with the pre-existing dirty tree.
- No stage, commit, push, fetch, reset, clean, stash or branch switch occurred.
- No build or Android install was performed.
- No clinical, incident, care, migration or unrelated navigation feature was changed.

## 3. Revision journey

Added public route `academyRevision`.

The revision screen:

- loads due and upcoming objective recommendations,
- distinguishes incorrect, weak and scheduled reasons,
- displays due-now versus scheduled status,
- maps each objective to its first assessment activity and lesson,
- opens the existing published lesson reader,
- passes `revision: true` and `objectiveId`,
- preserves preview separation,
- shows unavailable or empty states when no suitable activity exists.

The lesson reader now:

- uses `recordMeaningfulRevision` for a revision attempt,
- updates objective state and revision due date,
- preserves normal objective assessment outside revision,
- remains duplicate-safe for lesson XP and meaningful-review XP.

The dashboard revision card opens the revision route when recommendations exist.

## 4. Persistence decision

Progress remains session-only in the existing Zustand store.

Evidence:

- no authenticated Academy learner identity,
- demo/guest role state is not a learner identity,
- Batch 12 resolved session-only progress as privacy-safe,
- Migration 13 remains a future candidate rather than frozen implementation.

Future SQLite should persist only:

- pack ID/version,
- module and lesson opening/completion,
- objective state,
- attempt/outcome aggregates,
- revision due date,
- approved XP event history,
- optional mission state.

T0/T1 scores, participant research data, incident IDs, source-patient identifiers and care records must remain outside this schema.

Reset must be learner-only and independent of clinical demo reset.

No migration was added in A4.

## 5. Pilot learning module

The synthetic preview pack now contains a 3-lesson, 3-objective, 3-activity pilot:

1. Identify a learning difficulty.
2. Retrieve a key idea before rereading.
3. Plan a short, spaced review.

Activities use true/false and MCQ; no clinical content is included.

The pilot is educational, localized FR/EN/AR and clearly marked preview-only.

It never enters `BUNDLED_ACADEMY_CONTENT`.

The existing production pack remains draft-only with no lessons or published activities.

## 6. Publication and governance

The preview pack uses synthetic preview evidence only.

Production loading still filters to published content and rejects unresolved references or lifecycle inconsistencies.

Clinical first aid, PEP, follow-up, serology, antiseptics and clinical scenarios remain blocked until named review and approval.

The pilot is non-clinical and does not require clinical approval to remain preview-only.

## 7. Files changed

- `src/features/academy/screens/AcademyRevisionScreen.tsx`
- `src/features/academy/preview.ts`
- `src/features/academy/learning-engine.ts`
- `src/features/academy/learner-progress.ts`
- `src/features/academy/screens/AcademyLessonReaderScreen.tsx`
- `src/features/aes-guardian/screens/AcademyLandingScreen.tsx`
- `src/navigation/routes.ts`
- `src/navigation/AppNavigator.tsx`
- `src/navigation/academy-access.ts`
- `src/localization/index.ts`
- Academy revision, preview and learner tests.

No clinical, migration or unrelated application file was added.

## 8. Test results

- Focused engine/store/navigation/screens: 5 suites, 112 tests passed.
- TypeScript: passed.
- Focused ESLint: passed after removal of unused revision-screen import.
- `git diff --check`: passed.
- Existing React/Reanimated act warnings remain non-failing.

## 9. Remaining decisions

- Durable SQLite progress requires approved learner isolation and reset semantics.
- ADR-11 milestone/badge policy remains unresolved.
- Universal Education-tab visibility remains recommended but pending supervisor ADR-02 confirmation.
- Any clinical pilot requires named physician and bilingual clinical approval.
- The 19-micro-lesson curriculum remains future work.

## 10. Next batch

Implement a persistence decision follow-up only if owner/supervisor approval defines learner identity and reset semantics. Otherwise begin A5 as a clinical-free pilot publication batch with one fully reviewed non-clinical lesson and objective-mapped revision.
