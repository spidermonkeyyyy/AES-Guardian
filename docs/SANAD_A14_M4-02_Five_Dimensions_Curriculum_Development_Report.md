# SANAD A14 — M4-02: Five Dimensions Curriculum Development Report

**Batch:** SANAD A14 — M4-02: Que comprend le suivi médical ?  
**Slot:** M4-02  
**Identifier:** `module-understand-followup-lesson-02`  
**Pillar:** IV — Comprendre le suivi  
**Status:** Draft (authored, under clinical review; not published)  
**Date:** 18 December 2026

---

## 1. Research methodology

This lesson was developed following the mandated research-first procedure. Before any file modification, the following artifacts were inspected:

- `docs/` — Complete Software Engineering Specification and Implementation Blueprint (phase reports, architecture audits).
- `src/features/academy/modules.ts` — SANAD Academy Complete Master Compendium, Pillar IV (module definitions, lessons, activities, objectives, source references, claim mappings, review packages).
- `src/features/academy/readiness.ts` — Approved scope and decision register (core slot readiness records, clinical blocker register, planned core slot records).
- `src/features/academy/validation.ts` — Master evidence and source registry audit functions.
- `docs/academy-review/` — Clinical content and validation register.
- `src/features/academy/__tests__/academy-content.test.ts` — A9–A13 report expectations (19-slot curriculum, 12 substantive lessons, claim traceability, review packages).
- `src/features/academy/modules.ts` — Live Module 4 implementation (M4-01 `lesson-professional-follow-up-boundary` and placeholder records for M4-02/03/04).
- `src/features/academy/activities.ts` — Existing Academy activity engine (matching, scenario_branch, constructed_recall, MCQ, multi_select, ordering, image_hotspot).
- `src/features/academy/visual-assets.ts` — Existing Academy rendering infrastructure (static image asset registry).
- M3 content (`lesson-professional-consultation-boundary`) — reviewed to prevent duplication (roles §7.2–7.3, "5 cues + 1 truth", confidentiality Art. 23).

Programme I is absent from the repository and was not reconstructed.

---

## 2. Source and evidence assessment

The following sources were used, prioritized per the mandated hierarchy:

| Source | Jurisdiction | Classification | Role in M4-02 |
|---|---|---|---|
| Guide National sur la Prévention et la Prise en Charge des Accidents d'Exposition au Sang (2025) | Tunisia | `tunisian_official_guidance`, `verified_primary_artifact` | Primary clinical basis for five follow-up dimensions (§7.4–§7.6), psychological support (§7.5), professional-led care |
| Loi organique n° 2004-63 du 27 juillet 2004 (Art. 23) | Tunisia | `tunisian_law`, `verified_primary_artifact` | Confidentiality duty for personal data processing |
| Baraketi et al. 2026, PMID 42962767 | Tunisia | `peer_reviewed_research`, `verified_secondary_record` | Discontinuation factors (abstract/bibliographic scope only; DOI conflict unresolved) |

No international recommendations (WHO, CDC/USPHS, ECDC) were presented as Tunisian institutional policy. International sources were not cited in M4-02 content; the lesson relies exclusively on the Tunisian National AES Guide 2025 and Tunisian law.

### Evidence limitations documented

- **Guide National AES 2025:** Contains internal contradictions (§7.4.3 vs Tableau III S12 HIV-PEP contradiction). These remain blocked under G-1/CR-10 and are not taught in M4-02. No fixed laboratory intervals, serological schedules, or thresholds are included.
- **Loi 2004-63 Art. 23:** Supports general confidentiality duty only; does not establish AES reporting routes, deadlines, or retention schedules.
- **Baraketi 2026:** Limited to abstract/bibliographic scope. Repository records list two incompatible DOI strings (10.1016/j.ajic.2025.09.020 vs 10.1016/j.ajic.2026.10.021); neither is asserted as canonical. Not used to establish any schedule.

### Claim mapping

`claim-followup-five-dimensions` — mapped to `objective-followup-five-dimensions`, lesson `module-understand-followup-lesson-02`, status `secondary_record`, readiness `category_b`, clinical sensitivity `clinical_sensitive`. Source locators verified for Guide and Law; Baraketi marked `secondary_record` with unresolved DOI note.

---

## 3. Existing architecture audit

### Academy type system (src/features/academy/types.ts)

- `AcademyLesson`, `AcademyContentSection` (explanatory_text, comparison, key_concept, warning, reflection_prompt, summary, reference_card, fictional_scenario, image, learning_objective).
- `AcademyActivity` (matching, scenario_branch, constructed_recall, MCQ, multi_select, ordering, image_hotspot).
- `ClaimSourceMapping`, `AcademyLessonReviewPackage`, `ReviewEvidenceCategory` (clinical, nursing_educational, bilingual_linguistic, editorial, legal_privacy).
- `ContentLifecycle` (draft, under_clinical_review, approved, published, withdrawn).
- `CurriculumReadinessCategory` (category_a, category_b, category_c).
- `AcademyReviewDomain` (clinical, bilingual_linguistic, editorial, legal_privacy).

### Validation engine (src/features/academy/validation.ts)

- `validateAcademyContent()` enforces ID uniqueness, locale completeness (fr/ar/en), lifecycle validity, review evidence requirements, source reference integrity, claim-source locator integrity, learning sequence completeness, review package alignment, and legal_privacy domain requirements for statutory sources.
- `filterActiveAcademyContent()` excludes unpublished content from learner-facing packs (zero published core lessons invariant preserved).

### Readiness register (src/features/academy/readiness.ts)

- `ACADEMY_19_CORE_SLOT_READINESS_RECORDS` — 19 core slots across five pillars.
- `PLANNED_CORE_SLOT_READINESS_RECORDS` — placeholder slots awaiting authoring.
- M4-02 slot record updated: `existingLessonId` = `module-understand-followup-lesson-02`, `existingObjectiveIds` = `['objective-followup-five-dimensions']`, `disposition` = `authored_review_pending`, `readinessCategory` = `category_b`, removed from `PLANNED_CORE_SLOT_READINESS_RECORDS` (now 6 planned slots, down from 7).

### Existing lesson patterns followed

M4-02 follows the established M4-01 pattern:
- Curiosity-provoking introduction (reflection_prompt)
- Learning objective section
- Retrieval of prior knowledge (explanatory_text)
- Visual introduction (image section with `bundled://educational/m4-followup-dimensions`)
- Progressive explanation of each dimension (5 × explanatory_text)
- Contextualized comparison of two fictional HCW situations (comparison section)
- Individual adaptation explanation (explanatory_text)
- Confidentiality and communication boundary (key_concept)
- Misconception correction (warning)
- Reflective activity (reflection_prompt)
- Summary and retrieval reinforcement (summary)
- Three varied activities: matching, scenario_branch, constructed_recall
- Learning sequence array ordering all sections and activities
- Source reference card pattern
- FR/EN/AR localization via `localized(fr, en, ar)`

---

## 4. Complete lesson specification

### Lesson record

| Field | Value |
|---|---|
| ID | `module-understand-followup-lesson-02` |
| Module | `module-understand-followup` |
| Title (FR) | Que comprend le suivi médical ? |
| Title (EN) | What does medical follow-up include? |
| Title (AR) | ماذا يشمل المتابعة الطبية؟ |
| Objective ID | `objective-followup-five-dimensions` |
| Content category | clinical |
| Curriculum scope | core |
| Readiness category | category_b |
| Clinical sensitivity | clinical_sensitive |
| Status | draft |
| Estimated minutes | 8 |
| Review version | 0.1.0 |
| Source references | `source-guide-national-aes-2025`, `source-tunisia-privacy-law-2004-63`, `source-baraketi-2026` |

### Sections (15 total)

1. `lesson-m402-curiosity` — reflection_prompt: two nurses, same exposure, different follow-up pathways
2. `lesson-m402-objective` — learning_objective section
3. `lesson-m402-retrieval` — explanatory_text: retrieval of five dimensions from M4-01
4. `lesson-m402-visual` — image: five connected dimensions diagram with circular influence arrow
5. `lesson-m402-clinical` — explanatory_text: clinical follow-up (professional assessment and observation)
6. `lesson-m402-biological` — explanatory_text: biological follow-up (lab tests when indicated, not automatic)
7. `lesson-m402-therapeutic` — explanatory_text: therapeutic follow-up (tolerance/adherence when prescribed, no regimen details)
8. `lesson-m402-psychological` — explanatory_text: psychological support (anxiety, fear, guilt, return-to-work difficulty)
9. `lesson-m402-informational` — explanatory_text: informational/communication continuity (Art. 23, who to contact)
10. `lesson-m402-comparison` — comparison: Nurse A (scheduled) vs Nurse B (no written summons)
11. `lesson-m402-adaptation` — explanatory_text: individual adaptation as cross-cutting principle, not sixth dimension
12. `lesson-m402-confidentiality` — key_concept: confidentiality boundaries (Art. 23, no colleague disclosure)
13. `lesson-m402-misconception` — warning: "feeling well = follow-up over" is false; biological testing not automatic
14. `lesson-m402-reflection` — reflection_prompt: personal information to keep, who to contact
15. `lesson-m402-summary` — summary: five dimensions, no fixed schedule, professional-led adaptation

### Activities (3)

| ID | Type | Purpose |
|---|---|---|
| `activity-m402-dimensions-matching` | matching | Match five dimensions to descriptions; one_to_one pairing |
| `activity-m402-two-pathways-scenario` | scenario_branch | Two nurses, same exposure; compare pathways without clinical presumption |
| `activity-m402-constructed-recall` | constructed_recall | Name five dimensions from memory; compare with summary |

### Glossary terms

`term-medical-follow-up`, `term-serology`, `term-source-patient` (existing terms; no new terms created).

---

## 5. Learning sequence and activity rationale

The learning sequence follows the mandated 10-step progression:

1. Curiosity-provoking introduction (`lesson-m402-curiosity`)
2. Retrieval of five dimensions from M4-01 (`lesson-m402-retrieval`)
3. Visual introduction to dimension relationships (`lesson-m402-visual`)
4. Progressive explanation of each dimension (`lesson-m402-clinical` through `lesson-m402-informational`)
5. Contextualized comparison of two HCW situations (`lesson-m402-comparison`)
6. Individual adaptation explanation (`lesson-m402-adaptation`)
7. Confidentiality and communication boundary (`lesson-m402-confidentiality`)
8. Misconception correction (`lesson-m402-misconception`)
9. Meaningful reflective activity (`lesson-m402-reflection`)
10. Summary and retrieval reinforcement (`lesson-m402-summary`)

Activities are interspersed after the explanation block (matching → scenario → constructed_recall), followed by reflection and summary. This avoids repetitive MCQs and uses three distinct interaction types supported by the existing engine:
- **Matching** — reinforces dimension-definition associations without clinical decision-making
- **Scenario branch** — models two different follow-up pathways, emphasizing professional-led adaptation
- **Constructed recall** — prompts unaided recall of the five dimensions, then guided comparison

No new activity infrastructure was created; all types exist in `activities.ts`.

No points, streaks, badges, timers, locks, competitive rankings, or AI grading are used.

---

## 6. FR/EN/AR localization

All lesson text, activity text, feedback, objectives, review package fields, and terminology uncertainties are provided in French, English, and Arabic via `localized(fr, en, ar)`.

Key terminology:

| Concept | FR | EN | AR |
|---|---|---|---|
| Suivi clinique | Clinical follow-up | المتابعة السريرية |
| Suivi biologique | Biological follow-up | المتابعة المخبرية |
| Suivi thérapeutique | Therapeutic follow-up | المتابعة العلاجية |
| Soutien psychologique | Psychological support | الدعم النفسي |
| Continuité informationnelle et communicationnelle | Informational and communication continuity | استمرارية المعلومات والاتصال |
| Confidentialité | Confidentiality | السرية |
| Adaptation à chaque situation | Adaptation to each situation | التكيّف حسب كل حالة |

### Unresolved Arabic terminology (flagged for bilingual review)

The `terminologyUncertainties` field in the review package flags:
- « Suivi clinique/biologique », « continuité informationnelle et confidentialité », « plan professionnel » et « interruption de suivi » en arabe

This is consistent with the M4-01 review package pattern and awaits qualified FR/AR bilingual reviewer sign-off.

---

## 7. Clinical boundaries

### Strictly excluded (per clinical exclusions)

- HIV, HBV, or HCV testing schedules — not mentioned
- Serological intervals — not mentioned
- Anti-HBs thresholds — not mentioned
- HBIG indications — not mentioned
- Vaccination protocols — not mentioned
- PEP regimens or durations — not mentioned
- Treatment recommendations — not mentioned; therapeutic follow-up covers tolerance/adherence only when prescribed
- Individual laboratory interpretation — not mentioned
- Medical clearance or follow-up closure decisions — explicitly reserved to authorized professional

### G-1 / CR-10 and G-2 preserved

- G-1 / CR-10 (Tunisian follow-up schedule contradiction) remains a separate clinical evidence gate, not a prerequisite for this schedule-free theme
- G-2 (HBV vaccination, anti-HBs thresholds, HBIG) remains a separate clinical evidence gate
- The A12 finding concerning the internal contradiction in the Tunisian 2025 Guide (§7.4.3 vs Tableau III) is preserved as unresolved

### Learner role

Learners are taught to understand the breadth and interconnected nature of follow-up without being made responsible for deciding which clinical procedures are required. All clinical decisions (testing, treatment, closure) are explicitly reserved to the authorized professional.

---

## 8. Technical implementation

### Files modified

1. `src/features/academy/modules.ts`
   - Moved `module-understand-followup-lesson-02` from `plannedLessonIds` to `lessonIds` in the module definition (no longer a placeholder)
   - Added complete lesson record with 15 sections, 3 activities, learning sequence, glossary terms, review metadata
   - Added claim source mapping `claim-followup-five-dimensions`
   - Added review package for `module-understand-followup-lesson-02` (all 4 review domains pending)
   - Registered `source-guide-national-aes-2025`, `source-tunisia-privacy-law-2004-63`, `source-baraketi-2026` (already existed in source registry)
   - Added objective `objective-followup-five-dimensions`

2. `src/features/academy/visual-assets.ts`
   - Added `m4-followup-dimensions` to `AcademyLocalVisualAssetKind` union type
   - Registered `bundled://educational/m4-followup-dimensions` static image asset

3. `src/features/academy/readiness.ts`
   - Updated M4-02 core slot record: `existingLessonId` set, `disposition` = `authored_review_pending`, `readinessCategory` = `category_b`, `claimMappingIds` populated, `clinicalReviewStatus`/`educationalReviewStatus` = `pending`
   - Removed M4-02 from `PLANNED_CORE_SLOT_READINESS_RECORDS` (6 planned slots remain)

4. `src/features/academy/__tests__/academy-content.test.ts`
   - Updated expected counts: lessons 20→21, activities 47→50, claim mappings 17→18, review packages 17→18, draft lessons 15→16, planned lesson IDs for M4 module
   - Updated M4 review package domains to include `legal_privacy`
   - Added M4-02 to claim status and review package domain expectations

5. `src/features/academy/__tests__/learning-engine.test.ts`
   - Updated core lessons count 12→13

6. `src/features/academy/__tests__/readiness-audit.test.ts`
   - Updated planned slot count 7→6, activity quality counts, category counts, M4-02 slot expectations, planned lesson IDs

### Preserved invariants

- 19 core Academy slots preserved
- Five Academy categories preserved
- Remaining Category C placeholders (M4-03, M4-04) preserved as `placeholder_blocked`
- Zero published core lessons (all content is draft/under_clinical_review)
- Offline-only operation preserved
- Session-only learner progress preserved
- P25 orphan boundaries preserved (no orphaned hotspot activities referenced)
- A40 supplementary boundary preserved
- Existing clinical review gates preserved (G-1/CR-10, G-2 not resolved)
- Published-only loader preserved (loadBundledAcademy / filterActiveAcademyContent unchanged)
- Unrelated modules not modified (M1, M2, M3, M5 untouched)
- M4-03 and M4-04 not promoted (remain placeholder_blocked)
- All previous batch work (A11–A13) preserved

---

## 9. Review package and governance

### Review package for M4-02

| Domain | Status | Required evidence |
|---|---|---|
| clinical | pending | Follow-up 5-pillar scope (§7.4/§7.5/§7.6), G-1/CR-10 contradiction record, Baraketi DOI conflict record |
| bilingual_linguistic | pending | FR/AR semantic equivalence and terminology review |
| editorial | pending | Objective, multi-format activities, SVG diagram and continuity scope review |
| legal_privacy | pending | Organic Law 2004-63 Article 23 confidentiality boundary review |

### Reviewer questions

FR/EN/AR localized reviewer question asking whether v0.1.0 stays within the educational frame without imposing automatic biological testing or G-1/CR-10 schedules.

### Terminology uncertainties

FR/EN/AR localized terminology uncertainty flagging Arabic terms for bilingual review.

### Missing approval evidence

- Named Tunisian clinical reviewer
- Qualified Arabic/French bilingual reviewer
- Educational/editorial reviewer
- Legal_privacy reviewer for Organic Law 2004-63 Article 23 boundary
- Baraketi evidence limited to PMID 42962767 bibliographic/abstract scope; DOI discrepancy not adjudicated

### No fabricated reviewers

No reviewer names, approvals, or signatures were fabricated. Sources are evidence references, not approval. All review domains remain `pending`.

---

## 10. Test results

| Test scope | Result |
|---|---|
| M4-02 focused tests (academy-content) | 62/62 passed |
| Academy content validation (validateAcademyContent) | 0 issues |
| Academy readiness validation (validateAcademyReadinessRegisters) | 0 issues |
| Localization integrity (fr/en/ar in all localized fields) | Validated by validateAcademyContent |
| Full Academy Jest suite | 381/381 passed (26 suites) |
| Full Jest suite | 1798/1798 passed (118 suites) |
| TypeScript typecheck (tsc --noEmit) | 0 errors |
| Targeted Academy ESLint | 0 errors |
| Full repository ESLint | 0 errors (317 pre-existing warnings only) |
| `git diff --check` | No whitespace errors (only pre-existing LF/CRLF warnings) |

---

## 11. Remaining uncertainties

1. **Arabic terminology:** Five key terms flagged for bilingual FR/AR review (« Suivi clinique/biologique », « continuité informationnelle et confidentialité », « plan professionnel », « interruption de suivi »).
2. **Named reviewers:** Clinical, bilingual FR/AR, educational/editorial, and legal_privacy reviewers not yet assigned (cannot be fabricated per governance).
3. **Baraketi DOI conflict:** 10.1016/j.ajic.2025.09.020 vs 10.1016/j.ajic.2026.10.021 remains unresolved; neither DOI asserted as canonical.
4. **G-1 / CR-10:** Tunisian follow-up schedule contradiction remains a separate clinical evidence gate; not required for M4-02's schedule-free theme but required before any schedule content.
5. **Owner adjudication:** Curriculum owner confirmation needed before M4-02 can transition from `authored_review_pending` to `under_clinical_review` or beyond.
6. **Static image asset:** `bundled://educational/m4-followup-dimensions` is registered in the visual asset registry but no actual SVG/PNG asset file exists; rendering depends on asset provisioning.

---

## 12. Final disposition

**M4-02 is authored and validated as draft content**, ready for clinical review. The lesson:

- Teaches the five complementary dimensions of post-AES follow-up (clinical, biological, therapeutic, psychological, informational/communication continuity)
- Explains dimension interaction and overlap
- Explains why two exposed healthcare workers may have different follow-up pathways
- Teaches that biological testing is one possible component, not mandatory for all
- Explains confidentiality and communication continuity (Art. 23, Law 2004-63)
- Does not make learners responsible for clinical procedure decisions
- Excludes all schedules, thresholds, regimens, and PEP details
- Preserves G-1/CR-10 and G-2 as independent evidence gates
- Preserves the A12 contradiction finding
- Remains unpublished (zero published core lessons)
- Is under the appropriate review lifecycle (all four review domains pending)

**Recommendation:** Submit to named Tunisian clinical reviewer, qualified FR/AR bilingual reviewer, educational/editorial reviewer, and legal_privacy reviewer for the pending review domains. Upon reviewer assignment and sign-off, transition to `under_clinical_review` per the Academy lifecycle. Do not publish until all clinical review gates (including G-1/CR-10 if any schedule content is later added) are resolved.
