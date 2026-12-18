# SANAD Academy — Batch A20: Source Traceability Closure

**Status:** Source evidence rechecked; remaining classification and approval gaps documented.
**Scope:** Existing Academy source mappings, evidence records, and review documentation.
**Evidence review date:** 2026-12-04.

## 1. Research-first review and governing decisions

Research context was reviewed through the A19 consultation inventory and the relevant source records and reports were re-read directly: the Academy research-to-product master audit; Programme II Batches 1–5; Programme III Batches 1–6; the approved-scope roadmap; requirements/decision, clinical-content, and evidence/source registers; and Academy reports A1–A19. Focused source re-reads included A8, A13, A16, A17, A18, and A19, plus the bundled 2025 National AES Guide text and the recorded study/legal citations.

Programme I remains unavailable; no Programme I finding is reconstructed. The governing baseline remains five modules, 19 core slots, existing lesson IDs, the separate supplementary retrieval lesson, and the published-only loader. Source verification, clinical interpretation, bilingual validation, editorial review, and institutional approval are distinct. No clinical decision or publication is authorized here.

Relevant unresolved decisions remain C-1 / CR-01 / CR-04 for skin antisepsis and CR-Q02 for ocular/mucosal care. The Guide’s S12 HIV follow-up contradiction remains unresolved under G-1 / CR-10. A19’s review inventory is retained; this report changes neither review nor lifecycle state.

## 2. M1 legal source — Organic Law No. 2004-63, Article 23

| Field | Verified result |
|---|---|
| Artifact title | *Loi organique n° 2004-63 du 27 juillet 2004, portant sur la protection des données à caractère personnel* |
| Issuer / date | Republic of Tunisia; 27 July 2004 |
| Host / URL | Institut National de la Statistique (INS), Tunisian government domain: https://www.ins.tn/sites/default/files/2020-04/Loi%2063-2004%20Fr.pdf |
| Retrieval / artifact | Retrieved 2026-12-04; `docs/evidence/sources/a20/tunisia-organic-law-2004-63-ins-official-copy.pdf`; 70,303 bytes |
| SHA-256 | `398B4B3499FF0449F86CF4A86EAC84421121E1701689C5D395557111EECA5D77` |
| Locator | Article 23, PDF page 5. The downloaded government-hosted copy is not a JORT facsimile; no printed JORT page was directly verified in that artifact. |

Article 23 exact French wording in the inspected copy:

> « Le responsable du traitement, le sous-traitant et leurs agents, même après la fin du traitement ou la perte de leur qualité, doivent préserver la confidentialité des données personnelles et les informations traitées à l’exception de celles dont la diffusion a été acceptée par écrit par la personne concernée ou dans le cas prévus par la législation en vigueur. »

The official INS-hosted copy provides direct access to the statute’s text. The JORT citation previously recorded in research—No. 61, 30 July 2004, p. 1988—was not checked against an official gazette scan; p. 1988 is therefore not asserted as the Article 23 page. Earlier legal portals were secondary routes; the legislation.tn page timed out and INPDP hostname lookup failed during this research. The verified text concerns confidentiality. It does not establish an AES reporting route, deadline, retention period, or institutional filing duty.

**Cross-register result:** `modules.ts` source `source-tunisia-privacy-law-2004-63` still points to `https://legislation-securite.tn/` and is marked `verified_secondary_record`; A19 likewise identified the official-source gap. Evidence now exists to improve that record, but source code/mapping changes are outside A20’s read-only restriction. M1’s route/deadline claims remain unsupported and must not be inferred from Article 23.

## 2.1 Evidence-register cross-check

| Area | Source mapping / review package | Master evidence and clinical register | A19 comparison |
|---|---|---|---|
| M1 law | `source-tunisia-privacy-law-2004-63`; `lesson-aes-exposure-and-reporting` package | EV-TN-L-001 records Article 23 confidentiality but its source list does not supply an inspected JORT artifact. Clinical register does not authorize an AES filing inference. | A19 flags source repair; the INS-hosted text closes direct text access, not repository mapping or JORT facsimile provenance. |
| M3/M4 | Claim mappings `lesson-professional-consultation-boundary` / `lesson-professional-follow-up-boundary`; corresponding review packages | Guide primary artifact is archived in A8; clinical register preserves follow-up/S12 dispute, including CR-10/G-1. | A19 locator concern is resolved in this report; code metadata remains unchanged. |
| M5 | `lesson-prevention-system-safety` mapping and review package | EV-TN-C2-013/015 and source records describe Tunisian studies; no primary full-text artifact is available in this repository. Clinical register makes no determination of this educational claim. | A19’s `verified` versus `verified_secondary_record` discrepancy persists. |
| M2 Arabic | Route-boundary lesson text, mapping, and bilingual review package | The clinical register’s terminology guidance does not attest to this sentence’s semantic equivalence. | A19’s wording concern is confirmed as an unreviewed discrepancy, not an approved correction. |

## 3. M3 and M4 Guide locators

The bundled source is *Guide national sur la prévention et la prise en charge des accidents d’exposition au sang*, Ministère de la Santé Publique / DSSB / PNLS, French, 28-page PDF; PDF creation metadata 2025-02-10. The A8 archive SHA-256 is `0458291F3EAF437B3586677159CA7B0F9DF7A383B1C243D5577BBEF58FD2409F`. Locators below are printed page numbers in the guide.

| Lesson / question | Direct passage and locator | Traceability finding and limit |
|---|---|---|
| `lesson-professional-consultation-boundary` — what does the source establish about factual information versus professional assessment? | p. 13, §7.2 “Déclaration et consultation médicale” and §7.3 “Rôle du médecin référent”. §7.3 assigns the referent physician the tasks of collecting information about source and exposed person, assessing contamination risk, informing the exposed person, prescribing initial tests and PEP if necessary, and issuing an initial medical certificate. | This supports distinct factual input and professional assessment/prescription roles. The guide does not state the lesson’s complete epistemic formulation verbatim and does not establish a local SANAD contact route. Its reporting deadlines appear in §7.2 but are not a universal self-service instruction for this lesson. |
| `lesson-professional-follow-up-boundary` — what supports continuity under professional care? | p. 17, §7.4 “Suivi après un accident d’exposition au sang”: follow-up evaluates PEP tolerance and detects seroconversion; specific follow-up subsections §§7.4.1–7.4.3 begin on p. 17 and continue on p. 18. p. 19, §7.6 “Circuit de la prise en charge”: professional consultation/risk assessment and follow-up indicated according to transmission risk and source status. | Directly supports that follow-up is a risk- and source-dependent care process. It does not establish one universal schedule. The section includes particular test/timing details; those are not adopted or reproduced by the lesson. |

The p. 18 Table III says HIV serology at S12 “sauf en cas de TPE,” while §7.4.3 describes HIV serology at weeks 6 and 12 in specified circumstances and other wording gives different conditions. The clinical register records three conflicting S12 statements. Preserve that contradiction; no timetable is inferred.

Baraketi et al. is limited to the A19-recorded abstract/bibliographic evidence about follow-up discontinuation; no full text was inspected for A20. DOI variants remain inconsistent across records (`10.1016/j.ajic.2025.09.020` and `10.1016/j.ajic.2026.10.021`) for PMID 42962767. Do not rely on it for a clinical schedule or to resolve the Guide’s S12 conflict.

**Cross-register result:** The claim mappings for M3 and M4 in `modules.ts` still use imprecise locators (“p. 13 role and role-separation section”; “p. 13 and follow-up section”). The M4 mapping is also classified `secondary_record` although the Guide passage is directly available as a primary artifact. A19’s review packages cite the Guide and identify the M4 schedule boundary. The precise locators and scope limits are now documented here; the stale mapping metadata was not edited.

## 4. M5 systems-safety evidence

| Source record | Artifact/access actually available | Supportable scope from current register | Limit |
|---|---|---|---|
| Braiki R. et al. (2019), “Factors of reporting adverse events in a Tunisian hospital,” *Santé publique* 31(4):553–559, PMID 31959256, DOI 10.3917/spub.194.0553 | Bibliographic/PMID record and findings summarized in the master register; no full-text artifact is bundled or inspected. Register status: `verified_secondary_record`. | Bibliographic identity and reported barriers, including lack of training and unclear event definitions/reporting systems. | Not direct evidence for AES-specific procedure, causal effects, or a particular local reporting route. |
| Tlili MA et al. (2020), “Assessment of nurses’ patient safety culture in 30 primary health-care centres in Tunisia,” *Eastern Mediterranean Health Journal* 26(11):1347–1354, PMID 33226102, DOI 10.26719/emhj.20.026 | Bibliographic/PMID record and a register-level summary; no full text bundled or inspected. Register status: `verified_secondary_record`. | Tunisia-specific patient-safety culture and event-reporting context, as summarized in the register. | Does not establish an AES prevention procedure or the specific causal claim that prevention depends on leadership support. |
| Tlili MA et al. (2022), “An Intervention to Optimize Attitudes Toward Adverse Events Reporting Among Tunisian Critical Care Nurses,” *Journal of Patient Safety* 18(5):e872–e876, PMID 35044996, DOI 10.1097/PTS.0000000000000961 | Bibliographic/PMID record and intervention finding summarized in the master register; no full-text artifact bundled or inspected. Register status: `verified_secondary_record`. | A specific ICU intervention and reported attitude/reporting outcome; the register describes training, safety rounds, and non-punitive messaging. | Does not establish universal causation, leadership-support requirements, local institutional procedure, or AES-specific prevention effectiveness. |

The lesson mapping `lesson-prevention-system-safety` currently says “Reporting culture and organizational learning depend on non-punitive conditions, clear procedures and leadership support” and marks the mapping `verified`. The source records are secondary-record level, with no full texts inspected; the mapping’s broad dependency and leadership claims exceed what this evidence set can directly substantiate. The lesson/review package also attributes clear information and non-punitive reporting and warns against local-procedure inference. These are editorial review questions, not grounds to upgrade source status.

**Cross-register result:** Master evidence entries EV-TN-C2-013/015 and the source records agree that these are studies and that Braiki/Tlili text access is limited. The lesson mapping’s `verified` status conflicts with the source records’ `verified_secondary_record` status. A19 flagged this exact discrepancy. Keep the claim/source relationship unverified at primary-text level pending access and human/editorial review; no evidence or mapping was upgraded in this batch.

## 5. M2 Arabic discrepancy

In `lesson-immediate-response-boundary-explanation`, the exact current text is:

| Locale | Exact sentence |
|---|---|
| FR | “Cette distinction sert à préparer une évaluation professionnelle; elle ne choisit pas elle-même une technique de soins, une durée ou un traitement.” |
| EN | “This distinction prepares professional evaluation; it does not itself select a care technique, duration or treatment.” |
| AR | “تساعد هذه المتابعة في التقييم المهني، ولا تختار بحد ذاتها تقنية علاجية أو مدة أو دواء.” |

The intended referent from FR/EN is “this distinction” between exposure routes, not “this follow-up.” Arabic `هذه المتابعة` ordinarily communicates “this follow-up,” shifting the idea and potentially confusing it with the distinct M4 follow-up concept. The mismatch is apparent from the sentence comparison; no qualified bilingual review was performed.

**Question for qualified Arabic/French reviewer:** Does the Arabic sentence preserve the intended “distinction between routes helps prepare professional assessment” meaning, and what Arabic phrasing is idiomatic and clinically bounded while retaining the disclaimer?

Unreviewed candidate for reviewer consideration only: `يساعد هذا التمييز في التقييم المهني، ولا يختار بحد ذاته تقنية علاجية أو مدة أو دواء.` This is not a validated translation and has not been applied to the lesson.

**Cross-register result:** `modules.ts` locale text, its source mapping to Guide p. 6/p. 13, and the bilingual review package identify the same lesson; A19 explicitly flags the Arabic semantic mismatch. The clinical register’s Arabic terminology entries do not constitute validation of this sentence. No locale, review-state, or source mapping was changed.

## 6. Pre-review blocker register and next step

| Priority / area | Disposition before human review |
|---|---|
| M1 legal attribution | Article 23 is directly inspectable in an official INS-hosted statute copy; source metadata remains stale and the JORT facsimile/page is unverified. Keep any lesson claim confined to confidentiality; separately authorize mapping repair if required. |
| M3 consultation | Exact Guide locator is recoverable: p. 13 §§7.2–7.3. Human clinical review remains required; no local route or deadline inferred. |
| M4 follow-up | Exact Guide locators are p. 17 §7.4 and p. 19 §7.6; preserve S12 contradiction and DOI inconsistency. Qualified clinical decision is needed for schedule-related content; this lesson itself states no universal schedule. |
| M5 systems safety | Primary-study full texts were not inspected; source mapping status/claim breadth conflicts with record access tier. Obtain full text where available and conduct independent editorial/source-scope review before endorsing the claim. |
| M2 Arabic | Semantic discrepancy is documented, not corrected. Qualified Arabic/French review is required before treating the locale as validated. |
| Clinical gates | C-1 / CR-01 / CR-04, CR-Q02, and S12/G-1 remain decisions for qualified Tunisian clinical reviewers; research cannot substitute for them. |

Recommended next operational step: give reviewers this source-limited dossier and the exact frozen lesson/version, route the M2 sentence to a qualified Arabic/French reviewer, and request access to the cited M5 full texts or retain their abstract/bibliographic limitation. Only after separately authorized mapping or wording changes should affected source records and review packages be updated and rechecked.

## 7. Preservation and disposition

The only new report is this file; the permitted A20 legal evidence artifact is archived at the path above. No lesson text, application source, source mapping, review state, lifecycle, database, test, or prior report was changed. No builds or tests were run. No clinical, bilingual, or editorial approval was created.

**Disposition:** M1 Article 23 text is directly verified from an official government-hosted copy, but gazette-facsimile provenance and repository mapping repair remain open. M3/M4 Guide evidence is directly locatable with the precise bounds stated above, while their mapping metadata remains stale. M5 source claims remain secondary-record/abstract-level and require scope review. The M2 Arabic mismatch remains unresolved for human bilingual review. No clinical decision or approval was fabricated; no lesson is approved or published by A20.
