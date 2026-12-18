# SANAD Academy — Batch A24: Educational Excellence

## Outcome

A24 made targeted changes to learning feedback, progress honesty, revision scheduling, and access to the already-published supplementary retrieval lesson.
No clinical lesson wording, source claim, review state, publication gate, database, or content-loader eligibility rule was changed.
Implementation improves the learning experience; it does not demonstrate improved retention, competence, or clinical performance.

## Research-first consultation

- Reviewed the SANAD research programme, Programme II and III findings, master syntheses, approved-scope roadmap, and decision registers. Programme I remains unavailable and was not reconstructed.
- Read `docs/research/master-synthesis/SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md`, `docs/research/master-synthesis/SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md`, `docs/research/master-synthesis/SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md`, and `docs/research/master-synthesis/SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md`.
- Read A1–A6: `docs/SANAD_ACADEMY_BATCH_A1_PRODUCT_REALITY_AND_BLUEPRINT.md`; A2 Learning Engine Foundation; A3 Learner Experience; A4 Revision Persistence Pilot; A5 First Production Lesson; A6 Curriculum Alignment and Module 1.
- Read A7–A12: A7 Module 1 Evidence and Content; A8 Source Verification and Editorial Readiness; A9 Module 1 Review and Module 2; A10 Prevention Lesson; A11 Module 3 Consultation Lesson; A12 Module 4 Follow-Up Lesson.
- Read A13–A18: A13 Curriculum and Evidence Audit; A14 Evidence and Review Repair; A15 Module 5 Prevention Completion; A16 Cross-Module Integration Audit; A17 Immediate Response Completion; A18 Immediate Response Evidence Adjudication.
- Read A19–A23: `docs/SANAD_ACADEMY_BATCH_A19_HUMAN_REVIEW_READINESS.md`; A20 Source Traceability Closure; A21 Targeted Traceability Repair; A22 Human Review Engagement Plan; A23 Reviewer Outreach Pack.
- Rechecked the latest A19–A23 lesson inventory, review blockers, source limits, and packets against the implementation and test surfaces.
- Inspected the current Academy content pack, activity renderers, progress/revision logic, screens, loader/validation boundaries, and focused regression tests before changing implementation.
- Programme I remains unavailable and was not reconstructed.

### Governing decisions preserved

- Five modules and 19 core lesson slots remain the curriculum boundary; the current pack has 12 substantive core lessons.
- `lesson-active-retrieval` remains supplementary, not a new core slot.
- Clinical-sensitive lessons remain unapproved and subject to qualified human review; no clinical decision was resolved here.
- The production loader remains published-only. Draft modules and clinical-gated core lessons are not made accessible.
- Progress remains in-memory/session-only and keyed to the existing pack/version. No identity-linked tracking or backend was added.
- No points, XP, badges, streaks, competition, timers, penalties, or content locks were introduced.
- M1 factual reporting and M5 systems safety retain their established source limits and remain separate from clinical review.

## Educational evidence and limitations

- WHO, *Global Competency and Outcomes Framework for Universal Health Coverage* (2022): supports observable, role-relevant competencies and alignment among outcomes, learning, and assessment.
- Health-professions retrieval/distributed-practice systematic-review evidence (2024), alongside experimental retrieval-practice and spacing studies: supports effortful recall and revisiting over time as plausible learning methods.
- Formative-feedback research supports specific, explanatory feedback over correctness-only signals; cognitive-load/worked-example research supports sequencing and limiting unnecessary information.
- Interleaving and case-based-learning reviews support selective practice distinguishing related concepts and applying knowledge to cases when objectives and evidence justify it.
- These findings support design choices, not a claim that this app or these lessons improve learner outcomes. No SANAD learner study, retention measure, competence assessment, or clinical-transfer evaluation was conducted.
- Clinical education evidence does not authorize new clinical content. Pending decisions and qualified-review boundaries remain controlling.

## Learner-journey audit

| Journey point | Finding |
|---|---|
| Independent entry | Academy remains independently reachable; guest access and existing navigation are preserved. |
| Dashboard/discovery | Published modules are listed; continuation now targets the next incomplete published lesson. The published supplementary lesson has a separate, optional entry. |
| Module introduction | Existing descriptions and available objectives orient learners; objective coverage is not equally explicit across the curriculum. |
| Lesson introduction/progression | Objective, explanation, examples, boundaries, and source sections are available where authored. Content remains predominantly text-led. |
| Explanation/visuals | Section cards provide hierarchy and source/glossary links, but there are few visual or worked-example formats and reading density remains a limitation. |
| Activity instructions | Six renderer types exist. Current substantive curriculum mainly uses MCQ, true/false, and multi-select; ordering, matching, and branching are not established as curriculum-wide practice. |
| Answer feedback | Authored feedback is shown after submission. Fixed-answer activities now reveal the expected answer after an incorrect attempt; scenarios retain their existing branch feedback/debrief. |
| Completion/mastery | Submission means submitted, not mastered. A correct answer is “demonstrated” evidence only. Module completion now requires every published activity; it is not inferred from one submission. |
| Revision/return visits | Session-only revision recommendations now show due items, and successful due retrieval follows the configured 1/3/7/21-day sequence. |
| Module/overall continuity | Progress is visible by lesson/activity and supplementary practice; counters describe submitted work or demonstrated objectives, not competence. |
| Search/glossary/references | Existing search, glossary, and source navigation remain available. Supplementary practice is now discoverable from the landing screen. |

### Six activity renderers

| Renderer | Educational audit / A24 treatment |
|---|---|
| Multiple choice | Tests recognition unless distractors require discrimination; wrong responses now reveal the authored correct option after submission. |
| True/false | Efficient but weak evidence of application alone; wrong responses now reveal the authored correct statement after submission. |
| Multi-select | Can test selection boundaries; wrong responses now reveal the authored correct set after submission. |
| Ordering | Can test sequence only where the sequence is evidenced and appropriate; wrong responses now reveal the authored order. |
| Matching | Can test relationships; wrong responses now reveal the authored pairs. |
| Branching scenario | Offers a path/debrief rather than a single answer key; remains synthetic or content-specific and is not treated as clinical competence evidence. |

## Objective-to-assessment audit

All 12 substantive core lessons have objective-to-activity links and localized feedback in the content model. Coverage is generally one activity per objective, so correctness on one item is thin evidence and does not establish durable learning or transfer.

| Lesson | Audit finding |
|---|---|
| `lesson-aes-definition` | Objective and linked activity exist; one response is limited evidence. |
| `lesson-aes-fluids-and-risk` | Objective and linked activity exist; clinical-sensitive content remains review-gated. |
| `lesson-aes-exposure-and-reporting` | Objective and linked activity exist; reporting objective is factual, not a new procedural route. |
| `lesson-immediate-response-boundary` | Objective and linked activity exist; clinical and bilingual decisions remain pending. |
| `module-react-immediately-lesson-02` (skin/percutaneous wording) | Objective and linked activity exist; C-1 / CR-01 / CR-04 remain unresolved. |
| `module-react-immediately-lesson-04` (prohibited gestures) | Objective and linked activity exist; no clinical interpretation was added. |
| `lesson-aes-routes-categories` | Objective and linked activity exist; no new clinical scenario was introduced. |
| `lesson-professional-consultation-boundary` | Objective and linked activity exist; assessment does not authorize a SANAD contact route. |
| `lesson-professional-follow-up-boundary` | Objective and linked activity exist; G-1 / CR-10 and S12 remain unresolved. |
| `lesson-prevention-system-safety` | “Explain” intent is assessed mainly through recognition-style MCQ; retain for human editorial review, not clinical reframing. |
| `lesson-prevention-standard-precautions` | Objective and linked activity exist; one item cannot establish procedural performance. |
| `lesson-prevention-sharps-workspace` | Objective and linked activity exist; one item cannot establish procedural performance. |

The M1 factual-reporting “apply” objective is assessed by true/false, a recall/recognition mismatch. M5’s “explain” objective is assessed by recognition-style MCQ. No safe, evidence-authorized replacement assessment was available in this batch; both mismatches remain explicit rather than being “fixed” by inventing clinical or source claims.

## Ranked educational weaknesses

1. Single-item assessment and recognition-heavy formats provide weak evidence for application, explanation, discrimination, or retention.
2. The M1 and M5 objective/assessment mismatches need independent editorial review; M5 source scope remains bounded.
3. Many lessons are text-led, with limited worked examples, active elaboration, and varied cognitive progression.
4. Ordering, matching, and branching renderers lack sufficient substantive curriculum use to establish their instructional value.
5. Session-only progress cannot establish spaced-practice adherence across visits or learner outcomes; the 1/3/7/21 intervals are provisional, not validated for SANAD.

## Improvements implemented

- Removed XP/milestone framing and the unsupported “mastered” inference. One correct response is represented as “demonstrated,” not mastery.
- Corrected revision progression: initial assessment schedules day 1; successful due retrieval advances to days 3, 7, then 21; an incorrect due retrieval resets to day 1. Early submissions do not count as scheduled revision.
- Dashboard and revision screen show due recommendations rather than describing future work as due.
- Added post-attempt expected-answer review after an incorrect response for MCQ, true/false, multi-select, ordering, and matching. No answers are exposed before the learner submits. Scenario feedback remains its existing path/debrief.
- Made continuation point to the next incomplete published lesson and surfaced the explicitly published supplementary lesson separately, including progress and navigation.
- Clarified that completion represents submitted activities. Module mission completion requires all linked published activities, including a completed scenario.
- Kept supplementary access limited to an explicitly listed, published supplementary lesson. Draft module/core content remains inaccessible; the production loader contract is unchanged.

## Deferred improvements

- Do not rewrite M1/M5 claims or add assessment answers until evidence and independent editorial review permit it.
- Do not expand clinical-sensitive quizzes or create new clinical cases before qualified clinical review and the pending decisions are resolved.
- Do not introduce complex scheduling, persistent learner identity, analytics, new backend services, or a claim that the provisional intervals are optimal.
- Replacing single-item recognition assessments, adding more retrieval opportunities, and evaluating cognitive load require curriculum/editorial work and validated content, not UI-only changes.
- Learner testing is required before making claims about usability, retention, competence, or transfer.

## Clinical and evidence safeguards

No lesson claim, clinical answer, source mapping, bilingual approval, reviewer identity, or review/publication state was changed. C-1 / CR-01 / CR-04, CR-Q02, G-1 / CR-10, the M2 Arabic discrepancy, and other clinical-sensitive review items remain open.
Answer review surfaces only the existing authored key after an attempt; it does not add or validate clinical guidance.
No real patient data, institutional procedure, authentication, or authorization claim was introduced.

## Validation

- Academy and targeted navigation regression tests: **8 suites passed, 155 tests passed**.
- TypeScript: `npm run typecheck` — **passed**.
- Targeted ESLint: Academy sources, landing screen, and localization — **passed**.
- `git diff --check` — **passed**.
- The focused run caught a module-completion expectation mismatch; module completion was corrected to require every published activity, and the final full focused run passed.
- No full application suite, Android build/install, learner study, or outcome evaluation was run.

## A24 implementation files

- Learning/progress: `src/features/academy/learning-engine.ts`, `learner-progress.ts`, `types.ts`, `missions.ts`.
- Feedback: `src/features/academy/activities/activity-utils.ts`, `ActivityShell.tsx`, `McqActivityRenderer.tsx`, `TrueFalseActivityRenderer.tsx`, `MultiSelectActivityRenderer.tsx`, `OrderingActivityRenderer.tsx`, `MatchingActivityRenderer.tsx`.
- Screens/navigation experience: `src/features/academy/screens/AcademyLessonReaderScreen.tsx`, `AcademyModuleScreen.tsx`, `AcademyProgressScreen.tsx`, `AcademyRevisionScreen.tsx`; `src/features/aes-guardian/screens/AcademyLandingScreen.tsx`.
- Localization: `src/localization/index.ts`.
- Regression tests: `src/features/academy/__tests__/learning-engine.test.ts`, `learner-progress.test.ts`, `missions.test.ts`, and `screens/__tests__/academy-screens.test.tsx`.

The repository already contained unrelated dirty and generated files, including Android/Gradle state. They were preserved. No staging, commit, push, fetch, reset, clean, stash, branch switch, build, install, or Android operation was performed.

## Remaining work / next batch

Prioritize independent bilingual/editorial review of M1 factual reporting and M5 systems safety, while keeping clinical review separate. Use qualified review to decide whether assessment wording or formats can safely change; do not make those changes from this audit alone.
Then conduct a small, consented learner-usability and retrieval pilot with synthetic, non-clinical material before changing the revision model or making educational-effectiveness claims.
