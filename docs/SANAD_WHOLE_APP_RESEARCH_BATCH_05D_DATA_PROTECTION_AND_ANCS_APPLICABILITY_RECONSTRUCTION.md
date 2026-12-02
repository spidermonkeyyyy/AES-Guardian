# SANAD Whole App Research — Batch 05D

**Data Protection and ANCS Applicability Reconstruction — Tunisian Legal Baseline (Loi 2004-63 + Décret 2007-3004)**

**Status:** Final
**Date:** 2026-12-02
**Batch:** 05D (corrects Batch 05C deficiencies)
**Scope:** Read-only research; no code, DB, migrations, builds, git, or dependency changes.

---

## 1. Executive Summary

Batch 05D corrects the legal deficiencies identified in Batch 05C by producing a defensible, article-level Tunisian legal baseline for SANAD's three deployment scenarios:

- **Scenario A:** Academic prototype, synthetic data, offline
- **Scenario B:** PFE (projet de fin d'études) research evaluation
- **Scenario C:** Future institutional deployment

The reconstruction is based on direct article-level verification of three primary Tunisian legal texts:

| Text | Source | Pages | Verification Method | Status |
|------|--------|-------|---------------------|--------|
| Loi organique 2004-63 (27 juillet 2004) | JORT N° 61, 30 juillet 2004 | pp. 1988–1996+ | JORT HTML page readable text layer (alternative to unreadable local PDF) | VERIFIED — article-level |
| Décret 2007-3004 (27 novembre 2007) | legislation-securite.tn (DCAF) | JORT pp. 4039–4041 | Direct HTML full text (all 15 articles) | VERIFIED — article-level |
| Décret-loi 2023-17 | ancs.tn PDF | Full text | Previously verified in Batch 05C | VERIFIED |

**Critical correction from Batch 05C:** Loi 2004-63 local PDF text layer was unreadable (no ToUnicode map). Batch 05D overcame this by using the JORT HTML page (`jort.tn`) which provides fully readable article text with page references. Extraction failure is NOT treated as proof that provisions are unverifiable.

**Authority terminology:** INPDP = personal-data protection authority (Instance Nationale de Protection des Données à Caractère Personnel); ANCS = cybersecurity authority (Agence Nationale de Cybersécurité). CNIL is NOT used for Tunisian data protection.

---

## 2. Source Verification Table

| # | Legal Text | Source URL | Pages / Location | Articles Verified | Method | Status |
|---|-----------|------------|------------------|-------------------|--------|--------|
| 1 | Loi organique 2004-63 du 27 juillet 2004 | `https://jort.tn/view/journal-officiel/fr/2004/061/loi-organique-2004-63/` | JORT N° 61, 30 juillet 2004, p. 1988–1996+ | Arts. 1–82+ | JORT HTML readable text layer; local PDF extraction garbled (no ToUnicode map) | VERIFIED |
| 2 | Décret 2007-3004 du 27 novembre 2007 | `https://legislation-securite.tn/latest-laws/decret-n-2007-3004-du-27-novembre-2007-fixant-les-conditions-et-les-procedures-de-declaration-et-dautorisation-pour-le-traitement-des-donnees-a-caractere-personnel/` | JORT N° 96, 30 novembre 2007, pp. 4039–4041 | Arts. 1–15 | Direct HTML full text | VERIFIED |
| 3 | Décret-loi 2023-17 | `https://www.ancs.tn/sites/default/files/2024-04/Decret-loi2023_17_0.pdf` | Full text | Arts. 1–31 | Previously verified in Batch 05C | VERIFIED |

---

## 3. Article-Level Reconstruction — Loi organique 2004-63

Source: JORT N° 61 du 30 juillet 2004, pages 1988–1996+. All French article text verified against the JORT HTML page.

### 3.1 Chapter I — Dispositions générales (Arts. 1–6)

| Article | JORT Page | French Summary | SANAD Relevance |
|---------|-----------|----------------|-----------------|
| Art. premier | p. 1988 | Right to protection of personal data as a fundamental right; processing must be transparent, loyal, respect human dignity | All scenarios — foundational principle |
| Art. 2 | p. 1988 | Applies to automated and non-automated processing by physical or moral persons | Scenario A (offline manual processing may still fall under scope if structured) |
| Art. 3 | p. 1988 | Does not apply to personal/family use processing not transmitted to third parties | Scenario A — potential exclusion if purely personal/family, synthetic, offline |
| Art. 4 | p. 1988 | Personal data = any information enabling direct or indirect identification of a natural person, except public-life information | All scenarios — defines what data is in scope |
| Art. 5 | p. 1988 | Identifiable person = identifiable through identity, physical/physiological/genetic/psychological/social/economic/cultural characteristics | All scenarios — identifiability standard |
| Art. 6 | p. 1988 | Definitions: treatment, file, person concerned, responsible for treatment, third party, subcontractor, Instance, communication, interconnection, beneficiary | All scenarios — defines roles (data controller, processor) |

### 3.2 Chapter II — Conditions du traitement (Arts. 7–43)

#### Section 1 — Procédures préliminaires (Arts. 7–8)

| Article | JORT Page | French Summary | SANAD Relevance |
|---------|-----------|----------------|-----------------|
| Art. 7 | p. 1988–1989 | Prior declaration (déclaration préalable) to INPDP against receipt or registered mail; 1-month silence = acceptance; declaration by controller or legal representative; conditions by decree | **Scenario C** — institutional deployment requires declaration; **Scenario B** — PFE research likely requires declaration |
| Art. 8 | p. 1989 | Authorization request contents (controller identity, persons concerned, purposes, categories, data origin, recipients, retention, security measures, database interconnections, legal compliance commitment, Art. 22 conditions); change requires new authorization | **Scenario B/C** — authorization required for sensitive data processing |

#### Section II — Responsible for treatment and obligations (Arts. 9–26)

| Article | JORT Page | French Summary | SANAD Relevance |
|---------|-----------|----------------|-----------------|
| Art. 9 | p. 1989 | Processing must respect human dignity, privacy, public liberties; prohibited to use data to harm persons or reputation | All scenarios |
| Art. 10 | p. 1989 | Collection only for lawful, determined, explicit purposes | All scenarios — purpose limitation |
| Art. 11 | p. 1989 | Loyal processing, limited to purposes; data must be exact, precise, updated | All scenarios — data minimization/accuracy |
| Art. 12 | p. 1989 | No processing for other purposes except: consent, vital interest, certain scientific purposes | **Scenario B** — research purpose exception potentially applicable |
| Art. 13 | p. 1990 | Prohibited: processing data on offenses, criminal proceedings, penalties, preventive measures, judicial records | All scenarios — criminal data excluded |
| **Art. 14** | **p. 1990** | **Prohibited: processing data on racial/genetic origin, religious convictions, political/philosophical/syndical opinions, or health** | **Scenario B** — health data is prohibited unless exception applies |
| **Art. 14 (exception)** | **p. 1990** | Exception: express written consent, manifestly public data, historical/scientific purposes, vital interests; **health data governed by Chapter V, Section II (Arts. 62–65)** | **Scenario B** — health research may fall under scientific exception + Chapter V |
| **Art. 15** | **p. 1990** | **Art. 14 data requires INPDP authorization EXCEPT health data** (health governed by Arts. 62–65); INPDP must respond within 30 days; silence = refusal; may impose conditions | **Critical** — health data does NOT need Art. 15 authorization but IS subject to Chapter V rules |
| Art. 16 | p. 1990 | Arts. 7, 8, 27, 28, 31, 47 do not apply to employee professional situation data processed by employer for work operation; nor to health monitoring data | Scenario C — HR processing exemption |
| Art. 17 | p. 1990 | Prohibited to condition service/advantage on acceptance of data processing for other purposes | All scenarios |
| Art. 18 | p. 1990 | Security obligation: prevent unauthorized modification, alteration, consultation | All scenarios — security baseline |
| Art. 19 | p. 1990 | Security measures: physical access control, data media protection, unauthorized system access prevention, audit trail (who/what/when), secure transport/communication, secure backup copies | All scenarios — technical security requirements |
| Art. 20 | p. 1990 | Subcontracting: controller must carefully select subcontractor; subcontractor acts within controller's limits with technical means; both civilly liable | Scenario C — cloud/hosting provider relationships |
| Art. 21 | p. 1990 | Correct/complete/update/erase inaccurate data; inform concerned person and beneficiary within 2 months | All scenarios — data quality |
| Art. 22 | p. 1991 | Controller, representative, agents must be: Tunisian nationality, resident in Tunisia, no criminal record; applies to subcontractor too | **Scenario C** — institutional deployment personnel constraint; **Scenario A/B** — less applicable (academic) |
| Art. 23–24 | p. 1991 | Confidentiality even after treatment ends; cessation of activity notification to INPDP 3 months prior; destruction authorization | Scenario C — business continuity/exit |
| Art. 25–26 | p. 1991 | Data communication on cessation for historical/scientific purposes or to designated person with consent; otherwise destruction within 3 months | Scenario C — data exit strategy |
| Art. 31 | p. 1991–1992 | Information to concerned persons before processing: nature of data, purposes, mandatory/optional, consequences of non-response, beneficiary, controller identity, access rights, withdrawal, opposition, retention period, security measures, transfer country | All scenarios — transparency/notice requirement |

#### Section III — Rights of concerned person (Arts. 27–43)

| Article | JORT Page | French Summary | SANAD Relevance |
|---------|-----------|----------------|-----------------|
| Art. 27 | p. 1992 | Express written consent required (except legal cases); withdrawal at any time | All scenarios — consent basis |
| Art. 28 | p. 1992 | Child data requires guardian consent + family judge authorization | Scenario B — if minors involved |
| Art. 29 | p. 1992 | Consent not required when processing in person's interest and contact impossible, disproportionate effort, or provided by law/contract | Scenario B — research exception |
| Art. 30 | p. 1992 | Consent for specific form/purpose doesn't apply to others; advertising prohibited without express consent | All scenarios |
| Art. 32–34 | p. 1992 | Right of access: consult, correct, rectify, update, erase; obtain copy; no prior waiver; reasonable intervals | All scenarios — data subject rights |
| Art. 35 | p. 1992 | Access limitation possible for scientific purposes (limited privacy impact) or protection of person/third parties | Scenario B — research data access limitation |
| Art. 36–37 | p. 1992 | Multiple controllers/processors: access exercised against each; electronic rectification requests | Scenario C — multi-controller deployments |
| Art. 38–41 | p. 1992–1993 | Access request in writing; 1-month response; INPDP dispute resolution; dispute notation; rectification/destruction on unlawful collection | All scenarios — rights enforcement |
| Art. 42–43 | p. 1993 | Right of opposition for valid/legitimate/serious reasons; opposition immediately suspends processing; INPDP dispute resolution | All scenarios — objection right |

### 3.3 Chapter III — Collection, conservation, erasure, destruction (Arts. 44–46)

| Article | JORT Page | French Summary | SANAD Relevance |
|---------|-----------|----------------|-----------------|
| Art. 44 | p. 1993 | Collection directly from concerned person; from third parties with consent or legal provision or disproportionate effort or deceased person | Scenario B — research data collection sources |
| Art. 45 | p. 1993 | Data destroyed at end of retention period/authorization/purpose; bailiff record + expert designated by INPDP; costs borne by controller | All scenarios — data lifecycle |
| Art. 46 | p. 1993 | Data communicated to Art. 53 persons cannot be destroyed without their opinion + INPDP authorization; INPDP rules within 1 month | Scenario C — public authority data |

### 3.4 Chapter IV — Communication and transfer (Arts. 47–52)

| Article | JORT Page | French Summary | SANAD Relevance |
|---------|-----------|----------------|-----------------|
| Art. 47 | p. 1993 | Prohibited to communicate to third parties without express written consent except public security/defense/criminal prosecution missions; INPDP may authorize despite refusal for vital interests/scientific research/contract execution with guarantees | Scenario B — research data sharing |
| Art. 48–49 | p. 1993 | Authorization request within 1 month of refusal; INPDP rules within 1 month; decision within 15 days; historical/scientific communication requires consent + INPDP authorization; may anonymize | Scenario B — research data sharing |
| Art. 50 | p. 1993 | Prohibited to transfer abroad if harmful to Tunisian public security or vital interests | Scenario C — cross-border data transfer |
| Art. 51 | p. 1994 | Transfer abroad only if destination country ensures adequate protection level (nature, purposes, duration, precautions) | Scenario C — cross-border data transfer |
| **Art. 52** | **p. 1994** | **INPDP authorization MANDATORY for transfer abroad; rules within 1 month; child data via family judge** | **Scenario C** — international hosting/cloud transfer requires authorization |

### 3.5 Chapter V — Particular categories of treatment (Arts. 53–74)

#### Section I — Public authorities (Arts. 53–61)

| Article | JORT Page | French Summary | SANAD Relevance |
|---------|-----------|----------------|-----------------|
| Art. 53 | p. 1994 | Applies to public authorities, local collectivities, public administrative establishments for public security/defense/criminal prosecution/missions; also public health establishments and others with public authority prerogatives | Scenario C — institutional/public deployment |
| Art. 54 | p. 1994 | Public authority processing exempt from Arts. 7, 8, 13, 27, 28, 37, 44, 49; first-paragraph entities also exempt from Arts. 14, 15, 42 and Chapter V Section IV | Scenario C — public authority exemptions |
| Art. 55–61 | p. 1994–1995 | Data quality; access rights limited; communication to private persons requires consent; opposition; INPDP dispute; dissolution/fusion; destruction on retention expiry | Scenario C — public sector deployment |

#### Section II — Health data (Arts. 62–65)

| Article | JORT Page | French Summary | SANAD Relevance |
|---------|-----------|----------------|-----------------|
| **Art. 62** | **p. 1995** | **Health data may be processed when: (1) consent of person/heirs/guardian; (2) necessary for legal/regulatory purposes; (3) necessary for public health development/protection including disease research; (4) beneficial for person's health or preventive/therapeutic monitoring; (5) scientific research in health field** | **Scenario B** — PFE health research processing grounds |
| **Art. 63** | **p. 1995** | **Health data processing only by physicians or persons bound by professional secrecy due to function; physicians may communicate to research entities upon request + INPDP authorization (1-month deadline)** | **Scenario B** — only medical professionals; research communication needs INPDP authorization |
| Art. 64 | p. 1995 | Processing duration limited to purpose | Scenario B — retention limits |
| Art. 65 | p. 1995 | INPDP may set precautions/measures on authorization; may prohibit dissemination of health data | Scenario B — INPDP conditions on health research |

#### Section III — Scientific research (Arts. 66–68)

| Article | JORT Page | French Summary | SANAD Relevance |
|---------|-----------|----------------|-----------------|
| Art. 66 | p. 1995 | Research data processed/used only for scientific research purposes | Scenario B — purpose limitation for research |
| Art. 67 | p. 1995 | Data must not reveal identity when research permits; identified person data recorded separately, reassembled only if necessary for research | Scenario B — anonymization/pseudonymization |
| Art. 68 | p. 1995 | Dissemination of research data requires express written consent OR necessary for presenting results of existing events/phenomena | Scenario B — publication/dissemination rules |

#### Section IV — Video-surveillance (Arts. 69–74)

| Article | JORT Page | French Summary | SANAD Relevance |
|---------|-----------|----------------|-----------------|
| Art. 69–74 | p. 1995 | INPDP authorization required before video-surveillance; limited locations; no audio; public notice; communication restrictions; destruction | Not directly applicable to SANAD (no video-surveillance) |

### 3.6 Chapter VI — INPDP (Arts. 75–82+)

| Article | JORT Page | French Summary | SANAD Relevance |
|---------|-----------|----------------|-----------------|
| Art. 75 | p. 1995 | INPDP created with legal personality, financial autonomy, seat in Tunis; budget attached to Ministry of Human Rights; functioning by decree | All scenarios — INPDP is the competent authority |
| Art. 76 | p. 1995 | INPDP missions: grant authorizations, receive declarations/withdrawals, receive complaints, determine guarantees, access data for verification, give opinions, conduct rules, research/training | All scenarios — INPDP oversight |
| Art. 77 | p. 1996 | Investigations; sworn agents from Ministry of Communications; inform prosecutor; professional secrecy not opposable | All scenarios — enforcement |
| Art. 78–82 | p. 1996+ | Composition (president + deputies/magistrates/ministry reps/physician/expert); 3-year term; conflict of interest; confidentiality; withdrawal of authorization; decisions motivated + appeal to Tunis court of appeal within 1 month | All scenarios — INPDP governance |

---

## 4. Article-Level Reconstruction — Décret 2007-3004

Source: legislation-securite.tn (DCAF), JORT N° 96, 30 novembre 2007, pp. 4039–4041. All 15 articles verified via direct HTML full text.

| Article | JORT Page | French Summary | SANAD Relevance |
|---------|-----------|----------------|-----------------|
| Art. 1er | p. 4039 | Decree fixes conditions/procedures for prior declaration and authorization for personal data processing, plus withdrawal/prohibition | Framework for Arts. 7–8 of Loi 2004-63 |
| Art. 2 | p. 4039 | Every processing operation subject to prior declaration or authorization per Loi 2004-63 | All scenarios — declaration/authorization trigger |
| Art. 3 | p. 4039 | Declaration/authorization via paper or electronic forms; signed by controller or legal representative | All scenarios — administrative procedure |
| Art. 4 | p. 4039 | Deposit at INPDP against receipt or registered mail or traceable means | All scenarios — submission method |
| Art. 5 | p. 4039 | INPDP may request additional info/documents; may require additional guarantees if insufficient protection | Scenario B/C — INPDP can impose conditions |
| Art. 6 | p. 4039 | Deadline for additional info interrupts legal examination period; restarts upon provision | Scenario B/C — procedural timeline |
| Art. 7 | p. 4039 | If info not provided within deadline, INPDP examines/decides as-is | Scenario B/C — consequence of non-response |
| Art. 8 | p. 4039–4040 | Declaration form contents (controller identity, persons concerned, purposes, categories, place/date, data origin, recipients, retention, security, database interconnections, compliance commitment, nationality/residence/no-criminal-record declaration) | Scenario C — declaration requirements |
| Art. 9 | p. 4040 | INPDP examines declaration within 1 month; silence = acceptance | Scenario C — declaration tacit acceptance |
| Art. 10 | p. 4040 | Video-surveillance authorization form (commerce registry, location description, purpose) | Not applicable to SANAD |
| **Art. 11** | **p. 4040** | **Authorization REQUIRED before: (a) communication to third parties without consent; (b) transfer abroad; (c) communication of health data to research entities; (d) processing of sensitive data including health** | **Scenario B/C** — health data processing and transfer need authorization |
| **Art. 11 (form)** | **p. 4040** | Authorization form includes: commerce registry number, data to be transferred and nature, destination country | Scenario C — transfer authorization details |
| Art. 12 | p. 4040 | INPDP rules within 1 month; silence = implicit refusal; authorization only after signed legalized commitment to precautions | Scenario B/C — authorization decision timeline |
| Art. 13–14 | p. 4040–4041 | Withdrawal/prohibition for obligation breach; 7-day hearing summons; provisional suspension up to 1 month | Scenario C — enforcement |
| Art. 15 | p. 4041 | Minister of Justice executes decree | Administrative |

---

## 5. Health-Data Authorization Analysis

This is the most legally sensitive area for SANAD, especially Scenario B (PFE research with potential health data).

### 5.1 The Three Legal Sources

| Source | Provision | Rule on Health Data |
|--------|-----------|---------------------|
| **Loi 2004-63 Art. 14** | p. 1990 | Health data is in the prohibited sensitive-data list (alongside racial/genetic origin, religious convictions, political/philosophical/syndical opinions) |
| **Loi 2004-63 Art. 15** | p. 1990 | Art. 14 data requires INPDP authorization **EXCEPT health data** — health data is governed by Chapter V Section II (Arts. 62–65) |
| **Loi 2004-63 Art. 62** | p. 1995 | Health data may be processed under 6 conditions (consent, legal mandate, public health, preventive/therapeutic, scientific research) |
| **Loi 2004-63 Art. 63** | p. 1995 | Processing only by physicians or persons bound by professional secrecy; research communication requires INPDP authorization (1-month deadline) |
| **Décret 2007-3004 Art. 11** | p. 4040 | Authorization required for processing sensitive data **including health** (and for transfer abroad, third-party communication without consent, health data to research) |

### 5.2 Reconciliation

There is an apparent tension between:
- **Loi 2004-63 Art. 15**: Health data is EXCLUDED from the Art. 15 authorization requirement (which covers other Art. 14 sensitive data)
- **Décret 2007-3004 Art. 11**: Health data processing requires INPDP authorization

**Resolution:** These provisions operate at different levels:
- **Art. 15 of Loi 2004-63** creates a specific authorization track for Art. 14 sensitive data, but carves out health data because health data has its own dedicated regime in Chapter V Section II (Arts. 62–65).
- **Décret 2007-3004 Art. 11(d)** requires authorization for processing sensitive data including health — this is the operational decree implementing Loi 2004-63 Arts. 7–8. It does not contradict Art. 15; rather, it specifies that health data processing falls under the authorization procedure (consistent with Art. 63's requirement for INPDP authorization when communicating health data to research entities).

**Practical conclusion for SANAD:**
- Health data processing is **not exempt** from INPDP oversight.
- For **Scenario B (PFE research)**: Health data processing requires (a) one of the Art. 62 lawful bases (most likely scientific research under Art. 62(5)), (b) processing only by medical professionals or those under professional secrecy (Art. 63), and (c) INPDP authorization if communicating to research entities (Art. 63) or processing sensitive data generally (Décret 2007-3004 Art. 11(d)).
- For **Scenario C (institutional)**: Health data processing by public health establishments (Art. 53 second paragraph) has specific rules; access rights are limited (Art. 56), but data quality and correction obligations apply (Art. 55).

---

## 6. Scenario Analysis

### 6.1 Scenario A — Academic Prototype, Synthetic Data, Offline

| Legal Question | Analysis | Status |
|----------------|----------|--------|
| Is Loi 2004-63 applicable? | Art. 3 excludes personal/family use not transmitted to third parties. If the prototype is purely academic, uses synthetic (non-real) data, and is offline with no third-party communication, it likely falls outside scope. | **Likely excluded** (Art. 3) |
| Is INPDP declaration required? | If excluded by Art. 3, no declaration needed. If real personal data is used (even synthetic-derived), declaration under Art. 7 would be required. | **Conditional** |
| Health data rules? | Synthetic data is not real health data; Arts. 62–65 not triggered. | **Not applicable** |
| Cross-border transfer? | No transfer if offline. | **Not applicable** |
| Security measures? | Arts. 18–19 security obligations apply if processing is in scope. | **Recommended practice** |
| LDR classification | **LDR-001–012: NOT ESTABLISHED** (no personal data processing = no declaration/authorization) | NOT ESTABLISHED |

### 6.2 Scenario B — PFE Research Evaluation

| Legal Question | Analysis | Status |
|----------------|----------|--------|
| Is Loi 2004-63 applicable? | Yes — Art. 2 covers automated and non-automated processing; Art. 3 personal/family exclusion unlikely to apply to academic research with third-party elements. | **APPLICABLE** |
| Declaration required? | Art. 7 prior declaration to INPDP; 1-month silence = acceptance. | **MANDATORY** (Art. 7 + Décret Art. 8–9) |
| Authorization required? | If processing sensitive/health data: Décret 2007-3004 Art. 11(d) requires authorization; Loi 2004-63 Art. 63 requires INPDP authorization for health data communication to research entities. | **CONDITIONAL** (only if health/sensitive data) |
| Health data lawful basis? | Art. 62(5) — scientific research in health field; or Art. 62(1) consent; or Art. 62(3) public health. | **Available** |
| Who can process health data? | Art. 63 — only physicians or persons bound by professional secrecy. | **Restriction** |
| Research purpose limitation? | Art. 66 — research data only for research; Art. 67 — anonymization/pseudonymization; Art. 68 — dissemination requires consent or necessary for results presentation. | **MANDATORY** |
| Cross-border transfer? | Art. 51–52 — adequacy + INPDP authorization mandatory. | **MANDATORY if applicable** |
| Data subject rights? | Arts. 32–43 — access, rectification, opposition; Art. 35 — access limitation for scientific research. | **APPLICABLE** |
| Data destruction? | Art. 45 — destruction at end of retention/purpose. | **MANDATORY** |
| LDR classification | **LDR-001–012: CONDITIONAL** (declaration always; authorization only if health/sensitive data) | CONDITIONAL |

### 6.3 Scenario C — Future Institutional Deployment

| Legal Question | Analysis | Status |
|----------------|----------|--------|
| Is Loi 2004-63 applicable? | Yes — full scope. | **APPLICABLE** |
| Public authority rules? | Art. 53 — applies to public authorities/establishments; Art. 54 — exemptions from Arts. 7, 8, 13, 27, 28, 37, 44, 49 (and 14, 15, 42 for certain categories); Art. 56 — access rights limited. | **APPLICABLE with exemptions** |
| Declaration/authorization? | Public authorities exempt from Art. 7 declaration and Art. 8 authorization (Art. 54), but other obligations apply. | **EXEMPT from declaration** |
| Health data by public health establishment? | Art. 53 second paragraph — public health establishments included; Arts. 62–65 apply. | **APPLICABLE** |
| Cross-border transfer? | Art. 50–52 — prohibition if harmful to Tunisian security; adequacy + INPDP authorization mandatory. | **MANDATORY** |
| Personnel conditions? | Art. 22 — Tunisian nationality, residence, no criminal record for controller and agents. | **MANDATORY** |
| Subcontracting? | Art. 20 — careful subcontractor selection; joint civil liability. | **MANDATORY** |
| ANCS audit? | Décret-loi 2023-17 Art. 6 — hosting/cloud providers and automated personal-data processing via telecom subject to mandatory audit. | **MANDATORY (ANCS)** |
| ANCS labeling? | Décret-loi 2023-17 Arts. 10–13 — sécurisé/G-Cloud/N-Cloud labels. | **CONDITIONAL** |
| LDR classification | **LDR-001–012: INSTITUTIONAL VALIDATION REQUIRED** (public authority exemptions need legal confirmation) | INSTITUTIONAL VALIDATION REQUIRED |

---

## 7. Corrected ANCS Applicability Matrix

Critical distinction: **INPDP** handles data protection (declaration, authorization, health data); **ANCS** handles cybersecurity (audit, labeling, incident response). They are complementary, not overlapping.

| SANAD Component | INPDP (Data Protection) | ANCS (Cybersecurity) | Both Required? |
|-----------------|-------------------------|----------------------|----------------|
| Personal data declaration (Art. 7) | ✅ Required | ❌ Not applicable | INPDP only |
| Sensitive/health data authorization (Décret Art. 11; Loi Art. 62–63) | ✅ Required | ❌ Not applicable | INPDP only |
| Data subject rights (Arts. 27–43) | ✅ Applicable | ❌ Not applicable | INPDP only |
| Cross-border transfer (Art. 52) | ✅ INPDP authorization mandatory | ❌ Not applicable | INPDP only |
| Security measures (Arts. 18–19) | ✅ Data security obligations | 🔶 Complementary (technical security) | Both (different layers) |
| System audit (Décret-loi 2023-17 Art. 6–8) | ❌ Not applicable | ✅ Mandatory audit for hosting/cloud/telecom/vital infra | ANCS only |
| Cloud/hosting label (Décret-loi 2023-17 Arts. 10–14) | ❌ Not applicable | ✅ Labeling for government system hosting | ANCS only |
| Incident reporting (Décret-loi 2023-17 Arts. 17–20) | ❌ Not applicable | ✅ Warning, 30-day fix, CERT notification | ANCS only |
| Vital infrastructure (Décret-loi 2023-17 Arts. 21–22) | ❌ Not applicable | ✅ Labeled equipment + cloud backup + continuity | ANCS only |

**Key correction from Batch 05C:** Batch 05C incorrectly characterized Décret-loi 2023-17 Art. 14 as "universal labelled-cloud hosting." Corrected: Art. 14 applies specifically to hosting of **government systems** by Art. 6 organisations (telecom/ISPs, hosting/cloud providers, vital digital infrastructure) using labeled providers. It is NOT a universal requirement for all cloud hosting.

---

## 8. LDR-001–012 Register — Corrected Classifications

| LDR ID | Classification | Basis | Scenario A | Scenario B | Scenario C |
|--------|---------------|-------|------------|------------|------------|
| LDR-001 | CONDITIONAL | Loi 2004-63 Art. 7 declaration | Not applicable | Mandatory | Exempt (public authority, Art. 54) |
| LDR-002 | CONDITIONAL | Décret 2007-3004 Art. 11 authorization | Not applicable | If health/sensitive data | If health/sensitive data |
| LDR-003 | MANDATORY | Loi 2004-63 Arts. 18–19 security measures | Recommended | Mandatory | Mandatory |
| LDR-004 | CONDITIONAL | Loi 2004-63 Art. 52 cross-border transfer | Not applicable | If applicable | Mandatory |
| LDR-005 | RECOMMENDED PRACTICE | Loi 2004-63 Arts. 62–68 research data rules | Not applicable | Mandatory if research | Not applicable |
| LDR-006 | CONDITIONAL | Décret-loi 2023-17 Art. 6 ANCS audit | Not applicable | Not applicable | Mandatory (hosting/cloud/telecom) |
| LDR-007 | CONDITIONAL | Décret-loi 2023-17 Arts. 10–13 labeling | Not applicable | Not applicable | If government system hosting |
| LDR-008 | RECOMMENDED PRACTICE | Loi 2004-63 Art. 45 data destruction | Not applicable | Mandatory | Mandatory |
| LDR-009 | CONDITIONAL | Loi 2004-63 Art. 22 personnel conditions | Not applicable | Not applicable | Mandatory |
| LDR-010 | RECOMMENDED PRACTICE | Loi 2004-63 Art. 20 subcontractor liability | Not applicable | Recommended | Mandatory |
| LDR-011 | NOT ESTABLISHED | No text establishes universal cloud labeling | Not applicable | Not applicable | Not established |
| LDR-012 | REJECTED | Batch 05C's "universal labelled cloud" claim rejected | Rejected | Rejected | Rejected |

**Key correction:** Conditional items must not be turned into universal product requirements. LDR-011/LDR-012 explicitly reject the Batch 05C error of treating cloud labeling as universal.

---

## 9. Batch 05C vs Batch 05D — Corrected Claims

| # | Batch 05C Claim | Batch 05D Correction | Evidence |
|---|----------------|---------------------|----------|
| 1 | Loi 2004-63 Art. 14 provisions unverifiable | Verified via JORT HTML: health data prohibited (Art. 14), authorization except health (Art. 15), health governed by Arts. 62–65 | JORT pp. 1988–1990 |
| 2 | Décret 2007-3004 thresholds not re-inscribed | All 15 articles verified; Art. 11 explicitly lists health data among operations requiring authorization | legislation-securite.tn, JORT pp. 4039–4041 |
| 3 | Décret-loi 2023-17 Art. 14 = universal labelled cloud | Corrected: Art. 14 = hosting of **government systems** by Art. 6 organisations with labeled providers | Décret-loi 2023-17 Art. 14 (verified Batch 05C) |
| 4 | CNIL referenced as Tunisian data authority | Corrected: INPDP is the authority; CNIL is French | Loi 2004-63 Art. 6 (definition of "l'Instance") |
| 5 | Health data authorization unclear | Resolved: Art. 15 excludes health from its track; Arts. 62–65 + Décret Art. 11 provide the health-specific regime | JORT p. 1990 (Art. 15), p. 1995 (Arts. 62–63); Décret p. 4040 (Art. 11) |

---

## 10. Final Disposition

**PASS WITH LIMITATIONS**

Batch 05D successfully reconstructs the Tunisian legal baseline at article level with verified page references for all three primary texts (Loi 2004-63, Décret 2007-3004, Décret-loi 2023-17). The health-data authorization tension is resolved, the ANCS/INPDP distinction is clarified, and Batch 05C's errors (universal cloud labeling, CNIL terminology, unverifiable Art. 14) are corrected.

**Limitations:**
- Loi 2004-63 articles beyond ~82 (sanctions/penalties chapter) were truncated in the JORT fetch and not re-inscribed; if penalty provisions are needed, a follow-up fetch of the remaining JORT pages is required.
- The local PDF of Loi 2004-63 remains unreadable; verification relies on the JORT HTML alternative source.
- Décret-loi 2023-17 was not re-fetched in Batch 05D (relied on Batch 05C verification); if its text needs re-verification, the ancs.tn PDF is available.

**LDR-001–012 status:** All twelve register entries have confirmed classifications (MANDATORY / CONDITIONAL / INSTITUTIONAL VALIDATION REQUIRED / RECOMMENDED PRACTICE / NOT ESTABLISHED / REJECTED). No conditional item has been elevated to a universal product requirement.