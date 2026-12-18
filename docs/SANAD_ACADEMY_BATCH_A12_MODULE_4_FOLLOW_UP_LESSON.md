# SANAD Academy — Batch A12: Module 4 Follow-up Lesson

**Status:** Implemented as an unpublished clinical-boundary draft.
**Branch:** `migration/aes-guardian`
**Scope:** One substantive lesson for professional follow-up understanding.

## 1. Research materials consulted

- `docs/SANAD_ACADEMY_RESEARCH_TO_PRODUCT_MASTER_AUDIT.md`
- Academy implementation reports A1–A11.
- `docs/research/master-synthesis/SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md`
- `docs/research/master-synthesis/SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md`
- `docs/research/master-synthesis/SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md`
- `docs/research/master-synthesis/SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md`
- `docs/research/research-programme-ii/SANAD_Research_Programme_II_Batch2.md`
- `docs/research/research-programme-ii/SANAD_Research_Programme_II_Batch4_NSI_Epidemiology_Tunisia.md`
- `docs/research/research-programme-iii/SANAD_Research_Programme_III_Batch_1_Tunisian_Clinical_Validation.md`
- `docs/research/research-programme-iii/SANAD_Research_Programme_III_Batch_3_Nursing_Needs_UCD.md`
- `docs/research/research-programme-iii/SANAD_Research_Programme_III_Batch_4_Bilingual_Medical_Content_Validation.md`
- `docs/research/research-programme-iii/SANAD_Research_Programme_III_Batch_5_Privacy_Ethics_and_Institutional_Feasibility.md`
- A8 source provenance and A9–A11 Academy reports.

Governance preserves the five-module, approximately 19-lesson target, open Academy access, offline static packs and published-only clinical loading.
A12 advances Module 4 without converting disputed follow-up schedules into universal rules.

## 2. Preservation baseline

The existing branch and dirty worktree were preserved.
No staging, commit, branch switch, Android build, SQLite change or navigation modification occurred.
No unrelated clinical workflow or learner feature was changed.

## 3. Curriculum placement

Module 4 remains `Comprendre le suivi`.
It now contains one substantive lesson first:

1. `lesson-professional-follow-up-boundary`
2. `module-understand-followup-lesson-02`
3. `module-understand-followup-lesson-03`
4. `module-understand-followup-lesson-04`

The lesson complements Module 3 by explaining continuity after consultation.
It does not repeat why initial consultation is needed.

## 4. Lesson content

**Title:** Pourquoi le suivi relève du professionnel / Why follow-up belongs to professional care / لماذا تخضع المتابعة للرعاية المهنية

The objective is to explain why follow-up continues initial assessment and remains authorized.

The lesson distinguishes:

- A recorded consultation or appointment.
- A professional follow-up plan.
- Factual documentation.
- Clinically authorized subsequent steps.

The synthetic comparison contains no real institution or patient.
The true/false activity asks whether recording a consultation allows the nurse or app to define the clinical plan independently.
Both feedback paths explain the professional responsibility boundary.

## 5. Source traceability

Primary national source:

- `source-guide-national-aes-2025`, p. 13 role and p. 17–18 follow-up content.
- Supports professional and institutional follow-up concepts.
- Does not define a universal timetable in this lesson.

Secondary Tunisian evidence:

- `source-baraketi-2026`, PMID 42962767.
- Supports the scale of follow-up discontinuation and Day-0/4-week dropout context.
- Does not establish tests, dates or clinical treatment.

The source mapping records that the guide has internal schedule contradictions and that DOI metadata is publication-version dependent.
No J0, J15, M1.5, M3, S6 or S12 interval is taught.

## 6. Locale completeness

The lesson contains complete FR, EN and AR text for:

- Title and objective.
- Explanation and comparison items.
- Clinical warning.
- Source-card disclosure.
- Activity prompt and feedback.
- Correct and incorrect option explanations.

Arabic uses Modern Standard Arabic and avoids universal schedule claims.

## 7. Review and publication status

Module 4 remains `draft`.
The lesson, objective and activity remain `under_clinical_review`.
The production loader excludes all three.

Required review domains:

- Named Tunisian clinical reviewer.
- Qualified French/Arabic bilingual reviewer.
- Educational/editorial reviewer.

No reviewer identity, institution, credential, signature or date was invented.

## 8. Exact test results

- Focused four-suite Academy run: 105 tests passed.
- Academy content suite: 36 tests passed.
- TypeScript `npm run typecheck`: passed.
- Focused ESLint: passed.
- `git diff --check`: passed.
- No Android build or runtime installation was performed.

## 9. Remaining gaps

The Tunisian guide contains contradictory HIV S12 formulations.
J0 and other milestones remain clinician-defined and are not published as universal rules.
Specific tests and follow-up intervals remain blocked pending named clinical approval.
Institution-specific arrangements remain unresolved.
Independent clinical, bilingual and editorial reviewer evidence is not yet available.

**Recommended next batch:** Obtain genuine follow-up scope approval and resolve the guide contradictions before developing timed or test-based Module 4 lessons.
