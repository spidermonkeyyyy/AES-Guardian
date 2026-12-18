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
