# SANAD Academy — Batch A11: Module 3 Consultation Lesson

**Status:** Implemented as an unpublished clinical-boundary draft.
**Branch:** `migration/aes-guardian`
**Scope:** One substantive Module 3 lesson on professional consultation boundaries.

## 1. Research materials consulted

- `docs/SANAD_ACADEMY_RESEARCH_TO_PRODUCT_MASTER_AUDIT.md`
- Academy implementation reports A1–A10.
- `docs/research/master-synthesis/SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md`
- `docs/research/master-synthesis/SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md`
- `docs/research/master-synthesis/SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md`
- `docs/research/master-synthesis/SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md`
- `docs/research/research-programme-ii/SANAD_Research_Programme_II_Batch2.md`
- `docs/research/research-programme-iii/SANAD_Research_Programme_III_Batch_1_Tunisian_Clinical_Validation.md`
- `docs/research/research-programme-iii/SANAD_Research_Programme_III_Batch_3_Nursing_Needs_UCD.md`
- `docs/research/research-programme-iii/SANAD_Research_Programme_III_Batch_4_Bilingual_Medical_Content_Validation.md`
- `docs/research/research-programme-iii/SANAD_Research_Programme_III_Batch_5_Privacy_Ethics_and_Institutional_Feasibility.md`
- A8 source provenance and claim-mapping report.

The governing requirements preserve independent Academy access, the five-module curriculum, approximately 19 micro-lessons, published-only loading and strict clinical governance.
A11 advances Module 3 without adding local pathways or clinical decision rules.

## 2. Preservation baseline

The existing branch and dirty worktree were preserved.
No branch switch, staging, commit, Android build, SQLite change or navigation modification occurred.
No unrelated incident, care or infrastructure feature was changed.

## 3. Curriculum placement

Module 3 remains `Consulter sans délai`.
It now contains one substantive lesson in sequence:

1. `lesson-professional-consultation-boundary`
2. `module-consult-promptly-lesson-02`
3. `module-consult-promptly-lesson-03`
4. `module-consult-promptly-lesson-04`

The first lesson complements Module 1 factual reporting and Module 2 route distinction.
It does not duplicate either subject.

## 4. Lesson content

**Title:** Pourquoi consulter un professionnel après une AES / Why seek professional consultation after a blood exposure / لماذا يلزم طلب استشارة مهنية بعد التعرض للدم

The objective is to explain why factual description does not replace professional evaluation.

The lesson distinguishes:

- Factual input: approximate date, known route, observed mechanism and verifiable circumstances.
- Clinical assessment: situation, available information and authorized care options.
- The learner’s role: provide usable observations without inferring clinical status.
- The professional’s role: assess and determine authorized decisions.

The applied comparison avoids institutional names, phone numbers, universal deadlines and treatment choices.
The true/false activity asks whether description alone establishes clinical status.

Incorrect and correct feedback explain the role boundary and retain the clinical disclaimer.

## 5. Source and claim traceability

The lesson uses `source-guide-national-aes-2025`.

Verified support:

- The Guide’s page 13 role separation establishes that professional assessment, source evaluation and clinical management follow exposure documentation.
- The national guide does not establish an institution-specific local route in this lesson.
- It does not provide a fixed, globally applicable institutional contact or an app-controlled decision pathway.

The claim mapping records:

- Claim: factual circumstances inform professional assessment but do not establish clinical status or authorized care decisions.
- Locator: Guide National AES 2025, page 13.
- Limitation: no local contact route or universal deadline is established.

No PEP, serology, source-patient testing, follow-up or treatment instruction was introduced.

## 6. Locale completeness

The lesson includes complete FR, EN and AR:

- Title.
- Learning objective.
- Explanation.
- Comparison labels and bodies.
- Warning body.
- Reference-card text.
- Activity prompt, feedback and option labels.

Arabic terminology remains MSA and makes no local institutional assumption.

## 7. Review and publication status

Module 3 remains `draft`.
The lesson and objective remain `under_clinical_review`.
The activity remains `under_clinical_review`.
The production loader excludes them.

The review package requires:

- Named Tunisian clinical reviewer.
- Qualified French/Arabic bilingual reviewer.
- Educational/editorial reviewer.

No reviewer identity, signature or approval date was invented.

## 8. Exact test results

- Focused four-suite Academy run: 104 tests passed.
- Academy content suite: 35 tests passed.
- TypeScript `npm run typecheck`: passed.
- Focused ESLint: passed.
- `git diff --check`: passed.
- No Android build or runtime installation was performed.

## 9. Remaining gaps

The exact institution-specific consultation route remains unresolved.
No universal deadline is asserted.
Clinical timing, PEP, serology, source-patient and follow-up subjects remain separate and unapproved.
Independent clinical, bilingual and editorial review evidence is not yet available.

**Next batch:** seek genuine domain reviewers or continue another bounded Module 3 lesson only after institution-specific evidence is available.
