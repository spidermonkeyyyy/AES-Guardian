# SANAD Academy — Wave 2 Consolidated Handoff and Audits

This consolidated document brings together the 11 reports listed below. Each report body is included in full; the original files are preserved.

## Contents

- [Wave 2 Final Handoff](#sanad-academy--wave-2-final-handoff)
- [W2-A — Curriculum Coverage Audit](#sanad-academy--wave-2a-curriculum-coverage-audit)
- [W2-B — Clinical Content Traceability](#sanad-academy--wave-2b-clinical-content-traceability)
- [W2-C — Bilingual Content Audit](#sanad-academy--wave-2c-bilingual-content-audit)
- [W2-D — Assessment Quality Audit](#sanad-academy--wave-2d-assessment-quality-audit)
- [W2-E — Instructional Depth](#sanad-academy--wave-2e-instructional-depth)
- [W2-F — Runtime and Content Hardening](#sanad-academy--wave-2f-runtime-and-content-hardening)
- [W2-G — End-to-End QA](#sanad-academy--wave-2g-end-to-end-qa)
- [W2-H — Evaluation Readiness](#sanad-academy--wave-2h-evaluation-readiness)
- [Batch P1-B — Explainable Learning Orchestrator](#sanad-academy--batch-p1-b-explainable-learning-orchestrator)
- [Batch P1-C — Feedback Quality](#sanad-academy--batch-p1-c-feedback-quality-and-response-specific-support)

---
# SANAD Academy — Wave 2 Final Handoff

## Outcome

Wave 2 completed an evidence-bounded curriculum/governance audit, added
focused content validation and provenance metadata, ran Academy and repository
quality checks, and prepared the required reports and screenshot plan. The
Academy is **not ready for clinical publication or learner-effectiveness
claims**: seven curriculum slots remain placeholders; all core lessons remain
draft or under clinical review; no core lesson/module is production-published;
human clinical, bilingual and educational approvals are absent.

No SQLite schema, migration, stored record, learner persistence, clinical
instruction, content approval, publication, authentication, remote service,
telemetry, learner recruitment or external review was introduced. Source
provenance metadata was annotated, but no learner-facing text or lifecycle
state was changed. The A40 v1.3.1 exact candidate text/state was not edited or
published.

## Wave 1 reconciliation

| Capability | Wave 1 reported status | Live implementation status | Tests/evidence | Remaining work |
|---|---|---|---|---|
| Assessment integrity | P1-A complete | Implemented and automated-contract verified | Academy content/activity and P1-A tests pass | No psychometric or competence validity |
| Ordering reliability | Existing renderer/utility | Implemented; contracts and interaction tested | Ordering utility/renderer suites pass in full run | No learner/device evidence |
| Learning orchestration | P1-B foundation | Deterministic optional sequence/objective-linked suggestion; not a diagnosis | Orchestrator/progress/screen suites pass | Production lacks multi-activity core lessons |
| Feedback | P1-C correction | Authored feedback; omitted correct multi-select explanations now surface after incorrect selection | Academy feedback/screen tests pass | Authored depth and semantic bilingual quality vary |
| Misconception-aware support | Reported as bounded support | Partial: response/hint-linked authored support; no validated misconception model | Synthetic feedback tests | Do not infer misconceptions or learner traits |
| Instructional variety | Multiple renderers present | Partial: seven renderer types; core content mostly recognition items | Activity and screen tests | Seven placeholders and uneven objective depth |
| Glossary | Route/search implemented | Runtime supports published terms, but Academy glossary is empty | Glossary/search tests pass | Approved localized term set and references |
| Visual learning | Section type present | Partial: image section shows unavailable-resource placeholder; no production image asset | Reader validation/screen tests | Approved assets, captions and device review |
| Curriculum infrastructure | Five modules/19 slots | Implemented structurally; 12 substantive lessons and 7 placeholders | Content tests assert counts and boundaries | Fill only after scope/evidence/review decisions |
| Revision and progress | A29/A37/A38 | Session-only, version-isolated; due intervals provisional | Learner-progress/learning-engine tests pass | No validated retention claim; no persistence |
| End-to-end integration | Prior wave reports | Automated interaction paths verified; no device run | All Academy tests pass; device unavailable | Device/screenshot acceptance pending |

## Wave 2 deliverables

- [W2-A — Curriculum coverage audit](SANAD_ACADEMY_W2_A_CURRICULUM_COVERAGE_AUDIT.md)
- [W2-B — Clinical content traceability](SANAD_ACADEMY_W2_B_CLINICAL_CONTENT_TRACEABILITY.md)
- [W2-C — Bilingual content audit](SANAD_ACADEMY_W2_C_BILINGUAL_CONTENT_AUDIT.md)
- [W2-D — Assessment quality audit](SANAD_ACADEMY_W2_D_ASSESSMENT_QUALITY_AUDIT.md)
- [W2-E — Instructional depth](SANAD_ACADEMY_W2_E_INSTRUCTIONAL_DEPTH.md)
- [W2-F — Runtime/content hardening](SANAD_ACADEMY_W2_F_RUNTIME_AND_CONTENT_HARDENING.md)
- [W2-G — End-to-end QA](SANAD_ACADEMY_W2_G_END_TO_END_QA.md)
- [W2-G — Screenshot plan](workflow%20screenshots%20and%20testing/SANAD_ACADEMY_W2_G_SCREENSHOT_PLAN.md)
- [W2-H — Evaluation readiness](SANAD_ACADEMY_W2_H_EVALUATION_READINESS.md)

## Code changed and reason

- `src/features/academy/types.ts`: optional provenance class/jurisdiction
  metadata and stable claim ID field.
- `src/features/academy/modules.ts`: stable IDs for the 12 existing claim
  mappings and conservative provenance classifications for existing source
  records. No learner-facing or clinical text changed.
- `src/features/academy/validation.ts`: reject duplicate/blank claim IDs,
  invalid provenance categories, unsupported locale keys, ambiguous duplicate
  choices, invalid multi-select bounds, and approved/published images without
  captions.
- `src/features/academy/__tests__/academy-content.test.ts`: focused regression
  coverage for the new structural contracts.

No other files were intentionally modified by Wave 2. All pre-existing dirty,
untracked and generated Android/Gradle files were preserved.

## Verification and limitations

- Focused Academy content test: **1 suite, 48 tests passed**.
- Full Academy suite: **9 suites, 174 tests passed**.
- Full repository Jest: **87/89 suites passed; 1,727/1,729 tests passed**.
  Two unrelated AES-Guardian touch-target tests fail because expected style
  heights are `undefined`; details are in W2-G. They were not modified.
- `npm run typecheck`: passed.
- `npm run lint`: passed with 0 errors and 377 warnings.
- Targeted ESLint on changed Academy TypeScript/test files: passed.
- `git diff --check` on the changed Academy source/test files: passed.
- `adb devices -l`: no connected emulator/device. No APK build/install or
  screenshot capture was performed.
- Current authoritative INPDP status could not be checked due hostname
  resolution failure. National AES protocol conclusions are limited to
  repository-archived and previously documented evidence; no new clinical
  instruction or policy claim is made.

## Required next gates

1. Obtain qualified, attributable clinical review for the exact lesson claims
   and unresolved Tunisian protocol decisions.
2. Obtain professional Arabic/French (and English where used) semantic review;
   resolve the documented M2 mismatch without treating automated checks as
   translation certification.
3. Complete independent nursing-educational/editorial review against frozen
   lesson/activity versions.
4. Make separate, evidence-backed scope decisions for the seven placeholders;
   do not infer local workflow or universal clinical schedule.
5. After the above gates and separate authorization, run device acceptance and
   consider any publication-state transition. Preserve the published-only
   loader until then.
6. Design any PFE effectiveness study separately with academic, clinical,
   ethical and institutional approvals; do not recruit or collect learner data
   under this handoff.


---

# SANAD Academy — Wave 2A Curriculum Coverage Audit

## Result

The five-module, 19-slot core curriculum is represented structurally, but it is
not complete as learner-facing curriculum. The live bundled pack contains 12
substantive core lessons and seven planned placeholders. All five modules are
draft; no core lesson or core activity is published. The production loader
therefore exposes no core module or core lesson. This is the intended
published-only boundary, not a loader defect.

The independent published supplementary lesson is `lesson-active-retrieval`
v1.0.0. Its draft successors, including the A40 v1.3.1 review candidate, remain
separate from the core curriculum and must not be counted as core coverage.

## Research and governing decisions consulted

This audit follows the Programme IV Master Research Report and Complete Learning
Engine Compendium; the master synthesis, requirements/decision, evidence/source,
clinical-validation, and repository-reality registers; and the approved-scope
roadmap as constrained by the current task. It also uses the directly relevant
curriculum and review evidence in Academy A19, A28, A30–A40, and P1-A through
P1-C. A19 records the research files consulted for A1–A18; A28 records its
consultation of A1–A27 and Programmes II/III. Programme I remains unavailable
and is not reconstructed.

Binding constraints for this audit are five modules/19 slots, no placeholder
completion without an approved scope and evidence, no clinical approval or
publication, offline bundled content, published-only production loading,
session-only evidence, and no claim of learning effectiveness from code tests.
A40 v1.3.1 remains a frozen draft review candidate.

## Live curriculum inventory

| Module | Slot | Lesson ID | Live content/lifecycle | Objective/activity coverage |
|---|---:|---|---|---|
| Comprendre les AES | 1 | `lesson-aes-definition` | Substantive; under clinical review | Objective and one MCQ |
| Comprendre les AES | 2 | `lesson-aes-routes-categories` | Substantive; under clinical review | Objective and one true/false |
| Comprendre les AES | 3 | `lesson-aes-fluids-and-risk` | Substantive; under clinical review | Objective and one MCQ |
| Comprendre les AES | 4 | `lesson-aes-exposure-and-reporting` | Substantive; draft | Objective and two MCQs |
| Réagir immédiatement | 1 | `lesson-immediate-response-boundary` | Substantive; under clinical review | Objective and one true/false |
| Réagir immédiatement | 2 | `module-react-immediately-lesson-02` | Substantive; draft | Objective and one MCQ |
| Réagir immédiatement | 3 | `module-react-immediately-lesson-03` | Placeholder; draft module only | No lesson, objective, activity, explanation, or locale content |
| Réagir immédiatement | 4 | `module-react-immediately-lesson-04` | Substantive; draft | Objective and one multi-select |
| Consulter sans délai | 1 | `lesson-professional-consultation-boundary` | Substantive; under clinical review | Objective and one true/false |
| Consulter sans délai | 2 | `module-consult-promptly-lesson-02` | Placeholder | No lesson or linked teaching/assessment |
| Consulter sans délai | 3 | `module-consult-promptly-lesson-03` | Placeholder | No lesson or linked teaching/assessment |
| Consulter sans délai | 4 | `module-consult-promptly-lesson-04` | Placeholder | No lesson or linked teaching/assessment |
| Comprendre le suivi | 1 | `lesson-professional-follow-up-boundary` | Substantive; under clinical review | Objective and one true/false |
| Comprendre le suivi | 2 | `module-understand-followup-lesson-02` | Placeholder | No lesson or linked teaching/assessment |
| Comprendre le suivi | 3 | `module-understand-followup-lesson-03` | Placeholder | No lesson or linked teaching/assessment |
| Comprendre le suivi | 4 | `module-understand-followup-lesson-04` | Placeholder | No lesson or linked teaching/assessment |
| Prévenir les AES | 1 | `lesson-prevention-system-safety` | Substantive; draft | Objective and two MCQs |
| Prévenir les AES | 2 | `lesson-prevention-standard-precautions` | Substantive; draft | Objective and one MCQ |
| Prévenir les AES | 3 | `lesson-prevention-sharps-workspace` | Substantive; draft | Objective and one MCQ |

The live tests assert 19 unique slots, 12 substantive core lessons, seven
placeholders, 12 objective/claim mappings and 12 pending review packages. The
14 core assessment activities comprise nine MCQs, four true/false items and
one multi-select. These are authored structural counts, not a quality score.
The pack also contains supplementary lesson versions and activities; its
current code tests assert 16 lesson records and 23 activities in total.

## Objective coverage and learning sequence

All 12 substantive lessons have one linked objective, localized lesson
material, at least one linked activity, and a source mapping. The two A30
non-clinical lessons—factual exposure reporting and system safety—have multiple
activities after their alignment redesign. The core teaching generally places
explanations before practice and uses bounded examples, comparisons, summaries,
or source cards where authored.

Coverage remains insufficient in the following ways:

| Dimension | Finding |
|---|---|
| Explanation | Present for the 12 substantive lessons; cannot be assessed in seven empty slots. |
| Example/application | Available in selected lessons, especially the A30 M1/M5 revisions; not consistent across the curriculum. |
| Assessment alignment | Improved for two non-clinical lessons; most other objectives still rely on a single recognition or recall item. |
| Feedback | Shared architecture supports response-specific feedback; authored depth and distractor explanations vary. |
| Related concepts/glossary | No Academy glossary terms are currently bundled. No concept map is authored. |
| Revision | Session-only review suggestions exist; intervals are provisional and not validated retention intervals. |
| Language coverage | Existing core strings are populated in French, English and Arabic; semantic equivalence is not certified. |
| Source/review | Each substantive core lesson has a claim mapping and pending review package; these are not approvals. |

The seven placeholders are intentionally not filled. M2 lesson 03 is blocked
by unresolved ocular/mucosal source and clinical decisions. M3 slots require a
defined, evidence-backed scope and must not invent a local route or deadline.
M4 slots cannot be used to infer a universal follow-up schedule while the
registered evidence conflict remains open. See A34 and the clinical register.

## Disposition

**REQUIRES SEPARATE DECISION:** seven placeholders, clinical wording, language
equivalence, learner comprehension, and instructional effectiveness.
**IMPLEMENTED, NOT COMPLETE:** curriculum infrastructure and 12 substantive
lessons. No lesson text, objective, curriculum slot, or publication state was
changed in W2-A. Recommended next gate is qualified review of frozen lesson
versions and separately authorized scope decisions for the seven empty slots.


---

# SANAD Academy — Wave 2B Clinical Content Traceability

## Result and provenance model

The live content model already links each of the 12 substantive core lessons to
one concise claim, objective, source IDs, locator, evidence status and
limitations. `SourceReference` holds title, authority/author, publication date,
section/page, evidence class, context, limitations, URL, optional local artifact
and hash, retrieval date and verification status. Review packages separately
identify clinical, bilingual-linguistic and editorial domains and keep them
pending.

The gap was the absence of a stable claim identifier and explicit provenance
class/jurisdiction fields. A minimal additive TypeScript extension now adds
`claimId` to each current claim mapping and optional `provenanceClass` and
`jurisdiction` to source records. Validation rejects blank/duplicate claim IDs
and invalid provenance-class values. No SQLite schema, stored record, database
fixture, learner content string, lifecycle state, approval, or clinical
decision was changed.

The class vocabulary distinguishes Tunisian law, Tunisian official guidance,
international standard, international official guidance, peer-reviewed
research, professional recommendation, institutional procedure, educational
reference, and unverified material. Current records are classified only where
the repository evidence supports it: the Tunisian Guide and DSSB publication
as Tunisian official guidance, Organic Law 2004-63 as Tunisian law, and the
listed studies as peer-reviewed research. The Roediger–Butler research record
is classified as peer-reviewed research, not a standard. Class/jurisdiction
fields are optional for backward compatibility; they do not prove source
validity.

## Research and source review

Consulted the master evidence/source and clinical-validation registers, the
Programme III Tunisian clinical validation and bilingual reports, and Academy
A8, A18–A21, A28, A31–A36 and A40. Relevant live records include the bundled
National AES Guide, DSSB/PNLS ARV guide, Organic Law 2004-63 official INS-hosted
copy, and bibliographic/abstract records for Braiki, Tlili and Baraketi.
Programme I remains unavailable.

The National AES Guide is identified in the repository as a 2025 Tunisian
national guide and its primary PDF is bundled with a recorded hash. During this
wave its official URL returned PDF bytes, but the web retrieval tool exposed
only raw PDF data; the repository archive and prior A8–A21 source work remain
the inspected evidence. The INS law URL likewise returned a PDF; A20 records
the inspected Article 23 text and explicitly says the copy is not a verified
JORT facsimile. The INPDP site could not be retrieved in this run because of a
hostname-resolution failure. No new current INPDP practice or legal status is
claimed.

No separate, current Tunisian clinical protocol was independently verified
beyond the repository’s documented National AES Guide. Foreign guidance is not
relabelled as Tunisian policy. The Guide’s internally inconsistent S12
follow-up statements and registered decisions C-1 / CR-01 / CR-04, CR-Q02 and
G-1 / CR-10 remain unresolved.

## Claim-level review limits

| Area | Evidence/trace status | Governance boundary |
|---|---|---|
| M1 definition/routes | Guide locators are recorded; mappings remain draft/review states. | Clinical and bilingual sign-off still required. |
| M1 fluids/risk | DSSB/PNLS context and Guide sources are linked; mapping remains `secondary_record`. | Do not convert PEP-indication text to personal-risk or treatment advice. |
| M1 factual reporting | Guide and Article 23 sources are linked; law mapping is bounded to confidentiality. | No AES filing route, deadline, retention or minimization requirement is inferred. |
| M2 immediate response | Source locators identify bounded Guide language. | No new first-aid procedure, timing, agent, or sequence is supplied. |
| M3 consultation | A21 records Guide p. 13 §§7.2–7.3. | No SANAD contact route, universal deadline, or autonomous clinical decision. |
| M4 follow-up | A21 records Guide p. 17 §7.4 and p. 19 §7.6. | No universal schedule; S12 conflict remains open. |
| M5 system safety | Three source records remain secondary-record/abstract level. | Do not infer AES causation, universal organizational effect, or local procedure. |
| M5 precautions/sharps | Guide pp. 22 §8.3 locators are recorded. | No equipment set, device choice, or local handling workflow is authorized. |

## Approval-readiness fields and remaining gaps

Current representation includes claim identity, lesson/objective, exact concise
claim, source IDs and source title/issuer/date/class/jurisdiction, locator,
URL/artifact/hash, access/verification status, context and limitations. A
review package holds the exact lesson ID, locales, clinical-sensitivity
classification, reviewer questions, missing evidence and required pending
review domains.

It does **not** contain an attributable claim-specific reviewer identity,
qualification, decision, rationale, or review timestamp for pending claims.
Those are absent because no human clinical or linguistic approval was performed.
The model also lacks a claim-version snapshot/hash independent from the
lesson/review version; reviewers must use the existing frozen lesson baseline
and its manifest. This is a future governance-tooling decision, not a reason to
fabricate approvals now.

## Disposition

**IMPLEMENTED:** additive claim/provenance metadata and structural tests.
**REQUIRES SEPARATE DECISION / HUMAN REVIEW:** clinical interpretation,
source conflicts, Arabic clinical-language review, and any publication.
No clinical instruction was changed, no content was approved or published, and
no external reviewer was contacted.


---

# SANAD Academy — Wave 2C Bilingual Content Audit

## Result

The 12 substantive core lessons have French, English and Arabic text fields
through their lesson, objective, section and activity content. The seven
placeholder slots have no lesson text and therefore no bilingual coverage.
The independent production supplementary lesson is also localized in all
three supported languages. Field completeness is not semantic equivalence,
terminological correctness or professional linguistic approval.

The known M2 mismatch remains unresolved: French and English say “this
distinction,” while the Arabic sentence uses `هذه المتابعة` (“this follow-up”).
It is a documented discrepancy requiring qualified Arabic/French review; no
replacement wording was invented or applied. A20’s candidate phrasing remains
unvalidated. No controlled glossary was created because the Academy glossary
has no terms and adding Arabic terminology without review would fabricate
validation.

## Research and code reviewed

Consulted Programme III Batch 4, Academy A19–A21, A28, A32–A36, the clinical
terminology register, A40’s frozen review package, and the live locale/type/
validation/rendering paths. The current supported locales are `fr`, `en`, and
`ar`; the reader and glossary use locale-aware direction handling for Arabic.
No physical-device RTL inspection or professional language review was
performed.

The available locale evidence shows:

| Surface | Structural state | Semantic/human state |
|---|---|---|
| Module titles/descriptions | FR/EN/AR fields present | Not independently reviewed |
| 12 substantive core lessons/objectives/sections | Required locale fields structurally validated | M2 mismatch documented; other text not certified |
| Core questions/options/feedback | Localized fields validated by content tests | Meaning and distractor equivalence not certified |
| Seven placeholders | No content to compare | Not applicable until authorized content exists |
| Supplementary active-retrieval lesson | Published v1.0.0 has three locales | Human translation review not evidenced |
| Glossary | No Academy terms currently bundled | No terminology resource to compare |
| Visual captions | No authored image asset currently connected to production | No caption-language audit possible |

## Structural validation added

The existing validator already checks required locale strings and localized
option feedback. This wave adds runtime rejection of unsupported locale keys
(for example, `es` in a pack whose supported set is FR/EN/AR) and requires an
image caption before an image section can be approved or published. It retains
the current behavior that a draft image can omit an optional caption.

Existing glossary validation checks duplicate term IDs and localized term and
definition strings. Existing activity validation checks localized prompts,
options, labels and authored feedback. These checks do not determine whether
two translations convey the same concept, whether Arabic terminology is
idiomatic, or whether punctuation/numerals render appropriately in every
device font.

## Arabic RTL and mixed-script risks

Direction-aware layout exists in the reader, glossary, progress and activity
surfaces. Automated screen tests cover Arabic rendering in selected screens.
Unverified device-level risks include mixed Arabic/French terms, punctuation,
numeric order, bidi source references, long labels, option order, and wrapping
in narrow widths. No layout redesign or term substitution is justified from
source inspection alone.

## Disposition

**IMPLEMENTED:** unsupported-locale and published-image-caption checks.
**REQUIRES SEPARATE DECISION / HUMAN REVIEW:** semantic FR/AR/EN equivalence,
the known M2 sentence, controlled terminology, and device RTL acceptance.
The reports and automated tests must not be used as evidence of certified
translation quality.


---

# SANAD Academy — Wave 2D Assessment Quality Audit

## Result

The 12 substantive core lessons currently link to 14 activities: nine MCQs,
four true/false items and one multi-select. Most objectives still have only one
activity; the two A30 non-clinical lessons have two each. Core application
depth remains uneven, and activity variety alone would not resolve the gaps.
The draft supplementary A40 v1.3.1 constructed-recall activity is ungraded and
is not objective-assessment evidence.

All objective/activity mappings and valid answer IDs are covered by existing
content tests. This wave adds checks for duplicate choice IDs, duplicate
normalized choice text per locale, duplicate multi-select correct IDs, and
invalid selection bounds. It does not auto-edit any question or distractor.

## Research and governing decisions

Consulted the Programme IV research/compendium, A25–A29, A30–A40, P1-A–P1-C,
the source/clinical registers, and live assessment/progress code and tests.
Preserved A29’s distinction between attempts, completed interactions and
observed outcomes; first-attempt evidence remains immutable; retries remain
chronological; scenarios and constructed recall remain ungraded; constructed
response text remains ephemeral; all learner evidence remains session-only.

The A28 alignment audit predates A30/A35 changes. Live tests now confirm two
activities for M1 factual reporting and M5 system safety, so this audit uses
the current 14-activity live count rather than the older A28 activity
distribution. Existing core lesson content remains in draft or clinical-review
states.

## Activity contract review

| Activity concern | Current control/result |
|---|---|
| Objective mapping | Core lessons, activities and objectives have authored links; tests assert the links. |
| Correct-answer references | MCQ, multi-select, ordering and matching contracts validate references/completeness. |
| Duplicate/ambiguous options | Duplicate option IDs and exact normalized duplicate text now fail validation per locale. This does not detect semantic ambiguity. |
| Multi-select correctness | Correct IDs must exist and be unique; minimum/maximum bounds must be integer values within available options and consistent with each other. |
| Feedback | Localized authored feedback is displayed; omitted correct-option explanations are covered by P1-C regression. Missing authored meaning is not fabricated. |
| Retry and first attempt | Retry state does not overwrite immutable first-attempt evidence; progress remains session/version keyed. |
| Ungraded work | Scenario and constructed recall remain explicitly ungraded; response text is not retained. |
| Clinical assessment | No clinical item, answer key or distractor was rewritten or promoted. |
| Language | Structural locale completeness is validated; equivalence is not certified. |

The new duplicate-text check normalizes Unicode compatibility characters,
whitespace and case within each supported locale. It intentionally does not
infer equivalence between differently worded answers or rewrite content.

## What activity results can and cannot establish

| Observation | Can establish in the current session model | Cannot establish |
|---|---|---|
| Correct response | One observed correct response for the authored item | Mastery, competence, safe practice, retention or transfer |
| Incorrect response | One observed incorrect response and an opportunity to review authored feedback | A misconception, knowledge deficit, clinical risk or learner trait |
| Retry pattern | Chronological response evidence within the session/content version | Improvement caused by the app or durable learning |
| Hint viewed | Optional hint interaction | Weakness, inability or reduced competence |
| Lesson completion | Completion of all listed published activities in that lesson | Objective mastery or curriculum completion beyond the session |
| Scenario completion | Ungraded participation and path completion | Correctness or clinical decision quality |
| Constructed recall | Private voluntary response and optional model comparison | A score, diagnosis, or retained answer |
| Revision suggestion | A provisional session-local display reminder | A validated retention interval or predictor |

No psychometric validation, validated confidence measure, or SANAD outcome
study is available. Confidence reflection was not added: there is no justified
measurement purpose for this batch, and it could be misread as a competence
indicator.

## Disposition

**IMPLEMENTED:** bounded structural answer-contract checks and regressions.
**PARTIALLY IMPLEMENTED:** objective-linked activities and response feedback;
many clinical-sensitive objectives remain single-item and review-blocked.
**NOT CLAIMED:** psychometric validity, mastery, competence, retention,
transfer, or improved clinical performance.


---

# SANAD Academy — Wave 2E Instructional Depth

## Result

Wave 1 provides functioning instructional infrastructure, not a complete or
validated instructional sequence across all 19 core slots. Existing
non-clinical A30 revisions add more meaningful application to M1 factual
reporting and M5 system safety. Other substantive core lessons mostly retain a
single recognition/recall check; seven slots remain empty. No additional
activity type or learner-facing feature is justified before review and content
scope decisions.

## Research and product rationale

Consulted the Programme IV Master Research Report and Learning Engine
Compendium, A24–A30, A37–A40 and P1-A–P1-C, alongside current reader, activity,
orchestrator, progress, glossary and content code. A25–A27 support a bounded
retrieval-before-guidance design rationale; A29 governs progress semantics;
A37/A38 keep revision display-only and session-local. A39/A40 keep the
improved supplementary sequence in a frozen draft candidate, not production.
These records do not demonstrate SANAD learning effectiveness.

## Method audit

| Method | Current implementation | W2 disposition |
|---|---|---|
| Retrieval and explanation | Supplementary active-retrieval lesson; draft successors contain more instructional sequence. | Keep published v1.0.0 unchanged; A40 v1.3.1 remains frozen and unpublished. |
| Worked examples | Present in selected A30 and supplementary draft lessons. | No additional example authored; clinical examples require evidence/review. |
| Progressive scenarios | Scenario renderer supports fictional branching and debrief; scenarios are ungraded. | No new scenario because no approved core content contract justifies it. |
| Interleaving/contrast | Comparison structures and selected contrast activities exist. | No arbitrary prerequisite or contrast graph imposed. |
| Visual learning | Image section type renders an unavailable-asset placeholder; no production image resource is wired. | No decorative graphic added; visual claims need suitable source and accessible caption. |
| Glossary integration | Reader/glossary route and search support published glossary records. | Academy glossary is empty; no terminology invented. |
| Learner choice | Optional hints, retries, revisiting and optional orchestrator suggestions exist. | No mandatory path or new gamified reward introduced. |
| Revision | Session-local provisional reminders and reset behavior exist. | Intervals are not validated retention intervals; no schedule change made. |

The bounded rationale for the existing optional next-step suggestion is authored
sequence plus shared objective links. It is not a diagnosis and does not hide
other content. Clinical activities are not made more prescriptive or adaptive.

## Disposition

**NO NEW FEATURE IMPLEMENTED:** no redundant activity type, AI tutor,
concept map, confidence score, points, persistent learner record or content
expansion was justified by available approvals. The highest-value next work is
qualified review of exact existing versions, then separately authorized
evidence-backed content design. Educational benefit remains untested with
learners.


---

# SANAD Academy — Wave 2F Runtime and Content Hardening

## Result

The published-only loader, local bundled-pack boundary, lifecycle/evidence
checks, cross-reference checks, locale checks and learner-facing safe error
path are present. No reproducible Academy runtime defect or performance issue
was established that would justify optimization. The image renderer currently
shows an explicit unavailable-resource placeholder; no authored production
image is silently presented as loaded.

## Research and implementation audit

Reviewed the architecture audit, A28–A40 and P1 reports, plus live content
types, validation, loader, search index, reader, glossary and Academy tests.
The content pack remains offline. Production loading filters to published
modules, lessons, activities, objectives, glossary terms and referenced
sources. Draft and withdrawn records are not promoted to fill empty screens.
Content version participates in session-progress isolation; reset clears the
session state. No persistent learning history, sync service, CMS, telemetry or
remote learning dependency was introduced.

## Implemented hardening

`src/features/academy/validation.ts` now additionally checks:

- Stable unique claim IDs in claim/source mappings.
- Allowed source provenance-class values.
- Non-empty jurisdiction metadata when present.
- Unique MCQ and multi-select option IDs.
- Duplicate normalized option text within each supported locale.
- Unique multi-select correct-option IDs and valid selection bounds.
- Unsupported localization keys.
- A localized caption on any approved/published image section.

`src/features/academy/types.ts` adds optional provenance class and jurisdiction
fields; `src/features/academy/modules.ts` annotates existing source records and
claim mappings. These are TypeScript content metadata changes only; no database
schema, migration, stored record, clinical wording, lifecycle, or review state
changed. Source metadata linked to the published supplementary lesson was
annotated, but its learner-facing text and behavior remain unchanged. A40
candidate learner-facing text and version remain unchanged.

## Reliability and limitations

Automated Academy tests verify content contracts, loader boundaries,
version-keyed progress, search indexing, navigation, activity rendering,
retries, feedback, Arabic direction and reset behavior. This is unit/screen
coverage, not a production-device soak, memory profile, performance benchmark,
or proof of malformed-bundle behavior on Android.

No content asset manifest exists to verify a local image file against
`assetReference`; the current renderer fallback is explicit. Search ranking is
not benchmarked and no performance problem was observed. No broad catch,
success-shaped fallback, cache, database persistence, or remote dependency was
added. Invalid content continues through the existing validation error path.

## Disposition

**IMPLEMENTED:** additive validation/provenance checks.
**NOT REPRODUCED:** an Academy runtime/performance fault in the automated
surfaces exercised.
**NOT TESTABLE:** Android rendering, device memory/performance, and real-device
asset resolution; no emulator or device was connected.


---

# SANAD Academy — Wave 2G End-to-End QA

## Verification result

Automated Academy tests passed in the full repository run. The complete Jest
suite ran 89 suites / 1,729 tests: 87 suites and 1,727 tests passed; two
unrelated AES-Guardian touch-target tests failed because their expected
flattened style `height` values were `undefined`. No Academy test failed.

`npm run typecheck`, repository ESLint, targeted ESLint for the changed Academy
files and `git diff --check` passed. Repository ESLint reported 0 errors and
377 warnings. No APK build/install was performed. `adb` is
available, but `adb devices -l` reported no connected emulator or device.
Consequently no screenshot in this wave is represented as a new device
capture.

The Academy screen tests exercise the reader, module, glossary, search,
assessment interactions, feedback, retries, Arabic RTL, progress and session
reset using synthetic published fixtures. They do not prove clinical content
approval or learner outcomes. Production currently publishes no core module;
the visible published supplementary lesson is the limited v1.0.0 baseline.

## Full learner-journey status

| Journey step | Status |
|---|---|
| Launch and independent Academy access | Automated navigation/access boundary tests pass; no device capture. |
| Browse core modules and open core lesson | Not available in production because core modules/lessons remain unpublished; synthetic screen tests cover routes. |
| Read objective and explanation | Covered with synthetic content; actual clinical draft is not production-visible. |
| Answer, receive feedback, hint and retry | Automated screen/activity tests pass. |
| Related concept and glossary search | Search/glossary code and tests pass; no Academy glossary terms are currently published. |
| Visual explanation | No production image asset; reader presents the unavailable-asset placeholder. |
| Progress and revision | Session-only state and provisional revision suggestions covered in unit/screen tests. |
| Leave and return in the same session | Reader lifecycle coverage is automated; no installed-app/device journey performed. |
| Reset and verify cleanup | Automated progress/reset regressions pass. |
| Arabic RTL | Selected automated screen tests pass; device font/bidi acceptance remains pending. |

## Screenshot journey plan

The pre-existing `docs/workflow screenshots and testing/` folder and 27-image
workflow are user-owned artifacts. They were not changed. Its prior report
states that core Academy modules/terms and Academy lesson/progress journeys
were not exercised. A supplementary plan for an authorized future run is at
[`workflow screenshots and testing/SANAD_ACADEMY_W2_G_SCREENSHOT_PLAN.md`](workflow%20screenshots%20and%20testing/SANAD_ACADEMY_W2_G_SCREENSHOT_PLAN.md).
All capture entries remain pending because no device was connected.

## Regression failure disposition

The two full-suite failures are in
`src/features/aes-guardian/__tests__/prevention-action-register-ui.test.tsx`
and `prevention-overview-ui.test.tsx`. Their 48dp checks receive `undefined`
from style flattening. They are outside the Academy change scope and were not
modified. All Academy suites, including content validation after this wave’s
changes, passed.

## Disposition

**AUTOMATED VERIFICATION: PASS for Academy.**
**FULL REPOSITORY: PARTIAL**, due to the two unrelated UI test failures.
**DEVICE/SCREENSHOT CAPTURE: NOT TESTABLE**, no emulator or physical Android
device connected. No native build or install was attempted.


---

# SANAD Academy — Wave 2H Evaluation Readiness

## Purpose and status

This document prepares technical and educational evidence for a later,
properly authorized PFE evaluation. It does not start an evaluation, recruit
participants, contact a supervisor or institution, collect learner data, or
approve an instrument. The Programme III questionnaire report is explicitly a
methodological draft requiring supervisor, clinical and ethics review before
human use.

## Three evidence categories

| Category | Evidence available now | Not established |
|---|---|---|
| Software verification | Automated unit/screen tests, typecheck, targeted lint, published-only/offline loader and session-only progress checks | Native device reliability, accessibility acceptance, production readiness, or any educational outcome |
| Content validation | Source IDs/locators, claim limitations, structural locale checks and pending lesson review packages | Clinical approval, qualified bilingual equivalence, completed educational/editorial review |
| Educational effectiveness | Research-informed instructional rationale and synthetic interaction tests | Improved knowledge, retention, transfer, competence, clinical practice or reduced AES incidence |

## Draft evaluation questions and measures for later governance

These are options for academic review, not approved instruments or a protocol:

- **Knowledge:** a blueprint mapped to approved objectives, with source-reviewed
  items and an independently evaluated French/Arabic form. A pre/post score
  could be considered only after item validation and a suitable analysis plan.
- **Usability:** task completion, observed navigation errors and a validated
  usability questionnaire may be considered after language adaptation and
  approval. Do not treat usability as learning.
- **Content validity:** qualified clinical, occupational-health, nursing
  education and bilingual reviewers can assess relevance, clarity, coverage,
  source accuracy and translation. Record decisions against frozen versions.
- **Educational experience:** structured comprehension/usability feedback may
  be considered only under approved participant information, consent and
  ethics procedures.
- **No proposed outcome is considered validated** by inclusion in this draft.
  The Programme III Batch 2 report notes that attitude instruments do not
  measure factual knowledge and that its questionnaire materials are not
  participant-ready.

## Data minimization and ethical dependencies

Current product boundaries remain no persistent learner profile, no learning
history in SQLite, no patient/AES linkage, no T0/T1 linkage, no external
telemetry and no remote learning service. A later study must separately define
purpose, lawful basis, data minimization, access, retention/destruction,
participant information, withdrawal, risk, data controller, and storage before
collecting anything. Institutional ethics approval, applicable Tunisian legal
guidance, and institutional authorization are dependencies, not implied by
this technical audit. The current INPDP site could not be independently
retrieved during this wave; no current regulatory filing conclusion is made.

## Legitimate claims now

SANAD may state that the Academy implements a local, offline content path; that
the learner engine records only session-local interaction evidence; that the
production loader filters for published content; and that tests verify
specified software contracts. It may state that lesson content is being
prepared for clinical, bilingual and editorial review where this is factually
true.

Claims requiring further evidence include semantic translation quality,
clinical-content validity, usability with intended learners, comprehension,
and objective coverage approval. Claims SANAD must not make now include
improved knowledge, better retention, improved clinical competence, behavior
change, reduced AES incidence, or improved occupational-safety outcomes.

## Evaluation readiness checklist

- [ ] Freeze and hash exact approved French/Arabic lesson and assessment versions.
- [ ] Obtain separately attributable clinical, educational and bilingual decisions.
- [ ] Define study question, design, primary/secondary outcomes and analysis plan.
- [ ] Select/adapt instruments only after supervisor and expert review.
- [ ] Obtain applicable ethics and institutional authorization before recruitment.
- [ ] Define consent, privacy notice, data controller, access, retention and deletion.
- [ ] Confirm data flow does not introduce patient linkage or persistent learner tracking.
- [ ] Predefine limitations and reporting language; do not infer efficacy from software tests.

No checklist item is marked complete by Wave 2.


---

# SANAD Academy — Batch P1-B: Explainable Learning Orchestrator

## Status and scope

Implemented a bounded, deterministic, session-local orchestration foundation. It offers an optional next activity or provisional revision revisit in the lesson reader. It does not claim to diagnose a learner, infer competence, or improve learning outcomes.

No clinical content, learner profile, persistence, database/schema, publication state, or external service was added or changed. Suggestions never hide activities or require the learner to follow them.

## Research-first consultation and governing decisions

Consulted before implementation:

- `docs/research/SANAD_Programme_IV_Master_Research_Report.md`, especially the orchestration architecture and evidence/limitations sections.
- `docs/research/SANAD_Academy_Complete_Learning_Engine_Compendium.md`, including the architecture and feedback specifications, interpreted under Programme IV’s corrections.
- `docs/SANAD_ACADEMY_BATCH_P1_A_ASSESSMENT_INTEGRITY.md` and the live code/tests it describes.
- A29, A37–A40 reports/package; master requirements and decision register; approved scope/roadmap; evidence/source and clinical-validation registers; repository reality audit.
- Prior reports record consultation of Academy batches 5–15, research/content reports A1–A40, and Programme II and III. Programme I remains unavailable and was not reconstructed.

The governing rules were: A29 observations are not mastery; `firstAttemptOutcomes` remain immutable; retries remain chronological; hints are optional; ungraded work is not correctness evidence; due-revision status is display-derived and provisional; production loading is published-only; learner evidence remains volatile and content-version isolated.

**Evidence basis:** the selector is a product recommendation grounded in the internal Programme IV architecture and existing A29/A37/A38 contracts. This batch makes no claim that its routing is educationally effective. No external clinical or educational claim was added, so no new external source is presented as authority for the implementation.

## Repository preflight and P1-A comparison

- Branch: `migration/aes-guardian`
- HEAD: `6613859de9978f0de6ad048cfd758fcd26a70a35`
- The initial worktree was already extensively modified, including Academy content/tests, AES screens/navigation, untracked reports and generated `android/.gradle` files. Those were treated as user-owned; no Git state or generated Android/Gradle files were changed intentionally.
- Live P1-A code confirmed the report’s core claims: non-solved ordering helper, optional localized hints, version-keyed first-attempt/retry evidence, A29 outcome semantics, and session reset. The pre-change focused `npx jest src/features/academy --runInBand` run passed 8 suites/156 tests; the report’s 194-test count included a broader Academy/navigation selector and is not directly comparable.
- Production remains published-only. Earlier A37/A39 reports and current loader/content tests confirm no published core module; production currently exposes only the supplementary active-retrieval lesson. Therefore multi-activity routing is primarily exercised through synthetic preview fixtures until reviewed content is legitimately published.

## Implementation

- Added `AcademyLearningEvent`, a typed transient contract carrying `packId@version`, activity/objective IDs, attempt number, outcome/graded distinction, and hint-use state. It contains no identity, patient data, timestamps, or constructed-recall text. Events are consumed into the existing session-only evidence store; no duplicate event log was introduced.
- Added `createAcademyLearningEvent` and `getAcademyNextAttemptNumber`; stale attempt numbers are rejected before evidence mutation.
- Added `selectNextLearningStep`, a pure selector that:
  - returns the next published activity in authored lesson order;
  - may offer a further published activity only when both activities share an explicit, published objective/assessment relationship and the latest response was incorrect;
  - distinguishes hint viewing and ungraded scenario participation without inferring a learner state;
  - offers a linked activity for an objective whose existing session reminder is due, using A37’s display derivation and preserving the provisional schedule;
  - returns no recommendation for mismatched content versions, inaccessible/draft content, missing activities, or completed work.
- Integrated a localized FR/AR/EN suggestion beside its target activity. The full authored lesson remains visible and available, so learners can ignore the suggestion.
- Extended validation to reject cycles in authored objective prerequisite relationships. Existing module/lesson/objective/activity links are sufficient for this bounded selector; no unauthored concept graph or concept-level diagnosis was introduced.

## Files changed

- Added: `src/features/academy/learning-orchestrator.ts`, `src/features/academy/__tests__/learning-orchestrator.test.ts`.
- Updated: `src/features/academy/learner-progress.ts`, its tests, Academy content validation and tests, Academy exports, lesson reader and screen tests, and `src/localization/index.ts`.
- Added this report. No `modules.ts` content, publication evidence, A40 candidate, SQLite schema, clinical workflow, or generated Android/Gradle file was changed intentionally.

## Regression coverage and results

Covered initial authored order; incorrect then correct and correct then incorrect histories; retry chronology; objective-link absence/conflict; optional hint use; ungraded scenario completion; due versus not-yet-due reminders; content-version isolation; missing/completed activities; session reset behavior; invalid time input; cyclic prerequisites; FR/AR text and Arabic RTL; and visibility of other activities while a suggestion is present.

- `npx jest src/features/academy --runInBand --silent` — **9 suites, 170 tests passed**.
- `npm run typecheck` — passed.
- Targeted ESLint over all P1-B source/test files — passed.
- `git diff --check` — passed.

No native build, APK installation, Android/device validation, learner evaluation, or external linguistic review was performed.

## Boundaries and remaining work

This is a small rule-based foundation, not a concept-DAG engine. It does not select explanations, contrasting examples, prerequisites, or hints as adaptive destinations because the current authored content does not provide reviewed concept-level mappings for those routes. The single published production activity also limits visible multi-step orchestration until appropriate content has completed its review/publication lifecycle. No draft was promoted.

The optional reason copy and interaction have not been independently reviewed in French or Arabic. In-session due reminders remain provisional, and an accurate answer, completed activity, or suggestion is not evidence of mastery or clinical competence.


---

# SANAD Academy — Batch P1-C: Feedback Quality and Response-Specific Support

## Status

Audited all seven live activity renderers and the shared feedback path. The existing schema and UI already provide substantial authored feedback, so no new feedback schema, clinical copy, hint sequence, or content was justified. One narrow rendering defect was confirmed and corrected: an incorrect multi-select submission now displays authored explanations for omitted correct options as well as selected options.

The change is a presentation of existing authored `optionFeedback`, not a diagnostic. It does not interpret why an option was omitted or label the learner.

## Research-first consultation and source basis

Re-read the Programme IV architecture/evidence sections and the learning-engine compendium’s feedback and adaptive-design recommendations, applying the explicit P1-C and product constraints. Also reviewed P1-A, A29, A37–A40, and the directly relevant A25 instructional-feedback audit. Programme I remains unavailable and was not reconstructed.

Relevant governing decisions:

- A25 found that option explanations were shown only for selected options and explicitly recorded the resulting multi-select omission-feedback limitation. It also distinguishes a rationale hypothesis from evidence of effectiveness.
- A29 separates interaction completion from graded response observations; no feedback here changes attempt evidence or objective status.
- A37/A38 revision status remains session-local and provisional.
- The P1-A hint remains optional and does not affect correctness; hint viewing is not a learner deficit.
- Clinical content remains gated by its publication/review lifecycle; no draft or source copy was edited.

**Evidence classification:** This is a product-level display correction that surfaces an already-authored explanation when the learner’s submitted set omits a correct option. It is not a clinical recommendation, standard, or validated teaching intervention. No educational-effectiveness claim is made, so no external publication is relied on as proof of this UI behavior.

The sole published lesson’s existing source record is Roediger III & Butler, “The critical role of retrieval practice in long-term retention,” *Trends in Cognitive Sciences* 15(1), 20–27 (2011), DOI: https://doi.org/10.1016/j.tics.2010.09.003. The repository marks it both `primary_study` and `verified_secondary_record`; Programme IV flags that metadata discrepancy. It supports the existing bounded recall-before-checking lesson only, not this renderer correction or any SANAD efficacy claim.

## Live implementation audit

| Renderer/path | Observed feedback behavior | Finding |
|---|---|---|
| MCQ | Shows correctness after submission; an incorrect answer reveals the authored key, general `FeedbackSpec`, and selected option’s authored explanation when present. A correct choice gets its authored option explanation. | Existing response-specific support is adequate; no content added. |
| True/false | Shows correctness and expected statement after an incorrect answer; optional rationale, takeaway, boundary and retry text render only when authored. | No invented explanation; existing fallback is truthful. |
| Multi-select | Shows correctness, expected set, general `FeedbackSpec` and selected options’ explanations. Previously omitted correct options’ explanations were not shown. | Confirmed gap; corrected below. |
| Ordering | Shows correctness and expected order after an incorrect answer, plus authored general feedback. | No per-position explanation is authored in this schema; renderer does not diagnose a particular ordering error. |
| Matching | Shows correctness and expected pairs after an incorrect answer, plus authored general feedback. | No pair-specific explanation is authored; no inferred diagnosis. |
| Branching scenario | Shows authored feedback on each chosen transition; terminal debrief and optional overall feedback are displayed, with path review. | Remains ungraded; no fabricated correct/incorrect result. |
| Constructed recall | Keeps typed response local to the component; learner may reveal an authored model answer/comparison guidance and retry. | No text is graded, persisted, parsed, or sent to the orchestrator. |
| Hint pathway | Existing single optional hint is localized and session-tracked; it does not change correctness. | No reviewed staged-hint content exists to justify a multi-stage workflow. |

`FeedbackDetails`, `ActivityOptionFeedback`, and the shared activity shell present optional fields without filling missing explanations. Fixed-answer answer keys remain submission-gated. Existing localization covers feedback labels in FR/EN/AR and uses direction-aware layout for Arabic. No independent linguistic review was performed.

Production inspection confirmed the published supplementary active-retrieval MCQ has a localized explanation for both options. Core clinical activities remain unpublished drafts and were not altered. Existing content validation checks option references and locale completeness where publication requires it.

## Correction

`MultiSelectActivityRenderer` now includes authored explanations for all selected options plus any omitted correct options after an incorrect submission. On a correct submission it continues to show explanations only for selected options. Missing authored explanations remain absent; no generic rationale is fabricated.

Added a synthetic regression in `academy-screens.test.tsx`: select one correct and one incorrect option, submit, and verify that the omitted correct option’s authored explanation appears only after submission.

## Files changed

- `src/features/academy/activities/MultiSelectActivityRenderer.tsx` — render the omitted correct-option explanations after an incorrect set.
- `src/features/academy/screens/__tests__/academy-screens.test.tsx` — cover the omitted-option behavior with synthetic content.
- This report.

No modules/content text, clinical guidance, database/schema, learner profile, event persistence, publication state, or generated Android/Gradle files were changed intentionally.

## Validation and limitations

- `npx jest src/features/academy --runInBand --silent` — **9 suites, 171 tests passed**.
- `npm run typecheck` — passed.
- Targeted ESLint on the changed renderer and screen-test file — passed.
- `git diff --check` — passed.

These are synthetic/unit regressions, not learner testing. No hint-staging behavior, concept-tag routing, clinical validation, independent French/Arabic review, native build, or device testing was performed. Existing feedback depth varies by authored activity; absent authored fields are not replaced with guesses. No content was published.
