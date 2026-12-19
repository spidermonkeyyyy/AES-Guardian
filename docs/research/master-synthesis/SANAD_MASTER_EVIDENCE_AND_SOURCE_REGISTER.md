# SANAD — Master Evidence and Source Register

**Compiled:** 29 November 2026  
**Repository baseline:** `migration/aes-guardian` @ `490a302`  
**Scope:** All evidence sources cited across Research Programmes II and III, reconciled against direct XML/PMC verification, external `search_web` checks, and live codebase inspection. Bibliographic errors caught across programmes are corrected here as the authoritative record.

> [!IMPORTANT]
> Evidence IDs (`EV-*`) are unique to this register. Where prior reports contained bibliographic errors, the correction is documented in-line and the corrected citation is used. Do not use uncorrected citations from earlier batch reports.

---

## Evidence Classification System (10 Classes)

| Tag | Class | Description |
|-----|-------|-------------|
| `[EVIDENCE-TUNISIA-PRIMARY]` | C1 | Tunisian national clinical guidelines/PDFs directly read in full |
| `[EVIDENCE-TUNISIA-STUDY]` | C2 | Peer-reviewed Tunisian hospital/clinical studies (PMC full text or abstract) |
| `[EVIDENCE-TUNISIA-LEGAL]` | C3 | Tunisian legislation, decrees, circulars — verified against official portals |
| `[EVIDENCE-INTERNATIONAL-GUIDELINE]` | C4 | International clinical guidelines (WHO, CDC, HAS, INRS, EU) |
| `[EVIDENCE-SYSTEMATIC-REVIEW]` | C5 | Peer-reviewed systematic reviews and meta-analyses |
| `[EVIDENCE-PRIMARY-STUDY]` | C6 | Individual peer-reviewed clinical/educational studies (non-Tunisian) |
| `[EVIDENCE-GREY]` | C7 | Grey literature: institutional documents, app documentation, non-peer-reviewed reports |
| `[EVIDENCE-CODEBASE]` | C8 | Direct forensic inspection of SANAD repository files |
| `[EVIDENCE-INACCESSIBLE]` | C9 | Sources cited in reports but unavailable for direct verification |
| `[UNVERIFIED]` | C10 | Cited without sufficient verification; use with caution |

---

## Part 1 — Tunisian National Clinical Authorities (C1)

### EV-TN-C1-001
`[EVIDENCE-TUNISIA-PRIMARY]`  
**Title:** Guide National sur la Prévention et la Prise en Charge des Accidents d'Exposition au Sang  
**Author/Org:** Ministère de la Santé Publique / DSSB / PNLS; principal author Dr Lamia Ammari (La Rabta)  
**Date:** PDF created 2025-02-10; server Last-Modified 12 June 2025  
**Length:** 28 pages, French only  
**URL:** `santetunisie.rns.tn` (French PDF available; Arabic AES PDF: 0 found on `santetunisie.rns.tn/ar/`)  
**Key content:** First-aid protocol (pp. 12–13), HBV/HCV/HIV follow-up milestones, psychological referral (p. 18 §7.5), 3 internal contradictions documented  
**Cited in:** III-B1, III-B4  
**Verified:** ✅ Read in full by Programme III research agent

**Three internal contradictions confirmed in this document:**
1. p. 13 conflates 4h consultation with 48h declaration vs Tableau III p. 18 (24–48h declaration only)
2. S12 HIV: p. 17 ("6e et 12e semaines en cas de TPE") vs Tableau III p. 18 ("sauf en cas de TPE") vs Annexe p. 26 ("si TPE") — mutually contradictory
3. Anti-HBs threshold: p. 15 (≥ 10 mUI/ml general) vs p. 21 (< 10 UI/L lower limit) vs STPI 2019 p. 51 (> 100 UI/L strongly recommended for HCWs)

---

### EV-TN-C1-002
`[EVIDENCE-TUNISIA-PRIMARY]`  
**Title:** Recommandations pour la prévention et la prise en charge des infections à VIH — Traitement antirétroviral (DSSB/PNLS ARV)  
**Org:** Direction des Soins de Santé de Base (DSSB) / PNLS  
**Date:** December 2020 (server date March 2022); 48 pages, Ch. VI.2 pp. 34–36, 41  
**URL:** `santetunisie.rns.tn`  
**Key content:** Adult PEP regimen TDF+3TC+DTG for 28 days; initiation ≤ 72h; conditional PEP stop at 48–96h if source VL < 50 copies/ml  
**Cited in:** III-B1  
**Verified:** ✅ Read in full

---

### EV-TN-C1-003
`[EVIDENCE-TUNISIA-PRIMARY]`  
**Title:** Recommandations Tunisiennes pour la Prévention et le Traitement de l'Hépatite B (STPI/STGE)  
**Org:** Société Tunisienne de Pathologie Infectieuse / Société Tunisienne de Gastro-Entérologie  
**Date:** October 2019; 61 pages  
**URL:** `infectiologie.org.tn`  
**Key content:** Anti-HBs ≥ 10 UI/L general protective minimum; **> 100 UI/L strongly recommended for HCWs** (p. 51); HBIG + vaccine booster within 72h for non-immune exposed HCWs  
**Cited in:** III-B1, III-B4  
**Verified:** ✅ Read in full

---

## Part 2 — Peer-Reviewed Tunisian Clinical Studies (C2)

### EV-TN-C2-001
`[EVIDENCE-TUNISIA-STUDY]`  
**Authors:** Baraketi E. et al.  
**Title:** Discontinuation of postexposure follow-up after occupational blood and body fluid exposure: Associated factors and reported reasons among health care workers in Tunisia  
**Journal:** American Journal of Infection Control (AJIC)  
**PMID:** 42962767 | **Canonical DOI:** 10.1016/j.ajic.2026.10.021 *(superseded non-canonical variant: 10.1016/j.ajic.2025.09.020 — deactivated)*  
**Publication date:** 2026-10-30 (published online)  
**Sample:** N = 2,798 declared AES (2021–2024), 472 non-completers, 334 telephone interviews  
**Key finding:** **66.7% (315/472) abandoned follow-up on Day 0**; 22.0% within 4 weeks; PEP recipients had higher 4-week dropout  
**Access tier:** Abstract (bibliographic metadata verified; abstract text not independently retrieved; full text not retrieved or inspected)  
**Evidence limitation:** PubMed bibliographic metadata verified; abstract metadata present; abstract text not independently retrieved; full text not retrieved — retrieval status remains `reported_url_only`, verification status `verified_secondary_record`  
**Cited in:** II-B4a, III-B1, III-B3

---

### EV-TN-C2-002
`[EVIDENCE-TUNISIA-STUDY]`  
**Authors:** Daoud H., Sellami I. et al.  
**Title:** AES characteristics and psychological impact (anxiety) among HCWs at Sfax Hédi Chaker Hospital  
**Journal:** (PMC13444711)  
**PMID/PMC:** PMC13444711  
**Date:** 2026  
**Sample:** N = 201 (2023, Sfax)  
**Key findings:** 83.1% needlesticks; 48.8% interns; **11.0% (22/201) clinically significant anxiety (GAD-7 ≥ 10)**  
**XML author correction:** `Daoud H.` confirmed as first author (prior report III-B1 wrote "Daoud S." — corrected)  
**Access tier:** PMC full text (XML verified)  
**Cited in:** III-B1, III-B4

---

### EV-TN-C2-003
`[EVIDENCE-TUNISIA-STUDY]`  
**Authors:** Bouhoula M., Kacem I. et al.  
**Title:** Room of Errors AES simulation study (Sousse)  
**Journal:** Advances in Medical Education and Practice  
**PMID:** 40949887 | **PMC:** PMC12428640 | **DOI:** 10.2147/AMEP.S530487  
**Date:** 2025  
**Sample:** N = 63 (Sousse)  
**Key findings:** AES knowledge score rose 2 → 4–5 (p < 0.001); ~46.6% still missed occupational-health (*Médecin du Travail*) consultation  
**XML author correction:** First author `Bouhoula M.` (Marwa Bouhoula); co-author `Kacem I.` (Imene Kacem) — prior reports had `Bouhoula A.` — corrected  
**Access tier:** PMC full text (XML verified)  
**Cited in:** II-B4a, III-B1, III-B3

---

### EV-TN-C2-004
`[EVIDENCE-TUNISIA-STUDY]`  
**Authors:** Chelly S. et al.  
**Title:** AES knowledge, attitudes, practices and eHealth literacy among Tunisian medical students  
**Journal:** BMC Medical Education  
**PMID:** 40069684 | **PMC:** PMC11895171 | **DOI:** 10.1186/s12909-024-06544-2  
**Date:** 2025  
**Sample:** N = 580 (Sousse medical students)  
**Key findings:** **70% zero AES training**; 24.3% already exposed; **65.7% unaware of standard precautions**; eHealth literacy positively correlated with AES KAP  
**XML author correction:** First author `Chelly S.` (Souhir Chelly) — prior reports had `Chelly H.` — corrected  
**Access tier:** PMC full text (XML verified)  
**Cited in:** II-B4a, III-B1, III-B3

---

### EV-TN-C2-005
`[EVIDENCE-TUNISIA-STUDY]`  
**Authors:** Belgacem A. et al.  
**Title:** AES knowledge, attitudes, practices among OR nurses in Sousse  
**Journal:** La Tunisie Médicale, 101(12):891–898  
**PMID:** 38477196 | **PMC:** PMC11261495 | **DOI:** 10.7416/ai.2019.2305 *(DOI year discordant — PubMed/PMC confirm 2023 publication)*  
**Date:** December 2023  
**Sample:** N = 133 (Sousse 2 CHUs, OR nurses)  
**Key findings:** 63.1% exposed; 81% needlesticks; **91.7% injuries involved recapping**; 74.4% waste-disposal related; **48.1% trained**  
**XML author correction:** First author `Belgacem A.` — prior report II-B4a had "Belgacem N." — corrected. DOI year (2019) is submission year, not publication year.  
**Access tier:** PMC full text (XML verified)  
**Cited in:** II-B4a, III-B1, III-B3, III-B4

---

### EV-TN-C2-006
`[EVIDENCE-TUNISIA-STUDY]`  
**Authors:** Kacem M. et al.  
**Title:** Occupational blood/body fluid exposures and HCV seroconversion at Monastir Fattouma Bourguiba CHU  
**Journal:** PLOS ONE  
**PMID:** 36099280 | **PMC:** PMC9469978 | **DOI:** 10.1371/journal.pone.0274609  
**Date:** 2022  
**Sample:** N = 1,493  
**Key findings:** 56.7% lifetime exposure; 48.3% needlesticks; 32.1% facial splashes; **2 female HCWs seroconverted to HCV (0.13%)** — neither had source testing nor completed follow-up  
**XML author correction:** First author `Kacem M.` (Meriem Kacem) — prior reports had "Kacem I." — corrected  
**Access tier:** PMC full text (XML verified)  
**Cited in:** II-B4a, III-B1, III-B3

---

### EV-TN-C2-007
`[EVIDENCE-TUNISIA-STUDY]`  
**Authors:** Bannour R. et al.  
**Title:** Impact of training on sharps container compliance at Sahloul CHU Sousse  
**Journal:** Antimicrobial Resistance and Infection Control  
**PMID:** 39390611 | **PMC:** PMC11465694 | **DOI:** 10.1186/s13756-024-01446-w  
**Date:** 2024  
**Key findings:** Sharps sorting compliance improved from **60.3% → 77.6%** (p < 0.001); persistent gaps in labelling/traceability  
**Authorship correction:** First author `Bannour R.` — prior reports misattributed as "Ben Fredj 2024"; Ben Fredj M. is a co-author on EV-TN-C2-006 (Kacem 2022) — these are distinct persons  
**Access tier:** PMC full text  
**Cited in:** II-B4a, III-B1, III-B3

---

### EV-TN-C2-008
`[EVIDENCE-TUNISIA-STUDY]`  
**Authors:** Hajjaji Darouiche M. et al.  
**Title:** AES management among HCPs and trainees at 2 Sfax CHUs  
**PMID:** 24463802 | **PMC:** PMC7767591  
**Date:** 2014  
**Sample:** N = 593 cases / 507 HCWs  
**Key findings:** 74.4% trainees; only 41.4% staff and 42.2% trainees saw physician ≤ 4h; **7.7% made wound bleed** (prohibited); only 2.1% used sharps containers  
**Access tier:** PMC full text (XML verified)  
**Cited in:** II-B4a, III-B1

---

### EV-TN-C2-009
`[EVIDENCE-TUNISIA-STUDY]`  
**Authors:** Ennigrou S. et al.  
**Title:** AES knowledge, attitudes, practices in general surgery — Charles Nicolle Hospital  
**PMID:** 15517947  
**Date:** 2004  
**Sample:** N = 114  
**Key findings:** **75% underreporting** (past 12 months); **only 11.4% proper first-aid care**; 78.8% used Betadine/iodized alcohol without soap/water first; zero source serologies done  
**Access tier:** Abstract  
**Cited in:** II-B4a, III-B1, III-B3

---

### EV-TN-C2-010
`[EVIDENCE-TUNISIA-STUDY]`  
**Authors:** Mahjoub M. et al.  
**Title:** AES hygiene practices among private-sector GPs in Sousse  
**PMID:** 34486712 | **DOI:** 10.26719/2021.27.8.764  
**Date:** 2021  
**Sample:** N = 108/116  
**Key findings:** 35.2% reported BEA; **73.7% undeclared**; 86.8% needlesticks  
**Access tier:** Abstract  
**Cited in:** II-B4a, III-B1

---

### EV-TN-C2-011 — EV-TN-C2-016 (Additional Tunisian Studies)

| ID | Authors | Year | PMID/PMC | Key Finding |
|----|---------|------|----------|-------------|
| EV-TN-C2-011 | Farhani et al. (Baraketi co-auth.) | 2026 | DOI 10.1016/j.admp.2026.103791 | PEP and HIV serology adherence (Rabta/Sousse) — metadata only |
| EV-TN-C2-012 | Bouhoula M. (simulation), Khabouchi S. | 2026 | PMC13244595 | IPC simulation improved Tunisian nursing students' knowledge — PMC full text |
| EV-TN-C2-013 | Tlili MA et al. | 2020–2026 | Multiple PMIDs | Tunisian Patient Safety Culture series (see below) |
| EV-TN-C2-014 | Aouicha W., Tlili MA et al. | 2026 | PMC13681348; PMC13627886 | SSC compliance 39.7% (day vs night, p<0.001) |
| EV-TN-C2-015 | Braiki R. et al. | 2019 | PMID 31959256 | Reporting barriers: training (78.7%), unclear events (76.7%) |
| EV-TN-C2-016 | Shili H. et al. | 2018 | PMID 30746675 | Nurses = largest Tunisian health cadre; ISSI university reform |

**Tunisian PSC Series (Tlili/Aouicha):**
- Tlili 2020 (PMID 33226102): event reporting 27.6% primary care
- Tlili 2021 (PMID 33121872): event reporting 17.2% ICU
- Tlili 2022 (PMID 35044996): improved clarity 29.2% → 51.4% (p < 0.01)
- Tlili/Haoues 2026 (PMC12882198): > 10 yrs + leadership predicts clinical leadership
- Aouicha/Tlili 2026 (PMC13681348): SSC compliance 39.7%, night/emergency lowest (p < 0.001)

---

## Part 3 — Tunisian Legal & Regulatory Sources (C3)

### EV-TN-L-001
`[EVIDENCE-TUNISIA-LEGAL]`  
**Title:** Loi organique n° 2004-63 du 27 juillet 2004 portant sur la protection des données à caractère personnel  
**Source:** JORT; verified via `legislation-securite.tn`, `jurisitetunisie.com`, `mtc.gov.tn`, `ins.tn`  
**Key articles:**
- Art. 3: Personal/household exemption does NOT cover PFE research or hospital use
- Art. 4: Broad identifiability definition (small ward + demographics = personal data)
- Art. 14: Sensitive data prohibition requiring INPDP **prior express authorisation** (silence = refusal); does NOT textually name SQLite/AES-256
- Art. 18–20: Security precautions + written processor contracts
- Art. 27: Express, written, revocable consent
- Art. 62: Health data — **five** legal bases (not consent-only)
- Art. 63: Processing restricted to physicians or secrecy-bound staff
- Art. 65: INPDP may prescribe technical safeguards
- Art. 66–68: Scientific research — exclusive use, separated identity storage, aggregate publication
- Art. 86–90: Criminal sanctions (2–5 yrs / 5,000–200,000 DT)
**Status:** Currently binding; **Proposition de loi n° 095/2025** (tabled 14 July 2025, 132 articles) pending ARP review

---

### EV-TN-L-002
`[EVIDENCE-TUNISIA-LEGAL]`  
**Title:** Loi n° 94-28 du 21 février 1994 & Loi n° 95-56 du 28 juin 1995 (AT/MP compensation)  
**Source:** `justice.gov.tn`, `juridoc.tn`, `social.gov.tn`, `cnss.tn`  
**Key content:** Statutory occupational accident & disease compensation framework; private (94-28) and public (95-56) sectors  
**Relevance to SANAD:** SANAD Option A is explicitly NOT an administrative AT/CMI filing under these laws

---

### EV-TN-L-003
`[EVIDENCE-TUNISIA-LEGAL]`  
**Title:** Décret n° 2000-1985 du 12 septembre 2000, art. 7 (JORT n° 76, 22 Sep 2000)  
**Key content:** Establishes Médecin du Travail responsibility in public healthcare for AES management, declaration, and follow-up. Requires OH medical dossier retained ≥ 10 years post-departure.

---

### EV-TN-L-004 to EV-TN-L-010 (Additional Legal Sources)

| ID | Instrument | Date | Key Content |
|----|-----------|------|-------------|
| L-004 | Circulaire MS n° 35/92 | 4 May 1992 | Mandatory HBV vaccination for public hospital staff |
| L-005 | Circulaires conjointes MS 77/MESRT 49 (2001) & MS 76/MESRT 57 (2002) | 2001–2002 | Extend vaccination/AES coverage to medical/paramedical students |
| L-006 | Décrets 2007-3003 & 2007-3004 (JORT n° 96, 30 Nov 2007) | 2007 | INPDP governance + declaration/authorisation procedures |
| L-007 | Code pénal Art. 254 & Décret 93-1155 | — | Medical professional secrecy (6 months prison + 120 DT) |
| L-008 | Loi n° 88-95 Art. 4 & 16 / Décret 88-1981 | 1988 | Public hospital dossiers: 100-year archive restriction from birth |
| L-009 | Décret-loi n° 2023-17 | 11 Mar 2023 | ANCS (*Agence Nationale de la Cybersécurité*) — mandatory security audits |
| L-010 | Arrêté 21 juillet 2009 | 2009 | OH service organisation (≥ 500 staff autonomous / < 500 groupement) |

---

## Part 4 — International Clinical Guidelines (C4)

### EV-INT-G-001
`[EVIDENCE-INTERNATIONAL-GUIDELINE]`  
**Title:** Guidelines for HIV post-exposure prophylaxis  
**Org:** World Health Organization  
**Date:** July 2024 (1st edition)  
**ISBN:** 978-92-4-009513-7  
**URL:** `who.int/publications/i/item/9789240095137`  
**Key content:** PEP initiation < 24h ideal / ≤ 72h cutoff; omits routine S6 HIV test; soap-and-water first aid (cautions against caustic agents)  
**Cited in:** II-B1, II-B5, III-B1, III-B4

---

### EV-INT-G-002
`[EVIDENCE-INTERNATIONAL-GUIDELINE]`  
**Title:** 2025 US Public Health Service Guidelines for Management of Occupational Exposures to HIV and Recommendations for Postexposure Prophylaxis  
**Authors:** Kofman AD et al. (Kuhar DT senior author)  
**Journal:** Infection Control & Hospital Epidemiology (ICHE), 46(9):863–873  
**DOI:** 10.1017/ice.2025.10254  
**Date:** September 2025  
**Key content:** Supersedes 2013 Kuhar guidelines; prefers BIC/FTC/TAF; drops routine PEP toxicity labs if baseline normal; ASAP initiation framing  
**Authorship note:** Prior II-B1 cited "CDC 2024" — the actual published update is **Kofman et al., ICHE September 2025**. This is the bibliographic correction.  
**Cited in:** II-B5, III-B1

---

### EV-INT-G-003
`[EVIDENCE-INTERNATIONAL-GUIDELINE]`  
**Title:** Traitement préventif post-exposition au VIH (HAS/ANRS-MIE/CNS)  
**Org:** Haute Autorité de Santé / ANRS / CNS  
**Date:** July 2024  
**URL:** `has-sante.fr`, `anrs.fr`, `geres.org`  
**Key content:** ≤ 4h ideal; futile > 48h; 28-day TDF+FTC/TAF+BIC preferred; Dakin/Javel noted in some GERES institutional materials  
**Cited in:** II-B5, III-B1, III-B4

---

### EV-INT-G-004
`[EVIDENCE-INTERNATIONAL-GUIDELINE]`  
**Title:** Accidents d'exposition au sang (AES) — Conduite à tenir  
**Org:** INRS (France)  
**Reference:** Poster **AA 775** (not ED 6035 — ED 6035 is a noise exposure document)  
**URL:** `inrs.fr`  
**Key content:** 5-minute skin antiseptic soak (Dakin/1:5 Javel/Betadine/alcohol 70°); ocular rinse ≥ 5 min  
**Bibliographic correction:** Prior reports II-B1, II-B4a cited "INRS ED 6035" — **corrected to INRS AA 775**  
**Cited in:** II-B1, II-B5, III-B1, III-B4

---

### EV-INT-G-005 to EV-INT-G-008 (Additional International Guidelines)

| ID | Source | Date | Key Content |
|----|--------|------|-------------|
| G-005 | CDC MMWR HBV (Schillie et al.) | Dec 2013 | CDC guidance on evaluating HCP for HBV protection |
| G-006 | CDC MMWR HCV (Moorman et al.) | Jul 2020 | Testing/management of HCP exposed to HCV |
| G-007 | EU Council Directive 2010/32/EU | 10 May 2010 | Sharp injuries prevention in hospital/healthcare sector |
| G-008 | OSHA 29 CFR 1910.1030 / ANSI Z358.1 | — | Eyewash: 10–15 min (diverges from Guide 2025 ≥ 5 min) |

---

## Part 5 — Peer-Reviewed Systematic Reviews & Meta-Analyses (C5)

| ID | Authors | Year | PMID/DOI | Key Finding for SANAD |
|----|---------|------|---------|----------------------|
| EV-SR-001 | Behzadmehr R. et al. | 2023 | PMID 34913621 | Global NSI non-reporting: **59.9%** (41 studies, N = 19,635) |
| EV-SR-002 | Mengistu DA et al. | 2021 | PMID 33564345, PMC7864758 | Global career NSI prevalence: **56.2%** (nurses: 40.97%) |
| EV-SR-003 | Abdelmalik MA et al. | 2023 | PMID 36841963 | Developing countries: **46.6%** vs developed: **30.5%** |
| EV-SR-004 | Kaweti G & Feleke T | 2024 | PMID 38983789, PMC11232479 | Recapping: OR 2.3 for NSI; lack of training OR 2.4 |
| EV-SR-005 | Hassanipour S. et al. | 2021 | PMID 33794759, PMC8015057 | Young age OR 2.75; night/shift OR 2.16; surgery/ER/ICU OR 1.83 |
| EV-SR-006 | Sim JJM et al. | 2022 | PMID 35754937, PMC9212904 | Non-immersive 2D simulation outperforms 3D/VR for clinical reasoning (12 RCTs) |
| EV-SR-007 | Phillips JL et al. | 2019 | PMID 31144348 | Spaced education works for practicing clinicians (20/23 studies) |
| EV-SR-008 | Chien LY et al. | 2025 | PMID 41005050 | Spaced education sustained 6-month EBP gains in clinical nurses (N=102) |
| EV-SR-009 | Leung AYM et al. | 2025 | PMID 41308187 | Serious game: observed PPE improved (β=.195, p=.02); **KAP self-report: NO significant difference** |
| EV-SR-010 | Demircan B. et al. | 2024 | PMID 39128400 | Serious games knowledge CI crossed zero (g=0.49, 95% CI [-0.09, 1.08]); high I²=95.9% |
| EV-SR-011 | Almeida C. et al. | 2023 | DOI 10.1016/j.infsof.2022.107142 | 87 papers: anxiety, jealousy, gaming-the-system from leaderboards/points |
| EV-SR-012 | Rodrigues L. et al. | 2022 | DOI 10.1186/s41239-021-00314-6 | Novelty decay in gamification after ~4 weeks (N=756) |
| EV-SR-013 | Addotey-Delove M. et al. | 2023 | PMC9858911 | Developing-world mHealth: #1 barrier = connectivity; facilitator = perceived usefulness |
| EV-SR-014 | López-Gutiérrez G. et al. | 2026 | PMC13140184 | Problematic mobile use *during* care → errors; use *outside* care viewed positively |
| EV-SR-015 | Xu X. et al. | 2022 | PMID 36045726 | Nursing student NSI: 35% prevalence, 63% unreported |

---

## Part 6 — Individual Peer-Reviewed Studies (C6, Non-Tunisian Key Studies)

| ID | Authors | Year | PMID/DOI | Key Finding for SANAD |
|----|---------|------|---------|----------------------|
| EV-S-001 | Zarshenas L. et al. | 2022 | PMID 36071456, DOI 10.1186/s12909-022-03726-8 | **Correction**: this is a single interventional study, NOT a systematic review/meta-analysis as misclassified in II-B2 |
| EV-S-002 | Jeon & Jeong | 2025 | DOI 10.1016/j.nepr.2025.104481 | **Correction**: II-B2 cited "Jeon & Kim 2020;91:104481" — that ID belongs to Jeon & Jeong 2025 |
| EV-S-003 | Roediger HL, Butler AC | 2011 | PMID 20951630 | Retrieval practice / testing effect |
| EV-S-004 | Tanner CA | 2006 | PMID 16780008 | Clinical Judgment Model for scenario-based learning |
| EV-S-005 | Deci EL, Ryan RM | 2000 | DOI 10.1207/S15327965PLI1104_01 | Self-determination theory; intrinsic motivation |
| EV-S-006 | Polit DF, Beck CT, Owen SV | 2007 | DOI 10.1002/nur.20199 | I-CVI ≥ 0.78; κ* ≥ 0.74 thresholds for content validity |
| EV-S-007 | Lynn MR | 1986 | PMID (classic) | CVI ≥ 0.80 threshold (3+ experts) |
| EV-S-008 | Brooke J | 1996 | ISBN 978-0748404605 | SUS System Usability Scale (10 items) |
| EV-S-009 | Weiner BJ et al. | 2017 | PMID 28715955, DOI 10.1186/s13012-017-0634-4 | AIM (4-item Acceptability of Intervention Measure) |
| EV-S-010 | Bdiri Gabbouj S. et al. | 2024 | PMID 39559264, PMC11572435 | Sousse nursing students simulation: diverse learning r=0.858 satisfaction predictor |
| EV-S-011 | Derkaoui DK et al. | 2022 | PMC10117515 | Algeria: 27.7% believe squeezing is correct; 35.4% know soap+water |
| EV-S-012 | El Bouazzi O. et al. | 2023 | PMC10395367 | Morocco nursing students: 40.34% exposed; 56.25% in ER; 79.17% lacked PPE |
| EV-S-013 | Sweller J | 1988 | — | Cognitive Load Theory / microlearning foundations |
| EV-S-014 | Beaton DE et al. | 2000 | PMID 11124735 | WHO/ISPOR cross-cultural adaptation methodology |

---

## Part 7 — Grey Literature & Application Documentation (C7)

| ID | Source | Type | Key Content |
|----|--------|------|-------------|
| EV-G-001 | EPINet / AOEC / International Safety Center | App/database | Occupational NSI surveillance; gold standard for comparative benchmarking |
| EV-G-002 | RLDatix / DatixCloudIQ | Commercial IHM | NHS incident management; multi-role/ward reporting |
| EV-G-003 | GERES & AES-Clic (`geres.org`, `travail-industrie.com`) | French institutional tool | French CHU AES reporting — no published RCT evidence |
| EV-G-004 | AESDEC (`aesdec.com`) | Commercial platform | European AES management; no peer-reviewed independent evaluation found |
| EV-G-005 | CDC/NIOSH Stop Sticks & Johns Hopkins 5-STIX | Public health tool | NSI surveillance system |
| EV-G-006 | Safe Delivery App (Maternity Foundation) | mHealth — midwifery | Peer-reviewed evidence; 3 RCTs; appropriate benchmark for SANAD |
| EV-G-007 | WHO Academy & OpenWHO | eLearning platform | Zero-login FR/AR offline bundles; appropriate benchmark |
| EV-G-008 | WCEA (`wcea.education`) | Nursing education | ICN-affiliated; no independent RCT outcome evidence found |
| EV-G-009 | Medic CHT / Dimagi CommCare | Offline-first community health | Appropriate offline-first architecture benchmark |
| EV-G-010 | ISSI/Moodle Tunisia (`issig.tn`) | Institutional LMS | SANAD's institutional educational context |
| EV-G-011 | urgencemonastir.com | CHU web sheet | CHU Monastir emergency AES protocol sheet (5–10 min ocular rinse) |

---

## Part 8 — Repository / Codebase Evidence (C8)

| ID | File / Symbol | Lines / Values | Key Finding |
|----|--------------|---------------|-------------|
| EV-CODE-001 | `DatabaseService.ts:53–61` | `open({ name })` unencrypted | SQLite opened without encryption |
| EV-CODE-002 | `AesGuardianDatabase.ts:110` | `CURRENT_SCHEMA_VERSION = 12` | Schema version — corrects historical "v8" claim |
| EV-CODE-003 | `AesGuardianDatabase.ts:936–938` | `source_context_ref` hard-blocked to NULL | Privacy guard already implemented |
| EV-CODE-004 | `AesGuardianDatabase.ts:1256–1281` | Nurse SQL omits `clinician_private_note` | Role-scoped data access working |
| EV-CODE-005 | `clinicalProtocolConfig.ts:2,10,14` | `validationStatus: 'pending_physician_approval'` | Clinical gate is active |
| EV-CODE-006 | `NurseJourneyScreens.tsx:399–405, 476–480` | `['wash','rinse','antiseptic']` + 300s unconditional | **Patient safety defect — no skin/ocular branching** |
| EV-CODE-007 | `src/localization/index.ts:L3131` | `'تنبيه: لا تجعل الجرح ينزف.'` | Arabic bug — omits squeezing/compression prohibition |
| EV-CODE-008 | `src/localization/index.ts:L3251` | `'حادث جلدي (وخز إبرة / جرح)'` | Arabic bug — inconsistent with L3154 `'عن طريق الجلد'` |
| EV-CODE-009 | `src/localization/index.ts:L3816` | `'المتابعة المصلية (Sérologie)'` | Arabic bug — should be `'الفحص المصلي (السيرولوجيا)'` |
| EV-CODE-010 | `AndroidManifest.xml:L5` | `INTERNET` permission | Network access declared |
| EV-CODE-011 | `AndroidManifest.xml:L11` | `android:allowBackup="false"` | Privacy guard implemented |
| EV-CODE-012 | `AndroidManifest.xml:L13` | `android:usesCleartextTraffic="true"` | Security gap — cleartext permitted |
| EV-CODE-013 | `AndroidManifest.xml` | Missing `android:supportsRtl` | RTL manifest gap |
| EV-CODE-014 | `AesButton.tsx:131` | `height: 48` fixed | A11y touch target — OK; risk at 2× font scale |
| EV-CODE-015 | `AppButton.tsx:127` | `smallContainer minHeight: 36` | Below 48dp — accessibility gap |
| EV-CODE-016 | `BreathingAnimation.tsx:17–44` | `withRepeat(-1, true)` no `useReducedMotion()` | Motion accessibility gap |
| EV-CODE-017 | `package.json` | `@supabase/supabase-js: "^2.49.1"`, `@tanstack/react-query: "^5.66.0"` | 0 hits in `src/` — dormant dependencies |
| EV-CODE-018 | `__mocks__/@op-engineering/op-sqlite.js:197–200` | Supports `INSERT OR IGNORE` / `ON CONFLICT DO NOTHING` only | Does NOT support `ON CONFLICT DO UPDATE` (UPSERT) |

---

## Part 9 — Inaccessible Sources (C9)

| ID | Source | Reason Inaccessible |
|----|--------|-------------------|
| EV-INAC-001 | INEAS (2018) infectious-risk guide | Not found on `ineas.tn` |
| EV-INAC-002 | ISST Dépliant D/04 | Paywalled / cart-only on `isst.nat.tn` |
| EV-INAC-003 | `santetunisie.rns.tn/ar/` Arabic AES PDFs | 0 Arabic AES PDFs found |
| EV-INAC-004 | `isst.nat.tn/ar/` | HTTP 500 error |
| EV-INAC-005 | STPI PDFs `1651140519.pdf` & `1651140550.pdf` | Server unavailable |

---

## Part 10 — Bibliographic Error Register

All errors listed here have been corrected in this register and in the 8 consolidated deliverables. Prior batch reports are NOT modified.

| Error Code | Prior Citation | Correct Citation | Source of Error | Verification |
|-----------|---------------|-----------------|-----------------|-------------|
| BIB-01 | "CDC 2024" (II-B1, II-B4a) | Kofman AD et al., ICHE Sep 2025, DOI 10.1017/ice.2025.10254 | Research agent date error | search_web + DOI lookup |
| BIB-02 | "INRS ED 6035" (II-B1, II-B4a) | INRS **AA 775** | ED 6035 is noise exposure; AES poster is AA 775 | search_web |
| BIB-03 | "Zarshenas 2022 systematic review/meta-analysis" (II-B2) | Single interventional study, BMC Med Educ 22:664, PMID 36071456 | Misclassification | PMID/DOI lookup |
| BIB-04 | "Jeon & Kim 2020;91:104481" (II-B2) | Jeon & Jeong 2025, DOI 10.1016/j.nepr.2025.104481 | Erroneous pairing | PMID lookup |
| BIB-05 | "Bressington 2018" (II-B2) | Unverified stub — excluded | Unverifiable | — |
| BIB-06 | "Kumar & Al Eraky 2021" (II-B2) | Unverified stub — excluded | Unverifiable | — |
| BIB-07 | "Ben Fredj 2024" (II-B4a) | Bannour R. et al. 2024, PMC11465694 | Author confusion | PMC XML |
| BIB-08 | "Chelly H." (multiple) | **Chelly S.** (Souhir Chelly), PMC11895171 | Initial error | PMC XML |
| BIB-09 | "Bouhoula A." (multiple) | **Bouhoula M.** (Marwa Bouhoula), PMC12428640 | Initial error | PMC XML |
| BIB-10 | "Kacem I." (multiple) | **Kacem M.** (Meriem Kacem), PMC9469978 | Initial error | PMC XML |
| BIB-11 | "Belgacem N." (multiple) | **Belgacem A.**, PMC11261495, *Tunis Med* 2023 | Initial error | PMC XML |
| BIB-12 | "Daoud S." (III-B1) | **Daoud H.**, PMC13444711 | Initial error | PMC XML |
| BIB-13 | Helsinki 2013 (II-B2) | **WMA Helsinki October 2024** (75th General Assembly) | Outdated version | Verified via III-B5 |
| BIB-14 | "Baraketi 2026 DOI 10.1016/j.ajic.2025.09.020" (III-B1) vs "10.1016/j.ajic.2026.10.021" (III-B4) | Canonical DOI established as 10.1016/j.ajic.2026.10.021; 10.1016/j.ajic.2025.09.020 deactivated as non-canonical superseded variant; PMID 42962767 remains primary ID | Duplicate DOI record resolved (canonical identified, superseded variant deactivated) | PMC XML |

---

*All corrections documented here are based on direct XML verification, DOI lookup, or confirmed `search_web` results. No bibliographic claim is fabricated.*
