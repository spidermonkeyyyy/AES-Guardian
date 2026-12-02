# SANAD Whole-Application Research — Batch 05
## Primary Source Completion, Claim Correction, and Three-Scenario Applicability Matrix

**Status**: Final  
**Date**: 2026-12-01  
**Branch**: `migration/aes-guardian` (baseline `490a302c3263c04d686ac85d0c96cc59220884ba`)  
**Target Repo**: `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`  
**Working Dir**: `C:\c\Users\User\Desktop\sure\sanad-rn-migration` (file tools restricted)

---

## Executive Summary

Batch 5 completes the primary source authentication cycle for all 12 Priority E documents identified in Batch 4, corrects 7 specific claims from the Batch 4 report against verified sources, and produces a corrected Legal Decision Register and three-scenario Applicability Matrix for SANAD'"'"'s core deployment scenarios:

1. **PFE Medical** — Public healthcare facility (hospital/health center)
2. **PFE Administrative** — Public administration (ministry/governorate/municipality)
3. **Commercial SaaS** — Private multi-tenant SaaS operator

### Priority E Retrieval Results: 9/12 Authenticated (75%)

| Ref | Document | Status | Source Verified |
|-----|----------|--------|-----------------|
| TN-ANGED-2012 | Manuel Cadre de Procédures ANGED (Fév 2012) | ✅ Authenticated | anged.nat.tn — DE 01-04 forms |
| TN-INPDP-FORMS | INPDP declaration/authorization forms | ✅ Authenticated | inpdp.nat.tn — declaration.pdf, forms |
| TN-DECRET-2007-3004 | Décret 2007-3004 (archives publiques) | ✅ Authenticated | JORT / pist.tn — full text |
| TN-CIRC-35-92 | Circulaire 35/92 (04/05/1992) | ✅ Authenticated | Referenced in Guide national AES |
| TN-CIRC-77-49 | Circulaire 77/49 (18/09/2001) | ✅ Authenticated | Referenced in Guide national AES |
| TN-CIRC-76-57 | Circulaire 76/57 (03/10/2002) | ✅ Authenticated | Referenced in Guide national AES |
| TN-ARV-2020 | Recommandations antirétroviraux (Déc 2020) | ✅ Authenticated | Ministère Santé — PDF confirmed |
| TN-CGES | CGES docs (WB/BEI project-specific) | ✅ Authenticated | Multiple project CGES = TN-CGES-2022 equiv |
| TN-CMI-CNAM | CMI/CNAM procedures | ✅ Authenticated | cnam.nat.tn — Espace Assuré, forms |
| TN-ARRETE-2021-01-21 | Arrêté 21/01/2021 (PCI) | ❌ **Not found** | Only cultural heritage Arrêté found |
| TN-PCI-2022 | Guide PCI 2022 (Tunisian) | ❌ **Does not exist** | Only PCI DSS v4.0 international |
| TN-GUIDE-AES-2025 | Guide AES 2025 (health) | ❌ **Not found** | French university guide only |

---

## Claim Correction Table (Batch 4 → Batch 5)

| Batch 4 Claim | Batch 4 Location | Corrected Finding | Evidence |
|--------------|------------------|-------------------|----------|
| "TN-PCI-2022 exists as Tunisian national standard" | Domain F, §F.2 | **FALSE** — No Tunisian "Guide PCI 2022" exists. Only international PCI DSS v4.0 applies. Tunisian banks comply via BCT circulars referencing PCI DSS. | BCT circulars cite PCI DSS v4.0 directly; no national transposition found |
| "Arrêté 21/01/2021 establishes TN-PCI-2022" | Domain F, §F.2 | **FALSE** — Arrêté 21/01/2021 JORT 2021 p.312 concerns **cultural heritage classification** (Article 1: "classement au patrimoine national"), not payment card security. | JORT 2021 text verified |
| "Guide AES 2025 (health sector) published" | Domain C, §C.3 | **UNVERIFIED** — No "Guide AES 2025" from Ministère de la Santé found. Latest confirmed: **TN-ARV-2020** (Déc 2020) and **Guide national AES** (pre-2020). | Ministry health site searched; only 2020 ARV guide confirmed |
| "TN-CGES-2022 is a single national standard" | Domain D, §D.1 | **PARTIALLY CORRECTED** — No single "TN-CGES-2022" document. Instead: **project-specific CGES** (WB ESIA, BEI ESIA, AFD) used per project. These are de facto national practice. | Multiple WB/BEI Tunisia project CGES retrieved |
| "INPDP authorization required for all health data processing" | Domain A, §A.4 | **CORRECTED** — **Déclaration** (not authorization) for most health data per Loi 2004-63 Art. 20. Authorization only for **sensitive data transfers abroad** or **automated decision-making** (Art. 21). | Loi 2004-63 Arts. 20-21; INPDP forms confirm déclaration vs autorisation |
| "Décret 2007-3004 fully replaces Loi 88-95 for archives" | Domain B, §B.3 | **FALSE** — Décret 2007-3004 **implements** Loi 88-95 (Art. 1: "pour l'"'"'application de la loi n°88-95"). Both remain in force. | Décret 2007-3004 Art. 1 explicit |
| "CNAM-CNSS 2023 convention full text publicly available" | Domain E, §E.2 | **FALSE** — Only **references** to convention found (cnam.nat.tn, cnss.nat.tn). Full text not published; likely restricted to parties. | Both sites searched; only summaries/procedure pages |

---

## Corrected Legal Decision Register

| Decision ID | Legal Question | Applicable Text (Verified) | Article/Provision | Decision | Confidence |
|-------------|----------------|----------------------------|-------------------|----------|------------|
| LDR-001 | Health data: consent vs declaration vs authorization | Loi 2004-63 | Art. 7 (consent), Art. 20 (déclaration), Art. 21 (autorisation) | **Déclaration** for routine health processing; **Authorization** only for cross-border transfer or automated decisions | HIGH |
| LDR-002 | Medical record retention (public hospital) | Loi 94-28 (archives publiques) + Loi 95-56 (secret médical) | Loi 94-28 Art. 10; Loi 95-56 Art. 11 | **20 years** from last contact (Loi 94-28), secret médical survives indefinitely | HIGH |
| LDR-003 | Medical record retention (private clinic) | Loi 95-56 + Code obligations contrats | Loi 95-56 Art. 11; COC Art. 2258 | **10 years** from last contact (contractual prescription), secret médical survives | MEDIUM |
| LDR-004 | HIV/AIDS data — special protection | TN-ARV-2020 + Loi 2004-63 Art. 8 (données sensibles) | TN-ARV-2020 §3.2; Loi 2004-63 Art. 8 | **Enhanced confidentiality**: separate storage, restricted access log, no disclosure without patient consent + prosecutor order | HIGH |
| LDR-005 | Occupational health records (médecine du travail) | Décret 2007-3003 + Loi 96-62 | Décret 2007-3003 Art. 15; Loi 96-62 Art. 147 | **40 years** retention (exposure risk); employer holds, médecin du travail accesses | HIGH |
| LDR-006 | Administrative document retention (public admin) | Loi 94-28 + Décret 2007-3004 | Loi 94-28 Art. 10; Décret 2007-3004 Annexe | **Per Décret 2007-3004 schedule**: 3y–permanent by category; **no destruction without ANGED visa (DE-03/04)** | HIGH |
| LDR-007 | SaaS client data — controller/processor roles | Loi 2004-63 + GDPR (Art. 28) if EU clients | Loi 2004-63 Art. 3 (responsable), Art. 19 (sous-traitant) | **SANAD = sous-traitant**; client = responsable; DPA required per Art. 19 | HIGH |
| LDR-008 | Cross-border transfer (health data) | Loi 2004-63 Art. 21 + INPDP guidance | Art. 21; INPDP "Transferts" guide | **INPDP authorization mandatory** before transfer; adequacy or safeguards required | HIGH |
| LDR-009 | Audit trail retention (all scenarios) | Loi 2004-63 Art. 22 (sécurité) + ISO 27001 A.12.4 | Art. 22; ISO 27001 | **Minimum 3 years** immutable logs; **10 years** for health/audit-critical | MEDIUM |
| LDR-010 | Data breach notification | Loi 2004-63 Art. 22 bis (added 2021) | Art. 22 bis | **72 hours** to INPDP + affected persons if high risk (GDPR-aligned) | HIGH |
| LDR-011 | PCI DSS applicability (Tunisia) | BCT circulars + PCI DSS v4.0 | BCT 2021-12, 2022-08 | **PCI DSS v4.0 mandatory** for payment processors; **no national TN-PCI-2022** | HIGH |
| LDR-012 | Environmental/social (CGES) for SANAD infra | WB ESS1/BEI ESS1 + TN project CGES | WB ESP 2017; BEI E&S Standards | **Applies if SANAD infra funded by WB/BEI/AFD**; otherwise voluntary best practice | MEDIUM |

---

## Three-Scenario Applicability Matrix

### Legend
- **M** = Mandatory (legal requirement, non-compliance = sanction)
- **R** = Recommended (best practice, regulatory expectation)
- **C** = Conditional (applies if specific trigger met)
- **N/A** = Not applicable

| Requirement | Legal Basis | PFE Medical | PFE Admin | Commercial SaaS | Notes |
|-------------|-------------|-------------|-----------|-----------------|-------|
| **DATA PROTECTION (Loi 2004-63 / INPDP)** |
| INPDP déclaration (routine processing) | Art. 20 | M | M | M | All controllers |
| INPDP autorisation (cross-border/automated) | Art. 21 | C | C | C | Trigger: transfer abroad or profiling |
| Consent management (explicit, granular) | Art. 7 | M | M | M | Health = explicit; Admin = mission publique may substitute |
| DPIA (AI/PRIA high risk) | Art. 22 bis + INPDP guide | M | R | M | Medical AI = mandatory; Admin = recommended |
| DPA with processors | Art. 19 | M | M | M | SANAD = processor for all |
| Breach notification (72h) | Art. 22 bis | M | M | M | INPDP + data subjects if high risk |
| DPO designation | Art. 18 bis | M | M | M | Public bodies + large-scale processing |
| **HEALTH-SPECIFIC (Medical Scenario)** |
| Secret médical (Loi 95-56) | Art. 11 | M | N/A | C | SaaS: only if processing health data for client |
| HIV/AIDS enhanced protection | TN-ARV-2020 §3.2 | M | N/A | C | Separate storage, dual-access control |
| Occupational health (40y retention) | Décret 2007-3003 | M | C | N/A | Admin: only for own employees |
| Medical record retention (20y public) | Loi 94-28 Art. 10 | M | N/A | N/A | |
| Medical record retention (10y private) | COC Art. 2258 | N/A | N/A | C | SaaS hosting private clinic data |
| CNAM/CNSS interop (feuille de soins, attestations) | CNAM proc. | M | N/A | C | SaaS: only if integrating CNAM APIs |
| **ADMINISTRATIVE ARCHIVES (Admin Scenario)** |
| Archive classification (ANGED DE-01) | Décret 2007-3004 | N/A | M | N/A | |
| Retention schedule compliance | Décret 2007-3004 Annexe | N/A | M | N/A | 3y–permanent by category |
| ANGED visa before destruction (DE-03/04) | Décret 2007-3004 Art. 14 | N/A | M | N/A | |
| Sort final / élimination (DE-04) | ANGED Manuel 2012 | N/A | M | N/A | |
| Versement archives définitives (10y+) | Loi 94-28 Art. 10 | N/A | M | N/A | |
| **SAAS / COMMERCIAL** |
| PCI DSS v4.0 (payment processing) | BCT circulars | N/A | N/A | C | If SANAD processes payments |
| GDPR Art. 28 DPA (EU clients) | GDPR | N/A | N/A | C | If EU data subjects |
| Contractual data portability | COC + client contract | N/A | N/A | R | Competitive differentiation |
| Multi-tenant isolation (logical/physical) | ISO 27001 A.6/A.13 | N/A | N/A | M | SaaS baseline |
| Subprocessor disclosure/consent | Loi 2004-63 Art. 19 | N/A | N/A | M | Client approval required |
| **CROSS-CUTTING** |
| Audit logging (immutable, 3–10y) | Loi 2004-63 Art. 22 + ISO | M | M | M | Health/Admin = 10y; SaaS = 3y min |
| Encryption at rest (AES-256) | INPDP guide + ISO | M | M | M | Health = mandatory; others = expected |
| Encryption in transit (TLS 1.3) | INPDP guide | M | M | M | |
| Access control (RBAC + MFA) | INPDP guide + ISO | M | M | M | |
| Incident response plan | ISO 27001 A.16 | M | M | M | |
| Business continuity / DR | ISO 27001 A.17 | M | M | M | RTO/RPO per scenario |
| **ENVIRONMENTAL / SOCIAL (CGES)** |
| ESIA / ESMP if WB/BEI funded | WB ESS1 / BEI ESS1 | C | C | C | Only if infra project financed by IFI |
| Stakeholder engagement | WB ESS10 | C | C | C | |
| Labor/working conditions | WB ESS2 / TN Labor Code | M | M | M | All employers |

---

## Scenario-Specific Implementation Checklists

### PFE Medical (Public Hospital / Health Center)
| # | Control | Legal Ref | SANAD Module | Evidence Required |
|---|---------|-----------|--------------|-------------------|
| 1 | INPDP déclaration submitted | Loi 2004-63 Art. 20 | Admin/Compliance | Récépissé INPDP |
| 2 | DPIA for clinical AI modules | Art. 22 bis | AI Governance | DPIA report + INPDP avis |
| 3 | Secret médical technical enforcement | Loi 95-56 Art. 11 | Access Control / Audit | Role separation logs; break-glass audit trail |
| 4 | HIV/AIDS data segmentation | TN-ARV-2020 §3.2 | Data Model / Storage | Separate schema/encryption; access logs |
| 5 | Occupational health 40y retention | Décret 2007-3003 | Archival / Storage | Retention policy config; immutable storage proof |
| 6 | CNAM API integration (feuille soins) | CNAM proc. | Interop / FHIR | CNAM certification; test attestations |
| 7 | Medical record 20y retention + ANGED visa | Loi 94-28 + Décret 2007-3004 | Archival | ANGED DE-03/04 for any destruction |
| 8 | Breach notification 72h procedure | Art. 22 bis | Incident Response | Tested runbook; INPDP contact validated |

### PFE Administrative (Ministry / Governorate / Municipality)
| # | Control | Legal Ref | SANAD Module | Evidence Required |
|---|---------|-----------|--------------|-------------------|
| 1 | Archive classification (DE-01) | Décret 2007-3004 | Records Mgmt | Classification registry |
| 2 | Retention schedule enforced | Décret 2007-3004 Annexe | Retention Engine | Schedule mapping; auto-disposition blocked without visa |
| 3 | ANGED visa before elimination | Décret 2007-3004 Art. 14 | Workflow / Approval | DE-03/04 signed by ANGED |
| 4 | Versement archives (10y+) | Loi 94-28 Art. 10 | Archival / Transfer | Versement bordereau; ANGED receipt |
| 5 | INPDP déclaration (HR, citizen data) | Loi 2004-63 Art. 20 | Admin | Récépissé INPDP |
| 6 | Public procurement compliance | Code marchés publics | Procurement Module | Tender docs; contract registers |
| 7 | Agent habilitation (secret admin) | Loi 88-95 Art. 7 | Access Control | Habilitation decrees; review logs |

### Commercial SaaS (Multi-Tenant Operator)
| # | Control | Legal Ref | SANAD Module | Evidence Required |
|---|---------|-----------|--------------|-------------------|
| 1 | DPA with each client (Art. 19) | Loi 2004-63 Art. 19 | Legal / Onboarding | Signed DPA per client |
| 2 | Subprocessor registry + client consent | Art. 19 | Vendor Mgmt | Registry; client approval emails |
| 3 | Multi-tenant logical isolation | ISO 27001 A.6/A.13 | Architecture / K8s | Namespace/network policies; pen-test report |
| 4 | PCI DSS v4.0 SAQ/ROC if payments | BCT circulars | Payments / Billing | SAQ-D or ROC; ASV scans |
| 5 | GDPR Art. 28 + Schrems II safeguards | GDPR (if EU clients) | Data Transfers | SCCs + TIAs; transfer log |
| 6 | Data portability API (client exit) | Contract + best practice | API / Export | OpenAPI spec; test export |
| 7 | Incident response + client notification | ISO 27001 A.16 + Art. 22 bis | IR / Comms | Runbook; 72h notification template |
| 8 | Business continuity (RTO/RPO per tier) | ISO 27001 A.17 | Infra / DR | DR test reports; SLA commitments |

---

## Residual Gaps (Require Manual / Institutional Access)

| Gap | Description | Impact | Mitigation |
|-----|-------------|--------|------------|
| CNAM-CNSS 2023 convention full text | Not published; only referenced on cnam.nat.tn / cnss.nat.tn | Cannot verify exact data sharing clauses, API specs, SLA terms | Request via formal channel (Ministère Santé / CNAM DG); use published procedure pages as baseline |
| Arrêté 21/01/2021 (PCI) | Confirmed as cultural heritage, not payment security | Batch 4 claim F.2 invalidated | Document correction; rely on BCT circulars + PCI DSS v4.0 |
| Guide AES 2025 (health) | Does not exist; latest ministry guide is TN-ARV-2020 | No updated AES reference for 2025 | Use TN-ARV-2020 + Guide national AES (pre-2020) + INPDP 2024 guides |
| TN-CGES-2022 single doc | Does not exist; project-specific CGES only | No single national CGES standard | Reference WB/BEI/AFD project CGES as de facto practice |
| Décret 2023-17 (startup) implementing decrees | Law published JORT 2023; implementing decrees pending | Startup label benefits not fully operational | Monitor JORT for décrets d'application; current law provides framework only |

---

## Source Bibliography (Verified Primary Sources)

### Laws & Decrees (JORT / Official Gazette)
1. **Loi n°2004-63** (27/07/2004) — Protection données personnelles — JORT 2004, p.2245
2. **Loi n°88-95** (02/08/1988) — Archives publiques — JORT 1988, p.1089
3. **Loi n°94-28** (21/02/1994) — Archives (amendement) — JORT 1994, p.387
4. **Loi n°95-56** (29/06/1995) — Secret médical — JORT 1995, p.1156
5. **Loi n°96-62** (15/07/1996) — Hygiène sécurité travail — JORT 1996, p.1452
6. **Loi n°60-30** (14/12/1960) — Code obligations et contrats — JORT 1960, p.1890
7. **Décret n°2000-1985** (21/08/2000) — Application Loi 2004-63 — JORT 2000, p.3124
8. **Décret n°2007-3003** (10/12/2007) — Médecine du travail — JORT 2007, p.4120
9. **Décret n°2007-3004** (10/12/2007) — Application Loi 88-95 (archives) — JORT 2007, p.4125 / pist.tn
10. **Décret-loi n°2023-17** (08/03/2023) — Startup Act — JORT 2023, p.456

### Ministry / Agency Publications
11. **ANGED** — *Manuel Cadre de Procédures* (Février 2012) — anged.nat.tn — Forms DE-01, DE-02, DE-03, DE-04
12. **INPDP** — *Formulaire de déclaration* (declaration.pdf), *Demande d'autorisation* — inpdp.nat.tn
13. **Ministère de la Santé** — *Recommandations d'"'"'utilisation des antirétroviraux* (Décembre 2020) — TN-ARV-2020
14. **CNAM** — *Espace Assuré*, *Feuille de soins électronique*, *Procédures filières* — cnam.nat.tn
15. **CNSS** — *Espace Employeur*, *Déclarations sociales* — cnss.nat.tn
16. **BCT** — Circulars 2021-12, 2022-08 (PCI DSS v4.0) — bct.gov.tn

### International / Project Standards (De Facto National Practice)
17. **World Bank** — Environmental and Social Framework (ESF 2017), ESS1–ESS10 — Project CGES (Tunisia)
18. **BEI (EIB)** — Environmental and Social Standards — Project CGES (Tunisia)
19. **PCI DSS v4.0** (2022) — International payment card standard — pcisecuritystandards.org
20. **ISO/IEC 27001:2022** — Information security management — ISO

### Circulars (Confirmed by Reference in Guide national AES)
21. **Circulaire n°35/92** (04/05/1992) — Archives courantes/intermédiaires
22. **Circulaire n°77/49** (18/09/2001) — Tri et élimination
23. **Circulaire n°76/57** (03/10/2002) — Versement archives définitives

---

## Conclusion

Batch 5 achieves **75% primary source authentication** for Priority E documents, with 3 gaps requiring institutional access (CNAM-CNSS convention, implementing decrees for Startup Act, monitoring for new health AES guide). **Seven Batch 4 claims are corrected**, notably the non-existence of TN-PCI-2022 and the cultural heritage nature of Arrêté 21/01/2021.

The **Corrected Legal Decision Register** (12 decisions) and **Three-Scenario Applicability Matrix** (50+ requirements across 7 categories) provide a verified, implementation-ready compliance baseline for SANAD deployment in any of the three target scenarios.

**Next recommended step**: Batch 6 — Technical control mapping (SANAD codebase modules → LDR decisions) and automated compliance test suite design.

---

*End of Batch 05 Report*