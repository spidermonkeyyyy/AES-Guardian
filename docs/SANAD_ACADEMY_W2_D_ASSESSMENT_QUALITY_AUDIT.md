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
