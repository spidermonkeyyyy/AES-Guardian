# SANAD Academy — Batch A1 Product Reality and Blueprint

**Status:** Audit and product design only. No implementation authorization or clinical approval is granted.

## 1. Repository baseline

- Branch / HEAD: `migration/aes-guardian` / `6613859de9978f0de6ad048cfd758fcd26a70a35`.
- Initial baseline: 32 modified tracked files and 32 untracked entries before this report.
- Final A1 file: this report only; no source, test, navigation, localization, database or clinical-content file is changed.

## 2. Current Academy inventory

The bundled pack is `sanad-academy@0.1.0-draft`, pack status `draft`; it has 5 draft modules, 0 lessons, 0 activities, 0 objectives, 0 glossary terms and 0 references. The 5 module IDs and titles are in `src/features/academy/modules.ts:3-75`.

Reachable routes are `academy`, `academyModule`, `academyLesson`, `academyGlossary`, `academyProgress`, `academyMissions` and `academySearch`, registered in `src/navigation/AppNavigator.tsx:184-188` and typed in `src/navigation/routes.ts:20-26`.

The public route inventory classifies every Academy route as `PUBLIC_ACADEMY`; it requires no AES, care plan, research participation or clinical role. Evidence: `src/navigation/academy-access.ts:20-70`.

Implemented screens are Landing, Module, Lesson Reader, Glossary, Search, Progress and Missions, plus a shared load/error view. Evidence: `src/features/academy/screens/*`.

The Landing screen shows a public-independent notice and a draft-only empty state; it also exposes Search, Glossary, Progress and Missions. `AcademyLandingScreen.tsx:33-160`.

Module and lesson screens enforce published-only parent/child relationships and explicit unavailable/not-found states. `AcademyModuleScreen.tsx:31-130`; `AcademyLessonReaderScreen.tsx:52-150`.

The lesson reader supports static sections and six activity types: MCQ, true/false, multi-select, ordering, matching and branching scenario. Renderers are in `src/features/academy/activities/`. Scenario nodes support feedback, clinical boundary, retry and terminal states.

The glossary supports published terms, aliases, search and source cards. Reference URLs may open externally. The actual bundled pack contains no glossary or source records.

Search is fully local and indexes only published modules, lessons, references, glossary terms and eligible missions. Evidence: `src/features/academy/search-index.ts:24-145`.

Progress is session-only Zustand memory keyed by `packId@version`: viewed modules, opened lessons, attempted/completed activities and completed scenarios. It has no SQLite persistence and `clearSession()` resets it. Evidence: `src/features/academy/learner-progress.ts:1-100`.

Missions are derived from published content and include module, lesson, activity and scenario targets. They are currently lightweight navigation/coverage prompts, not spaced review or mastery. `missions.ts:31-140`.

No XP, points, leaderboards, badges, penalties, streaks, skill trees or persistent achievements exist. The only motivation is status text for not started/in progress/completed and empty-state guidance.

The pack is local and offline; no Academy network request or cloud dependency exists. External reference URLs are only optional data in future published packs.

FR, EN and AR are modeled throughout. RTL is handled by shared layout helpers and tests. English remains optional; FR/AR must remain complete.

## 3. Original vision versus current reality

The frozen register defines Academy as one of three pillars, independent of incident, declaration, care-plan or research participation. Source: `docs/SANAD_BATCH_01_PRODUCT_DECISION_AND_ARCHITECTURE_REGISTER.md:89-119`.

The original target was 5 modules, approximately 19 micro-lessons, 3–5 minute segments, retrieval practice and six activity types. This is a research proposal, not frozen clinical content or an implemented requirement. Evidence: the approved roadmap in `docs/research/master-synthesis/SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md:25-46`.

What is frozen: independent public Academy access, offline bundled learning, synthetic PFE scope, FR/AR localization and no clinical PEP/risk calculator.

What remains disputed or pending: whether the five subject titles are final, universal visibility of the Education tab, post-PFE milestones, local progress persistence details, and exact clinical publication approval.

The original motivation evidence rejects punitive streaks and leaderboards while supporting neutral milestones, short units and retrieval practice. The current implementation does not realize either meaningful missions or mastery.

## 4. Academy experience blueprint

### 4.1 Academy home/dashboard

Create: a continued-learning hero, next recommended lesson, module progress, due revision, recent activity, optional goal and a separate Help/reference entry.

Do not show a global clinical competency score or imply that course completion grants authorization.

### 4.2 Learning paths

Each module opens a map with objectives, ordered lessons, knowledge checks and a module-review checkpoint. `lessonIds` and prerequisites must become an explicit user-visible sequence.

### 4.3 Lesson format

Each 3–5 minute lesson should contain: a plain-language objective, one short conceptual block, one applied example, one retrieval exercise, a source/status disclosure and a concise debrief.

Avoid long prose walls; use the existing section and activity components.

### 4.4 Activities

Use the existing six renderers rather than new primitives: MCQ, true/false, multi-select, ordering, matching and fictional branching scenarios.

Add no AI-generated content or autonomous clinical engine. Scenarios must be fictional, bounded and explicitly educational.

### 4.5 Knowledge and mastery

Track three levels: started, demonstrated in a knowledge check, and retained after spaced revision. Completion is not mastery.

A lesson is complete after approved content is opened and the required activity is submitted. A skill is mastered only after a threshold of independent correct retrieval across separate attempts.

## 5. Smart gamification specification

Keep gamification neutral and adult-oriented:

- award XP only for submitted knowledge checks and reviewed scenario choices;
- distinguish 1× content XP from 2× demonstrated-mastery XP;
- use skill bars and personal milestones, never leaderboards;
- use 1–2 optional personal missions per week;
- never reset progress or punish missed days;
- do not automatically call progress “clinical competence”.

Recommended no-punitive defaults: +10 for a completed lesson, +20 for first mastery of an objective, +15 for reviewing a missed item, and +25 for completing a module checkpoint.

Numbers are product defaults for later approval, not clinical or published requirements.

Add badges only for transparent actions such as “Module explored” or “Objective reviewed”; keep them off PFE until owner/supervisor approval.

## 6. Offline intelligent learning

Implement deterministic gap detection from wrong answers, missed scenarios and delayed revisions. Never infer clinical ability beyond recorded learning evidence.

Recommended initial revision intervals: 1 day, 3 days, 7 days and 21 days after an incorrect or weak result. Correct, low-evidence items can remain in normal sequential learning.

Adapt challenge difficulty by selecting longer/shorter, recall/recognition or branch depth; do not score personal clinical judgment or compare users.

All recommendations come from tagged objective/prerequisite data bundled locally, not model-generated advice.

## 7. Proposed curriculum

The five approved subject frameworks should expand to approximately 19 micro-lessons:

1. Comprendre les AES — 4 lessons: exposure types, routes, source context, immediate disclosure/privacy.
2. Réagir immédiatement — 4 lessons: first-response principles, skin and mucosal differences, prohibited actions, escalation prompts.
3. Consulter sans délai — 4 lessons: who to contact, evidence of consultation, administrative/medical separation, reporting boundaries.
4. Comprendre le suivi — 4 lessons: general milestone concepts, J0 role, conditional J15, clinician-owned follow-up without universal schedules.
5. Prévenir les AES — 3 lessons: sharps, workflow design, debrief and prevention feedback.

Missing dependencies: Tunisian/institutional source reconciliation, PEP policy approval, local contact roles, and a clear privacy/boundary module.

Each lesson needs objectives, a source card, FR/AR/optional EN copy, assessment items, clinical boundary text and publication evidence.

## 8. Clinical governance

The existing validator already requires lifecycle consistency, source references and review evidence for approved/published clinical content. Evidence: `src/features/academy/validation.ts:480-870`.

Before publication, a clinical pack needs:

- named approving physician or occupational-health authority,
- nursing educational reviewer,
- bilingual reviewer,
- source inventory,
- institution-specific procedure label,
- version and sign-off date,
- separate status for draft, under review, approved and published.

First aid, PEP, follow-up schedules, serology, ocular/oral/cutaneous differences and scenario outcomes require explicit clinical approval. The current 300-second timer and generic antiseptic text are blockers, not approved content.

## 9. Technical architecture

Preserve the existing typed static pack model and generic activity renderers. Extend the same types rather than introducing a CMS or backend.

Use session-only progress initially, then add a dedicated SQLite migration for:

- learner progress,
- objective mastery,
- attempts and outcomes,
- revision due state,
- optional missions/goals.

Do not join Academy progress to incidents or care plans. Keep it local and resettable independently.

Use deterministic rules for revision and XP. Store only aggregate/attempt metadata; do not store clinical narratives or research scores.

The existing publication validator should remain the gate; add a visible in-app draft/approval label only after a clinical governance decision.

## 9A. Proposed screen and navigation map

- Guest/Public landing → independent dashboard and learning catalogue.
- Landing → module map → lesson reader → exercise → debrief → next lesson.
- Landing → Search → published lesson/module/glossary/reference.
- Landing → Glossary → term detail and source context.
- Landing → Progress → mastery, weak objectives and due revision.
- Landing → Missions → optional goal/mission detail.
- Lesson Reader → glossary/source → return to the exact lesson position.
- Profile/Settings → session reset and learning preferences only.
- Clinical routes remain separate; no Academy route enters incident, care or clinician workflows.
- Help remains separate; it is not a substitute for the published learning catalogue.

The existing `academy`, `academyModule`, `academyLesson`, `academyGlossary`, `academyProgress`, `academyMissions` and `academySearch` routes are reusable. A new profile or recommendation screen must be additive, not a replacement.

## 10. Implementation roadmap

**A1 – Content schema and clinical governance:** extend fixtures and approval metadata; no clinical text publication.

**A2 – Complete landing/home:** continue-learning state, next recommendation and module map.

**A3 – Curriculum pilot:** publish one clinically approved non-first-aid module plus one published lesson.

**A4 – Mastery model:** SQLite migration, objective thresholds and progress reset.

**A5 – Revision engine:** due lessons, weak-objective review and deterministic scheduling.

**A6 – Full activity pilot:** scenario, matching, ordering and explanations across the pilot module.

**A7 – Remaining modules:** only after clinical/institutional sign-off for every module.

**A8 – Neutral missions/milestones:** progress-only gamification after PFE/owner approval.

Each batch needs loader, navigation, offline, FR/AR, empty-state and accessibility acceptance tests.

## 11. Acceptance criteria

- Academy loads without AES, role or research participation.
- Every published lesson has objectives, source, approval metadata and a version.
- No draft or under-review content appears in public packs.
- FR/AR localized fields pass the existing pack validator.
- A learner can resume, complete a knowledge check and see objective progress.
- Mastery differs visibly from mere lesson opening/completion.
- Revision repeats weak objectives without punitive messaging.
- No clinical item is rendered until approved and published.

## 12. Unresolved decisions

- OD-01: neutral milestones/badges after PFE.
- OD-05: whether the five subject names are final.
- Migration 13: whether progress persistence is approved for PFE.
- Universal role visibility remains recommended, pending ADR-02 supervisor confirmation.
- Clinical authority, first aid, PEP, follow-up, serology and source references require named sign-off.

**Next implementation prompt:** Begin A1 as a schema/governance implementation batch that adds no clinical lessons: define the pilot pack structure, first approved-module placeholder, objective/prerequisite model, source evidence fixtures and mastery fields, with tests preserving the empty public pack.
