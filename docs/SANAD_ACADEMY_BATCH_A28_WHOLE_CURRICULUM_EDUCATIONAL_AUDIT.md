# SANAD Academy — Batch A28
## Whole-Curriculum Educational Effectiveness and Readiness Audit

**Mode:** Research and repository audit only. No content, code, review state, or
publication state was changed.

## Executive finding

The Academy has a coherent five-module / 19-slot structure, localized draft
teaching content for 12 core lessons, linked objectives and activities, evidence
records, and reusable activity/feedback infrastructure. It is **not ready as a
learner-facing core curriculum**: 7 slots are placeholders, no core lesson is
approved or published, and the production learner pack exposes no core lessons.
Most core assessments are one-item recognition/recall checks, which do not support
claims of application, durable learning, transfer, or competence. Clinical,
bilingual/editorial review and missing evidence—not adding more question types—
are the principal release blockers.

## Research-first consultation

Reviewed all Academy reports A1–A27, with particular attention to A19, A24, A25,
A26, and A27. The exact report span is `docs/SANAD_ACADEMY_BATCH_A1_PRODUCT_REALITY_AND_BLUEPRINT.md` through `docs/SANAD_ACADEMY_BATCH_A27_CONSTRUCTED_RECALL_AND_MODEL_COMPARISON.md`. Also reviewed all Programme II and III findings under `docs/research/research-programme-ii/` and `docs/research/research-programme-iii/`; the master synthesis, requirements/decision register, evidence/source register, clinical-content register, approved-scope candidate roadmap, research inventory, consolidation handover, final Academy master audit, and relevant educational source records. Programme I remains unavailable and was not reconstructed.

Governing constraints: keep five modules and 19 core slots; supplementary content is separate; production loading is published-only and offline; progress is session-only; no gamification, learner-response collection, clinical competence claims, or clinical publication without competent review. Preserve C-1 / CR-01 / CR-04, CR-Q02, G-1 / CR-10, the M2 Arabic discrepancy, and all other open clinical decisions. Research recommendations are not automatically binding decisions. Educational effectiveness, learner outcomes, and the supplementary model lessons have not been established through SANAD learner evaluation.

## Curriculum inventory and production visibility

| Module | Core slots | Substantive lesson records | Planned placeholders |
|---|---:|---|---|
| M1 — Understand AES | 4 | Definition; routes; fluids/risk; exposure/reporting | 0 |
| M2 — React immediately | 4 | Immediate-response boundary; source-reading lesson 02; prohibited-gestures lesson 04 | Lesson 03 |
| M3 — Consult promptly | 4 | Professional-consultation boundary | Lessons 02–04 |
| M4 — Understand follow-up | 4 | Professional-follow-up boundary | Lessons 02–04 |
| M5 — Prevent AES | 3 | System safety; standard precautions; sharps workspace | 0 |
| **Total** | **19** | **12** | **7** |

The bundled content contains 5 draft modules; 16 lesson records (1 published, 9 draft, 6 under clinical review); 16 linked objectives; 21 activities; and 74 sections. No content entity is `approved`. Counts include supplementary versions and do not imply learner access. Of the 12 substantive core lessons, 6 are draft and 6 are under clinical review; zero are approved or published. Their review packages have pending domains and missing approval evidence.

| Supplementary record | State / role |
|---|---|
| `lesson-active-retrieval` v1.0.0 | Published; the only production supplementary lesson. |
| `lesson-active-retrieval-v1-1` v1.1.0 | Draft historical successor. |
| `lesson-active-retrieval-v1-2` v1.2.0 | Draft historical successor. |
| `lesson-active-retrieval-v1-3` v1.3.0 | Draft constructed-recall successor. |

v1.0.0 is a brief published introduction with one MCQ; v1.1.0 adds initial
reflection, explanation, a worked example, and two MCQs; v1.2.0 adds
discrimination, fictional application, and ordering; v1.3.0 adds a private
constructed answer/model comparison. These drafts illustrate increasing
instructional options, not validated quality or outcomes. v1.3 self-comparison
does not grade the response and currently has no progress/completion callback.

The loader filters lesson, module, objective, and activity records to published content. `supplementaryLessonIds` contains only `lesson-active-retrieval`. Therefore the bundled production pack exposes **zero core lessons and one supplementary lesson**, with one published MCQ activity. A separate preview pack is synthetic development content, not production access. Pack-level `published` status and source-mapping labels do not publish drafts or establish reviewer approval.

All 12 substantive core lessons supply FR/EN/AR fields, and the UI has locale selection and RTL direction support. This establishes string presence, not translation equivalence or human linguistic approval. The M2 Arabic wording mismatch remains documented; clinical Arabic terminology review is pending. Physical RTL, screen-reader, 200%-font, keyboard, and device acceptance are not established by repository inspection.

## Lesson-by-lesson core assessment

All substantive lesson records contain one linked objective and one linked activity. Ratings below concern repository evidence, not learner outcomes or clinical validity.

| Slot / lesson | State; teaching and assessment | Audit judgement and principal gap |
|---|---|---|
| M1 `lesson-aes-definition` | Under review; bounded definition/comparison; one MCQ. | **Weak assessment depth:** recognition is a thin check for distinguishing exposure, infection, and disease. |
| M1 `lesson-aes-routes-categories` | Under review; route/skin comparison; one true/false item. | **Weak alignment:** a binary response samples only part of the multi-category objective. |
| M1 `lesson-aes-fluids-and-risk` | Under review; bounded fluid context and risk caveat; one MCQ. | **Weak assessment depth; evidence-gated:** recognition does not check the distinctions; the secondary-record mapping and clinical review remain limiting. |
| M1 `lesson-aes-exposure-and-reporting` | Draft; factual/minimized/confidential description; one true/false item. | **Objective mismatch:** an apply-level description objective is assessed by recognition. Confidentiality evidence does not alone establish every minimization claim. |
| M2 `lesson-immediate-response-boundary` | Under review; route distinction and care boundary; one true/false item. | **Objective mismatch and review blocked:** explain-level objective uses binary recognition; Arabic text has a known semantic mismatch. |
| M2 `module-react-immediately-lesson-02` | Draft; bounded source wording and explicit limitations; one MCQ. | **Evidence/review blocked:** assessment checks source recognition, not a complete response; content itself correctly disclaims a full protocol. |
| M2 `module-react-immediately-lesson-03` | Planned placeholder; no lesson, objective, teaching, activity, or locale content. | **Missing content:** requires separate evidence and competent review before authoring. |
| M2 `module-react-immediately-lesson-04` | Draft; bounded source-listed prohibited actions; one multi-select. | **Adequate source-reading fit, weak breadth:** single response cannot establish broader understanding; deliberate source boundary must remain. |
| M3 `lesson-professional-consultation-boundary` | Under review; facts versus professional evaluation; one true/false item. | **Objective mismatch:** explanation is assessed with a binary check; no local route/deadline is supplied, appropriately avoiding unsupported claims. |
| M3 `module-consult-promptly-lesson-02` | Planned placeholder; no lesson, objective, teaching, activity, or locale content. | **Missing content:** source and local workflow evidence are prerequisites. |
| M3 `module-consult-promptly-lesson-03` | Planned placeholder; no lesson, objective, teaching, activity, or locale content. | **Missing content:** cannot assess until scope and evidence are defined. |
| M3 `module-consult-promptly-lesson-04` | Planned placeholder; no lesson, objective, teaching, activity, or locale content. | **Missing content:** cannot assess until scope and evidence are defined. |
| M4 `lesson-professional-follow-up-boundary` | Under review; follow-up as continued professional assessment; one true/false item. | **Weak assessment depth; evidence blocked:** no universal schedule is claimed; sources do not support one. |
| M4 `module-understand-followup-lesson-02` | Planned placeholder; no lesson, objective, teaching, activity, or locale content. | **Missing content:** requires resolved evidence and clinical review; do not infer a schedule. |
| M4 `module-understand-followup-lesson-03` | Planned placeholder; no lesson, objective, teaching, activity, or locale content. | **Missing content:** requires resolved evidence and clinical review. |
| M4 `module-understand-followup-lesson-04` | Planned placeholder; no lesson, objective, teaching, activity, or locale content. | **Missing content:** requires resolved evidence and clinical review. |
| M5 `lesson-prevention-system-safety` | Draft; organizational/non-punitive prevention explanation; two-option MCQ. | **Objective mismatch:** explain-level objective is tested by recognition; secondary records do not establish causal or local claims. |
| M5 `lesson-prevention-standard-precautions` | Draft; general/context-dependent framing; one MCQ. | **Adequate objective fit, weak depth:** recognition does not demonstrate application or local implementation. |
| M5 `lesson-prevention-sharps-workspace` | Draft; bounded prevention principles; one MCQ. | **Adequate objective fit, weak depth:** no procedure/device/local handling instruction is supported or assessed. |

The 12 core activities comprise 6 MCQs, 5 true/false items, and 1 multi-select; there is no core scenario or constructed-recall assessment. Ten lessons are clinical-sensitive and two are non-clinical, per A19. Lesson explanations generally precede the activity and include comparisons, caveats, or source cards; this is useful scaffolding, but not evidence that the assessment samples the full objective. More activities are not inherently required; the mismatch and insufficient evidence per minute are the relevant problems.

## Architecture and readiness discrepancies

- The seven activity renderers (six established types plus constructed recall) support localized fixed-answer feedback, expected-answer review, authored option feedback, and scenario choice feedback. This capability is not consistently used to create lesson-specific explanatory feedback.
- Ordinary fixed-answer submissions mark completion whether correct or incorrect; a single correct response can set objective state to `demonstrated`. This is not mastery, competence, transfer, or validated learning. Revision intervals are design settings, not validated retention intervals.
- A27’s constructed recall is not graded or sent through progress callbacks, yet v1.3 lists it in objective assessments and lesson activities. It supports self-comparison but cannot demonstrate an objective outcome in the current model; its effect on lesson-completion accounting needs an explicit decision before publication.
- A19 and live content agree that clinical review, bilingual review, editorial approval, and publication are distinct. Verified/secondary source-mapping labels are not human approval. No core lesson is approved or published.
- Research’s Hybrid Model B and A26–A27 supplementary examples describe intent, not demonstrated learner effectiveness. The published-only boundary is safe but leaves the intended clinical Academy unavailable to production learners.
- Outside this audit’s content scope, the research corpus records an unresolved P0 defect in the separate urgent-first-aid screen; this report does not re-evaluate that workflow.

## Practical educational-quality rubric

Status definitions: **Strong** = consistently supported; **Adequate** = defensible foundation with bounded gaps; **Weak** = material alignment/depth limitation; **Blocked by evidence/review** = cannot advance safely without missing evidence or qualified review; **Not assessable** = requires absent learner/device evidence. Judgements are qualitative, not validated or numerical scores.

| Dimension | Whole-curriculum status | Basis |
|---|---|---|
| Objective-to-teaching alignment | Adequate | All 12 substantive lessons link objectives and teaching sections; 7 planned slots have neither. |
| Objective-to-assessment alignment | Weak | Links exist, but reporting/application and explanation objectives have true/false or recognition checks; one item per objective. |
| Cognitive depth | Weak | Core inventory is recognition/recall-heavy; no core constructed response or branching application. |
| Retrieval and practice quality | Weak | Core lessons have a single activity each and no retrieval sequence; only a separate supplementary lesson demonstrates the concept. |
| Feedback quality | Adequate | Shared architecture is capable; quality depends on authored rationales and distractor evidence, uneven in core item design. |
| Application and transfer opportunities | Weak | Core practice rarely requires meaningful new-context application; supplementary examples are not core evidence. |
| Cognitive load and lesson coherence | Adequate, desk review only | Lessons are short and generally sequence teaching before one activity; learner comprehension was not tested. |
| Evidence traceability | Adequate with blockers | All 12 core lessons have source mappings, but 3 are secondary-record and source limits remain. |
| Localization quality | Blocked by bilingual/editorial review | Strings exist in all three languages; semantic equivalence, known M2 mismatch, terminology, and device RTL acceptance remain open. |
| Review and publication readiness | Blocked by evidence/review | Zero approved/published core lessons; pending human review domains and missing evidence remain. |

## Significant blockers and classifications

| Finding | Categories | Severity / safe response |
|---|---|---|
| Seven planned slots have no objectives or instruction. | Missing content; publication/readiness | High. Establish scope and evidence first; do not fill slots with unsupported material. |
| Two explicit cognitive-level mismatches and generally single-item assessments. | Educational design; assessment/objective mismatch | High educational weakness. A future alignment proposal is possible, but any clinical-sensitive changes require review first. |
| Evidence gaps and unresolved clinical claims, including source limitations for M1/M4. | Source/traceability; clinical review dependency | Blocking for clinical content approval. Preserve all decision-register states. |
| M2 Arabic semantic mismatch and unverified FR/EN/AR equivalence. | Bilingual/editorial review; technical/localization limitation | Blocking for locale approval; no translation edits authorized in A28. |
| Constructed recall cannot be assessed by the current progress callback model. | Technical limitation; assessment/objective mismatch | Requires an explicit non-grading completion/progress decision before v1.3 publication. |
| No learner outcome evaluation or physical-device accessibility acceptance. | Educational evidence; readiness dependency | Not assessable here; require separate ethical, institutional, learner, and device gates. |
| No core lesson is learner-visible in the production pack. | Publication/readiness dependency | Expected under current safeguards, but confirms the intended core Academy is not production-ready. |

The requested classification crosswalk is summarized here; findings overlap
categories and are not separate defect counts.

| Category | Audit evidence and disposition |
|---|---|
| Educational design weakness | Core sequence is concise but practice is mostly one recognition item; prioritize meaningful alignment over volume. |
| Missing or insufficient content | Seven slots have no lesson or objective; define scope and evidence before drafting. |
| Assessment/objective mismatch | M1 reporting and M5 systems safety objectives exceed their recognition checks; M2/M3 explain objectives use binary checks. |
| Inadequate or unsupported feedback | Shared UI supports rationales, but authored explanations are uneven; do not infer distractor intent absent authored evidence. |
| Source or traceability gap | Twelve mappings exist; three use secondary records and each retains a limitation; verified mapping is not approval. |
| Clinical review dependency | Ten core lessons are clinically sensitive; open decisions and pending review domains block clinical publication. |
| Bilingual/editorial review dependency | FR/EN/AR fields exist, but M2 mismatch and pending human review block semantic sign-off. |
| Technical/localization limitation | RTL direction is implemented; device, keyboard, accessibility and constructed-recall progress acceptance are unverified. |
| Publication/readiness dependency | Core published count is zero; only the separate v1.0.0 supplementary lesson is bundled-visible. |

## Prioritized roadmap

1. **Close human-review prerequisites before clinical edits/publication.** Keep separate clinical, bilingual, and editorial decisions for C-1 / CR-01 / CR-04, CR-Q02, G-1 / CR-10, M2 Arabic, and all pending claims; retain published-only loading.
2. **Resolve constructed-recall/progress contract.** Define how voluntary ungraded work relates to completion without recording text or implying mastery; test reader, session progress, and objective-state semantics before promotion.
3. **Improve non-clinical core alignment where evidence supports it.** For M1 reporting and M5 systems safety, verify source scope, map observable objectives to meaningful application, and use authored explanations; keep editorial/bilingual review distinct and do not change status.
4. **Prepare review-ready proposals for clinical-sensitive lessons, not live rewrites.** With authorized reviewers, consider source-supported worked examples, discrimination, application, or feedback; do not add activities merely for variety.
5. **Scope the seven missing slots from approved requirements and traceable evidence.** Slot titles alone do not authorize lesson scope, clinical content, or local workflows.
6. **After approval, perform separate device/accessibility acceptance and learner evaluation** under appropriate ethics/institutional processes; completion or one-session tests do not establish retention, transfer, or competence.

## Files and materials inspected

Research sources included Programme II/III directories, master synthesis and registers, scope roadmap, research inventory/handover, A1–A27, and `docs/SANAD_ACADEMY_FINAL_MASTER_AUDIT.md`.

Repository files inspected: `src/features/academy/modules.ts`, `activities.ts`, `validation.ts`, `loader.ts`, `usePublishedAcademy.ts`, `learner-progress.ts`, `learning-engine.ts`, `screens/AcademyLessonReaderScreen.tsx`, `activities/AcademyActivityRenderer.tsx`, `ActivityShell.tsx`, `FeedbackDetails.tsx`, `activity-utils.ts`, all seven renderer files, `src/localization/index.ts`, and Academy content, learning-engine, progress, renderer, and screen tests under `src/features/academy/**/__tests__/`.

No source code, lesson content, translation, curriculum slot, review package, approval/publication state, or production loader changed. No build, install, Android operation, or Git mutation was performed.
