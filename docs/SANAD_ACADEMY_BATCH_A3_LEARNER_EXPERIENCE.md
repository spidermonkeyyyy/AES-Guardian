# SANAD Academy — Batch A3 Learner Experience

**Status:** Implemented learner dashboard, preview journey and result feedback. No clinical content or Android build/install was performed.

## 1. Repository

- Branch: `migration/aes-guardian`
- HEAD: `6613859de9978f0de6ad048cfd758fcd26a70a35`
- Existing modifications and untracked reports/screenshots were preserved.
- No stage, commit, push, fetch, reset, clean, stash or branch switch occurred.
- No unrelated clinical/capture/care/navigation code was modified.

## 2. Dashboard

The Academy landing now derives real session progress:

- XP total
- completed lessons
- mastered objectives
- due revision count
- personal milestones
- continue-learning entry

Production remains empty when no published modules exist.

No fabricated progress or published modules are shown.

Dashboard implementation: `src/features/aes-guardian/screens/AcademyLandingScreen.tsx`.

## 3. Synthetic preview

A separate preview pack is stored in `src/features/academy/preview.ts`.

It contains one non-clinical learning module, one lesson and one MCQ.

The preview is clearly labeled and is not merged into `BUNDLED_ACADEMY_CONTENT`.

Opening preview replaces the landing state with preview pack data.

Preview module/lesson routes carry `preview: true`.

The preview is validated with `loadPublishedAcademyContent` and existing publication evidence rules.

No production lesson, clinical instruction or source record is created.

## 4. Module learning map

`AcademyModuleScreen` now shows:

- preview banner
- module objectives
- objective state
- ordered lessons
- lesson completed/open status
- existing Back/navigation behavior

The preview module uses only synthetic learning-method content.

## 5. Lesson experience

`AcademyLessonReaderScreen` now:

- accepts outcome-aware activity submissions
- updates objective progress
- records lesson completion after all linked activities complete
- displays XP earned
- distinguishes preview content
- preserves existing section, glossary and reference rendering

The existing six activity renderers remain in use.

No clinical scenario or clinical recommendation was added.

## 6. Result-aware activity callback

`ActivityShell` now evaluates and sends a boolean result to its parent renderer.

The parent lesson reader maps:

- correct -> correct objective attempt
- incorrect -> incorrect objective attempt
- retry -> repeat attempt without duplicate completion XP

This establishes legitimate feedback and objective mastery without simulated clinical competence.

## 7. Gamification UI

The dashboard displays session XP, completed lessons, mastered objectives and milestone count.

XP feedback appears after eligible lesson/objective rewards.

Duplicate event IDs prevent replay rewards.

No leaderboard, streak, missed-day penalty or public ranking was added.

## 8. Revision experience

The dashboard shows due revision count from `getRevisionRecommendations`.

The engine identifies weak or incorrect objectives and scheduled due objectives.

The UI does not yet open a dedicated revision exercise screen.

## 9. Localization

FR, EN and AR keys were added for:

- dashboard
- preview
- objective states
- lesson completion
- XP feedback
- module objectives

Existing layout-direction helpers remain in use.

No clinical glossary text was rewritten.

## 10. Navigation

Academy routes now support optional `preview: true` for:

- academy landing
- module
- lesson

Published routes remain independent.

Preview module/lesson Back returns to preview catalogue fallback.

Production landing routes remain unchanged.

## 11. Tests

Final validation:

- 4 test suites passed
- 93 tests passed
- TypeScript passed
- Focused ESLint passed
- `git diff --check` passed

Existing React/Navigation/Reanimated console warnings remain non-failing.

## 12. Files changed

- `src/features/academy/preview.ts`
- `src/features/aes-guardian/screens/AcademyLandingScreen.tsx`
- `src/features/academy/screens/AcademyModuleScreen.tsx`
- `src/features/academy/screens/AcademyLessonReaderScreen.tsx`
- `src/features/academy/activities/ActivityShell.tsx`
- standard activity renderers
- `src/features/academy/usePublishedAcademy.ts`
- `src/features/academy/index.ts`
- `src/navigation/routes.ts`
- `src/localization/index.ts`
- Academy preview/dashboard tests

## 13. Remaining gaps

- dedicated revision screen
- persistent SQLite learning progress
- content-driven continue-learning ranking
- real published module/lesson content
- scenario objective outcome mapping
- Android runtime acceptance
- clinical approval for published learning items

## 14. Next batch prompt

Implement A4: dedicated revision UI and published pilot-module integration, including one clinically and institutionally approved non-clinical first pilot module, objective mapping and persistence decision.
