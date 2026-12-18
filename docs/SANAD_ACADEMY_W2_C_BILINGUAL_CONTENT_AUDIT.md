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
