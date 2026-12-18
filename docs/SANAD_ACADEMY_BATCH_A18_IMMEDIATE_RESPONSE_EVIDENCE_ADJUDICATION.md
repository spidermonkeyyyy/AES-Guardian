# SANAD Academy — Batch A18: Immediate-Response Evidence Adjudication

**Status:** Documentary reconciliation completed; clinical decisions remain open.
**Scope:** Evidence dossier only. No lesson, application, test, database, or lifecycle changes.
**Evidence access date:** 2026-12-04.

## 1. Research-first review and governing decisions

Materials consulted:

- `docs/SANAD_ACADEMY_RESEARCH_TO_PRODUCT_MASTER_AUDIT.md`.
- Academy implementation reports A1–A17, including detailed review of A8, A13, A16, and A17.
- Programme II Batch 2 and Batch 5 final integrated specification.
- Programme III Batch 1 Tunisian clinical validation and Batch 4 bilingual medical-content validation.
- Approved-scope roadmap; master requirements/decision register; clinical content and validation register; master evidence and source register; master synthesis.
- A8 source-verification report and the bundled Tunisian National AES Guide PDF.
- A13 curriculum/evidence audit, A16 cross-module audit, and A17 immediate-response report.

Programme I remains unavailable as recorded by the master audit; no findings were reconstructed.
The frozen curriculum is five modules and 19 core slots; lesson IDs and the published-only loader remain unchanged.
Clinical evidence, qualified clinical interpretation, bilingual review, and institutional approval are separate stages.
Decision C-1 / CR-01 / CR-04 (skin antisepsis) and CR-Q02 (ocular/mucosal irrigation) remain pending qualified review.
The clinical register governs publication: a passage in a source, or a prior “approved by guide” label, is not human clinical approval.

## 2. Source-by-source verification

| Source | Identity and primary locator | A18 verification and result |
|---|---|---|
| Tunisia National AES Guide | *Guide national sur la prévention et la prise en charge des accidents d’exposition au sang*; Ministère de la Santé Publique / DSSB / PNLS; French, 28 pp.; PDF metadata created 2025-02-10. §7.1, printed p. 13. URL: https://santetunisie.rns.tn/images/guide-prevention-accidents-exposition-sang.pdf | Bundled PDF rechecked against A8 record; SHA-256 `0458291F3EAF437B3586677159CA7B0F9DF7A383B1C243D5577BBEF58FD2409F`. Passage directly inspected in the PDF text extraction. |
| INRS AA 775 | Cited in the registers as an INRS (France) AES poster, reference AA 775. The registers use variant titles including *Accidents d'exposition au sang et aux liquides biologiques* and *Accidents d'exposition au sang (AES) — Conduite à tenir*. Edition/date/page not recorded. | Original not retrieved or inspected. Official lookups attempted at https://www.inrs.fr/media.html?refINRS=AA%20775 and https://www.inrs.fr/publications/bdd/fiche.html?refINRS=AA775; the first returned a generic media page without the poster, the second 404. No artifact or hash. |
| CHU Monastir | Register description: Urgences Monastir / Service des Urgences, CHU Fattouma Bourguiba; cited title *Conduite à tenir devant un Accident d’Exposition au Sang (AES)*. No edition, date, printed page, or section is recorded. | Original not retrieved. The previously cited article route https://www.urgencemonastir.com/fr/article/conduite_a_tenir_devant_un_accident_d_exposition_au_sang now redirects to the current homepage; the site sitemap lists only the homepage. No artifact or hash. |
| OSHA bloodborne-pathogens standard | U.S. Department of Labor, 29 CFR §1910.1030(d)(2)(vi), current eCFR text. URL: https://www.ecfr.gov/current/title-29/subtitle-B/chapter-XVII/part-1910/section-1910.1030 | Official text directly inspected on 2026-12-04. It requires water flushing of mucous membranes immediately or as soon as feasible after blood/OPIM contact, but does not specify a duration. No local archive or hash. |
| ANSI Z358.1 | The repository records cite “ANSI Z358.1” alongside OSHA and associate the combined reference with 10–15 minutes. The register does not specify an edition, clause, or precise source citation. | Original standard text not inspected. ANSI catalogue route https://webstore.ansi.org/standards/isea/ansiiseaz3582014 returned 403. No artifact or hash. No numeric duration or AES-specific recommendation is verified from this standard in A18. |

The Guide PDF is the only newly rechecked primary artifact available locally; its existing A8 archive is unchanged.
No external source artifact was added or overwritten in this batch.

## 3. Ocular and other mucosal irrigation

### Directly verified Tunisian source

Printed p. 13, §7.1 groups projections onto mucous membranes as “(oculaire et autres)” and states:
“Rinçage abondant au sérum physiologique ou à l’eau pendant au moins 5 minutes.”
This is an immediate-care statement in a national AES guide and explicitly includes ocular and other mucosal projections.
It does not distinguish eye, oral, nasal, or other mucosal procedures, and does not specify separate techniques.
It establishes the Guide’s wording; it does not by itself establish the approved SANAD protocol.

### Reported values versus inspected evidence

| Reported recommendation | Documentary status in A18 | Context and limitation |
|---|---|---|
| Tunisia Guide: at least 5 minutes | **Directly verified**, p. 13 §7.1 | Blood-exposure/AES guide; ocular and other mucosa are grouped. |
| INRS AA 775: at least 5 minutes | **Not directly verified**; prior register summary only | The registers describe ocular rinse wording, but original poster, exact passage, page/section, and context were unavailable. |
| CHU Monastir: 5–10 minutes | **Not directly verified**; prior register/web-summary only | The original institutional page/protocol is no longer retrievable at the cited route; exact passage and ocular-versus-other-mucosa scope cannot be confirmed. |
| OSHA / ANSI: 10–15 minutes | **Not verified as a combined recommendation** | The inspected OSHA clause has no duration. The ANSI standard was inaccessible; no edition, clause, exact wording, or blood-exposure scope was available. |

The OSHA clause is an occupational blood/OPIM exposure rule: it calls for water flushing “immediately or as soon as feasible.”
It does not state five, ten, or fifteen minutes; it does not name saline; and it does not separate ocular from other mucosa.
The 10–15-minute figure must therefore not be attributed to OSHA §1910.1030 on the evidence inspected here.
Any relationship between ANSI eyewash-equipment requirements and blood-exposure first aid requires the exact ANSI edition and clause; it cannot be inferred from the bundled register citation.
The source set does not establish that the longer value is preferable, that values are interchangeable, or that a majority rule resolves the discrepancy.

### Decision request: CR-Q02

For each exposure category (ocular and non-ocular mucosa), what learner-facing rinse wording and duration, if any, is approved for the Tunisian context?
The reviewer should inspect the original INRS poster, the current or archived CHU Monastir protocol, and the exact applicable ANSI edition/clause before deciding whether their contexts match the Tunisian Guide.
The reviewer should state whether evidence supports one shared mucosal instruction or distinct ocular and other-mucosal wording.
Until then, do not reconcile the reported values into a new duration, choose the longest/most common value, or convert an industrial equipment standard into an AES protocol.

## 4. Skin antisepsis and Decision C-1 / CR-01 / CR-04

### Directly verified Guide wording

Printed p. 13, §7.1 introduces the passage with punctures, injuries, or direct contact on damaged skin (“En cas de piqûres et blessures ou contact direct sur peau lésée”), then lists:

- “Nettoyage à l’eau courante avec du savon.”
- “Rinçage et séchage de la lésion en appliquant localement des antiseptiques.”

The Guide names no antiseptic agent, concentration, contact time, or duration.
The bullets appear in an order, but the second combines rinsing, drying, and local antiseptic application without defining a complete executable sequence.
A search of the bundled text extraction found no other skin-antiseptic agent or duration instruction in the Guide; the other “faire saigner” occurrence is a questionnaire item, not an antiseptic protocol.

The clinical register records C-1 / CR-01 / CR-04 as pending and contrasts the Guide’s generic wording with reported international and institutional practices.
Its characterization of the Guide wording as “intentionally” generic is an interpretation in the register; authorial intent is not established by the Guide passage.
Programme III Batch 1 summarizes specific INRS/HAS antiseptic practices, while the actual INRS artifact was unavailable in A18.
The cited Monastir practice is not clarified by an inspectable institutional protocol in this batch.
No other verified Tunisian authority or institutional source retrieved in A18 resolves the agent, sequence, or duration.

### Decision request: C-1 / CR-01 / CR-04

Does the approved Tunisian learner-facing content stop at the Guide’s source-attributed wording, or is an additional agent or sequence authorized?
If additional detail is approved, specify the exact product/agent, concentration, order, contact time, affected exposure category, institutional applicability, and authoritative source clause.
Clarify whether “rinçage et séchage … en appliquant localement” is to be interpreted as a sequence, and whether any local institutional protocol supersedes or supplements the national Guide.
No product, concentration, antiseptic choice, or duration is recommended by this dossier.

## 5. Documentary evidence, clinical interpretation, and approval

**Documentary evidence:** The Guide supports the quoted p. 13 wording; OSHA §1910.1030(d)(2)(vi) supports prompt water flushing without a specified duration. The INRS, Monastir, and ANSI claims remain secondary summaries in this evidence set.
**Clinical interpretation:** Whether these sources apply to the same exposure, anatomical site, first-aid context, and Tunisian practice is a decision for qualified clinical reviewers, not an inference in this report.
**Institutional approval:** No reviewer, clinical decision, credential, signature, approval date, or local protocol confirmation was available or created.

## 6. Academy implications and preservation

- `lesson-immediate-response-boundary` remains unchanged.
- `module-react-immediately-lesson-02` remains a draft; its source-attributed skin wording is not a complete or approved first-aid sequence.
- `module-react-immediately-lesson-03` remains an unresolved placeholder; this dossier does not create its content.
- `module-react-immediately-lesson-04` remains a draft and is unaffected by these questions.
- No production-loader, curriculum-count, review-state, or publication change was made.
- No application source, test, database, navigation, dependency, Android, or existing evidence artifact was modified.
- No tests or builds were run because this was a report-only evidence batch.

## 7. Unresolved evidence and next decision

To close CR-Q02, obtain inspectable original versions of INRS AA 775, the cited CHU Monastir protocol, and the relevant ANSI standard edition/clause; document their exact wording, locator, publication metadata, and intended use.
To close C-1 / CR-01 / CR-04, obtain a written decision from a qualified Tunisian physician or authorized occupational-health reviewer on the exact locally approved skin-care wording and sequence.
Record clinical interpretation and institutional approval separately from source verification, then commission independent bilingual review before any content or lifecycle change.

**No clinical decision or approval was fabricated.**
