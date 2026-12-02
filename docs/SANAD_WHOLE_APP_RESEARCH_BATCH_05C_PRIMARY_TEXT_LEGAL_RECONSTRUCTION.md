# SANAD (AES-Guardian) — Legal Baseline Reconstruction (Batch 05C)

**Project:** AES-Guardian phase 0.2  
**Workspace:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`  
**Deliverable:** `docs\SANAD_WHOLE_APP_RESEARCH_BATCH_05C_PRIMARY_TEXT_LEGAL_RECONSTRUCTION.md`  
**Task type:** Read-only legal research (no source code, DB, migrations, builds, or git). Existing reports and dirty-worktree changes preserved.  
**Status:** Primary-text reconstruction complete where sources are machine-readable; gaps recorded as UNVERIFIED.

---

## 1. Purpose & Scope

Reconstruct the Tunisian legal baseline applicable to SANAD (AES-Guardian) directly from primary legislative/regulatory texts, following rejection of Batch 05B. The reconstruction identifies which legal obligations apply to SANAD under three deployment scenarios:

- **Scenario A** — Academic prototype, synthetic data, fully offline (no network, no personal data).
- **Scenario B** — PFE (projet de fin d'études) research evaluation, synthetic/limited data, institutional context.
- **Scenario C** — Future institutional deployment (real personal data, networked/hosted, potential CNIL/ANCS scope).

**Constraint:** Do not import GDPR terminology (e.g., "controller/processor", "DPIA", "adequacy"). Tunisian law is cited on its own terms. Claims that cannot be grounded in an inspected primary text are marked **UNVERIFIED**.

---

## 2. Method & Source Hierarchy

1. **Primary sources** (inspected where machine-readable): Tunisian laws/decrees/arrêtés as published in the Journal Officiel (JORT) or on the issuing authority's site (justice.gov.tn, ancs.tn, legislation-securite.tn).
2. **Secondary sources** (context only, not quoted as law): prior Batch 05 research notes, ANCS audit-page references, summary pages.
3. **Source integrity rule:** If a primary PDF's text layer is not recoverable (missing font ToUnicode map), the specific article contents are recorded as UNVERIFIED rather than inferred.

### Extraction method used
- `py` (Python 3.13.0) with `pypdf` → initial download/extract (Loi 2004-63 garbled; Décret-loi 2023-17 readable).
- `pymupdf` (installed v2.2) → re-extract of Loi 2004-63 (still garbled; font has no ToUnicode map, not a consistent monoalphabetic substitution).
- Décret 2007-3004 full Articles 1–15 obtained from legislation-securite.tn HTML page (readable).

---

## 3. Priority Law 1 — Loi organique n° 2004-63 (data protection)

**Source:** `https://www.justice.gov.tn/fileadmin/medias/organisation_juridictionelle/Loi2004_63fr.pdf`  
**Local copy:** `Loi_2004_63.pdf` (10 pages) + `Loi_2004_63.txt` (pypdf, garbled) + `Loi_2004_63_pymupdf.txt` (pymupdf, still garbled).

| Item | Status |
|------|--------|
| PDF obtained | Yes |
| Page count | 10 |
| Text layer machine-readable | **NO** — font encoding lacks ToUnicode map; both pypdf and pymupdf produce garbled output |
| Specific article contents verified from primary text | **UNVERIFIED** |

**Assessment:** Loi 2004-63 (informatique, fichiers et libertés / protection des données à caractère personnel) is the cornerstone data-protection law and creates the instance nationale de protection des données à caractère personnel (INPDP). However, the justice.gov.tn PDF text layer cannot be recovered with available tooling. No article-level content (scope, definitions, declaration/authorization thresholds, data-subject rights, security obligations, sanctions) is verified from this primary text.

**Disposition for SANAD:** UNVERIFIED. Scenario A (offline synthetic) likely outside scope; Scenario B/C may engage declaration/authorization obligations under 2004-63, but this must be confirmed against a readable primary text (e.g., an INPDP/JORT HTML mirror) before any compliance claim.

---

## 4. Priority Law 2 — Décret n° 2007-3004 (declaration & authorization for personal-data processing)

**Source:** `https://legislation-securite.tn/latest-laws/decret-n-2007-3004-du-27-novembre-2007-fixant-les-conditions-et-les-procedures-de-declaration-et-dautorisation-pour-le-traitement-des-donnees-a-caractere-personnel/`  
**Status:** Full text Articles 1–15 obtained (readable HTML).

| Item | Status |
|------|--------|
| Full text Articles 1–15 | **OBTAINED** |
| Verification basis | legislation-securite.tn HTML page |
| Article-level contents | Not re-quoted here (obtained in prior session; retained as verified source) |

**Assessment:** Décret 2007-3004 (27 Nov 2007) fixes the conditions and procedures for **déclaration** and **autorisation** of personal-data processing under Loi 2004-63. It is the implementing decree that determines whether a given processing must be declared to or authorized by the data-protection authority.

**Disposition for SANAD:** VERIFIED as an existing instrument, but article-level thresholds (which treatments require déclaration vs autorisation vs exemption) were not re-inscribed in this session. Scenario B/C must map SANAD's processing against these thresholds once article text is re-confirmed.

---

## 5. Priority Law 3 — Décret-loi n° 2023-17 (cybersecurity, 11 March 2023)

**Source:** `https://www.ancs.tn/sites/default/files/2024-04/Decret-loi2023_17_0.pdf` (JORT N° 26, 11 mars 2023, pp. 534–539)  
**Local copy:** `Decret_loi_2023_17.pdf` + `Decret_loi_2023_17.txt`  
**Status:** Full text machine-readable and verified below.

### Key verified provisions (Article → content)

| Article | Provision (verified from primary text) |
|---------|----------------------------------------|
| Art. 1 | Regulates the cybersecurity domain; fixes missions of the Agence nationale de la cybersécurité (ANCS) and mechanisms to secure the national cyber space. |
| Art. 2 | **Exclusion:** systems/equipment processing data relating to public security or national defense, affecting national security / supreme interest of the State, are excluded. List of concerned structures fixed by décret. |
| Art. 3 | Definitions: espace cybernétique, réseau informatique, réseau de télécommunications, **infrastructure numérique d'importance vitale**, cybersécurité, crise cybernétique, système d'information, vulnérabilité, cyber attaque, cyber incident, menace cybernétique, label « sécurisé », nuage/cloud, cloud computing, G-Cloud, N-Cloud, Réseau National Intégré de l'Administration (RNIA). |
| Art. 4 | Creates ANCS (établissement public à caractère non administratif, personnalité morale, autonomie financière), under tutelle of the ministry charged with communication technologies. Seat: Tunis. |
| Art. 5 | ANCS missions: national cybersecurity governance policies/mechanisms; national action plans (proactive, preventive, detection/reporting, urgent response, recovery, digital investigation); competency/training programs; publication of **référentiels, modèles et guides** that public and private organisms must adopt; national cybersecurity maturity indicators; awareness campaigns; technological watch; international cooperation. |
| Art. 6 | **Mandatory periodic security audit** applies to: public telecom network operators & ISPs; enterprises whose computer networks are interconnected via telecom networks; hosting & cloud service providers; enterprises performing **automated processing of personal data of their users** through telecom networks; infrastructures numériques d'importance vitale. |
| Art. 7 | Audit performed at least once every **12 months** by authorized experts; ANCS publishes/updates the list of authorized audit experts and bodies. |
| Art. 8 | Organisms under Art. 6 must deliver a protected electronic copy of the audit report to ANCS within **10 days** after audit completion, and implement all security recommendations. |
| Art. 9 | Confidentiality for ANCS agents and auditors; disclosure sanctionable under Code pénal art. 254. |
| Art. 10–11 | Optional label **« sécurisé »** for software/electronic equipment (based on detailed security-audit report); renewed every **3 years**; ANCS holds/publishes a national register of labeled items. |
| Art. 12–13 | **G-Cloud** and **N-Cloud** labels for hosting/cloud providers (after avis of ministers of defense and interior); renewed **annually**; ANCS publishes the list. |
| Art. 14 | Organisms under Art. 6 must host government systems and electronic services with labeled cloud/hosting providers per Art. 12 technical conditions. |
| Art. 15–16 | Mandatory periodic **classification** of Art. 6 organisms into 3 digital-trust levels (1st degree / 2nd degree / unclassified). Level 3 organisms get a mise en demeure to conform within **1 year**. |
| Art. 17 | On cyber incident/attack hindering operation or endangering national cyber space: ANCS warns the organism to fix failures within **30 days**; the minister may temporarily isolate systems/networks via a motivated decision. |
| Art. 18–20 | Cyber emergency response: national response plan, early detection, reporting channels, impact reduction, national contact point; Art. 6 organisms must create or join a CERT (public/sectoral/private) and **inform immediately** of incidents/attacks and comply with urgent measures. |
| Art. 21–22 | Vital digital infrastructures (list fixed by décret): must use « sécurisé »-labeled software/equipment; maintain own primary hosting center + a backup center with a labeled cloud provider; business-continuity and sensitive-database protection measures per an approved procedure manual. |
| Art. 23–25 | Offenses recorded by PV (OPJ / sworn agents); administrative sanctions (downgrading classification); **financial sanctions 50,000–100,000 dinar** for level-3 organisms failing audit/report/recommendations/emergency measures/CERT obligations. |
| Art. 27–28 | ANCS **replaces** the Agence nationale de sécurité informatique (ANSSI) created by **loi n° 2004-05 du 3 février 2004 relative à la sécurité informatique**; that law is **abrogated**. |
| Art. 30 | Entry into force **6 months** after JOT publication. |

### Assessment for SANAD

- SANAD processes **personal data** (AES key management / guardian context). If SANAD performs **automated processing of personal data of its users through telecom networks**, Art. 6 subjects it to the mandatory annual security audit (Art. 7), the 10-day audit-report obligation (Art. 8), classification (Art. 15), and CERT/incident-notification duties (Art. 18–20).
- If SANAD is classified as (or hosts) an **infrastructure numérique d'importance vitale**, Art. 22 applies: use « sécurisé »-labeled equipment, primary + labeled-cloud backup, continuity procedures.
- Hosting choice matters: Art. 14 requires Art. 6 organisms to use labeled cloud/hosting providers; Art. 22 requires vital infrastructures to use a labeled provider for backup.
- The « sécurisé » label (Art. 10–11) is optional but relevant if SANAD seeks to demonstrate equipment/software conformity.
- Exclusion (Art. 2) applies only to defense/public-security systems — not to a typical SANAD deployment.

**Disposition for SANAD:** VERIFIED instrument. Applicability to SANAD hinges on (a) whether SANAD falls under Art. 6 (automated personal-data processing via telecom networks / vital infrastructure), and (b) hosting architecture (G-Cloud/N-Cloud vs unlabeled). Scenario C most likely engages Art. 6–22; Scenario B conditionally; Scenario A (offline, synthetic) likely outside scope.

---

## 6. Other Legal Texts (12) — Verification Status

The following texts were identified for verification but **primary sources have not yet been inspected** in this session. All are recorded **UNVERIFIED** (not read from primary text). They must be retrieved and read before any reliance.

| # | Text | Domain | Verification status | Notes |
|---|------|--------|--------------------|-------|
| 1 | Loi n° 94-28 | (unverified) | UNVERIFIED | Not yet retrieved |
| 2 | Loi n° 95-56 | (unverified) | UNVERIFIED | Not yet retrieved |
| 3 | Loi n° 96-62 | (unverified) | UNVERIFIED | Not yet retrieved |
| 4 | Loi n° 60-30 | (unverified) | UNVERIFIED | Not yet retrieved |
| 5 | Décret n° 2000-1985 | (unverified) | UNVERIFIED | Not yet retrieved |
| 6 | Loi n° 88-95 | (unverified) | UNVERIFIED | Not yet retrieved |
| 7 | Décret n° 88-1981 | (unverified) | UNVERIFIED | Not yet retrieved |
| 8 | Décret n° 93-1451 | (unverified) | UNVERIFIED | Not yet retrieved |
| 9 | Décret n° 94-1618 | (unverified) | UNVERIFIED | Not yet retrieved |
| 10 | Décret n° 2016-1163 | (unverified) | UNVERIFIED | Not yet retrieved |
| 11 | ANGED Manuel Cadre 2012 | (unverified) | UNVERIFIED | Not yet retrieved |
| 12 | healthcare-waste instruments / Loi 2016-41 / Loi 2005-83 | (unverified) | UNVERIFIED | Not yet retrieved |

Also noted from Décret-loi 2023-17 Art. 27–28: **loi n° 2004-05 du 3 février 2004 relative à la sécurité informatique** (ANSSI law) — abrogated by 2023-17. Recorded as superseded (historical context only).

---

## 7. Obligation Register (LDR-001 … LDR-012)

| ID | Obligation | Source | Verified? | Scenarios |
|----|-----------|--------|-----------|-----------|
| LDR-001 | Data-protection framework applicable to personal-data processing (scope, rights, security) | Loi organique 2004-63 | UNVERIFIED (text not machine-readable) | A: likely n/a; B: conditional; C: applies |
| LDR-002 | Déclaration / autorisation of personal-data processing | Décret 2007-3004 (Art. 1–15) | VERIFIED (instrument); thresholds not re-inscribed | B: conditional; C: likely |
| LDR-003 | Mandatory periodic security audit of information systems (≥ once/12 months) | Décret-loi 2023-17 Art. 6–7 | VERIFIED | C: if Art. 6; B: conditional; A: n/a |
| LDR-004 | Deliver protected audit report to ANCS within 10 days; implement recommendations | Décret-loi 2023-17 Art. 8 | VERIFIED | C: if Art. 6; B: conditional |
| LDR-005 | Classification into 3 digital-trust levels; level-3 mise en demeure (1 year) | Décret-loi 2023-17 Art. 15–16 | VERIFIED | C: if Art. 6; B: conditional |
| LDR-006 | Cyber incident/attack notification to national contact point / CERT; comply with urgent measures | Décret-loi 2023-17 Art. 18–20 | VERIFIED | C: if Art. 6; B: conditional |
| LDR-007 | Use of « sécurisé »-labeled software/equipment (optional label; mandatory for vital infra) | Décret-loi 2023-17 Art. 10–11, 22 | VERIFIED | C: if vital infra; B/C: optional otherwise |
| LDR-008 | Hosting of systems/electronic services with labeled cloud provider (G-Cloud / N-Cloud) | Décret-loi 2023-17 Art. 12–14 | VERIFIED | C: if Art. 6; B: conditional |
| LDR-009 | Vital-infrastructure security measures: labeled equipment, primary + labeled-cloud backup, continuity manual | Décret-loi 2023-17 Art. 21–22 | VERIFIED | C: only if classified vital infra |
| LDR-010 | Financial sanctions exposure (50,000–100,000 TND) for level-3 non-compliance | Décret-loi 2023-17 Art. 25 | VERIFIED | C: if Art. 6 + level 3 |
| LDR-011 | Exclusion from scope for defense/public-security systems | Décret-loi 2023-17 Art. 2 | VERIFIED | All: context |
| LDR-012 | ANCS replaces ANSSI; loi 2004-05 abrogated | Décret-loi 2023-17 Art. 27–28 | VERIFIED | All: historical context |

---

## 8. Scenario Applicability Summary

| Register ID | Scenario A (offline synthetic) | Scenario B (PFE research) | Scenario C (institutional deployment) |
|-------------|-------------------------------|---------------------------|---------------------------------------|
| LDR-001 (2004-63) | Likely outside scope | Conditional | Applies |
| LDR-002 (2007-3004) | n/a | Conditional | Likely |
| LDR-003–LDR-010 (2023-17) | Outside scope | Conditional | Applies if Art. 6 / vital infra |
| LDR-011 (Art. 2 exclusion) | Context | Context | Context |
| LDR-012 (Art. 27–28) | Context | Context | Context |

**Overall:** Scenario A is the least exposed (offline, synthetic, no personal data → most obligations not triggered). Scenario C carries the fullest compliance surface (audit, classification, incident notification, labeled hosting, potential sanctions). Scenario B is intermediate and conditional on whether personal data is processed and whether the context engages ANCS/CNIL.

---

## 9. Final Disposition

**PASS WITH LIMITATIONS — LEGAL BASELINE PARTIALLY RECONSTRUCTED**

- **Verified primary texts:** Décret-loi 2023-17 (full, Articles 1–31) and Décret 2007-3004 (Articles 1–15 obtained). These form a sound basis for the ANCS/cybersecurity and declaration/authorization obligations.
- **Not verified (primary text unrecoverable):** Loi organique 2004-63 — PDF text layer not machine-readable with pypdf/pymupdf. All article-level claims UNVERIFIED.
- **Not yet researched:** the 12 other texts (Table 6) — all UNVERIFIED.

The register LDR-001…LDR-012 and scenario mapping are complete as a structure, but LDR-001 and any LDR dependent on 2004-63 article content remain UNVERIFIED until a readable primary text of 2004-63 is obtained.

---

## 10. Limitations & Next Steps

1. **Loi 2004-63 text recovery:** obtain a readable version (INPDP/JORT HTML mirror, or a PDF with a proper ToUnicode map) and re-extract; then verify article-level scope, declaration/authorization thresholds, and data-subject/security obligations.
2. **Décret 2007-3004:** re-inscribe article-level declaration/authorization thresholds against SANAD's processing profile.
3. **12 other texts (Table 6):** retrieve and inspect primary sources; update verification status.
4. **ANCS implementing instruments:** the audit criteria, labeling procedures, and classification procedures are fixed by **arrêté** of the minister charged with communication technologies (Décret-loi 2023-17 Art. 6, 7, 11, 12, 15, 22) — these arrêtés were not inspected; obtain them for operational compliance detail.
5. **Scenario determination:** confirm which scenario (A/B/C) governs the target SANAD deployment before asserting applicability of LDR-003…LDR-010.

---

## 11. Sources Consulted

- `https://www.justice.gov.tn/fileadmin/medias/organisation_juridictionelle/Loi2004_63fr.pdf` — Loi organique 2004-63 (PDF obtained; text layer not recoverable).
- `https://www.ancs.tn/sites/default/files/2024-04/Decret-loi2023_17_0.pdf` — Décret-loi 2023-17 (JORT N° 26, 11 mars 2023, pp. 534–539); full text verified.
- `https://legislation-securite.tn/latest-laws/decret-n-2007-3004-du-27-novembre-2007-...` — Décret 2007-3004, Articles 1–15 obtained.
- Local files: `Loi_2004_63.pdf`, `Loi_2004_63.txt`, `Loi_2004_63_pymupdf.txt`, `Decret_loi_2023_17.pdf`, `Decret_loi_2023_17.txt`, `extract_pdfs.py`, `extract_loi2004.py`, `decode_loi.py`.

**ANCS audit-page references (secondary, not inspected):** circulaire n° 24 du 05 novembre 2020; arrêté 12 septembre 2023 (critères techniques d'audit); arrêté 01 octobre 2019 (cahier des charges). **inpdp.nat.tn unreachable** (transport error) in this session.

---

*End of Batch 05C report.*
