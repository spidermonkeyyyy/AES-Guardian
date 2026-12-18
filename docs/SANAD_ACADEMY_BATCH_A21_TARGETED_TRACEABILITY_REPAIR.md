# SANAD Academy — Batch A21: Targeted Traceability Repair

**Status:** Targeted mapping repair completed; human review and lifecycle changes remain pending.
**Scope:** Only existing M1/M2/M3/M4/M5 source mappings, directly affected review metadata, focused Academy regression tests, and this report.
**Batch opened:** 2026-12-04.

## 1. Research-first record and governing scope

Consulted the research-to-product master audit and these governing files:

- `docs/research/master-synthesis/SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md`
- `docs/research/master-synthesis/SANAD_MASTER_RESEARCH_FILE_INVENTORY.md`
- `docs/research/master-synthesis/SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md`
- `docs/research/master-synthesis/SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md`
- `docs/research/master-synthesis/SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md`
- `docs/research/master-synthesis/SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md`
- `docs/research/master-synthesis/SANAD_REPOSITORY_REALITY_AND_ARCHITECTURE_AUDIT.md`
- Programme II: `SANAD_Research_Programme_II_Batch1.md`; `Batch2.md`; `Batch_3_Gamification_Serious_Games.md`; `Batch4_NSI_Epidemiology_Tunisia.md`; `Batch_4_React_Native_Architecture_Offline_Implementation.md`; `Batch_5_Final_Integrated_Specification.md`.
- Programme III: `SANAD_Research_Programme_III_Batch_1_Tunisian_Clinical_Validation.md`; `Batch_2_PFE_Questionnaire_and_Evaluation_Methodology.md`; `Batch_3_Nursing_Needs_UCD.md`; `Batch_4_Bilingual_Medical_Content_Validation.md`; `Batch_5_Privacy_Ethics_and_Institutional_Feasibility.md`; `Batch_6_Integrated_Technical_and_Product_Audit.md`.

Academy reports A1–A20 were located and consulted; the targeted source history was re-read in A8, A13, A14, A16, A17, A18, A19, and A20. A19’s consultation inventory supplies the exact report filenames for A1–A18; A19 and A20 are `docs/SANAD_ACADEMY_BATCH_A19_HUMAN_REVIEW_READINESS.md` and `docs/SANAD_ACADEMY_BATCH_A20_SOURCE_TRACEABILITY_CLOSURE.md`.

Focused history reviewed: A8 source verification, A13 curriculum/evidence audit, A14 source/review repair, A16 cross-module audit, A17 immediate-response report, A18 clinical evidence dossier, A19 human-review inventory, and A20 source-traceability closure. Original artifacts inspected: the archived A20 Organic Law PDF (Article 23, PDF p. 5; SHA-256 recorded below), the bundled A8 National AES Guide extraction and its primary-artifact metadata, and the available source-register records for Braiki, Tlili, and Baraketi. Research Programme I remains unavailable and is not reconstructed.

Governing decisions: preserve five modules and 19 core slots; retain lesson IDs and offline/published-only boundaries; source verification is not clinical, bilingual, or editorial approval; preserve C-1 / CR-01 / CR-04, CR-Q02, and G-1 / CR-10; do not infer an AES filing route, universal clinical schedule, or local procedure. No publication or review-state transition is authorized.

**Exact implementation scope recorded before code edits:** update only the existing M1, M2, M3, M4 and M5 source mappings/source records and directly affected M2/M4/M5 review metadata in `src/features/academy/modules.ts`; add focused assertions to `src/features/academy/__tests__/academy-content.test.ts`; create this report. Leave lesson wording unchanged, including the current M2 Arabic sentence. No other source, content, lifecycle, loader, schema, or evidence artifact changes are in scope.

Initial traceability gaps: M1 law source still used a secondary portal; M3/M4 locators were imprecise and M4 mapping status understated the directly inspected Guide; M5 mapping was `verified` despite secondary-record-only sources and broader causal wording; M2 Arabic “هذه المتابعة” did not match FR/EN “this distinction,” with no attributable human bilingual decision available.

## 2. Source-specific repair decisions

### M1 — Organic Law No. 2004-63, Article 23

The A20 artifact is titled *Loi organique n° 2004-63 du 27 juillet 2004, portant sur la protection des données à caractère personnel*, issued by the Republic of Tunisia. Its official government-hosted INS URL is `https://www.ins.tn/sites/default/files/2020-04/Loi%2063-2004%20Fr.pdf`; archived as `docs/evidence/sources/a20/tunisia-organic-law-2004-63-ins-official-copy.pdf`, retrieved 2026-12-04, SHA-256 `398B4B3499FF0449F86CF4A86EAC84421121E1701689C5D395557111EECA5D77`. Article 23 is on PDF p. 5. This copy is government-hosted, not verified as a JORT facsimile. Its verified scope is confidentiality only—not AES reporting routes, deadlines, retention periods, or institutional filing requirements.

Article 23 exact French text inspected: « Le responsable du traitement, le sous-traitant et leurs agents, même après la fin du traitement ou la perte de leur qualité, doivent préserver la confidentialité des données personnelles et les informations traitées à l’exception de celles dont la diffusion a été acceptée par écrit par la personne concernée ou dans le cas prévus par la législation en vigueur. »

The A20/A18 and master-register legal summaries agree on confidentiality scope. No conflict justifies expanding the claim. The M1 mapping distinguishes Article 23’s confidentiality rule from factual-event documentation supported by the Guide; Braiki remains bibliographic/secondary-record evidence.
The source record does not cite a printed JORT page because the archived INS copy has no verified gazette pagination. No missing legal filing obligation is inferred.

### M3/M4 — National AES Guide

The archived Guide is the A8 primary artifact (French, 28 pages, SHA-256 `0458291F3EAF437B3586677159CA7B0F9DF7A383B1C243D5577BBEF58FD2409F`). M3 uses printed p. 13 §§7.2–7.3: §7.3 states “Recueillir des informations relatives à la source et la victime,” “Evaluer le risque de contamination tout en assurant l’information de la victime,” and “Prescrire le bilan initial et la prophylaxie post-exposition (TPE) si nécessaire.” This supports a bounded distinction between factual input and professional assessment; it creates no SANAD contact route, universal deadline, or autonomous decision.

M4 uses printed p. 17 §7.4 and p. 19 §7.6. These describe follow-up purposes and risk/source-dependent care, not a universal schedule. The Guide source record is directly inspected primary evidence. Baraketi PMID 42962767 remains bibliographic/abstract-level; repository records disagree between DOI `10.1016/j.ajic.2025.09.020` and `10.1016/j.ajic.2026.10.021`. Neither DOI is selected by inference; the Academy source URL now uses the PMID record. The Guide’s S12 contradiction and G-1 / CR-10 remain unresolved.

### M5 — Systems-safety mapping and copy

Available records identify Braiki 2019 as a Tunisian adverse-event reporting-barrier study, Tlili et al. 2020 as a primary-care patient-safety-culture study, and Tlili et al. 2022 as a critical-care reporting intervention. Full texts were not inspected for these records; their source verification remains `verified_secondary_record`. The existing lesson copy/objective makes broader claims about causal support, organizational learning, non-punitive climate, near-exposures, weaknesses, and local arrangements. Without full text, safely authorizing narrower learner wording is not possible here: preserve the lesson and record the precise claims for pending human editorial/source-scope review. The claim mapping will describe only what the secondary records establish and use `secondary_record`.

### M2 — Arabic discrepancy

FR/EN refer to “this distinction”; current Arabic says `هذه المتابعة` (“this follow-up”). No qualified Arabic/French reviewer or attributable decision is available. Preserve the Arabic lesson text. Add a visible pending bilingual discrepancy in existing review metadata. The A20 candidate `يساعد هذا التمييز في التقييم المهني، ولا يختار بحد ذاته تقنية علاجية أو مدة أو دواء.` remains unvalidated and unapplied.

The preserved sentence is: `يميّز الوصف المهني إصابة جلدية أو عبر الجلد عن رشاشات تصل إلى غشاء مخاطي. تساعد هذه المتابعة في التقييم المهني، ولا تختار بحد ذاتها تقنية علاجية أو مدة أو دواء.` Review metadata asks a qualified reviewer to decide whether “this distinction” is semantically preserved and explicitly marks the candidate unvalidated.

## 3. Before/after mapping decisions

| Area | Before | After |
|---|---|---|
| M1 `source-tunisia-privacy-law-2004-63` | Secondary portal URL; generic Article 23 locator; `verified_secondary_record`; no archived artifact provenance. | Exact INS URL/title/date; Article 23 PDF p. 5; local A20 artifact path, retrieval date and SHA-256; `verified_primary_artifact`. Explicit government-hosted copy, not verified JORT facsimile; confidentiality-only limitation. |
| M1 factual-reporting claim | One blended claim about minimizing identifiers and recording circumstances, with Article 23 among sources. | Mapping now separates Guide factual-circumstance support from Article 23 confidentiality. It explicitly says Article 23 does not support identifier minimization or filing routes/deadlines; Braiki remains secondary-record. Lesson wording was not changed. |
| M3 consultation | Vague “p. 13 role and role-separation section” locator; claim broadly framed as facts versus professional decisions. | Printed p. 13 §§7.2–7.3 and exact §7.3 role excerpts. Claim now states the Guide assigns information collection, risk assessment, and indicated initial tests/PEP prescription to the referent physician. Mapping stays `verified` from the primary Guide; no local route, autonomous action, or universal deadline is inferred. |
| M4 follow-up | Vague “p. 13 and follow-up section”; mapping `secondary_record`; DOI directly selected in locator. | Printed p. 17 §7.4 and p. 19 §7.6; bounded claim states the Guide describes a professional follow-up process whose indications depend on risk/source status. Mapping is `verified` for the directly inspected Guide claim. Baraketi remains abstract/bibliographic only; source link uses PMID 42962767 and DOI discrepancy is unresolved. No schedule is added. |
| M5 systems safety | Broad causal/dependency claim and mapping `verified`, despite all three source records being `verified_secondary_record`. | Claim mapping status is `secondary_record`, limited to study topics identified in available records. Limitations reject causal/AES-generalization/local-procedure inference. Existing lesson copy is unchanged and its exact unsupported claims are flagged for editorial review. |
| M2 Arabic | Arabic copy used `هذه المتابعة`; no explicit pending discrepancy in review metadata. | Arabic sentence remains byte-for-byte unchanged. Pending discrepancy and reviewer question identify “this distinction” versus “this follow-up”; A20 candidate is explicitly unvalidated and unapplied. No reviewer identity or decision was invented. |

## 4. Review and lifecycle safeguards

- M2 bilingual, M4 clinical, and M5 editorial review domains remain `pending`.
- M2, M3 and M4 lifecycle states remain `under_clinical_review`; M5 remains `draft`; all modules remain `draft`.
- C-1 / CR-01 / CR-04, CR-Q02 and G-1 / CR-10 were not changed or resolved.
- `loadBundledAcademy()` still returns only the published supplementary lesson; no clinical lesson or draft became learner-visible.
- No clinical instruction, lesson copy, activity, curriculum slot, source artifact, schema, loader or application behavior was changed.

## 5. Tests and validation

| Check | Result |
|---|---|
| Focused `academy-content.test.ts` | PASS — 1 suite, 39 tests |
| Academy suite (`--testPathPattern=src/features/academy/`) | PASS — 6 suites, 116 tests |
| `npm run typecheck` | PASS |
| `npm run lint` | PASS — 0 errors, 377 repository warnings |
| ESLint on the two changed TypeScript files | PASS — no warnings or errors |
| `git diff --check` | PASS — no whitespace errors |
| Android build/install | Not run; not authorized |

The first validation pass caught stale test expectations for the corrected source classifications and TypeScript narrowing issues in the new assertions; those test issues were corrected. The focused and complete Academy suites, typecheck, lint, and diff check were then rerun successfully. The 377 full-repository lint warnings are reported without claiming they are all pre-existing; the two changed TypeScript files lint cleanly.

## 6. Files modified and limitations

1. `src/features/academy/modules.ts` — corrected M1 source metadata and attribution; pinned M3/M4 locators and evidence scope; reconciled M5 claim status/scope; recorded pending M2 discrepancy and affected reviewer questions; preserved all lifecycle/review statuses.
2. `src/features/academy/__tests__/academy-content.test.ts` — asserted exact provenance, locators, source classification, M2 copy preservation, pending reviewer metadata, M5 scope, and publication/clinical gates.
3. `docs/SANAD_ACADEMY_BATCH_A21_TARGETED_TRACEABILITY_REPAIR.md` — this batch record.

The M1 artifact is not a JORT facsimile. Braiki/Tlili full texts remain uninspected, so the M5 copy requires human editorial/source-scope review. No qualified bilingual reviewer was available; M2 remains unresolved. Baraketi DOI inconsistency remains unresolved and no universal clinical schedule is inferred. No human approval, clinical decision, publication, or reviewer identity was fabricated.
All pre-existing dirty and generated files were preserved; no Git history or branch operation, staging, commit, build, Android install, database change, or publication was performed.

**Disposition:** The five traceability areas now carry bounded and internally consistent metadata within the evidence available. M2 Arabic, M5 learner-copy scope, clinical approvals, S12/G-1 and immediate-response decisions remain pending for qualified human review. No lesson was approved or published.
