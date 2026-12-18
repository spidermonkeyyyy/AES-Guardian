# SANAD Academy — Batch A2 Learning Engine Foundation

**Status:** Implemented Academy foundation; no published clinical content added.

## 1. Repository

- Branch: `migration/aes-guardian`
- HEAD: `6613859de9978f0de6ad048cfd758fcd26a70a35`
- Pre-existing modifications and untracked reports/screenshots were preserved.
- No stage, commit, push, fetch, reset, clean, stash or branch switch occurred.
- No build or Android install was performed.

## 2. Files changed

- `src/features/academy/types.ts`
  - added `AcademyLearningState`
  - added objective tags and institution-specific markers.
- `src/features/academy/activities.ts`
  - added activity-to-objective `objectiveIds` mapping.
- `src/features/academy/learner-progress.ts`
  - preserved session-only state
  - added objective progress, XP events/total, milestones and completed lessons.
- `src/features/academy/learning-engine.ts`
  - added objective state transitions
  - added XP rules and duplicate-event protection
  - added milestones
  - added weak-objective and revision scheduling logic.
- `src/features/academy/validation.ts`
  - validates objective tags/institution boundaries
  - validates activity objective references.
- `src/features/academy/index.ts`
  - exports the learning engine.
- `src/features/academy/__tests__/learning-engine.test.ts`
- `src/features/academy/__tests__/learner-progress.test.ts`

No Academy production pack, clinical content, migration or navigation file was changed.

## 3. Learning model

The explicit learning states are:

- `not_started`
- `in_progress`
- `completed`
- `demonstrated`
- `mastered`
- `due_for_revision`

Opening or replaying a screen does not create mastery.

An incorrect attempt moves an objective to in-progress and schedules revision.

The first correct independent retrieval moves it to demonstrated.

The configurable mastery streak defaults to two consecutive correct retrievals.

Lesson completion and objective mastery remain separate.

## 4. Objective assessment

Activities can now declare `objectiveIds`.

Objective progress records:

- attempt count
- correct/incorrect count
- consecutive correct retrievals
- last outcome
- last attempt timestamp
- revision count
- revision due date

The model does not claim clinical competence.

It represents only demonstrated learning evidence in the current synthetic session.

## 5. XP and milestones

The configurable defaults are:

- completed lesson: 10 XP
- first objective mastery: 20 XP
- meaningful revision: 15 XP
- module checkpoint: 25 XP

XP is deduplicated by stable event ID.

Replaying a completed lesson or activity cannot award the same event twice.

Milestones are local labels:

- first lesson
- five lessons
- first mastery
- five masteries
- revision routine

No leaderboard, badge UI, streak, public ranking or punitive state is present.

## 6. Revision model

The provisional interval sequence is `[1, 3, 7, 21]` days.

Revision recommendations come from:

- incorrect outcomes
- weak objective ratios
- explicit scheduled due dates

Repeated incorrect attempts advance the revision count.

Correct revision can graduate mastery or preserve scheduled review.

Scheduling uses UTC ISO timestamps to avoid local-time ambiguity.

## 7. Pack governance

The existing lifecycle and publication validator remains intact.

The production pack remains:

- pack status `draft`
- 5 draft modules
- 0 lessons
- 0 activities
- 0 objectives
- 0 glossary terms
- 0 references

Objective tags and activity objective mappings are validated.

Unknown objective references fail validation.

No clinical content entered the production pack.

## 8. Persistence comparison

### Session-only

Current implementation:

- Zustand in memory
- keyed by pack ID and version
- independent from incident/care-plan tables
- cleared explicitly by session reset

### Future SQLite

Recommended migration boundary:

- learner progress
- objective attempts/outcomes
- objective due dates
- XP event history
- optional missions/goals

Do not join any learning table to incidents, care plans, source-patient identities or research scores.

### Reset

Progress reset should remain separate from clinical demo reset.

Future migrations should provide explicit learner-only reset and versioned data migration.

## 9. Test results

Final focused engine/store tests:

- 2 suites passed
- 17 tests passed

Earlier Academy validation/UI batch:

- 4 suites passed
- 90 tests passed

TypeScript: `npm run typecheck` passed.

Focused ESLint: passed with zero errors.

`git diff --check`: passed.

React Navigation/Reanimated console warnings may appear in existing UI tests but do not fail suites.

## 10. Known limitations

- Session-only progress has no process restart persistence.
- XP is calculated but no screen displays it yet.
- Milestones exist as identifiers, not UI badges.
- Revision recommendations are deterministic and session-local.
- Objective mastery thresholds are configurable but require content mapping.
- No current learning pack publishes objectives or assessments.

## 11. Persistence and clinical boundary

No SQLite migration was added.

No clinical text was authored or published.

No leaderboard, streak, badge collection or competency claim was introduced.

## 12. Next batch prompt

Implement a first approved pilot module only after clinical and institutional sign-off.

Add:

- one published objective-tagged lesson
- one published assessment per objective
- one glossary term and source reference
- session progress UI
- due-revision recommendations
- a localized module checkpoint

Do not publish first aid, PEP, follow-up schedules or clinical decision scenarios without named approval.
