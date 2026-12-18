# SANAD Academy — Batch A17: Module 2 Immediate-Response Completion

**Status:** Two narrowly bounded Module 2 lessons added as unpublished drafts; one lesson slot remains unresolved.
**Scope:** Evidence reconciliation and source-limited content only. No care workflow, treatment logic or publication-state change.

## 1. Research-first review

Materials consulted before implementation review:

- `docs/SANAD_ACADEMY_RESEARCH_TO_PRODUCT_MASTER_AUDIT.md`
- Academy implementation reports A1–A8 and A9–A16, including the A15 and A16 audits.
- `docs/SANAD_ACADEMY_BATCH_A9_MODULE_1_REVIEW_AND_MODULE_2.md` for the original Module 2 sequence.
- `docs/research/research-programme-ii/SANAD_Research_Programme_II_Batch2.md`
- `docs/research/research-programme-ii/SANAD_Research_Programme_II_Batch_5_Final_Integrated_Specification.md`
- `docs/research/research-programme-iii/SANAD_Research_Programme_III_Batch_1_Tunisian_Clinical_Validation.md`
- `docs/research/research-programme-iii/SANAD_Research_Programme_III_Batch_4_Bilingual_Medical_Content_Validation.md`
- Approved-scope roadmap, master requirements/decision register, clinical content/validation register and master evidence/source register.
- Master research synthesis, A8 source-verification report, A16 cross-module audit and A15 Module 5 report.
- The bundled primary source `docs/evidence/sources/a8/guide-national-aes-tunisie-2025.pdf`.

Programme I remains unavailable as recorded in the master audit; it was not reconstructed.
The frozen baseline remains five modules and 19 core slots, with the supplementary retrieval lesson separate.
Clinical, bilingual-linguistic and educational/editorial review remain independent gates.
Content remains offline-bundled; the production loader remains published-only.
Source verification is evidence tracing, not clinical approval.

### Original Module 2 outcomes and reconciliation

The original four slots are the existing route-boundary lesson and three planned slots: skin/percutaneous exposure, mucosal/ocular exposure, and actions to avoid.
Programme III's proposed outcomes include distinguishing skin from mucosal response, a skin-washing sequence, ocular/mucosal irrigation, and prohibited gestures.
The proposed “do not squeeze” wording is not stated explicitly in the verified passage and is not included.
No lens-handling advice, irrigation duration beyond the disputed source statement, local contacts, deadlines or PEP instructions were added.
The Module 2 sequence remains in its original order; only lessons 02 and 04 have draft content.
Lesson 03 remains an unresolved placeholder because the source gate does not support a safe, distinct learner-facing ocular/mucosal lesson.
The Academy inventory is now 12 substantive core lessons and seven unresolved placeholders across the original 19 slots.

## 2. Primary-source inspection and evidence reconciliation

The 28-page French guide is issued by Ministère de la Santé Publique / DSSB / PNLS.
Its bundled PDF SHA-256 matches the recorded artifact hash: `0458291F3EAF437B3586677159CA7B0F9DF7A383B1C243D5577BBEF58FD2409F`.
The PDF itself was text-extracted during this batch; the relevant passage is printed p. 13, §7.1.

| Topic | What the primary artifact says | What it does not establish |
|---|---|---|
| Skin/percutaneous | For punctures, injuries or direct contact on damaged skin: “Nettoyage à l’eau courante avec du savon.” | No duration; no named antiseptic; no independently approved complete sequence. |
| Ocular/mucosal | For projections onto mucous membranes “(oculaire et autres)”: abundant rinse with saline or water for at least five minutes. | No separate eye/oral/nasal instructions; no adjudication of conflicting duration recommendations. |
| Prohibited gestures | “Faire saigner”; “Sucer la lésion”; “Mettre un garrot en amont de la lésion.” | No rationale and no exhaustive list of every unsafe action. “Squeezing” is not explicit in this passage. |

The Guide also mentions rinsing, drying and local antiseptics for skin injury, without naming an agent or duration.
The clinical register records antiseptic wording/sequence as unresolved under Decision C-1 / CR-01 / CR-04.
Accordingly, lesson 02 teaches only source recognition of the running-water-and-soap wording and explicitly disclaims a complete protocol.
The master register records competing ocular-duration summaries: Guide and INRS at least five minutes, CHU Monastir 5–10 minutes, and OSHA/ANSI 10–15 minutes.
These external primary artifacts were not bundled for direct inspection in this batch; their values are reported from the register, not independently verified here.
Programme III Batch 1 describes the Guide's ≥5-minute wording as unconflicted; Batch 4 and the governing clinical register retain CR-Q02 as unresolved.
This report preserves that contradiction rather than selecting a duration.
The national Guide groups ocular and other mucosa together; that wording does not authorize extrapolation to distinct oral/nasal techniques.
Therefore lesson 03 remains unresolved pending authoritative source artifacts and qualified Tunisian clinical adjudication.

## 3. Lesson outcomes and activities

Both developed lessons target Tunisian nursing professionals and nursing students.
Both are three-minute drafts with one objective, one existing activity renderer and complete French, English and Arabic content.

| Stable ID | Draft objective | Retrieval practice | Lifecycle |
|---|---|---|---|
| `module-react-immediately-lesson-02` | Identify the Guide's wording on cleaning with running water and soap for punctures, injuries or direct contact on damaged skin, without extending beyond the verified text. | MCQ: recognize the cited wording; feedback notes that agent and duration are unspecified. | Draft; unpublished. |
| `module-react-immediately-lesson-03` | No objective or activity authored; slot retained for mucosal/ocular exposure. | None. | Unresolved placeholder. |
| `module-react-immediately-lesson-04` | Identify the three actions explicitly listed by the Guide as to be avoided, without extending the list. | Multi-select: select the three source-listed actions; feedback adds no rationale. | Draft; unpublished. |

Titles are localized FR/EN/AR:

- Lesson 02 — « Repérer la formulation pour les piqûres et la peau lésée » / “Recognize the wording for punctures and damaged skin” / « التعرّف على العبارة الخاصة بالوخز والجلد المتضرر ».
- Lesson 04 — « Repérer les gestes explicitement à proscrire » / “Identify actions explicitly listed as prohibited” / « التعرّف على الأفعال التي ينص الدليل صراحة على تجنبها ».

Each draft has a claim-to-source mapping to the primary Guide, printed p. 13, §7.1, with explicit limitations.
Lesson 02's mapping notes the absent antiseptic name and duration and that its excerpt is not a complete protocol.
Lesson 04's mapping restricts the claim to the three listed actions and explicitly excludes an unsupported “squeezing” claim.
The existing `lesson-immediate-response-boundary` was not changed.

## 4. Review and publication gates

Each new lesson, objective and activity remains `draft`; neither is approved or published.
Each has a complete FR/EN/AR review package for the requested Tunisian nursing audience.
Clinical, bilingual-linguistic and educational/editorial domains are separately present and `pending`.
Required reviewer questions cover exact source scope, clinical wording, Arabic/French terminology and assessment validity.
Missing evidence names a qualified Tunisian clinical reviewer, qualified bilingual reviewer and independent educational/editorial reviewer.
No reviewer identity, credential, signature, date, approval or publication evidence was fabricated.
All drafts remain excluded from the published-only production loader; the supplementary `lesson-active-retrieval` classification is unchanged.

## 5. Files changed

- `src/features/academy/modules.ts` — add two source-limited Module 2 draft lessons, objectives, activities, claim mappings and pending review packages; retain lesson 03 as planned.
- `src/features/academy/__tests__/academy-content.test.ts` — lock the 19-slot order, 12 substantive lessons, seven unresolved placeholders, locale completeness, answers, exact locators, review domains and loader exclusion.
- `src/features/academy/__tests__/learning-engine.test.ts` — update bundled lesson/activity counts for the two added drafts.
- `docs/SANAD_ACADEMY_BATCH_A17_MODULE_2_IMMEDIATE_RESPONSE_COMPLETION.md` — this evidence and implementation report.

No navigation, database, schema, migration, authentication, clinical workflow, dependency or unrelated Academy architecture was changed.
The pre-existing branch and dirty worktree were preserved; no files were staged, committed, pushed, fetched, reset, cleaned, stashed or deleted.

## 6. Validation

Validation was run after this report was written:

- All Academy feature and Academy access-boundary suites: **7 suites passed; 104 tests passed; 0 failed**.
- Focused content suite: **1 suite passed; 38 tests passed; 0 failed**.
- TypeScript typecheck: passed.
- Focused ESLint on all three changed TypeScript files: passed.
- `git diff --check`: passed.

The first full run identified a stale bundled lesson/activity count of 11 in the existing learning-engine regression; its expectation was updated to 13, then the complete suite passed.
No Android build or installation was run.

## 7. Remaining decisions

- Keep lesson 03 unresolved until the ocular/mucosal duration conflict and site-specific wording are adjudicated against directly inspected authoritative artifacts.
- Keep the remainder of the skin sequence unresolved until Decision C-1 is clinically resolved; this draft is not an executable care protocol.
- Do not add squeezing, antiseptic choice, irrigation products/durations, contact-lens handling, treatment, PEP logic or institutional workflow without the required evidence and review.
- Obtain independent qualified clinical, bilingual-linguistic and educational/editorial review before any publication decision.

**No clinical approval or publication was fabricated.**
