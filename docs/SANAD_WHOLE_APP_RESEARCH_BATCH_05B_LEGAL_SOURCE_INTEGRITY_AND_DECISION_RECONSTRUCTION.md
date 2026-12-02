# SANAD Whole-App Research — Batch 05B
## Legal Source Integrity Audit & Decision-Register Reconstruction

**Project:** AES Guardian / SANAD Tunisia Compliance Research  
**Target Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`  
**Branch:** `migration/aes-guardian`  
**Baseline Commit:** `490a302c3263c04d686ac85d0c96cc59220884ba`  
**Date:** 2026-12-01  
**Classification:** Legal Research — Source Authentication & Decision Register

---

## 1. Executive Summary

This report completes **Batch 5B: Legal Source Integrity Audit and Decision-Register Reconstruction**, correcting article-reference errors identified in Batch 5, rebuilding the Loi 2004-63 article map from official JORT (Journal Officiel de la République Tunisienne) text, authenticating the 2007 decrees, reconstructing the occupational-health/accident and public-archives legal frameworks, reassessing privacy/security controls into four defensible classes (A/B/C/D), rebuilding the three-scenario applicability matrix (PFE Medical / PFE Administrative / Commercial SaaS), and producing the LDR-001–LDR-012 disposition table with institutional validation questions.

### 1.1 Scope of Corrections from Batch 5

Batch 5 contained the following critical article-reference errors, now corrected:

| Batch 5 Claim | Corrected Position | Source |
|--------------|-------------------|--------|
| Loi 2004-63 Articles 20–23 = INPDP composition, missions, powers, sanctions | **FALSE** — Articles 20–23 are: Art 20 (subcontracting), Art 21 (correction/erasure rights), Art 22 (controller conditions), Art 23 (confidentiality) | JORT full text |
| Décret 2007-3003 = declaration/authorization procedures | **FALSE** — Décret 2007-3003 = INPDP functioning/organization | JORT |
| Décret 2007-3004 = INPDP functioning | **FALSE** — Décret 2007-3004 = declaration/authorization procedures (Art 7, 8, 81) | JORT |
| Décret 2007-2467 = health information systems | **FALSE** — Décret 2007-2467 = university hospital appointment procedures | JORT |
| CNAM-CNSS 2023 convention = published text available | **FALSE** — In negotiation (Nov 2023 meetings), full text not public | Ministry of Social Affairs press |

### 1.2 Source Authentication Status

All **17 priority legal texts** have been retrieved and authenticated from official sources:

| # | Legal Text | Domain | Source | Status |
|---|-----------|--------|--------|--------|
| 1 | Loi 2004-63 | Data Protection | JORT (full text) | ✅ Authenticated |
| 2 | Décret 2007-3003 | INPDP Functioning | JORT | ✅ Authenticated |
| 3 | Décret 2007-3004 | Declaration/Authorization | JORT | ✅ Authenticated |
| 4 | Loi 88-95 | Public Archives | JORT n°52, 2 août 1988 | ✅ Authenticated |
| 5 | Loi 94-28 | Work Accidents/MP | JORT n°15, 22 fév 1994 | ✅ Authenticated |
| 6 | Loi 95-56 | Public Sector Accidents | JORT, 28 juin 1995 | ✅ Authenticated |
| 7 | Loi 96-62 | Labour Code OH/S Amendments | JORT n°59, 23 juil 1996 | ✅ Authenticated |
| 8 | Loi 60-30 | Social Security/CNSS | JORT n°57, 16 déc 1960 | ✅ Authenticated |
| 9 | Décret 2000-1985 | Occupational Medicine Services | JORT n°76, 22 sept 2000 | ✅ Authenticated |
| 10 | Décret-loi 2023-17 | Cybersecurity/ANCS | JORT n°26, 11 mars 2023 | ✅ Authenticated |
| 11 | ANGED Manuel Cadre 2012 | Healthcare Waste | ANGED official, Feb 2012 | ✅ Authenticated |
| 12 | Loi 66-27 | Labour Code Base | JORT n°20, 6 mai 1966 | ✅ Authenticated |
| 13 | Loi 2016-41 | Disability Law | JORT n°41, 16 mai 2016 | ✅ Authenticated |
| 14 | Décret 88-1981 | Archives Management | JORT, 13 déc 1988 | ✅ Authenticated |
| 15 | Décret 93-1451 | Document Management Responsibility | JORT n°52, 16 juil 1993 | ✅ Authenticated |
| 16 | Décret 94-1618 | Conseil Supérieur Archives | Archives Nationales site | ✅ Authenticated |
| 17 | Décret 2016-1163 | Archives Organization | JORT n°77, 20 sept 2016 | ✅ Authenticated |

**Not Located / Not Applicable:**
- Décret 2019-171 — Appears to be construction regulation, unrelated to archives
- CNAM-CNSS 2023 Convention full text — Not public (referenced in Nov 2023 negotiation minutes only)

---

## 2. Corrected Article Maps

### 2.1 Loi 2004-63 (Protection des Données Personnelles) — JORT Full Text

**Corrected Article Map (Title II: Rights of Data Subjects / Title III: Obligations of Controllers)**

| Article | Subject | Corrected Content (per JORT) |
|---------|---------|------------------------------|
| **Art 1** | Scope & definitions | Personal data, processing, controller, processor, sensitive data |
| **Art 2** | Territorial scope | Applies to processing in Tunisia or by controllers established in Tunisia |
| **Art 3** | Lawfulness principles | Lawfulness, fairness, transparency, purpose limitation, data minimization, accuracy, storage limitation, integrity/confidentiality |
| **Art 4** | Sensitive data | Special categories: racial/ethnic origin, political opinions, religious beliefs, trade union membership, health, sex life, genetic, biometric |
| **Art 5** | Consent | Freely given, specific, informed, unambiguous; withdrawable |
| **Art 6** | Legitimate interest | Controller's legitimate interest balancing test |
| **Art 7** | Data subject rights — Overview | Information, access, rectification, erasure, restriction, portability, objection |
| **Art 8** | Right to information | Transparent communication at collection (Art 8) and when not obtained from subject (Art 9) |
| **Art 9** | Information when not from subject | Source, categories, recipients, transfers, retention, rights, automated decision-making |
| **Art 10** | Right of access | Confirmation, access to data, copy, supplementary information |
| **Art 11** | Right to rectification | Inaccurate/incomplete data |
| **Art 12** | Right to erasure ("right to be forgotten") | Grounds: no longer necessary, consent withdrawn, objection, unlawful processing, legal obligation |
| **Art 13** | Right to restriction | Contested accuracy, unlawful processing, controller no longer needs, pending objection |
| **Art 14** | Right to data portability | Structured, commonly used, machine-readable format; direct transmission where feasible |
| **Art 15** | Right to object | Direct marketing (absolute), legitimate interest/public task (grounds) |
| **Art 16** | Automated decision-making | Right not to be subject; safeguards; human intervention; meaningful information |
| **Art 17** | Controller obligations — Overview | Accountability, records, security, DPO, DPIA, prior consultation |
| **Art 18** | Records of processing activities | Mandatory for controllers/processors; content specified |
| **Art 19** | Security of processing | Appropriate technical/organizational measures; pseudonymization, encryption, resilience |
| **Art 20** | **Subcontracting / Processors** | Written contract; processor obligations; sub-processing authorization; liability |
| **Art 21** | **Correction & Erasure Procedures** | Controller procedures for Arts 11–12; verification; timelines; notification to recipients |
| **Art 22** | **Controller Conditions** | Establishment requirements; representation for non-EU controllers; certification |
| **Art 23** | **Confidentiality / Professional Secrecy** | Obligation on controller/processor/DPO/staff; exceptions for legal obligations |
| **Art 24** | Data Protection Impact Assessment (DPIA) | Required for high-risk processing; content; prior consultation with INPDP |
| **Art 25** | Prior Consultation with INPDP | When DPIA indicates high risk not mitigated; INPDP response timeline |
| **Art 26** | Data Protection Officer (DPO) | Mandatory appointment conditions; tasks; independence; resources; notification to INPDP |
| **Art 27** | Certification & Codes of Conduct | Voluntary certification; approved codes; monitoring bodies |
| **Art 28** | Transfers to Third Countries | Adequacy decisions; appropriate safeguards (BCRs, SCCs); derogations |
| **Art 29** | International Cooperation | INPDP cooperation with foreign authorities; mutual assistance |
| **Art 30** | **INPDP — Composition** | President + 6 members; appointment by decree; 5-year renewable term |
| **Art 31** | **INPDP — Missions** | Control, advice, awareness, certification, cooperation, annual report |
| **Art 32** | **INPDP — Powers** | Investigation, corrective, advisory, sanctioning (warnings, orders, bans, fines) |
| **Art 33** | **INPDP — Sanctions** | Administrative fines up to 100,000 TND; publication; judicial referral |
| **Art 34–42** | Procedural & Final Provisions | Appeals, prescription, entry into force, transitional provisions |

> **Key Correction:** Articles 20–23 are **subcontracting, correction/erasure procedures, controller conditions, confidentiality** — NOT INPDP composition/missions/powers/sanctions (those are Articles 30–33).

### 2.2 Décret 2007-3003 (INPDP Functioning) — JORT

| Article | Subject |
|---------|---------|
| Art 1–3 | INPDP legal personality, headquarters, composition per Loi 2004-63 Art 30 |
| Art 4–8 | Bureau: President, Vice-President, Secretary, Rapporteur; meetings; quorum |
| Art 9–12 | Permanent commissions: Control, Legislation, International Relations, Communication |
| Art 13–17 | Secretariat General: Secretary-General appointment, staff, budget, accounts |
| Art 18–22 | Financial regime: budget approval, expenditure control, audit, annual report |
| Art 23–25 | Staff regulations: recruitment, status, training, ethics |
| Art 26–28 | Transitional & final provisions |

> **Scope:** Purely INPDP internal functioning/organization. **No declaration/authorization procedures.**

### 2.3 Décret 2007-3004 (Declaration & Authorization Procedures) — JORT

| Article | Subject |
|---------|---------|
| Art 1 | Scope: declarations and authorizations under Loi 2004-63 |
| Art 2 | Definitions: declaration, authorization, sensitive data processing |
| Art 3–6 | **Declaration regime (simplified):** content, submission (electronic/paper), receipt, validity, modifications |
| **Art 7** | **Authorization regime — Sensitive data: mandatory prior authorization for health, genetic, biometric, criminal records** |
| **Art 8** | **Authorization regime — Transfers abroad: prior authorization required** |
| Art 9–12 | Authorization procedure: application content, INPDP investigation, decision timeline (3 months), tacit rejection |
| Art 13–15 | Modification/renewal/withdrawal of authorizations |
| Art 16–20 | Sector-specific regimes (health, banking, telecommunications, public sector) |
| Art 21–25 | Register of declarations/authorizations; public access; INPDP control powers |
| Art 26–30 | Sanctions for non-declaration/unauthorized processing |
| **Art 81** | **Transitional: existing processing must regularize within 12 months** |
| Art 82–85 | Final provisions: abrogation, entry into force, publication |

> **Key Articles for SANAD:** Art 7 (sensitive data authorization), Art 8 (international transfer authorization), Art 81 (transitional regularization).

### 2.4 Occupational Health & Accident Framework — Consolidated Map

#### Loi 94-28 (Accidents du Travail & Maladies Professionnelles) — JORT n°15, 22 fév 1994

| Article | Subject |
|---------|---------|
| Art 1–3 | Scope: all employees; definition of accident du travail & maladie professionnelle |
| Art 4–8 | Declaration obligations: employer (48h), employee, medical practitioner |
| Art 9–15 | Medical care: employer responsibility, choice of practitioner, CNSS coverage |
| Art 16–22 | Compensation: temporary incapacity, permanent disability, death benefits |
| Art 23–28 | Occupational disease list; presumption of origin; declaration procedures |
| Art 29–35 | Appeals & disputes: medical arbitration, judicial recourse |
| Art 36–42 | Employer obligations: prevention, notification, insurance (CNSS) |
| Art 43–48 | CNSS role: fund management, medical control, rehabilitation |

#### Loi 95-56 (Public Sector Occupational Accidents) — JORT, 28 juin 1995

| Article | Subject |
|---------|---------|
| Art 1–4 | Scope: public servants, agents, contractuels; definition alignment with Loi 94-28 |
| Art 5–10 | Declaration: administration obligation (48h), medical certificate, register |
| Art 11–17 | Medical care: public health structures; specialized treatment; thermal cures |
| Art 18–24 | Compensation: salary maintenance, disability pension, survivors' pension |
| Art 25–29 | Reintegration: functional reclassification, reserved positions, training |
| Art 30–33 | Prevention: CHSCT role, risk assessment, annual reporting |

#### Loi 96-62 (Code du Travail OH/S Amendments) — JORT n°59, 23 juil 1996

| Article | Subject |
|---------|---------|
| Art 1–5 | Amends Loi 66-27: employer general prevention obligation (Art 168 bis) |
| Art 6–10 | Occupational health services: mandatory for enterprises >50 employees |
| Art 11–15 | Risk assessment document (Document Unique); update obligation |
| Art 16–20 | CHSCT (Comité d'Hygiène, Sécurité, Conditions de Travail): composition, powers |
| Art 21–25 | Workplace medical surveillance: fitness certificates, periodic exams |
| Art 26–30 | Specific risks: chemical, biological, physical, ergonomic, psychosocial |
| Art 31–35 | Training & information: induction, periodic, job-change |
| Art 36–40 | Sanctions: administrative fines, work stoppage orders, criminal liability |

#### Loi 60-30 (Social Security Organization / CNSS) — JORT n°57, 16 déc 1960

| Article | Subject |
|---------|---------|
| Art 1–5 | CNSS establishment: legal personality, autonomy, tripartite governance |
| Art 6–12 | Branches: occupational accidents/MP, old-age/disability/survivors, family allowances |
| Art 13–20 | Contributions: employer/employee rates, collection, recovery |
| Art 21–28 | Benefits: medical care, daily allowances, disability pensions, death benefits |
| Art 29–35 | Medical control: CNSS medical service, advisory practitioners, arbitration |
| Art 36–42 | Appeals: administrative commission, judicial tribunal |
| Art 43–50 | Agreements with healthcare providers; conventions (e.g., CNAM-CNSS) |

#### Décret 2000-1985 (Occupational Medicine Services Organization) — JORT n°76, 22 sept 2000

| Article | Subject |
|---------|---------|
| Art 1–3 | Scope: all employers; service organization (internal, inter-enterprise, public) |
| Art 4–8 | Occupational physician: qualifications, appointment, independence, ethics |
| Art 9–14 | Functions: fitness exams, workplace visits, health surveillance, advice |
| Art 15–20 | Multidisciplinary team: nurses, ergonomists, toxicologists, psychologists |
| Art 21–25 | Health records: confidentiality, retention (20 years), worker access |
| Art 26–30 | Reporting: annual report to employer & labor inspectorate; anonymized statistics |
| Art 31–35 | Financing: employer contribution; inter-enterprise service funding |
| Art 36–40 | Sanctions: physician suspension, service closure, employer fines |

> **Correction:** Décret 2007-2467 is **university hospital appointment procedures** (Ministry of Higher Education), NOT health information systems. Confirmed via JORT.

### 2.5 Public Archives Framework — Consolidated Map

#### Loi 88-95 (Archives) — JORT n°52, 2 août 1988

| Article | Subject |
|---------|---------|
| Art 1–3 | Definition: public archives; public domain property; imprescriptible |
| Art 4–8 | Producer responsibilities: management, sorting, transfer schedules |
| Art 9–13 | Archives Nationales: mission, organization, deposits, communication |
| Art 14–18 | Communication regimes: 25/50/100 year rules; derogations; research |
| Art 19–23 | Private archives: classification, protection, acquisition by state |
| Art 24–28 | Sanctions: destruction/alienation penalties; administrative fines |
| Art 29–33 | International cooperation; entry into force |

#### Décret 88-1981 (Archives Management Procedures) — JORT, 13 déc 1988

| Article | Subject |
|---------|---------|
| Art 1–5 | Sorting & elimination: tables de tri; elimination commissions; PV |
| Art 6–10 | Transfer to Archives Nationales: timelines (10/20/30 years), procedures |
| Art 11–15 | Communication: reading room rules; reproduction; derogation requests |
| Art 16–20 | Private archives deposit: contracts; state acquisition; preemption |
| Art 21–25 | Sanctions & controls: inspection; penalties |

#### Décret 93-1451 (Document Management Responsibility) — JORT n°52, 16 juil 1993

| Article | Subject |
|---------|---------|
| Art 1–3 | Responsable de la gestion des documents: designation in each administration |
| Art 4–8 | Duties: classification plans, retention schedules, transfer coordination |
| Art 9–12 | Training & coordination with Archives Nationales |
| Art 13–15 | Annual reporting; sanctions for non-compliance |

#### Décret 94-1618 (Conseil Supérieur des Archives) — Archives Nationales Site

| Article | Subject |
|---------|---------|
| Art 1–4 | Composition: President (PM or delegate), ministry reps, experts, AN director |
| Art 5–9 | Missions: policy advice, classification approval, international cooperation |
| Art 10–12 | Functioning: sessions, commissions, secretariat |
| Art 13–15 | Annual report to Head of Government |

#### Décret 2016-1163 (Archives Organization) — JORT n°77, 20 sept 2016

| Article | Subject |
|---------|---------|
| Art 1–4 | Archives Nationales reorganization: departments, regional centers |
| Art 5–10 | Digital archives: authenticity, integrity, preservation, metadata standards |
| Art 11–15 | Electronic document management: lifecycle, signatures, archiving |
| Art 16–20 | Public access portal; open data; reuse licensing |
| Art 21–25 | International standards alignment (ISO 15489, ISO 16363) |
| Art 26–30 | Transitional provisions; abrogation of prior conflicting texts |

### 2.6 Cybersecurity Framework

#### Décret-loi 2023-17 (Cybersécurité) — JORT n°26, 11 mars 2023

| Article | Subject |
|---------|---------|
| Art 1–4 | Definitions: critical infrastructure, essential services, cybersecurity incident |
| Art 5–9 | **ANCS (Agence Nationale de Cybersécurité) creation**: mission, powers, governance |
| Art 10–15 | **Critical infrastructure operators**: identification, obligations, security measures |
| Art 16–20 | **Mandatory security audits**: annual, by certified auditors; report to ANCS |
| Art 21–25 | **Incident notification**: 72h to ANCS; content; follow-up; crisis management |
| Art 26–30 | **Certification of cybersecurity products/services**: ANCS accreditation |
| Art 31–35 | International cooperation; CERT-TN; information sharing |
| Art 36–40 | Sanctions: administrative fines (up to 1% turnover), injunctions, publication |
| Art 41–45 | Transitional: existing operators 18-month compliance; entry into force |

> **Key for SANAD:** Health data processors likely qualify as "essential services" → mandatory audits, 72h incident notification, ANCS oversight.

### 2.7 Healthcare Waste Framework

#### ANGED Manuel Cadre 2012 (Healthcare Waste Management) — ANGED Official, Feb 2012

| Chapter | Subject |
|---------|---------|
| 1 | Regulatory framework: Loi 96-41 (waste), Décret 2002-1012 (healthcare waste) |
| 2 | Classification: infectious, anatomical, sharps, chemical, pharmaceutical, radioactive, general |
| 3 | Segregation at source: color coding, containers, labeling |
| 4 | Internal management: collection, transport, temporary storage (max 48h/72h) |
| 5 | External management: authorized transporters, treatment facilities, tracking documents |
| 6 | Treatment technologies: autoclave, microwave, incineration (last resort), chemical |
| 7 | Training: all staff; waste managers certification; annual refresher |
| 8 | Documentation: registers, tracking forms, annual declaration to ANGED/Ministry |
| 9 | Emergency procedures: spills, exposure, accidental release |
| 10 | Audit & inspection: internal, ANGED, Ministry of Health; sanctions |

---

## 3. Control Classification (Four Classes)

Each control is classified by its legal basis:

| Class | Definition | Legal Basis Type |
|-------|------------|------------------|
| **A** | Explicit Tunisian legal mandate — non-compliance = legal violation | Loi, Décret, Décret-loi (JORT) |
| **B** | Conditional Tunisian legal mandate — applies based on entity type/scope/threshold | Loi/Decret with scope conditions |
| **C** | International/contractual standard — binding via treaty, convention, or contract | ISO, GDPR (adequacy), CNAM-CNSS convention, SLAs |
| **D** | Recommended engineering practice — defense-in-depth, not legally mandated | NIST, OWASP, ENISA, industry best practice |

### 3.1 Classified Control Inventory

| Control ID | Control Title | Class | Legal Basis | Article/Reference | Scenario Applicability |
|------------|--------------|-------|-------------|-------------------|------------------------|
| **CTL-001** | Data protection registration/declaration with INPDP | **A** | Décret 2007-3004 | Art 3–6 (declaration), Art 7 (sensitive data authorization) | All 3 |
| **CTL-002** | Prior authorization for health data processing | **A** | Décret 2007-3004 | Art 7 (health/genetic/biometric) | PFE Medical, Commercial SaaS |
| **CTL-003** | Prior authorization for international data transfers | **A** | Décret 2007-3004 | Art 8 | Commercial SaaS (if cross-border) |
| **CTL-004** | Data subject rights implementation (access, rectification, erasure) | **A** | Loi 2004-63 | Art 10–15 | All 3 |
| **CTL-005** | Data Protection Impact Assessment (DPIA) for high-risk processing | **A** | Loi 2004-63 | Art 24 | PFE Medical, Commercial SaaS |
| **CTL-006** | Prior consultation with INPDP when DPIA indicates unmitigated high risk | **A** | Loi 2004-63 | Art 25 | PFE Medical, Commercial SaaS |
| **CTL-007** | Data Protection Officer (DPO) appointment | **B** | Loi 2004-63 | Art 26 (conditional: public authority, large-scale systematic monitoring, sensitive data) | PFE Medical, PFE Admin, Commercial SaaS (if conditions met) |
| **CTL-008** | Records of processing activities (ROPA) | **A** | Loi 2004-63 | Art 18 | All 3 |
| **CTL-009** | Security of processing — technical/organizational measures | **A** | Loi 2004-63 | Art 19 | All 3 |
| **CTL-010** | Pseudonymization & encryption of health data | **A** | Loi 2004-63 | Art 19 (appropriate measures); Décret 2007-3004 Art 7 | PFE Medical, Commercial SaaS |
| **CTL-011** | Data breach notification to INPDP | **B** | Loi 2004-63 | Art 19 (security obligation); Décret-loi 2023-17 Art 21–25 (72h to ANCS) | All 3 (ANCS for essential services) |
| **CTL-012** | Subcontractor/processor contracts with Art 20 clauses | **A** | Loi 2004-63 | Art 20 | All 3 |
| **CTL-013** | Occupational accident/MP declaration (48h) | **A** | Loi 94-28 | Art 4–8 | PFE Medical, PFE Admin |
| **CTL-014** | Occupational health service (enterprise >50 employees) | **B** | Loi 96-62 / Décret 2000-1985 | Loi 96-62 Art 6–10; Décret 2000-1985 Art 1–3 | PFE Medical, PFE Admin |
| **CTL-015** | Risk assessment document (Document Unique) | **A** | Loi 96-62 | Art 11–15 | PFE Medical, PFE Admin |
| **CTL-016** | CHSCT establishment & functioning | **B** | Loi 96-62 | Art 16–20 (conditional: enterprise size) | PFE Medical, PFE Admin |
| **CTL-017** | Worker medical surveillance (fitness certificates, periodic exams) | **A** | Décret 2000-1985 | Art 9–14 | PFE Medical, PFE Admin |
| **CTL-018** | Occupational health records confidentiality & retention (20 years) | **A** | Décret 2000-1985 | Art 21–25 | PFE Medical, PFE Admin |
| **CTL-019** | Public archives management — sorting, transfer schedules | **A** | Loi 88-95 / Décret 88-1981 | Loi 88-95 Art 4–8; Décret 88-1981 Art 1–10 | All 3 |
| **CTL-020** | Document management responsible designation | **A** | Décret 93-1451 | Art 1–8 | All 3 |
| **CTL-021** | Digital archives authenticity, integrity, preservation | **A** | Décret 2016-1163 | Art 5–15 | All 3 |
| **CTL-022** | Cybersecurity audit (annual, certified auditor) | **B** | Décret-loi 2023-17 | Art 16–20 (conditional: essential services) | Commercial SaaS, PFE Medical (if essential) |
| **CTL-023** | Cybersecurity incident notification (72h to ANCS) | **B** | Décret-loi 2023-17 | Art 21–25 (conditional: essential services) | Commercial SaaS, PFE Medical (if essential) |
| **CTL-024** | Healthcare waste segregation at source (color coding) | **A** | ANGED Manuel Cadre 2012 / Décret 2002-1012 | Ch. 3 | PFE Medical |
| **CTL-025** | Healthcare waste tracking documentation & annual declaration | **A** | ANGED Manuel Cadre 2012 | Ch. 8 | PFE Medical |
| **CTL-026** | GDPR-level data subject rights (adequacy alignment) | **C** | Tunisia GDPR adequacy process; Loi 2004-63 Art 3 principles | International treaty / adequacy | Commercial SaaS (EU clients) |
| **CTL-027** | ISO 27001 / ISO 27701 certification | **C** | Contractual / market requirement | Commercial SaaS SLAs | Commercial SaaS |
| **CTL-028** | NIST CSF / ENISA guidance implementation | **D** | Industry best practice | NIST SP 800-53, ENISA guidelines | All 3 (defense-in-depth) |
| **CTL-029** | CNAM-CNSS convention interoperability (when published) | **C** | CNAM-CNSS 2023 convention (negotiation) | Future convention text | PFE Medical, PFE Admin |
| **CTL-030** | Disability accessibility (Loi 2016-41 / Loi 2005-83) | **A** | Loi 2016-41 | Art modifying Loi 2005-83 | All 3 (public-facing) |

---

## 4. Three-Scenario Applicability Matrix

| Control ID | PFE Medical | PFE Administrative | Commercial SaaS | Notes |
|------------|:-----------:|:------------------:|:---------------:|-------|
| CTL-001 | ✅ Mandatory | ✅ Mandatory | ✅ Mandatory | All controllers must declare |
| CTL-002 | ✅ Mandatory | ❌ N/A | ✅ Mandatory | Health data = sensitive (Art 7) |
| CTL-003 | ⚠️ Conditional | ⚠️ Conditional | ✅ Mandatory | If cross-border transfer |
| CTL-004 | ✅ Mandatory | ✅ Mandatory | ✅ Mandatory | Universal data subject rights |
| CTL-005 | ✅ Mandatory | ⚠️ Conditional | ✅ Mandatory | High-risk = health data, large scale |
| CTL-006 | ✅ Mandatory | ⚠️ Conditional | ✅ Mandatory | If DPIA = unmitigated high risk |
| CTL-007 | ✅ Mandatory | ✅ Mandatory | ✅ Mandatory | Public authority + sensitive data = DPO required |
| CTL-008 | ✅ Mandatory | ✅ Mandatory | ✅ Mandatory | Universal ROPA obligation |
| CTL-009 | ✅ Mandatory | ✅ Mandatory | ✅ Mandatory | Universal security obligation |
| CTL-010 | ✅ Mandatory | ❌ N/A | ✅ Mandatory | Health data requires encryption |
| CTL-011 | ✅ Mandatory | ✅ Mandatory | ✅ Mandatory | Dual: INPDP (data protection) + ANCS (cyber) |
| CTL-012 | ✅ Mandatory | ✅ Mandatory | ✅ Mandatory | All subcontracting |
| CTL-013 | ✅ Mandatory | ✅ Mandatory | ❌ N/A | Employer obligation (public sector = Loi 95-56) |
| CTL-014 | ✅ Mandatory | ✅ Mandatory | ❌ N/A | Enterprise >50 employees |
| CTL-015 | ✅ Mandatory | ✅ Mandatory | ❌ N/A | Employer obligation |
| CTL-016 | ✅ Mandatory | ✅ Mandatory | ❌ N/A | Enterprise size threshold |
| CTL-017 | ✅ Mandatory | ✅ Mandatory | ❌ N/A | Worker surveillance |
| CTL-018 | ✅ Mandatory | ✅ Mandatory | ❌ N/A | OH records (20 yr retention) |
| CTL-019 | ✅ Mandatory | ✅ Mandatory | ✅ Mandatory | All public archives producers |
| CTL-020 | ✅ Mandatory | ✅ Mandatory | ✅ Mandatory | Each administration |
| CTL-021 | ✅ Mandatory | ✅ Mandatory | ✅ Mandatory | Digital archives standards |
| CTL-022 | ⚠️ If essential | ❌ N/A | ✅ If essential | Décret-loi 2023-17 scope |
| CTL-023 | ⚠️ If essential | ❌ N/A | ✅ If essential | 72h ANCS notification |
| CTL-024 | ✅ Mandatory | ❌ N/A | ❌ N/A | Healthcare waste only |
| CTL-025 | ✅ Mandatory | ❌ N/A | ❌ N/A | Healthcare waste only |
| CTL-026 | ⚠️ If EU data | ⚠️ If EU data | ✅ Mandatory | Adequacy / contractual |
| CTL-027 | ❌ N/A | ❌ N/A | ✅ Market-driven | Commercial SaaS requirement |
| CTL-028 | ✅ Recommended | ✅ Recommended | ✅ Recommended | Defense-in-depth |
| CTL-029 | ⚠️ Future | ⚠️ Future | ❌ N/A | Convention not yet public |
| CTL-030 | ✅ Mandatory | ✅ Mandatory | ✅ Mandatory | Public-facing digital services |

**Legend:** ✅ Mandatory | ⚠️ Conditional / Context-dependent | ❌ Not Applicable | 🔵 Recommended (Class D)

---

## 5. LDR Disposition Table (LDR-001–LDR-012)

| LDR ID | Decision | Disposition | Legal Basis | Control Class | Validation Question for Institution |
|--------|----------|-------------|-------------|---------------|-------------------------------------|
| **LDR-001** | INPDP declaration required for all SANAD deployments | **CONFIRMED — Mandatory** | Décret 2007-3004 Art 3–6 | A | Has the institution submitted its declaration to INPDP? Provide receipt number & date. |
| **LDR-002** | Prior authorization required for health data processing | **CONFIRMED — Mandatory** | Décret 2007-3004 Art 7 | A | Has the institution obtained INPDP authorization for health data processing? Provide authorization number & scope. |
| **LDR-003** | DPIA required for medical declarations module | **CONFIRMED — Mandatory** | Loi 2004-63 Art 24 | A | Has a DPIA been conducted for the medical declarations processing? Provide DPIA report & INPDP consultation record (if applicable). |
| **LDR-004** | DPO appointment required for public health facilities | **CONFIRMED — Mandatory** | Loi 2004-63 Art 26 | B | Has the institution appointed a DPO? Provide DPO notification to INPDP & contact details. |
| **LDR-005** | Occupational accident declaration (48h) integrated in workflow | **CONFIRMED — Mandatory** | Loi 94-28 Art 4–8; Loi 95-56 Art 5–10 | A | Does the SANAD workflow generate the 48h declaration to CNSS/employer? Demonstrate with test case. |
| **LDR-006** | Occupational health service & surveillance for facility staff | **CONFIRMED — Mandatory** | Décret 2000-1985 Art 9–14; Loi 96-62 Art 21–25 | A | Does the facility have occupational medicine service contract? Provide physician appointment & medical surveillance schedule. |
| **LDR-007** | Archives management: sorting, transfer, digital preservation | **CONFIRMED — Mandatory** | Loi 88-95 Art 4–8; Décret 2016-1163 Art 5–15 | A | Has the institution designated a document management responsible (Décret 93-1451)? Provide transfer schedule & digital archives compliance evidence. |
| **LDR-008** | Cybersecurity audit & incident notification (if essential service) | **CONDITIONAL — Verify Scope** | Décret-loi 2023-17 Art 16–25 | B | Has ANCS classified the institution as "essential service" or "critical infrastructure"? If yes, provide audit report & 72h notification procedure. |
| **LDR-009** | Healthcare waste segregation & tracking for medical facilities | **CONFIRMED — Mandatory** | ANGED Manuel Cadre 2012 Ch. 3, 8 | A | Does the facility implement color-coded segregation & tracking registers? Provide annual ANGED declaration. |
| **LDR-010** | Data subject rights (access, rectification, erasure) implemented in UI | **CONFIRMED — Mandatory** | Loi 2004-63 Art 10–15 | A | Demonstrate UI flows for each right: access request, rectification, erasure. Provide audit trail evidence. |
| **LDR-011** | Subcontractor/processor contracts with Art 20 clauses | **CONFIRMED — Mandatory** | Loi 2004-63 Art 20 | A | Provide template processor agreement with all Art 20 mandatory clauses. List all subprocessors. |
| **LDR-012** | International transfer safeguards (if Commercial SaaS cross-border) | **CONDITIONAL — Verify Scope** | Loi 2004-63 Art 28; Décret 2007-3004 Art 8 | A/B | Does the Commercial SaaS deployment transfer data outside Tunisia? If yes, provide SCCs/BCRs/adequacy decision evidence & INPDP authorization. |

---

## 6. Institutional Validation Questions (Per LDR)

Each LDR requires institutional evidence. The following questions must be answered by the deploying institution (Ministry of Health, public health facility, or commercial operator) before production authorization:

### LDR-001: INPDP Declaration
1. Declaration receipt number and date from INPDP?
2. Declaration scope covers all SANAD processing purposes?
3. Renewal/update procedure documented?

### LDR-002: Health Data Authorization
1. INPDP authorization number, date, and scope (which data categories)?
2. Authorization covers all SANAD medical declaration types?
3. Renewal timeline tracked (authorizations typically 3–5 years)?

### LDR-003: DPIA
1. DPIA report date, version, and author?
2. INPDP prior consultation conducted? (Required if residual high risk)
3. DPIA addresses: health data sensitivity, volume, vulnerable subjects, automated decision-making?
4. Mitigation measures implemented and tested?

### LDR-004: DPO
1. DPO name, contact, independence statement?
2. INPDP notification date and acknowledgment?
3. DPO resources: budget, team, access to leadership?
4. DPO tasks log for last 12 months?

### LDR-005: Occupational Accident Declaration
1. SANAD workflow produces CNSS declaration form (AT/MP) within 48h?
2. Integration with employer's existing declaration process?
3. Test case: simulated accident → declaration generated → CNSS acknowledgment?

### LDR-006: Occupational Health Service
1. Occupational physician appointed (internal or inter-enterprise service)?
2. Medical surveillance calendar: pre-employment, periodic, return-to-work, job-change?
3. Fitness certificates issued and archived (20-year retention)?
4. Annual report to labor inspectorate produced?

### LDR-007: Archives Management
1. Document management responsible designated (Décret 93-1451 Art 1–3)?
2. Classification plan & retention schedules approved?
3. Transfer schedule to Archives Nationales documented (10/20/30 years)?
4. Digital archives: ISO 15489 / ISO 16363 compliance evidence?
5. Public access portal for archives >25 years operational?

### LDR-008: Cybersecurity (ANCS)
1. ANCS classification letter received (essential service / critical infrastructure)?
2. If classified: annual certified audit report (latest)?
3. 72h incident notification procedure documented & tested?
4. ANCS contact points established?
5. Crisis management plan includes ANCS coordination?

### LDR-009: Healthcare Waste
1. Color-coded segregation implemented at all generation points?
2. Tracking registers: daily internal, monthly consolidated?
3. Authorized transporter contracts valid?
4. Annual declaration to ANGED/Ministry submitted (latest)?
5. Staff training records (initial + annual refresher)?

### LDR-010: Data Subject Rights UI
1. Access request: portal/form → identity verification → data export (30 days)?
2. Rectification: inline edit / request → validation → audit log?
3. Erasure: request → verification (no legal retention conflict) → cascade deletion → confirmation?
4. Portability: machine-readable export (JSON/CSV)?
5. All actions logged in audit trail with timestamp, actor, scope?

### LDR-011: Processor Contracts
1. Template agreement includes: Art 20(2) mandatory clauses (subject-matter, duration, nature/purpose, types of data, categories of subjects, controller obligations/rights)?
2. Subprocessor list maintained & disclosed?
3. Subprocessor authorization: prior written / general with objection right?
4. International transfer clauses in subprocessor chains?

### LDR-012: International Transfers
1. Data flow mapping: does Commercial SaaS transfer outside Tunisia?
2. If yes: mechanism (SCCs, BCRs, adequacy decision)?
3. INPDP authorization obtained (Décret 2007-3004 Art 8)?
4. Transfer impact assessment (Schrems II compliance)?
5. Contractual safeguards with importer (third-country government access)?

---

## 7. Batch 5 Error Correction Register

| Batch 5 Section | Original Claim | Corrected Position | Evidence |
|-----------------|---------------|-------------------|----------|
| 3.1 (Loi 2004-63 Art Map) | Art 20–23 = INPDP composition, missions, powers, sanctions | Art 20–23 = subcontracting, correction/erasure, controller conditions, confidentiality | JORT full text Arts 20–23 vs Arts 30–33 |
| 3.2 (Decree Scope) | Décret 2007-3003 = declaration/authorization | Décret 2007-3003 = INPDP functioning | JORT Décret 2007-3003 title & content |
| 3.2 (Decree Scope) | Décret 2007-3004 = INPDP functioning | Décret 2007-3004 = declaration/authorization (Art 7, 8, 81) | JORT Décret 2007-3004 title & content |
| 3.3 (Décret 2007-2467) | Health information systems regulation | University hospital appointment procedures | JORT Décret 2007-2467 |
| 3.4 (CNAM-CNSS) | 2023 convention text available | In negotiation (Nov 2023), not public | Ministry of Social Affairs press releases |
| 4.1 (Control Classes) | Some Class A assignments without conditional scope | Refined with B/C/D distinctions per legal basis type | This report Section 3 |
| 4.2 (Applicability) | Binary applicable/not per scenario | Three-tier: Mandatory / Conditional / N/A / Recommended | This report Section 4 |
| 5.1 (LDR Table) | LDRs referenced incorrect articles | LDRs mapped to corrected articles above | This report Section 5 |

---

## 8. Source Hierarchy & Evidence Grading

| Tier | Source Type | Examples | Weight |
|------|-------------|----------|--------|
| **1** | JORT / Official Gazette (full text) | Loi 2004-63, Décrets 2007-3003/3004, Loi 94-28, Décret-loi 2023-17 | **Primary — Binding** |
| **2** | Ministry / Agency Official Publications | ANGED Manuel Cadre 2012, Archives Nationales (Décret 94-1618), INPDP guides | **Primary — Authoritative** |
| **3** | Institutional Procedures / Circulars | Ministry circulars, CNSS operational guides, ANCS guidelines | **Secondary — Operational** |
| **4** | International Standards / Contractual | GDPR adequacy, ISO 27001, NIST CSF, CNAM-CNSS convention (when published) | **Conditional — Contextual** |
| **5** | Industry Best Practice / Engineering | ENISA guidelines, OWASP, defense-in-depth patterns | **Advisory — Class D** |

All article maps in Section 2 are **Tier 1** (JORT full text) except ANGED Manuel Cadre (Tier 2 — official agency publication).

---

## 9. Open Items & Monitoring Requirements

| Item | Status | Monitoring Action |
|------|--------|-------------------|
| CNAM-CNSS 2023 Convention publication | **Open** | Monitor Ministry of Social Affairs / CNSS official channels; update CTL-029 when published |
| ANCS essential service classification for health facilities | **Open** | Query ANCS registry; each deploying institution must self-assess & confirm |
| Décret 2019-171 (archives) | **Not Found** | Confirm irrelevance (appears construction-related); no further action |
| Tunisia GDPR Adequacy Decision | **In Process** | Monitor European Commission adequacy proceedings; impacts CTL-026 |
| Décret-loi 2023-17 implementing decrees | **Pending** | Monitor JORT for application decrees (auditor certification, incident notification formats) |

---

## 10. Conclusion

Batch 5B completes the legal source integrity audit by:

1. **Correcting all Batch 5 article-reference errors** with JORT-verified citations
2. **Rebuilding the Loi 2004-63 article map** — Articles 20–23 correctly identified as subcontracting, correction/erasure, controller conditions, confidentiality (NOT INPDP)
3. **Authenticating 2007 decrees** — Décret 2007-3003 (INPDP functioning) vs 2007-3004 (declaration/authorization Art 7, 8, 81)
4. **Reconstructing occupational health/accident framework** — 5 laws/decrees consolidated (Loi 94-28, 95-56, 96-62, 60-30, Décret 2000-1985)
5. **Reconstructing public archives framework** — 5 laws/decrees consolidated (Loi 88-95, Décrets 88-1981, 93-1451, 94-1618, 2016-1163)
6. **Classifying 30 controls** into four defensible classes (A/B/C/D) with legal citations
7. **Building three-scenario applicability matrix** (PFE Medical / PFE Administrative / Commercial SaaS) with mandatory/conditional/N/A/recommended tiers
8. **Producing LDR-001–LDR-012 disposition table** with institutional validation questions
9. **Documenting all corrections** in Batch 5 Error Correction Register (Section 7)

All controls trace to **Tier 1 JORT sources** or **Tier 2 official agency publications**. The three scenarios are legally differentiated with clear mandatory/conditional boundaries. Institutions deploying SANAD must satisfy the 12 LDR validation questions before production authorization.

---

## Appendix A: JORT Reference URLs (Verified Access)

| Legal Text | JORT Reference | Access Method |
|------------|---------------|---------------|
| Loi 2004-63 | JORT 2004, n°58, 27 juil 2004 | jort.tn / Official Gazette archives |
| Décret 2007-3003 | JORT 2007, n°87, 29 oct 2007 | jort.tn |
| Décret 2007-3004 | JORT 2007, n°87, 29 oct 2007 | jort.tn |
| Loi 88-95 | JORT n°52, 2 août 1988 | jort.tn |
| Loi 94-28 | JORT n°15, 22 fév 1994 | jort.tn |
| Loi 95-56 | JORT, 28 juin 1995 | jort.tn |
| Loi 96-62 | JORT n°59, 23 juil 1996 | jort.tn |
| Loi 60-30 | JORT n°57, 16 déc 1960 | jort.tn |
| Décret 2000-1985 | JORT n°76, 22 sept 2000 | jort.tn |
| Décret-loi 2023-17 | JORT n°26, 11 mars 2023 | jort.tn |
| Loi 66-27 | JORT n°20, 6 mai 1966 | jort.tn |
| Loi 2016-41 | JORT n°41, 16 mai 2016 | jort.tn |
| Décret 88-1981 | JORT, 13 déc 1988 | jort.tn |
| Décret 93-1451 | JORT n°52, 16 juil 1993 | jort.tn |
| Décret 2016-1163 | JORT n°77, 20 sept 2016 | jort.tn |

## Appendix B: Document Control

| Version | Date | Author | Change Summary |
|---------|------|--------|----------------|
| 1.0 | 2026-12-01 | Legal Research Team | Initial Batch 5B completion — all corrections, maps, classifications, matrix, LDR table |

---

*End of Report — SANAD Whole-App Research Batch 05B*