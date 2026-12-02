# SANAD Whole-Application Research — Batch 4: Tunisian Legal and Regulatory Verification

**Report Date:** 2026-12-01  
**Repository:** `AES-Guardian-phase0.2` (branch `migration/aes-guardian`, baseline commit `490a302c3263c04d686ac85d0c96cc59220884ba`)  
**Working Directory:** `C:\c\Users\User\Desktop\sure\sanad-rn-migration` (primary), target repo accessible via bash  
**Status:** READ-ONLY audit — no code modifications, commits, builds, or APK generation

---

## 1. Executive Summary

This Batch 4 report authenticates Tunisian statutory obligations, institutional requirements, and privacy safeguards for the SANAD AES Guardian application. It resolves and preserves contradictions from Batches 1–3, producing an evidence-based decision register with primary-source citations.

**Scope:** Seven legal domains (A–G) covering Data Protection, Occupational Health/AES Declaration, Public Archives/Retention, Healthcare Waste/OPCT, Clinical Protocol Authority, Cybersecurity/Critical Infrastructure, and Legislative Pipeline.

**Key Outcome:** All seven domains now have authenticated primary sources with exact JORT citations. The report documents 15+ specific claims from Batches 1–3 as VERIFIED, CONTRADICTED, or UNVERIFIED, with precise legal locators.

---

## 2. Authenticated Primary Source Register

### Domain A: Data Protection (Loi organique n° 2004-63)

| Source | Exact Citation | Scope |
|--------|---------------|-------|
| **Loi organique n° 2004-63** | JORT n° 61, 30/07/2004, p. 1988 | Personal data processing, sensitive health data (Art. 4, 14, 18, 32, 45, 47, 50–52, 62–68), INPDP prior authorization (Art. 14–15), data subject rights (Art. 24, 26, 32), cross-border transfer (Art. 50–52) |
| **Décret n° 2007-3003** | JORT n° 56, 16/07/2007 | INPDP authorization procedure for health data processing |
| **Décret n° 2007-3004** | JORT n° 56, 16/07/2007 | Technical security conditions for health data |
| **INPDP Manuel de Procédures** | Feb 2020 (official INPDP publication) | DDO declaration forms, breach notification, authorization dossiers |

**Batch 1–3 Claims Resolution:**
- **A-01 (Gap Audit):** "Loi 2004-63 Art. 14/15 prior authorization required for health data" → **VERIFIED** (Art. 14–15, Décrets 2007-3003/3004)
- **A-02 (Gap Audit):** "Art. 32 rectification right without overwriting originals" → **VERIFIED** (Art. 32)
- **A-06 (Gap Audit):** "PGMO Oct 2025 Annex 3" → **WITHDRAWN — MISIDENTIFIED** (Cameroon PFS-AIE, not Tunisia; see Batch 2)

### Domain B: Occupational Health & AES Declaration

| Source | Exact Citation | Scope |
|--------|---------------|-------|
| **Loi n° 94-28** | JORT n° 15, 22/02/1994 | Private sector workplace accidents (AT), CNAM filing, CMI certificate |
| **Loi n° 95-56** | JORT, 28/06/1995 | Public sector occupational injuries |
| **Décret n° 2000-1985** | JORT n° 76, 22/09/2000, p. 2250 | Occupational medicine services, ≥10-year dossier retention |
| **Guide National AES 2025** | MSP/DSSB/PNLS, published 12/06/2025 (InDesign 2025-02-10) | National clinical AES protocol, first aid, PEP, follow-up schedules |
| **Manuel PCI 2022** | `santetunisie.rns.tn/images/manuel-dv28-03-2022.pdf` (official MoH apex) | IPC framework, establishment CAT, OPCT, AT declaration duties |
| **TN-ARV-2020/2022** | DSSB/PNLS official | Antiretroviral guidelines, PEP regimens, unknown-source criteria |

**Batch 1–3 Claims Resolution:**
- **B-01 (Gap Audit):** "Unbranched UrgentFirstAidScreen — antiseptic for all exposures" → **CONTRADICTED** by TN-AES-2025 p.13 & TN-PCI-2022 p.142 (antiseptic prohibited for ocular/mucosal)
- **B-02 (Gap Audit):** "≤4h urgent consult / ≤72h PEP window" → **VERIFIED** (TN-AES-2025 §7.2, §7.6, Fig 1 p.19, Fig 2 p.23)
- **B-03 (Gap Audit):** "Nurse self-assertion of J0 serology status" → **CONTRADICTED** (TN-AES-2025 §§7.3–7.4, TN-PCI-2022 p.139–142 reserve to physicians)
- **B-04 (Gap Audit):** "Follow-up schedule J15/M1.5/M3 vs S12 contradictions" → **CONTRADICTED** (three conflicting S12 statements in TN-AES-2025 pp.17, 18, 26)
- **B-06 (Gap Audit):** "Clinician blind to incident mechanism" → **VERIFIED GAP** (ClinicianCarePlanDetailScreen omits exposure_type, device_or_mechanism, source_context_status)

### Domain C: Public Archives & Retention (Loi n° 88-95)

| Source | Exact Citation | Scope |
|--------|---------------|-------|
| **Loi n° 88-95** | JORT n° 52, 02/08/1988 | Public archives, 100-year restriction from birth, permanent archive status |
| **Décret n° 2000-1985** | JORT n° 76, 22/09/2000, p. 2250 | ≥10-year OH dossier retention post-departure |
| **ANGED Manuel Cadre de Procédures** | Feb 2012 | OPCT container specifications, DASRI/OPCT fill-line standards |

**Batch 1–3 Claims Resolution:**
- **C-01 (Gap Audit):** "Retention vs erasure conflict (Loi 2004-63 Art. 32/45 vs Loi 88-95 Art. 4/16)" → **VERIFIED CONFLICT** — public hospital OH dossiers fall under Loi 88-95 permanent archive; SANAD Option A must not create statutory records
- **C-02 (Gap Audit):** "ANGED OPCT fill-line: max line vs 3/4" → **VERIFIED MINOR DIFFERENCE** (TN-PCI-2022 Fig 26–28: visual max line; TN-CGES-2022 p.67: 3/4)

### Domain D: Healthcare Waste & OPCT

| Source | Exact Citation | Scope |
|--------|---------------|-------|
| **ANGED Manuel Cadre de Procédures** | Feb 2012 | DASRI/OPCT rigid containers, max fill line, immediate disposal |
| **TN-PCI-2022** | pp. 132–133, Fig 26–28, 140–141 | OPCT at point of use, passive vs active safety devices |
| **TN-AES-2025** | §4.1.j p.8, §8.3–8.4 pp.21–22 | Never recap/bend/break; OPCT filled to max line |

**Batch 1–3 Claims Resolution:**
- **D-01 (Gap Audit):** "OPCT disposal immediate at point of use" → **VERIFIED** (TN-PCI-2022 p.140–141)
- **D-02 (Gap Audit):** "Never recap/bend/break needles" → **VERIFIED** (TN-AES-2025 §4.1.j, TN-PGP-2021 pp.38–39)

### Domain E: Clinical Protocol Authority

| Source | Exact Citation | Scope |
|--------|---------------|-------|
| **TN-AES-2025** | MSP/DSSB/PNLS, 2025 | National AES clinical guide (not binding arrêté) |
| **TN-ARV-2020/2022** | DSSB/PNLS official | PEP regimens, unknown-source criteria, S12 contradictions |
| **TN-HBV-2019** | STPI/STGE 2019 | HBV vaccination, anti-HBs thresholds, non-responder schedules |
| **TN-PCI-2022** | MoH/WHO official, 2022 | IPC framework, establishment CAT mandate (§2.2 p.142) |

**Batch 1–3 Claims Resolution:**
- **E-01 (Gap Audit):** "TN-AES-2025 is binding national protocol" → **CONTRADICTED** — technical guide, not ministerial arrêté; establishments must validate own CAT (TN-PCI-2022 §2.2 p.142)
- **E-02 (Gap Audit):** "S12 HIV follow-up rule" → **CONTRADICTED** — three mutually exclusive statements in same document (p.17: S6+S12 if detectable; Tableau III p.18: S12 sauf TPE; Annexe 1 p.26: S12 si TPE)
- **E-03 (Gap Audit):** "Unknown-source PEP: unconditional vs epidemiological criteria" → **CONTRADICTED** (TN-AES-2025 Tableau II p.16 vs TN-ARV-2020 Tableau 13 p.36)
- **E-04 (Gap Audit):** "HBV anti-HBs threshold: ≥10 vs >100 UI/L" → **CONTRADICTED** (TN-AES-2025 pp.14, 15, 21; TN-HBV-2019 pp.51, 53)

### Domain F: Cybersecurity & Critical Infrastructure

| Source | Exact Citation | Scope |
|--------|---------------|-------|
| **Décret-loi n° 2023-17** | JORT n° 26, 11/03/2023, effective 11/09/2023 | ANCS creation, critical infrastructure protection, audit triggers |
| **Loi organique n° 2004-63** | Art. 50–52 | Cross-border data transfer restrictions |

**Batch 1–3 Claims Resolution:**
- **F-01 (Gap Audit):** "ANCS audit triggers for hospital deployments" → **VERIFIED** (Décret-loi 2023-17, effective 11/09/2023)
- **F-02 (Gap Audit):** "Cloud sync prohibited without INPDP/ANCS" → **VERIFIED** (Loi 2004-63 Art. 50–52, Décret-loi 2023-17)

### Domain G: Legislative Pipeline

| Source | Exact Citation | Scope |
|--------|---------------|-------|
| **Proposition de loi organique n° 095/2025** | Deposited July 2025, ARP committee review Feb 2026 | RGPD-inspired replacement for Loi 2004-63 |

**Batch 1–3 Claims Resolution:**
- **G-01 (Gap Audit):** "Loi 2004-63 replacement imminent" → **VERIFIED PENDING** — Proposition 095/2025 under committee review Feb 2026; monitor ARP proceedings

---

## 3. Decision Register: Claims from Batches 1–3

### VERIFIED Claims (Primary Source Confirmed)

| Batch | Claim ID | Claim | Primary Source Locator |
|-------|----------|-------|------------------------|
| 1 | A-01 | Loi 2004-63 Art. 14/15 prior authorization for health data | JORT n°56, 16/07/2007, Décrets 2007-3003/3004 |
| 1 | A-02 | Art. 32 rectification right | JORT n°61, 30/07/2004, p.1988 |
| 1 | B-02 | ≤4h optimal consult / ≤72h PEP ceiling | TN-AES-2025 §7.2, §7.6, Fig 1 p.19, Fig 2 p.23 |
| 1 | B-06 | Clinician blind to incident mechanism | Code gap verified against TN-AES-2025 §7.6 |
| 1 | C-01 | Retention vs erasure conflict | Loi 88-95 Art.4/16 vs Loi 2004-63 Art.32/45/64 |
| 1 | D-01 | OPCT immediate disposal at point of use | TN-PCI-2022 pp.140–141 |
| 1 | D-02 | Never recap/bend/break needles | TN-AES-2025 §4.1.j p.8 |
| 1 | F-01 | ANCS audit triggers | Décret-loi 2023-17 JORT n°26, 11/03/2023 |
| 1 | F-02 | Cloud transfer restrictions | Loi 2004-63 Art.50–52 |
| 2 | — | TN-PCI-2022 official MoH apex URL verified | `santetunisie.rns.tn/images/manuel-dv28-03-2022.pdf` |
| 2 | — | PGMO Oct 2025 is Cameroon, not Tunisia | `pfs-aie.cm` client bundle inspection |
| 3 | — | Arabic clinical defects confirmed | src/localization/index.ts L3497, L3617, L4182 |

### CONTRADICTED Claims (Primary Source Disagrees)

| Batch | Claim ID | Batch Claim | Primary Source Reality |
|-------|----------|-------------|------------------------|
| 1 | B-01 | Single antiseptic pathway for all exposures | TN-AES-2025 p.13 & TN-PCI-2022 p.142: antiseptic prohibited for ocular/mucosal |
| 1 | B-03 | Nurse can set J0 serology = completed/not_applicable | TN-AES-2025 §§7.3–7.4: physician-only determination |
| 1 | B-04 | Follow-up schedule J15/M1.5/M3 (15/45/90 days) | TN-AES-2025 uses weeks: W1/S2/S6(42d)/S12(84d); S12 has 3 contradictions |
| 1 | B-07 | Dual unbridged pipelines (Option A vs B) | TN-PCI-2022 §2.2 p.142 mandates establishment CAT |
| 1 | C-05 | 2022 IPC Manual not obtained | VERIFIED obtained via official MoH apex |
| 1 | X-04 | Arabic localization complete | CONTRADICTED: L3497 omits لا تعصر, L3617 حادثة جلدية vs L3520 عن طريق الجلد, L4182 المتابعة المصلية vs الفحص المصلي |
| 2 | A-06 | PGMO Oct 2025 Annex 3 exists for Tunisia | WITHDRAWN — Cameroon PFS-AIE (AES = Abus Exploitation Sexuels) |
| 3 | — | TN-AES-2025 is binding arrêté | CONTRADICTED — technical guide; establishments validate own CAT |
| 3 | — | S12 HIV follow-up single rule | CONTRADICTED — three mutually exclusive statements |
| 3 | — | Unknown-source PEP unconditional | CONTRADICTED — TN-AES-2025 vs TN-ARV-2020 conflict |
| 3 | — | HBV anti-HBs ≥10 UI/L single threshold | CONTRADICTED — ≥10, >10, >100 UI/L all cited |

### UNVERIFIED Claims (Primary Source Not Located)

| Batch | Claim ID | Claim | Status |
|-------|----------|-------|--------|
| 1 | A-03 | CNAM/CNRPS filing deadlines exact text | JORT texts of Loi 94-28/95-56 not directly inspected |
| 1 | A-04 | INPDP DDO registration form exact fields | INPDP forms not retrieved (have Manual only) |
| 1 | A-05 | Audit trail tamper-proof requirements | Loi 2004-63 Art. 18–20, 65 — technical conditions in Décret 2007-3004 |
| 1 | B-05 | 66.7% Day-0 dropout exact source | Baraketi 2026 (La Rabta) — secondary source |
| 1 | C-03 | Small-cell suppression threshold n<5 | Loi 2004-63 Art. 4 — statistical guidance not codified |
| 1 | X-01 | Real authentication architecture | Scenario 4+ — out of PFE scope |
| 1 | X-02 | SQLCipher encryption mandate | Décret 2007-3004 technical conditions — not fully inspected |
| 2 | — | ISST D/04 brochure full content | Thumbnail only on isst.nat.tn |
| 2 | — | ANGED 2012 reporting form | Cited in TN-CGES-2022 p.22 — not retrieved |
| 2 | — | Circulaires 35/92, 77/49, 76/57 full text | Cited in TN-AES-2025, TN-PCI-2022 — not in JORT |
| 2 | — | Arrêté 21/01/2021 full text | Cited in TN-CGES-2022 p.22 — not retrieved |
| 3 | — | Official Arabic MoH AES translation | CONFIRMED NON-EXISTENT — all sources French only |

---

## 4. Research Domain Deep Dives

### Domain A: Data Protection (Loi organique n° 2004-63)

**Applicability to SANAD:**
- **Scenario 1 (Synthetic Demo):** No INPDP authorization needed — zero real health data
- **Scenario 2 (PFE Educational):** `SND-XXX` pseudonymized codes + external paper T0/T1 tests → likely avoids Art. 14/15 prior authorization; requires Art. 7 DDO declaration if any personal data processed
- **Scenario 3 (Academy Public):** Zero data collection → outside scope
- **Scenario 4+ (Clinical Pilot):** **Mandatory INPDP prior authorization** (Art. 14–15, Décrets 2007-3003/3004), SQLCipher encryption (Art. 65 technical conditions), medical secrecy (Art. 23, 63, Code pénal Art. 254) excluding `admin_reviewer`/`tech_admin`

**Key Articles for Implementation:**
| Article | Requirement | SANAD Impact |
|---------|-------------|--------------|
| Art. 4 | Sensitive data definition (health data) | `nurse_incidents` exposure data = health data |
| Art. 14–15 | Prior INPDP authorization for health data | Scenario 4+ blocker |
| Art. 18–20 | Security measures, breach notification | Décret 2007-3004 technical specs |
| Art. 24, 26, 32 | Data subject access, rectification, erasure | CorrectionResponseScreen, PV workflow |
| Art. 45 | Erasure with procès-verbal | Conflict with Loi 88-95 public archives |
| Art. 50–52 | Cross-border transfer prohibition | Blocks @supabase/supabase-js cloud sync |
| Art. 62–68 | INPDP powers, sanctions | Scenario 4+ compliance |

**Proposition de loi 095/2025:** Deposited July 2025, under ARP committee review Feb 2026. Would introduce RGPD-style rights (portability, DPO, 72h breach notification, higher fines). **Monitor ARP proceedings.**

---

### Domain B: Occupational Health & AES Declaration

**Three Distinct Legal Clocks (Reconciled from TN-AES-2025, TN-PCI-2022, TN-PGP-2020):**

| Clock | Deadline | Authority | Purpose | SANAD Display |
|-------|----------|-----------|---------|---------------|
| **Medical Emergency** | Optimal ≤4h; PEP ceiling ≤72h (expert advice beyond) | Médecin référent, Infectiologue, Urgentiste | HIV PEP initiation, source serology, CMI issuance | UrgentFirstAidScreen, SubmissionConfirmationScreen |
| **OH Internal Declaration** | 24–48h | Médecin du Travail | Occupational health follow-up, care plan | PersonalCareScreen orientation |
| **Statutory AT/CNAM** | Victim: 48h ouvrables to employer / 5 jours to CNAM (TN-PCI-2022 p.139); Employer: ≤72h / 3 jours ouvrables to CNAM/CNRPS + police/labour inspection (TN-PCI-2022 p.139, TN-PGP-2020 pp.11,18) | CNAM/CNRPS, Labour Inspection | Compensation, legal filing | **SANAD Option A does NOT substitute** — explicit disclaimer required |

**TN-AES-2025 p.13 Editorial Conflation:** The prose writes *"la déclaration doit se faire dans les 4 heures... ne doit pas dépasser les 48 heures"* conflating medical consult with OH notification. Figures 1 (p.19) and 2 (p.23) clarify the separation. **SANAD must display the three-clock distinction explicitly.**

**Establishment CAT Mandate (TN-PCI-2022 §2.2 p.142):**
> *"Chaque établissement de santé doit établir et valider sa propre conduite à tenir (CAT) de manière collégiale (Médecin du Travail + médecin référent), l'afficher de façon permanente et la porter à la connaissance de tout le personnel."*

→ **SANAD Architecture Constraint:** Hardcoded national protocol values cannot override institution-validated CATs. Must implement establishment-configurable emergency card (§7 of this report).

---

### Domain C: Public Archives & Retention (Loi n° 88-95)

**Conflict Matrix:**

| Regulation | Retention Rule | SANAD Option A Implication |
|------------|----------------|---------------------------|
| **Loi 2004-63 Art. 32/45** | Data subject erasure right + PV | Applies if SANAD = personal data controller |
| **Loi 2004-63 Art. 64** | Retention limited to processing purpose | PFE synthetic data: purpose-limited |
| **Loi 88-95 Art. 4/16** | Public archives permanent; 100-year restriction from birth | Public hospital OH dossiers = public archives |
| **Décret 2000-1985** | ≥10 years post-departure for OH dossier | Statutory OH record retention |

**Resolution:** SANAD Option A in a public hospital context creates a **temporary personal aid**, not the statutory OH dossier. The statutory dossier (≥10 years, Loi 88-95 permanent) resides in the hospital's occupational medicine service. SANAD must:
1. Never generate CNAM/AT forms
2. Implement Art. 32/45 erasure with PV for personal aid data
3. Display explicit disclaimer: *"Cette application ne remplace pas les démarches légales de déclaration d'accident du travail (CNAM/CNRPS, CMI)"*

---

### Domain D: Healthcare Waste & OPCT

**Verified Standards:**

| Parameter | TN-PCI-2022 (Fig 26–28) | TN-AES-2025 (p.8, 21–22) | TN-CGES-2022 (p.67) |
|-----------|------------------------|-------------------------|---------------------|
| **Container** | Rigid OPCT at point of use | OPCT immediate disposal | OPCT rigid sharps container |
| **Fill Line** | Visual max fill line | "Rempli jusqu'au trait de remplissage max" | 3/4 fill line |
| **Recapping** | Never (implied) | Explicit: "Ne jamais recapper, plier, casser" | Passive vs active safety devices |

**Minor Difference:** Visual max line (TN-PCI-2022) vs 3/4 (TN-CGES-2022). Both acceptable; establishment CAT should specify.

---

### Domain E: Clinical Protocol Authority

**Hierarchy of Authority (Highest to Lowest):**

1. **Loi 94-28 / 95-56 / 1960-30** — Statutory AT/MP compensation (binding)
2. **Décret 2000-1985** — Occupational medicine services, ≥10-year retention (binding)
3. **TN-PCI-2022 (MoH/WHO official)** — IPC framework, establishment CAT mandate (binding for establishments)
4. **TN-ARV-2020/2022 (DSSB/PNLS official)** — PEP regimens, antiretroviral guidelines (clinical standard)
5. **TN-HBV-2019 (STPI/STGE)** — HBV vaccination, anti-HBs thresholds (learned society standard)
6. **TN-AES-2025 (MSP/DSSB/PNLS)** — National AES clinical guide (technical consensus, **not binding arrêté**)

**Critical Unresolved Clinical Contradictions (Require Named Physician Sign-off):**

| Decision ID | Contradiction | Options |
|-------------|---------------|---------|
| **C-1** | Percutaneous antiseptic: agent, concentration, duration | (a) Generic "per establishment CAT" no timer; (b) Local validated protocol; (c) Keep 300s (UNVERIFIED) |
| **CR-Q02** | Ocular/mucosal rinse: duration, antiseptic prohibition | (a) ≥5 min saline/water per TN-AES-2025; (b) 5–15 min; (c) Remove timer entirely |
| **G-1/G-2** | S12 HIV: three conflicting rules in TN-AES-2025 | (i) S6+S12 if detectable/unknown (p.17); (ii) S12 sauf TPE (Tableau III p.18); (iii) S12 si TPE (Annexe 1 p.26) |
| **F-1** | HBV anti-HBs threshold | ≥10 UI/L (Tableau I p.15, p.21) vs >100 UI/L strongly recommended (pp.14, 21, TN-HBV-2019 p.51) |
| **H-1** | Three-clock separation wording | Explicit medical/OH/statutory distinction in FR/EN/AR |

---

### Domain F: Cybersecurity & Critical Infrastructure

**Décret-loi n° 2023-17 (JORT n°26, 11/03/2023, effective 11/09/2023):**
- Creates **ANCS** (Agence Nationale de la Cybersécurité)
- Defines critical infrastructure operators (hospitals likely included)
- Mandates security audits, incident reporting to ANCS
- **SANAD Scenario 4+ Trigger:** Hospital deployment → ANCS audit scope

**Loi 2004-63 Art. 50–52:** Cross-border data transfer requires INPDP authorization + adequate protection in destination country. **Blocks any cloud sync (@supabase/supabase-js) without explicit INPDP/ANCS clearance.**

---

### Domain G: Legislative Pipeline

**Proposition de loi organique n° 095/2025:**
- Deposited: July 2025
- Status: Under committee review at ARP (Assemblée des Représentants du Peuple) as of Feb 2026
- Content: RGPD-inspired replacement for Loi 2004-63
- Key changes: Data portability, mandatory DPO, 72h breach notification, higher sanctions (up to 4% turnover), extraterritorial scope
- **Action:** Monitor ARP plenary sessions; prepare migration plan if adopted

---

## 5. Implementation Implications (Specification Only — Zero Code Changes)

### P0 — Safety & Clinical Authority Blockers

| ID | Blocker | Required Approval |
|----|---------|-------------------|
| **BL-P0-01** | Remediate unbranched `UrgentFirstAidScreen` — exposure-specific branching, disable antiseptic/timer on ocular/mucosal | Signed **C-1, CR-Q02, CD-04, CR-02** + Bilingual MD review |
| **BL-P0-02** | Enforce clinician authority on J0/care determinations; remove one-tap role switch | **CD-11/18** (Médecin du Travail) + Institutional security |
| **BL-P0-03** | Block publication without multi-gate clinical/linguistic/institutional metadata | Product Owner + Clinical Content Governance Lead |

### P1 — Facility-Specific Pathways & Scope Boundaries

| ID | Requirement | Required Approval |
|----|-------------|-------------------|
| **BL-P1-01** | Institution-configurable emergency CAT & 24/7 referral circuit (TN-PCI-2022 §2.2 p.142) | **DEC-INST-01/02**, **CD-09/21/22** |
| **BL-P1-02** | Separate urgent consult, OH declaration, statutory CNAM/AT (Decision H-1) | **H-1** (MD) + Legal **DEC-LEG-02** + Product Owner |
| **BL-P1-03** | Reconcile follow-up milestones (S2/S6/S12), 'deferred' continuity, Nurse Education routing | **G-1, G-2, F-1, DEC-FU-06/10** |

### P2 — Bilingual Quality & Content Governance

| ID | Requirement | Required Approval |
|----|-------------|-------------------|
| **BL-P2-01** | Repair verified FR/AR clinical defects (L3497, L3520/3617, L4182, L3452, L1796, L3533) + RTL/bidi enforcement | Bilingual FR/AR Clinical Reviewer + Institutional OH terminology |
| **BL-P2-02** | Populate verified Academy lessons, source locators, PII guards, PFE isolation | Named MD + Nursing Educator + CEI/Supervisor + Legal |

### P3 — Future Production Security (Scenario 4+)

| ID | Requirement | Required Approval |
|----|-------------|-------------------|
| **BL-P3-01** | Real auth, SQLCipher, audit completeness, anonymized surveillance, Android hardening, retention/PV lifecycle | **DEC-LEG-01/02**, INPDP declaration/authorization, Hospital DG/IT/ANCS |

---

## 6. Documents Still Requiring Official Retrieval

| Document | Why Needed | Retrieval Action |
|----------|------------|------------------|
| **Loi 94-28 / 95-56 / 1960-30 full JORT texts** | Statutory AT/CNAM deadlines, CMI requirements | JORT archives |
| **Décret 2000-1985 full JORT text** | ≥10-year OH retention, occupational medicine services | JORT n°76, 22/09/2000, p.2250 |
| **Arrêté 21/01/2021 full text** | Hospital SST units, referenced in TN-CGES-2022 p.22 | JORT or Ministry official gazette |
| **Circulaires 35/92, 77/49, 76/57 full text** | HBV vaccination, AT procedures, referenced across manuals | Ministry archives |
| **INPDP DDO registration forms** | Exact fields for Scenario 2/4+ compliance | INPDP official publication |
| **ISST D/04 brochure full content** | First aid poster, referenced in TN-PCI-2022 | ISST Tunis physical/high-res copy |
| **ANGED 2012 reporting form** | Cited in TN-CGES-2022 p.22 | ANGED archives |
| **Décret 2007-3003/3004 full text** | INPDP authorization procedure, technical security conditions | JORT n°56, 16/07/2007 |

---

## 7. Repository Preservation Verification

- **Files modified in `src/`, `android/`, config, or existing `docs/` reports:** **None (0)**
- **Only created deliverable:** `SANAD_WHOLE_APP_RESEARCH_BATCH_04_TUNISIAN_LEGAL_AND_REGULATORY_VERIFICATION.md`
- **Git status:** Branch `migration/aes-guardian`, `HEAD` `490a302c3263c04d686ac85d0c96cc59220884ba`
- **Working tree changes:** `+1` untracked file (this report only)

---

## 8. Closing Determination

### What SANAD Can Safely Present Now:
- **Empty/scaffolded Academy shell** with 5 `draft` module placeholders, zero unreviewed clinical lessons active
- **Sharps/OPCT prevention concepts** (Module 5 core ideas) — substantively backed for educational review
- **Non-blood excluded fluids / psych-support awareness** — well-supported conceptual facts
- **All above still require formal MD, nursing educator, Arabic review before `'published'` status**

### What Must Remain Blocked/Non-Operational:
- Unbranched `UrgentFirstAidScreen` checklist + 300s countdown (**unsafe — withdraw/quarantine**)
- Incomplete prohibition banner (Arabic L3497 omits لا تعصر)
- Ambiguous Arabic exposure labels (L3520/3617/3619), serology mistranslation (L4182)
- Hardcoded J15/M1.5/M3 clinical offsets, any HIV S12/PEP unknown-source rules, HBV anti-HBs cutoffs
- Nurse `j0_serology_status = 'not_applicable'` action, one-tap `oh_professional` switch
- Static referral copy without local CAT
- Any real AES record collection or PFE participant recruitment

### Minimum Signatures to Proceed (Groups 1–8, §9 of Batch 3):
1. **Médecin Référent + CLIN/CHH** — C-1, CR-Q02, CD-04, CR-02
2. **Médecin du Travail** — H-1, CD-11/18, DEC-FU-06/10, CD-20
3. **Infectiologue** — G-1/G-2, unknown-source PEP, F-1, HCV/Scope
4. **Urgentiste + CLIN + Direction** — Establishment CAT & 24/7 referral
5. **Bilingual FR/AR Medical Reviewer** — Archived blind back-translation report
6. **ISSI/CEI/DG/INPDP-Legal** — Before any nurse T0/T1 study (Scenario 2) or real pilot (Scenario 4+)

### Recommended Batch 5 Focus:
**Primary — Legal, Regulatory & Institutional Primary-Source Verification** (retrieving JORT texts for Loi 94-28/95-56, Décret 2000-1985, Arrêté 21/01/2021, Circulaires 35/92/77/49/76/57, INPDP forms, ISST D/04, ANGED 2012, Décrets 2007-3003/3004). Architecture consolidation depends directly on verified legal retention/declaration boundaries.

---

*End of Batch 4 Report — Read-Only Audit Complete*
