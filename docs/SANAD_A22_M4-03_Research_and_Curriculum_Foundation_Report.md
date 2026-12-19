# SANAD A22 — M4-03 Research and Curriculum Foundation

**Batch identifier:** SANAD A22  
**Mission:** M4-03 — *Comprendre les résultats au fil du suivi*  
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`  
**Branch:** `migration/aes-guardian`  
**HEAD:** `06701db26c743461c7356adff470b7b865f627b5` (verified against expected)  
**Date:** 2026-12-19  
**Status:** Research dossier only — M4-03 remains a blocked placeholder.  
**Deliverable:** Sole report file `docs/SANAD_A22_M4-03_Research_and_Curriculum_Foundation_Report.md`.  
**No code was staged, committed, pushed, or modified. No lesson was authored in `modules.ts`. The live M4-03 placeholder was not modified.**

---

## Executive summary

M4-03 (`module-understand-followup-lesson-03`) is the 3rd slot of Module 4 (`module-understand-followup`, Pillar IV — *Comprendre le suivi*). It is currently `placeholder_blocked` / `category_c` with `existingLessonId: null`, `existingObjectiveIds: []`, `publicationEligible: false`, and `disposition: 'placeholder_blocked'`.

The Pillar IV-authorized educational theme (confirmed by owner decision F05 / EDU-05, recorded 2026-12-19) is schedule-free and threshold-free: **"Comprendre les résultats au fil du suivi"** — a result is one point-in-time piece of information whose meaning requires professional longitudinal interpretation; an additional examination does not automatically mean a diagnosis; a reassuring result alone does not authorize stopping recommended follow-up; learners formulate questions for clinicians rather than self-interpreting.

This dossier researches the educational and scientific foundations for that theme, maps claims to verified sources, evaluates the six proposed learning objectives, recommends a lesson architecture and activities, defines clinical boundaries, lists outstanding evidence questions, and identifies owner decisions and human-review requirements.

**No numerical laboratory thresholds, no seroconversion windows, no testing schedules, no diagnostic algorithms, no individual result interpretation, no claims that a result proves or excludes infection, no PEP decisions, no HBV/HBIG protocols, no treatment recommendations, and no clinical clearance decisions are introduced.** G-1/CR-10 and G-2 remain unresolved clinical gates.

---

## 1. Research methodology

The research followed the SANAD-mandated research-first procedure, identical in spirit to prior batches A12–A21:

1. **Repository and governance baseline inspection** — inspected `src/features/academy/modules.ts` and `src/features/academy/readiness.ts` for the M4-03 placeholder record, M4-01/M4-02 lessons, and readiness metadata. Inspected `src/features/academy/activities.ts`, `src/features/academy/visual-assets.ts`, `src/features/academy/validation.ts`, and the Academy test suites for existing activity and visual infrastructure.
2. **Master specifications consultation** — consulted the SANAD Academy Master Compendium (`docs/research/SANAD_Academy_Complete_Learning_Engine_Compendium.md`), Pillar IV lines 438–660; the Master Requirements and Decision Register (`docs/research/master-synthesis/SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md`, Part B.4 Educational Decisions EDU-04/EDU-05; Part C open actions); the Clinical Content and Validation Register; the Master Evidence and Source Register; and the Academy Master Completion Roadmap.
3. **Prior batch reports consulted** — A9 (Targeted Remediation Dossier, Independent Audit Report, Post-Commit Adversarial Audit), A10 (Technical Excellence Report), A11 (Learning Experience Report), A12 (Module 4 Follow-Up Curriculum Evidence Report), A13 (Module 4 Curriculum Reconciliation Report), A14 (M4-02 Five Dimensions Report), A16–A18 (M4-02 recovery/audit), A19 (M4-02 Traceability Readiness Remediation), A20 (Governance Adjudication), A21 (M4-02 Governance Closure Audit).
4. **Evidence hierarchy applied** — (1) WHO guidance, (2) CDC/USPHS guidance, (3) ECDC/EU guidance, (4) peer-reviewed literature, (5) authoritative Tunisian national guidance where available, (6) occupational-health and laboratory-medicine references. Primary sources and current authoritative documents prioritized. International guidance was never presented as Tunisian national policy.
5. **No fabrication of bibliographic details** — every source citation below is traceable to the Master Evidence and Source Register (`EV-*` IDs) or to a directly inspected repository file. Where a source is inaccessible or unverified, that is stated explicitly.
6. **Programme I** is absent/inaccessible and was not reconstructed, inferred, or invented.
7. **Git safety** — no staging, commit, push, fetch, reset, clean, stash, restore, deletion, rebase, or branch switch; no dependency installation; no Android build; unrelated lessons untouched.

---

## 2. Sources and bibliographic verification

All sources below are drawn from the Master Evidence and Source Register (`docs/research/master-synthesis/SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md`), which reconciles direct full-text/XML/DOI verification, external checks, and codebase inspection. Evidence class tags follow the register's 10-class system (`[EVIDENCE-...]`).

### 2.1 Tunisian national clinical sources (priority 5)

| ID | Exact title | Authoring org / authors | Date & version | DOI / PMID / URL | Relevant sections/pages | Evidence type | Applicability | Limitations | Legitimately supports | Cannot support |
|----|-------------|------------------------|----------------|------------------|------------------------|---------------|---------------|-------------|----------------------|----------------|
| EV-TN-C1-001 | *Guide National sur la Prévention et la Prise en Charge des Accidents d'Exposition au Sang* | Ministère de la Santé Publique / DSSB / PNLS; principal author Dr Lamia Ammari (La Rabta) | PDF created 2025-02-10; server Last-Modified 12 June 2025; 28 pp., French only | `santetunisie.rns.tn` | p. 13 first-aid; pp. 17–19 §7.4–§7.6 follow-up; §7.5 psychological referral; Tableau III p. 18; Annexe p. 26 | C1 — Tunisian national clinical guideline, read in full | Tunisia, occupational blood exposure follow-up for HCWs | 3 confirmed internal contradictions (§7.4.3 vs Tableau III S12 HIV; anti-HBs threshold p.15 vs p.21 vs STPI p.51); French only; no Arabic version on `santetunisie.rns.tn/ar/` | Purpose of post-AES follow-up; five-dimension coordination; risk/source dependence; psychological support (§7.5); confidentiality framing linked to Law 2004-63 Art. 23 | Fixed lab intervals; seroconversion windows; thresholds; individual result interpretation; PEP regimens; any numerical cutoff |
| EV-TN-C1-002 | *Recommandations pour la prévention et la prise en charge des infections à VIH — Traitement antirétroviral* (DSSB/PNLS ARV) | Direction des Soins de Santé de Base (DSSB) / PNLS | December 2020 (server date March 2022); 48 pp.; Ch. VI.2 pp. 34–36, 41 | `santetunisie.rns.tn` | pp. 34–36, 41 adult PEP regimen | C1 — Tunisian national clinical guideline, read in full | Tunisia, adult HIV PEP | Superseded in part by 2025 Guide; PEP drug content is out of SANAD scope (CLIN-01) | Context for PEP existence as clinician-decided treatment | PEP drug names, durations, regimens, dosing |
| EV-TN-C1-003 | *Recommandations Tunisiennes pour la Prévention et le Traitement de l'Hépatite B* (STPI/STGE) | Société Tunisienne de Pathologie Infectieuse / Société Tunisienne de Gastro-Entérologie | October 2019; 61 pp. | `infectiologie.org.tn` | p. 51 anti-HBs > 100 UI/L recommended for HCWs; HBIG + vaccine booster within 72h | C1 — Tunisian national clinical guideline, read in full | Tunisia, HBV prevention/treatment | Disputed threshold vs Guide 2025 p.15 (≥10 mUI/ml) — decision F-1 unresolved; G-2 gate | Context for HBV vaccination/responder discussion (blocked content) | Anti-HBs numerical threshold; HBIG protocol; vaccination schedule |
| EV-TN-C2-001 | *Follow-up discontinuation after occupational blood/body fluid exposure at La Rabta Hospital* (AJIC, in press) | Baraketi E. et al. | 2026 (in press); N = 2,798 declared AES 2021–2024; 472 non-completers; 334 telephone interviews | PMID 42962767; DOI candidates `10.1016/j.ajic.2025.09.020` vs `10.1016/j.ajic.2026.10.021` (unresolved conflict, BIB-14) | Abstract only | C2 — peer-reviewed Tunisian clinical study, abstract tier | Tunisia, HCW follow-up discontinuation | DOI conflict unresolved; full text not inspected; abstract-only scope; single hospital (Rabta) | Early discontinuation occurs frequently (66.7% of 472 non-completers abandoned on Day 0; 22.0% within 4 weeks; PEP recipients higher 4-week dropout); supports non-blaming continuity theme | App improves adherence; any schedule; DOI asserted as canonical; prevalence generalizable beyond Rabta |
| EV-TN-C2-002 | *AES characteristics and psychological impact (anxiety) among HCWs at Sfax Hédi Chaker Hospital* | Daoud H., Sellami I. et al. | 2026; N = 201 (2023, Sfax) | PMC13444711 | Full text (XML verified) | C2 — peer-reviewed Tunisian clinical study | Tunisia, HCW AES psychological impact | Abstract/full text tier; single center; anxiety measured by GAD-7 (out of SANAD scope per CLIN-02) | 11.0% (22/201) clinically significant anxiety; 83.1% needlesticks; 48.8% interns — supports psychological support dimension context | GAD-7 screening; prevalence figures in learner copy; mental health screening content |
| EV-TN-C2-003 | *Room of Errors AES simulation study* (Sousse) | Bouhoula M., Kacem I. et al. | 2025; N = 63 (Sousse) | PMID 40949887; PMC12428640; DOI 10.2147/AMEP.S530487 | Full text (XML verified) | C2 — peer-reviewed Tunisian clinical/educational study | Tunisia, AES knowledge/simulation | Non-RCT; small sample; knowledge score rose 2→4–5 (p<0.001); ~46.6% still missed Médecin du Travail consultation | Simulation/training improves AES knowledge; occupational-health consultation gap exists | Any schedule; clinical protocol; universal pattern |
| EV-TN-C2-004 | *AES knowledge, attitudes, practices and eHealth literacy among Tunisian medical students* (BMC Medical Education) | Chelly S. et al. | 2025; N = 580 (Sousse medical students) | PMID 40069684; PMC11895171; DOI 10.1186/s12909-024-06544-2 | Full text (XML verified) | C2 — peer-reviewed Tunisian clinical study | Tunisia, medical students (not nurses — distinct audience) | 70% zero AES training; 24.3% already exposed; 65.7% unaware of standard precautions — medical students, not the SANAD nurse audience | Training gap and eHealth literacy correlation exist in Tunisian trainees | Nurse-specific results; any clinical protocol |
| EV-TN-C2-005 | *AES knowledge, attitudes, practices among OR nurses in Sousse* (La Tunisie Médicale) | Belgacem A. et al. | December 2023; N = 133 (Sousse 2 CHUs, OR nurses) | PMID 38477196; PMC11261495; DOI 10.7416/ai.2019.2305 (DOI year discordant — pub year confirmed 2023) | Full text (XML verified) | C2 — peer-reviewed Tunisian clinical study | Tunisia, OR nurses | 63.1% exposed; 81% needlesticks; 91.7% recapping injuries; 48.1% trained | Recapping and sharps-disposal exposures dominate; training gaps exist | Any follow-up content; HBV/HIV schedules |
| EV-TN-C2-006 | *Occupational blood/body fluid exposures and HCV seroconversion at Monastir Fattouma Bourguiba CHU* (PLOS ONE) | Kacem M. et al. | 2022; N = 1,493 | PMID 36099280; PMC9469978; DOI 10.1371/journal.pone.0274609 | Full text (XML verified) | C2 — peer-reviewed Tunisian clinical study | Tunisia, HCV seroconversion after occupational exposure | 2 female HCWs seroconverted (0.13%); neither had source testing nor completed follow-up — supports incomplete follow-up risk | Incomplete follow-up leaves seroconversion undetected; source testing and completion matter | Any HCV testing schedule; seroconversion window; individual interpretation |
| EV-TN-C2-007 | *Impact of training on sharps container compliance at Sahloul CHU Sousse* (Antimicrobial Resistance and Infection Control) | Bannour R. et al. | 2024 | PMID 39390611; PMC11465694; DOI 10.1186/s13756-024-01446-w | Full text | C2 — peer-reviewed Tunisian clinical study | Tunisia, sharps safety training | Quasi-experimental, not RCT; compliance 60.3%→77.6% (p<0.001) | Training improves sharps safety behavior | Any follow-up content |
| EV-TN-C2-008 | *AES management among HCPs and trainees at 2 Sfax CHUs* | Hajjaji Darouiche M. et al. | 2014; N = 593 cases / 507 HCWs | PMID 24463802; PMC7767591 | Full text (XML verified) | C2 — peer-reviewed Tunisian clinical study | Tunisia, AES management | Older data; only 41.4% staff / 42.2% trainees saw physician ≤ 4h; 7.7% made wound bleed (prohibited) | Delayed/skipped physician consultation is a real Tunisian problem | Any 4-hour rule presented as Tunisian mandate |
| EV-TN-C2-009 | *AES knowledge, attitudes, practices in general surgery — Charles Nicolle Hospital* | Ennigrou S. et al. | 2004; N = 114 | PMID 15517947 | Abstract only | C2 — peer-reviewed Tunisian clinical study | Tunisia, general surgery AES | 20+ years old; abstract only | 75% underreporting; only 11.4% proper first-aid; zero source serologies done | Any current protocol |

### 2.2 International clinical guidelines (priority 1–3)

| ID | Exact title | Authoring org / authors | Date & version | DOI / PMID / URL | Relevant sections/pages | Evidence type | Applicability | Limitations | Legitimately supports | Cannot support |
|----|-------------|------------------------|----------------|------------------|------------------------|---------------|---------------|-------------|----------------------|----------------|
| EV-INT-G-001 | *Guidelines for HIV post-exposure prophylaxis* | World Health Organization | July 2024 (1st edition); ISBN 978-92-4-009513-7 | `who.int/publications/i/item/9789240095137` | PEP initiation < 24h ideal / ≤ 72h cutoff; omits routine S6 HIV test; soap-and-water first aid; cautions against caustic agents | C4 — international clinical guideline | Global; not Tunisian policy | Does not override Tunisian national authority; PEP drug content out of SANAD scope | Why testing schedules evolve across guidelines (comparison context only); soap-and-water first aid | Any schedule/threshold presented as Tunisian policy; PEP drug names |
| EV-INT-G-002 | *2025 US Public Health Service Guidelines for Management of Occupational Exposures to HIV and Recommendations for Postexposure Prophylaxis* | Kofman AD et al. (Kuhar DT senior author) | September 2025; ICHE 46(9):863–873 | DOI 10.1017/ice.2025.10254 | Prefers BIC/FTC/TAF; drops routine PEP toxicity labs if baseline normal; ASAP initiation framing; supersedes 2013 Kuhar guidelines | C4 — international clinical guideline (bibliographic correction BIB-01 replaces "CDC 2024") | US; not Tunisian policy | Rapidly evolving schedules demonstrate why static app schedules are unsafe | Comparison context: follow-up testing schedules change as assays improve | US regimen/dose/schedule presented as Tunisian rule |
| EV-INT-G-003 | *Traitement préventif post-exposition au VIH* (HAS/ANRS-MIE/CNS) | Haute Autorité de Santé / ANRS / CNS | July 2024 | `has-sante.fr`, `anrs.fr`, `geres.org` | ≤ 4h ideal; > 48h futile; 28-day TDF+FTC/TAF+BIC preferred; omits routine S6 HIV test | C4 — international clinical guideline | France/EU; not Tunisian policy | PEP drug content out of SANAD scope | Why early clinical evaluation matters (comparison context only) | Any 4-hour rule as Tunisian mandate; PEP details |
| EV-INT-G-004 | *Accidents d'exposition au sang (AES) — Conduite à tenir* (Poster AA 775) | INRS (France) | Reference: Poster AA 775 (not ED 6035 — BIB-02 correction) | `inrs.fr` | 5-minute skin antiseptic soak; ocular rinse ≥ 5 min | C4 — international occupational-health reference | France; not Tunisian policy | Bibliographic correction applied (ED 6035 is noise exposure); first-aid content is gated by C-1/CR-Q02 | First-aid context only; not used in M4-03 | Any first-aid protocol in M4-03 |
| EV-INT-G-005 | CDC MMWR HBV (Schillie et al.) | U.S. CDC | December 2013 | — | Evaluating HCP for HBV protection | C4 — international | US; not Tunisian policy | Comparison context for G-2 | HBV responder concept context only | Anti-HBs threshold; HBIG protocol |
| EV-INT-G-006 | CDC MMWR HCV (Moorman et al.) | U.S. CDC | July 2020 | — | Testing/management of HCP exposed to HCV | C4 — international | US; not Tunisian policy | Comparison context for G-1/CR-10 | HCV RNA + anti-HCV testing concept context only | HCV schedule; seroconversion window |
| EV-INT-G-007 | EU Council Directive 2010/32/EU | EU Council | 10 May 2010 | — | Sharps injury prevention in hospital/healthcare sector | C4 — international legal/framework | EU; not Tunisian law | Framework/reporting context, not prescriptive clinical protocol | Institutional reporting and continuity context | Any Tunisian legal reporting route |
| EV-INT-G-008 | OSHA 29 CFR 1910.1030 / ANSI Z358.1 | US OSHA / ANSI | — | — | Emergency eyewash 10–15 min (diverges from Guide 2025 ≥ 5 min) | C4 — international occupational-health | US; not Tunisian policy | Diverges from Tunisian Guide duration | Contrasts duration recommendations across jurisdictions | Any rinse duration taught in M4-03 |

### 2.3 Peer-reviewed systematic reviews / meta-analyses (priority 4)

| ID | Authors | Year | PMID/DOI | Key finding for M4-03 | Evidence type | Limitations |
|----|---------|------|----------|----------------------|---------------|-------------|
| EV-SR-001 | Behzadmehr R. et al. | 2023 | PMID 34913621 | Global NSI non-reporting 59.9% (41 studies, N=19,635) | C5 systematic review | Underreporting context; not follow-up-specific |
| EV-SR-006 | Sim JJM et al. | 2022 | PMID 35754937; PMC9212904 | Non-immersive 2D simulation outperforms 3D/VR for clinical reasoning (12 RCTs) | C5 systematic review | Supports 2D scenario design for M4-03 (not 3D/VR) |
| EV-SR-007 | Phillips JL et al. | 2019 | PMID 31144348 | Spaced education works for practicing clinicians (20/23 studies) | C5 systematic review | Session-only SANAD cannot do cross-session spacing |
| EV-SR-008 | Chien LY et al. | 2025 | PMID 41005050 | Spaced education sustained 6-month EBP gains in clinical nurses (N=102) | C5 systematic review | Cross-session — out of SANAD session-only scope |
| EV-SR-009 | Leung AYM et al. | 2025 | PMID 41308187 | Serious game: observed PPE improved; KAP self-report NO significant difference | C5 systematic review | Counters gamification; supports non-gamified design |
| EV-SR-010 | Demircan B. et al. | 2024 | PMID 39128400 | Serious games knowledge CI crossed zero (g=0.49, 95% CI [-0.09,1.08]); I²=95.9% | C5 systematic review | High heterogeneity; gamification evidence weak |
| EV-SR-015 | Xu X. et al. | 2022 | PMID 36045726 | Nursing student NSI: 35% prevalence, 63% unreported | C6 individual study | Underreporting context |

### 2.4 Individual peer-reviewed studies (priority 4)

| ID | Authors | Year | PMID/DOI | Key finding for M4-03 | Evidence type |
|----|---------|------|----------|----------------------|---------------|
| EV-S-003 | Roediger HL, Butler AC | 2011 | PMID 20951630 | Retrieval practice / testing effect | C6 |
| EV-S-004 | Tanner CA | 2006 | PMID 16780008 | Clinical Judgment Model for scenario-based learning | C6 |
| EV-S-013 | Sweller J | 1988 | — | Cognitive Load Theory / microlearning foundations | C6 |
| EV-S-014 | Beaton DE et al. | 2000 | PMID 11124735 | WHO/ISPOR cross-cultural adaptation methodology | C6 |

### 2.5 Grey literature (priority 6)

| ID | Source | Type | Key content | Relevance to M4-03 |
|----|--------|------|-------------|-------------------|
| EV-G-007 | WHO Academy & OpenWHO | eLearning platform | Zero-login FR/AR offline bundles | Benchmark for offline bilingual delivery |
| EV-G-011 | urgencemonastir.com | CHU web sheet | CHU Monastir emergency AES protocol sheet (5–10 min ocular rinse) | Tunisian institutional context only |

### 2.6 Inaccessible sources (C9) — disclosed, not cited as evidence

| ID | Source | Reason inaccessible |
|----|--------|-------------------|
| EV-INAC-001 | INEAS (2018) infectious-risk guide | Not found on `ineas.tn` |
| EV-INAC-002 | ISST Dépliant D/04 | Paywalled / cart-only on `isst.nat.tn` |
| EV-INAC-003 | `santetunisie.rns.tn/ar/` Arabic AES PDFs | 0 Arabic AES PDFs found |
| EV-INAC-004 | `isst.nat.tn/ar/` | HTTP 500 error |
| EV-INAC-005 | STPI PDFs `1651140519.pdf` & `1651140550.pdf` | Server unavailable |

### 2.7 Source limitations and uncertainties (cross-cutting)

1. **Baraketi 2026 (PMID 42962767) DOI conflict** — two candidate DOIs (`10.1016/j.ajic.2025.09.020` vs `10.1016/j.ajic.2026.10.021`) unresolved (BIB-14); full text not inspected; abstract-only scope. Not used to establish any schedule, and no PMID/DOI appears in learner copy.
2. **Guide National AES 2025 internal contradictions** — §7.4.3 (p.17) vs Tableau III (p.18) S12 HIV-PEP contradiction; anti-HBs threshold p.15 vs p.21 vs STPI p.51. These remain blocked under G-1/CR-10 and G-2/F-1.
3. **International guidelines are comparison context only** — WHO/CDC/HAS/ECDC schedules and cutoffs are never presented as Tunisian policy and never appear in learner copy.
4. **Tunisian studies are single-center or abstract-limited** — findings contextualize discontinuation and anxiety but do not establish app efficacy or universal patterns.
5. **No ECDC-specific Tunisian-relevant follow-up schedule was identified** — ECDC/EU appears as framework/reporting context (Directive 2010/32/EU) only.

---

## 3. Evidence synthesis

### 3.1 What follow-up is (established by authoritative sources)

- Post-AES follow-up **continues the initial evaluation**; its content depends on exposure transmission risk and source status (Guide National AES 2025, §7.4 & §7.6; EV-TN-C1-001).
- Follow-up spans **five complementary dimensions**: clinical, biological, therapeutic (when prescribed), psychological, and informational/communication continuity including confidentiality (Guide 2025 §7.4–§7.6; Law 2004-63 Art. 23; Pillar IV model confirmed by EDU-05).
- Psychological support (§7.5) addresses anxiety, fear, guilt, and return-to-work difficulty (Guide 2025; EV-TN-C1-001; EV-TN-C2-002 documents 11.0% clinically significant anxiety among exposed HCWs).
- Informational/communication continuity and confidentiality are anchored in Organic Law 2004-63 Art. 23 (EV-TN-L-001; EV-TN-C1-001).
- Follow-up is **professionally defined and adapted**; it is not a personal decision or self-discontinued (Guide 2025; EV-TN-C1-001).

### 3.2 Why results must be understood longitudinally (established)

- A laboratory or clinical result is **information at one point in time**; its meaning depends on exposure context, timing, test characteristics, and professional assessment. This is a general medical-evidence principle, not a Tunisian-specific schedule.
- **Seroconversion windows and follow-up schedules are jurisdiction-specific and contradictory** — Guide 2025 (§7.4.3 p.17 vs Tableau III p.18 vs Annexe p.26) contradicts itself on S12 HIV (G-1/CR-10 blocked); WHO 2024 omits routine S6 HIV test; USPHS/CDC 2025 shortens HIV follow-up based on modern 4th-gen/NAT assays. Therefore no universal pattern can be taught.
- **Incomplete follow-up leaves seroconversion undetected** — Kacem 2022 (EV-TN-C2-006): 2 HCV seroconversions occurred in HCWs who had no source testing and did not complete follow-up. This supports why completion matters, without specifying any schedule.
- **Early discontinuation is frequent and non-blaming** — Baraketi 2026 (EV-TN-C2-001): 66.7% of non-completers abandoned on Day 0; 22.0% within 4 weeks; PEP recipients had higher 4-week dropout. Supports framing discontinuation as a system/continuity problem, not individual failure.
- **M6 follow-up is not universal** — CLIN-03 (decision register): M6 is absent from Guide 2025, WHO 2024, CDC/USPHS 2025. Teaching M6 as a rule would be false.
- **Anti-HBs threshold is disputed** — Guide 2025 p.15 (≥10 mUI/ml general) vs STPI 2019 p.51 (>100 UI/L recommended for HCWs) (G-2/F-1 blocked).

### 3.3 What learners can safely take away (educational synthesis)

1. A result is one snapshot; professionals may consider several results together over time.
2. An additional examination does not automatically mean a diagnosis — it may be ordered to clarify context, monitor tolerance, or rule something out.
3. A reassuring result does not authorize the learner to stop recommended follow-up — only the authorized professional can adapt or close follow-up.
4. Feeling well / having no symptoms does not mean follow-up is finished (carried from M4-01; Guide 2025 §7.4/§7.6).
5. Learners should prepare clear, non-blaming questions for clinicians rather than self-interpreting lab values from online charts.
6. Follow-up is individualized — two workers with similar exposures may have different pathways based on risk and source status.

---

## 4. Claim-to-source mapping

| Claim ID | Claim statement (educational, non-clinical) | Source(s) | Evidence class | Status | Clinical gate dependency |
|----------|--------------------------------------------|-----------|----------------|--------|-------------------------|
| C-MS-01 | Post-AES follow-up continues initial assessment; content depends on exposure risk and source status | Guide 2025 §7.4, §7.6 (EV-TN-C1-001) | C1 | Established by authoritative Tunisian source | None |
| C-MS-02 | Follow-up coordinates five complementary dimensions (clinical, biological, therapeutic when prescribed, psychological, informational/communication continuity incl. confidentiality) | Guide 2025 §7.4–§7.6 (EV-TN-C1-001); Law 2004-63 Art. 23 (EV-TN-L-001); Pillar IV model (EDU-05) | C1 | Established | None |
| C-MS-03 | Psychological support is a recognized follow-up dimension (§7.5) addressing anxiety, fear, guilt, return-to-work difficulty | Guide 2025 §7.5 (EV-TN-C1-001); Daoud 2026 (EV-TN-C2-002, 11.0% anxiety) | C1 + C2 | Established | None |
| C-MS-04 | Informational/communication continuity and confidentiality are part of follow-up; personal data protected under Law 2004-63 Art. 23 | Guide 2025 §7.6 (EV-TN-C1-001); Law 2004-63 Art. 23 (EV-TN-L-001) | C1 | Established (confidentiality duty only; not reporting routes/retention) | None |
| C-MS-05 | A result is information at one point in time; meaning requires professional longitudinal context | General medical-evidence principle; supported by contradictory schedules across Guide 2025 vs WHO 2024 vs CDC/USPHS 2025 (EV-TN-C1-001, EV-INT-G-001, EV-INT-G-002, EV-INT-G-003) | C1 + C4 | Established as conceptual principle; no schedule taught | G-1/CR-10 if any schedule added |
| C-MS-06 | An additional examination does not automatically mean a diagnosis | General clinical reasoning principle; consistent with professional-assessment framing (Guide 2025 §7.4) | C4 context | Established conceptually | None |
| C-MS-07 | A reassuring result alone does not authorize stopping recommended follow-up; only the authorized professional can adapt/close follow-up | Guide 2025 §7.4/§7.6 (EV-TN-C1-001); Baraketi 2026 discontinuation context (EV-TN-C2-001) | C1 + C2 | Established | None |
| C-MS-08 | Feeling well / no symptoms does not mean follow-up is finished | Guide 2025 §7.4/§7.6 (EV-TN-C1-001); carried from M4-01 | C1 | Established | None |
| C-MS-09 | Incomplete follow-up can leave seroconversion undetected; source testing and completion matter | Kacem 2022 HCV seroconversion (EV-TN-C2-006) | C2 | Established (context, no schedule) | None |
| C-MS-10 | Early follow-up discontinuation is frequent and is a continuity/system issue, not individual failure | Baraketi 2026 (EV-TN-C2-001, 66.7% Day 0 dropout) | C2 | Established (qualitative context; abstract-only; DOI conflict unresolved) | BARAKETI-DOI-CONFLICT if PMID/DOI cited |
| C-MS-11 | Follow-up is individualized; two exposed workers may have different pathways | Guide 2025 risk/source dependence (EV-TN-C1-001); Pillar IV individual-adaptation cross-cutting principle (EDU-05) | C1 | Established | None |

**Blocked claims (cannot be made without resolving clinical gates):**
- C-BLK-01: Any serological follow-up schedule (HIV S6/S12, HBV, HCV RNA/anti-HCV intervals) — blocked by G-1/CR-10 (Guide 2025 internal contradiction).
- C-BLK-02: Anti-HBs threshold (≥10 vs >100 UI/L for HCWs) — blocked by G-2/F-1.
- C-BLK-03: HBV vaccination protocol / HBIG indication — blocked by G-2.
- C-BLK-04: Any statement that a particular result proves or excludes infection — prohibited by absolute clinical boundaries.
- C-BLK-05: M6 as a universal follow-up milestone — contradicted by CLIN-03 (absent from Guide 2025, WHO 2024, CDC/USPHS 2025).

---

## 5. Evaluation of proposed learning objectives

The six candidate objectives were evaluated against the evidence and the absolute clinical boundaries. **All six are educationally sound as schedule-free, threshold-free conceptual directions and require no clinical gate to teach.** Recommended changes are noted.

| # | Candidate objective | Evaluation | Recommended change | Evidence support | Blocked? |
|---|--------------------|------------|-------------------|------------------|----------|
| A | *Explain why post-exposure results must be understood within a broader follow-up process.* | **Approved.** Directly supported by C-MS-01, C-MS-05, C-MS-07. Consistent with Pillar IV L3 and M4-01 boundary. | None needed; retain as-is. | C-MS-01, C-MS-05, C-MS-07 | No |
| B | *Explain conceptually why different biological tests may investigate different aspects of an exposure or infection.* | **Approved with wording refinement.** Supported by risk/source dependence (C-MS-01) and professional-assessment framing. Must avoid teaching any diagnostic algorithm or test panel. | Add explicit guard: "without teaching which tests are ordered, when, or how to interpret them." | C-MS-01, C-MS-05 | No (if no algorithm taught) |
| C | *Explain why the meaning of a result depends on exposure context, timing, test characteristics and professional assessment.* | **Approved.** Supported by contradictory international schedules (C-MS-05) and professional-assessment framing. Must not provide numerical windows or thresholds. | Retain as-is; explicitly schedule-free and threshold-free. | C-MS-05, C-MS-06 | No |
| D | *Explain why professionals may consider several results together rather than interpreting one isolated result.* | **Approved.** Supported by longitudinal-interpretation principle (C-MS-05, C-MS-06). Must avoid presenting universal patterns or diagnostic conclusions. | Add guard: "without presenting universal result patterns or implying any specific combination proves/excludes infection." | C-MS-05, C-MS-06 | No |
| E | *Clarify that laboratory results must be interpreted by qualified professionals in the appropriate clinical context.* | **Approved.** Supported by professional-assessment framing (C-MS-05, C-MS-07) and M4-01 boundary. | Retain as-is. | C-MS-05, C-MS-07 | No |
| F | *Help learners formulate questions, communicate concerns and understand why follow-up instructions must come from their treating professionals.* | **Approved.** Supported by non-blaming participation framing (Pillar IV L4 adjacent; EV-TN-C2-001 discontinuation context). Must not give learners clinical decision authority. | Retain as-is; frame as question-preparation, not self-advocacy for treatment changes. | C-MS-07, C-MS-08, C-MS-10 | No |

**Overall assessment:** All six objectives are safe, evidence-aligned, and schedule-free. None requires G-1/CR-10 or G-2 closure. Objective B needs the strongest guardrail to prevent slipping into diagnostic-algorithm territory. Objective D needs a guard against universal patterns.

---

## 6. Recommended lesson architecture

### 6.1 Design principles (aligned with SANAD Academy and Programme IV)

- **Schedule-free and threshold-free:** no dates, intervals, cutoffs, titers, or calendars anywhere.
- **Non-gamified:** no points, streaks, badges, timers, locks, leaderboards, competitive rankings, or AI grading (EDU-02 confirmed; Programme IV Part IV rejected mechanics).
- **Offline-first, deterministic:** all content bundled; zero network dependency; zero LLM.
- **Bilingual FR/AR (EN present):** all text via `localized(fr, en, ar)`; MSA Arabic only, no Darija; Western digits; Unicode bidi isolation for Latin tokens (R4–R5, R12).
- **Non-punitive:** neutral error styling; 3-part explanatory feedback (correct / why distractor wrong / clinical implication); no "wrong!" (R7).
- **Fictional cases labeled:** `[Cas pédagogique fictif]` / `[حالة تعليمية خيالية]` (R9).
- **Session-only progress:** no cross-session persistence (RM-0.3 active).
- **Health-literacy, not clinical decision-making:** learners understand results conceptually; professionals interpret.

### 6.2 Recommended sequence (progressive conceptual explanation)

| Step | Section type | Purpose | Content |
|------|-------------|---------|---------|
| 1 | `reflection_prompt` (curiosity hook) | Activate prior belief; surface misconception "one reassuring test = finished" | Fictional vignette: nurse with reassuring Day-0 result considers skipping next visit; why not? |
| 2 | `learning_objective` | State objective | Objective-O1 (see §7) |
| 3 | `explanatory_text` (retrieval) | Retrieve M4-01/M4-02 | Follow-up continues after first visit; five dimensions; professionally defined |
| 4 | `image` (visual concept) | Introduce snapshot-vs-trajectory metaphor | `bundled://educational/m4-followup-results` diagram: isolated point vs line over time; no numeric dates |
| 5 | `explanatory_text` | Point-in-time result concept | A result is information at one moment; meaning depends on context, timing, test characteristics, professional assessment |
| 6 | `comparison` | What I know vs what needs clinician interpretation | Sort statements: learner can observe (e.g., "test was done") vs clinician must interpret (e.g., "what the value means for me") |
| 7 | `explanatory_text` | Why additional exams occur | An extra test ≠ diagnosis; may clarify, monitor tolerance, rule something out |
| 8 | `warning` (misconception correction) | Reassuring result ≠ stop follow-up | Explicitly refute: "One reassuring test closes follow-up" |
| 9 | `constructed_recall` or `multi_select` | Formulate questions for clinician | Learner drafts/selects non-blaming questions to bring to next visit |
| 10 | `scenario_branch` | Premature-reassurance scenario | Branching dialogue: reassuring intermediate result, pressure to stop; safe recovery path; terminal debrief |
| 11 | `reflection_prompt` | Private reflection | What questions would I bring? (do not write; keep in mind) |
| 12 | `summary` | Key takeaways | Result = one snapshot; professional longitudinal interpretation; extra exam ≠ diagnosis; reassuring ≠ stop; prepare questions |

**Activities (3, all existing renderers):**
1. `comparison` — sort statements into "learner observes" vs "clinician interprets" (no clinical interpretation by learner).
2. `constructed_recall` — formulate 1–2 questions to bring to the clinician; compare with model (private, ungraded).
3. `scenario_branch` — premature-reassurance decision path with safe recovery branch and terminal debrief.

**Estimated minutes:** 7–8 (consistent with M4-01/M4-02 shift-break pacing).

### 6.3 Cognitive level and evidence

- Cognitive level: primarily `Understand` with `Apply` elements (scenario, question formulation).
- Aligns with Programme IV adopted systems: Concept-Based Learning, Cognitive Apprenticeship (modeling → scaffolding → fading), Scenario-Based Learning, Retrieval Practice with Elaborative Feedback, Guided Self-Directed Learning.
- Rejects: unassisted discovery (Alfieri 2011, d=-0.38), drag-and-drop-only, timed speed-tap, raw free-text NLP auto-grading, spin-wheels/loot boxes/leaderboards (Programme IV Part IV).

---

## 7. Proposed learning objectives (final recommended set)

Building on the six candidate objectives (all approved), the following operational objectives are proposed for authoring. Each is schedule-free and threshold-free.

| Objective ID | Statement (FR / EN / AR) | Cognitive level | Candidate mapping |
|--------------|--------------------------|-----------------|-------------------|
| `objective-m403-result-snapshot` | Expliquer qu’un résultat est une information à un moment donné, dont le sens dépend du contexte et de l’interprétation professionnelle. / Explain that a result is information at one moment whose meaning depends on context and professional interpretation. / شرح أن النتيجة هي معلومة في لحظة معينة، ويعتمد معنى على السياق والتفسير المهني. | Understand | A, C |
| `objective-m403-multiple-results` | Expliquer pourquoi le professionnel peut considérer plusieurs résultats ensemble plutôt qu’un résultat isolé. / Explain why a professional may consider several results together rather than one isolated result. / شرح لماذا قد يأخذ المختص عدة نتائج معًا بدلاً من نتيجة منفردة. | Understand | D |
| `objective-m403-extra-exam` | Expliquer qu’un examen supplémentaire ne signifie pas automatiquement un diagnostic. / Explain that an additional examination does not automatically mean a diagnosis. / شرح أن فحصًا إضافيًا لا يعني تلقائيًا تشخيصًا. | Understand | D |
| `objective-m403-reassuring-not-stop` | Expliquer qu’un résultat rassurant n’autorise pas à arrêter le suivi recommandé seul ; seul le professionnel habilité peut adapter ou clore le suivi. / Explain that a reassuring result does not authorize stopping recommended follow-up alone; only the authorized professional can adapt or close follow-up. / شرح أن نتيجة مطمئنة لا تخول إيقاف المتابعة الموصى بها من تلقاء oneself؛ فقط المخول يمكنه تعديل أو إنهاء المتابعة. | Understand | A, E |
| `objective-m403-prepare-questions` | Formuler des questions claires et sans blame à apporter au clinicien plutôt que d’interpréter soi-même ses résultats. / Formulate clear, non-blaming questions to bring to the clinician rather than self-interpreting one's results. / صياغة أسئلة واضحة وغير لائمة لجلبها إلى المختص بدلاً من تفسير النتائج شخصيًا. | Apply | F |

**All five objectives are blocked from promotion until:** owner adjudication (F05 already recorded for scope; owner curriculum-authorization for M4-03 specifically), named reviewer assignment, and all pending review domains (clinical, nursing_educational, bilingual_fr_ar, editorial; legal_privacy if confidentiality content included). **None are blocked by G-1/CR-10 or G-2.**

---

## 8. Proposed activities and explanations

### 8.1 Activity 1 — Comparison: "What I observe vs what the clinician interprets" (`comparison`)

**Purpose:** Reinforce that learners observe facts (a test happened, a visit occurred) while interpretation belongs to the professional.

**Structure:** 4–6 short statements, each sorted into one of two buckets:
- Bucket A: "Ce que je peux observer / rapporter" (what I can observe/report)
- Bucket B: "Ce que seul le clinicien interprète" (what only the clinician interprets)

**Example statements (non-numerical, non-diagnostic):**
- "Un examen de laboratoire a été prescrit." (A lab test was prescribed.) → Bucket A
- "Le résultat indique que je suis protégé(e)." (The result indicates I am protected.) → Bucket B
- "J’ai un rendez-vous de suivi fixé." (I have a follow-up appointment scheduled.) → Bucket A
- "Ce résultat signifie que je n’ai pas été infecté(e)." (This result means I was not infected.) → Bucket B
- "Je me sens bien et sans symptôme." (I feel well, no symptoms.) → Bucket A
- "Ce résultat suffit à clore le suivi." (This result is enough to close follow-up.) → Bucket B

**Feedback:** per-item, non-punitive; explains why interpretation is the clinician's role and why a result is not self-interpreted.

**Renderer:** existing `comparison` (one_to_one or two-bucket sort). No new infrastructure.

### 8.2 Activity 2 — Constructed recall: "Questions for my clinician" (`constructed_recall`)

**Purpose:** Learner formulates clear, non-blaming questions to bring to the clinician (objective F), then self-compares with a model list.

**Prompt (private, ungraded, ephemeral):** "Préparez 1 ou 2 questions que vous aimeriez poser au clinicien lors du prochain suivi. Ne notez rien ici ; gardez-les en tête." / "Prepare 1–2 questions you'd like to ask the clinician at the next follow-up. Do not write anything here; keep them in mind."

**Self-check toggle chips (optional, P1):** "Did my question cover: [ ] what this result means for me / [ ] whether another test is needed / [ ] when to come back / [ ] what to do if I feel worried?"

**Model answer (revealed after recall):** Example non-blaming questions: "Que signifie ce résultat pour ma situation ?", "Faut-il un autre examen, et pourquoi ?", "Quand dois-je revenir vous voir ?", "À qui m'adresser si j'ai un doute ou un symptôme ?"

**Feedback:** `modelAnswer` + `comparisonGuidance` + key-point self-audit prompts; strictly ungraded; text never persisted (A29 / ConstructedRecall privacy).

**Renderer:** existing `constructed_recall` (minHeight 44dp accessibility fix noted in Compendium; track as P0 if used).

### 8.3 Activity 3 — Scenario branch: "The reassuring intermediate result" (`scenario_branch`)

**Purpose:** Practice not stopping follow-up after a reassuring intermediate result; safe recovery path; terminal debrief (objectives A, D, E).

**Vignette (fictional, labeled `[Cas pédagogique fictif]`):** Night shift; an exposed nurse receives a reassuring intermediate result and is tempted to skip the next visit because "everything looks fine." The charge nurse says "come back if a problem appears." The learner chooses how to respond.

**Branch nodes (non-punitive, semantic outcomes `optimal | acceptable_with_caution | unsafe_detour_recoverable`):**
1. Keep the appointment and prepare questions → optimal.
2. Ask the charge nurse to clarify who decides → acceptable_with_caution.
3. Skip the visit because result is reassuring → unsafe_detour_recoverable → safe recovery branch (contact care team, reschedule).

**Terminal debrief:** neutral narrative consequence + rationale; no score; no "wrong!" banner; optional 1-item transfer check ("If the same situation happened in a different ward, which principle stays the same?").

**Renderer:** existing `scenario_branch` (DAG traversal + traversed-path review + `debrief`). Currently 0 core module uses; M4-03 would be a strong first core deployment.

### 8.4 Explanations (sections)

| Section | Concept | Boundary |
|---------|---------|----------|
| Point-in-time result | A result is information at one moment; it does not by itself close or open follow-up | No numeric dates; no "window" language |
| Why professionals combine results | Several results over time give a trajectory; one isolated result is not enough for professional judgment | No universal patterns; no diagnostic conclusions |
| Additional exams | An extra test may clarify, monitor, or rule something out; it does not automatically mean a diagnosis | No test panels; no schedules |
| Reassuring ≠ stop | Feeling well or a reassuring result never authorizes self-closure; only the authorized professional decides | No clearance criteria |
| Preparing questions | Write down what you want to ask; bring it to the clinician; follow-up instructions come from treating professionals | No self-diagnosis; no treatment changes |

---

## 9. Visual and media concepts

### 9.1 Existing visual infrastructure

`src/features/academy/visual-assets.ts` registers asset references via `resolveLocalAcademyVisualAsset` / `resolveLocalAcademyStaticImageAsset`. Relevant existing keys:
- `bundled://educational/m4-followup-continuity` (kind `m4-followup-continuity`) — used in M4-01 visual (five dimensions converging to clinician plan; dashed bar crossing out "feeling fine = done").
- `bundled://educational/m4-followup-dimensions` (kind `m4-followup-dimensions`) — used in M4-02 visual (five blocks in a ring with two-way arrows; central individual adaptation).

Both are **registered in the TypeScript registry but no actual SVG/PNG asset file exists** (A14 §11 item 6, A13 §10). Rendering depends on asset provisioning. `AcademyLessonReaderScreen.tsx:326–344` renders `'image'` sections as an `"image unavailable"` placeholder when the asset is missing.

### 9.2 Recommended visual concept for M4-03

**Asset reference:** `bundled://educational/m4-followup-results` (new key to be added to `AcademyLocalVisualAssetKind` in `visual-assets.ts`, kind `educational-diagram`).

**Concept:** A diagram contrasting an isolated point-in-time result (single dot) with a longitudinal trajectory (line with multiple points over time), annotated:
- Left: "Un résultat = un instant précis" / "One result = one precise moment" (single dot).
- Right: "L'interprétation professionnelle regarde la trajectoire dans le temps" / "Professional interpretation looks at the trajectory over time" (line with several points).
- Bottom dashed banner: crosses out "Un résultat rassurant = suivi terminé" / "A reassuring result = follow-up finished."

**Style:** Consistent with M4-01/M4-02 visuals (SANAD forest/neutral palette; unmirrored anatomy; colorblind/grayscale distinguishable; Arabic RTL-aware but diagram itself not mirrored for clinical accuracy). Include `altDescription: LocalizedText` in FR/EN/AR; `supportsRtlMirroring`; `reducedMotionFallback: true`.

**Animated video opportunity:** A short silent 2D animated clip (P15 scope, subject to RM-0.2 owner decision on APK footprint) could show a single result dot appearing, then more points joining to form a trajectory, with the "reassuring ≠ finished" banner resolving into "the clinician decides." This would add genuine value for the snapshot-vs-trajectory concept because motion makes the "over time" idea concrete. **However:** this is contingent on P15 video procurement (workstation, animator, ~30–45s clips, H.264 silent MP4 with FR/AR subtitles) and owner APK-size decision. Until then, the static SVG diagram suffices. Do not treat an SVG as a P15 substitute (Compendium §7.3 / Roadmap §7).

### 9.3 Media concept summary

| Asset | Type | Status | Value | Dependency |
|-------|------|--------|-------|------------|
| `bundled://educational/m4-followup-results` | Static SVG diagram | Not yet created; registry key to be added | Explains snapshot vs trajectory without dates | SVG authoring + `visual-assets.ts` registration |
| P15 silent animated video | Continuous 2D animation | Not procured; RM-0.2 owner decision pending | Makes "over time" concrete; high value for L3 | Workstation/animator + APK budget + clinical script lock + MD sign-off |

---

## 10. Clinical boundaries

The following are **absolute** and are **not** introduced by this dossier (per §4 of the mission):

1. No numerical laboratory thresholds.
2. No seroconversion windows.
3. No testing schedules or calendars.
4. No diagnostic algorithms.
5. No individual result interpretation.
6. No statement that a particular result proves or excludes infection.
7. No PEP decisions.
8. No HBV vaccination or HBIG protocols.
9. No treatment recommendations.
10. No clinical clearance decisions.

**Unresolved clinical gates (remain blocked):**
- **G-1 / CR-10:** Tunisian follow-up schedule contradiction (Guide 2025 §7.4.3 p.17 vs Tableau III p.18 vs Annexe p.26 on S12 HIV; M1/M3/M4 vs S6/S12/M6). Independent evidence gate; not resolved by this schedule-free theme.
- **G-2:** Tunisian HBV vaccination, anti-HBs thresholds, HBIG indications. Independent evidence gate; not required for M4-03's schedule-free results-literacy theme (readiness.ts explicitly notes G-2 is "not a prerequisite for this schedule-free theme").
- **CR-Q07:** Tunisian occupational-health role terminology (*médecin du travail* vs *médecin référent*; `التصريح` vs `البلاغ`). Terminology blocker for M4-03 if role terms appear.
- **BARAKETI-DOI-CONFLICT:** PMID 42962767 DOI conflict unresolved. M4-03 does not cite Baraketi (its evidence base is Guide 2025 §7.4 general risk/source-dependence only), so this does not block M4-03 specifically, but remains an open repository gate.
- **Law 2004-63 Art. 23:** confidentiality duty interpretation pending legal/privacy review; M4-03 may reference confidentiality only if legal_privacy domain is added.

**Claims this dossier cannot legitimately support without resolving a gate:**
- Any serological schedule (HIV S6/S12, HBV, HCV).
- Anti-HBs threshold.
- HBV/HBIG protocol.
- M6 as universal milestone.
- Any "result X means infected/not infected" statement.

**If a claim cannot be safely supported without resolving an outstanding clinical gate, it is identified as blocked** (see §4 claim-to-source mapping, C-BLK-01 to C-BLK-05).

---

## 11. Outstanding evidence questions

| # | Question | Why it matters | Gate dependency | Can M4-03 proceed without it? |
|---|----------|----------------|-----------------|------------------------------|
| 1 | Authoritative primary verification of Baraketi 2026 (PMID 42962767) full text and canonical DOI | Baraketi supports discontinuation context; DOI conflict unresolved | BARAKETI-DOI-CONFLICT | Yes — M4-03 does not cite Baraketi |
| 2 | Tunisian clinical adjudication of G-1/CR-10 (Guide 2025 §7.4.3 vs Tableau III S12 HIV contradiction) | Needed before any schedule/milestone content | G-1/CR-10 | Yes — M4-03 is schedule-free |
| 3 | Tunisian clinical adjudication of G-2 (anti-HBs threshold, HBV vaccination, HBIG) | Needed before any HBV/threshold content | G-2/F-1 | Yes — M4-03 teaches no thresholds |
| 4 | CR-Q07 occupational-health role terminology adjudication | Needed if M4-03 uses role labels (*médecin du travail*, *médecin référent*) | CR-Q07 | Yes — can use generic "le clinicien" / "le professionnel habilité" pending review |
| 5 | Law 2004-63 Art. 23 legal/privacy verification against official JORT source | Needed if confidentiality content is included | legal_privacy review | Yes — confidentiality can be framed generically pending review |
| 6 | Owner curriculum-authorization decision for M4-03 placeholder promotion | Required before any lesson authoring | Owner decision | No — blocks authoring |

---

## 12. Human-review requirements

Per the 5-state content governance lifecycle (`draft → under_clinical_review → approved → published → withdrawn`) and the `getPublishableModules` gate (`status === 'published'` + non-null `clinicalReviewerName` + non-null `arabicReviewerName`):

### 12.1 Required review domains for M4-03

| Domain | Required reviewer expertise | Status | Blocker if missing |
|--------|----------------------------|--------|--------------------|
| `clinical` | Named Tunisian Médecin du Travail or infectious-disease specialist | Pending | Yes — clinical correctness of result-interpretation framing |
| `nursing_educational` | Nursing educator (ISSIT/ESSTST) | Pending | Yes — pedagogical appropriateness for Tunisian nurses |
| `bilingual_fr_ar` | Qualified Arabic/French bilingual clinical-linguistic reviewer | Pending | Yes — FR/AR semantic equivalence; CR-Q07 terminology if role terms used |
| `editorial` | Editorial reviewer | Pending | Yes — objective, activity, and copy quality |
| `legal_privacy` | Legal/privacy reviewer (Law 2004-63 Art. 23) | Pending only if confidentiality content included | Conditional |

### 12.2 Owner decisions needed (explicit)

1. **Owner curriculum-authorization for M4-03** — formally confirm adoption of the schedule-free Pillar IV L3 theme and authorize (or defer) authoring of `module-understand-followup-lesson-03`. (F05/EDU-05 confirmed the five-dimension scope; M4-03-specific owner authorization is still required per readiness.ts `remainingBlockers`.)
2. **Named reviewer assignment** — appoint and record named reviewers for the required domains (cannot be fabricated; no placeholder/AI references).
3. **Authoring batch authorization** — approve a separate curriculum-authoring batch (distinct from A22 research) that creates the lesson, objective(s), claim mapping(s), activities, `lessonReviewPackages`, and updates `readiness.ts` with `existingLessonId`, `disposition`, `claimMappingIds`, and all review domains `pending`.
4. **CR-Q07 handling** — decide whether M4-03 references occupational-health role terms; if so, CR-Q07 must be adjudicated first; if not, use generic clinician language pending bilingual review.
5. **P15 video scope (RM-0.2)** — owner decides whether to procure animated video for M4-03 (subject to APK footprint budget); if declined, static SVG diagram is the fallback.
6. **No M4-03 promotion without all gates** — publication eligibility remains `false`; `publicationEligible: true` must never be set for M4-03 until clinical, bilingual, educational, editorial (and legal_privacy if applicable) reviews are complete and G-1/CR-10/G-2 are resolved if any schedule/threshold content is later added.

### 12.3 Distinctions (per §5 governance)

| Category | Examples in this dossier |
|----------|-------------------------|
| Evidence established by authoritative sources | Follow-up continues initial assessment; five dimensions; psychological support; confidentiality (Law 2004-63 Art. 23); result = one snapshot; reassuring ≠ stop (Guide 2025 §7.4/§7.6; Law 2004-63; Tunisian studies) |
| Educational interpretations | Six learning objectives; lesson sequence; activity designs; visual metaphor; question-formulation framing |
| Unresolved clinical questions | G-1/CR-10; G-2; CR-Q07; BARAKETI-DOI-CONFLICT; Law 2004-63 Art. 23 verification |
| Proposed learning objectives | §7 (five objectives) — all schedule-free, none gated by G-1/CR-10 or G-2 |
| Content requiring human review | All M4-03 learner-facing copy, activities, visuals, FR/AR translations; all pending review domains |

---

## 13. Implementation recommendations

### 13.1 Immediate (research phase — no code changes)

1. **Publish this dossier** as the sole deliverable `docs/SANAD_A22_M4-03_Research_and_Curriculum_Foundation_Report.md`. Do not create final lesson content in `modules.ts`. Do not modify the live M4-03 placeholder.
2. **Record owner decision** for M4-03 curriculum authorization (distinct from F04/F05 which cover M4-02 title and five-dimension scope).
3. **Assign named reviewers** and open review dossiers for clinical, nursing_educational, bilingual_fr_ar, and editorial domains.
4. **Add `bundled://educational/m4-followup-results`** to `AcademyLocalVisualAssetKind` in `visual-assets.ts` as a registry-only key (no asset file required yet); note that rendering depends on SVG provisioning.
5. **Do not** add numerical thresholds, schedules, seroconversion windows, diagnostic algorithms, PEP/HBV/HBIG content, or clinical clearance to M4-03.

### 13.2 Authoring phase (future, owner-authorized batch)

When authorized, author `module-understand-followup-lesson-03` following the M4-01/M4-02 pattern:
- 12-section sequence (§6.2) with `reflection_prompt → learning_objective → explanatory_text → image → explanatory_text → comparison → explanatory_text → warning → constructed_recall/multi_select → scenario_branch → reflection_prompt → summary`.
- 3 activities: `comparison`, `constructed_recall`, `scenario_branch` (all existing renderers; no new engine).
- New visual asset `bundled://educational/m4-followup-results` (SVG, provisioned separately).
- Claim mapping `claim-m403-results-over-time` mapped to objectives; review package with all 4–5 domains `pending`.
- `readiness.ts` record updated: `existingLessonId`, `disposition: 'authored_review_pending'` (or `under_clinical_review` after reviewer assignment), `readinessCategory: 'category_b'`, `publicationEligible: false`, blockerIds including `G-1 / CR-10 & G-2` and `CR-Q07` if role terms used.
- Keep lesson in `plannedLessonIds` until the same authorized batch adds the authored lesson and updates the readiness record (per A13 §7.3 item 6).

### 13.3 Visual/media phase (contingent)

- If RM-0.2 approves P15 video: procure workstation/animator, lock clinical script with named MD sign-off, produce silent H.264 MP4 (<30–45s) with FR/AR subtitles, integrate offline RN video player, verify on physical Android, respect APK footprint budget.
- If RM-0.2 declines: static SVG diagram suffices; no video.

### 13.4 What must NOT be done

- No publication eligibility change (`publicationEligible` stays `false`).
- No lifecycle change for M4-03 placeholder.
- No clinical schedule, threshold, titer, or PEP/HBV/HBIG content.
- No claim that a result proves/excludes infection.
- No Programme I reconstruction.
- No git write operations; no dependency installation; no Android build.

---

## 14. Source limitations and uncertainties (consolidated)

1. **Baraketi 2026 (PMID 42962767):** DOI conflict unresolved (`10.1016/j.ajic.2025.09.020` vs `10.1016/j.ajic.2026.10.021`); full text not inspected; abstract-only scope. M4-03 does not cite it. If cited later, canonical DOI and full-text verification are required.
2. **Guide National AES 2025:** three confirmed internal contradictions (§7.4.3 vs Tableau III S12 HIV; anti-HBs threshold p.15 vs p.21 vs STPI p.51). These are limitations, not resolved; they underpin the G-1/CR-10 and G-2/F-1 gates.
3. **International guidelines (WHO/CDC/HAS/ECDC):** comparison context only; never Tunisian policy; never in learner copy. Schedules and cutoffs diverge across jurisdictions, which is precisely why no universal pattern is taught.
4. **Tunisian studies:** single-center, abstract-limited, or older; contextualize discontinuation/anxiety/underreporting but do not establish app efficacy or universal follow-up patterns.
5. **No ECDC-specific Tunisian-relevant follow-up schedule identified** — ECDC appears as framework/reporting context (Directive 2010/32/EU) only.
6. **No actual SVG asset exists** for `m4-followup-continuity`, `m4-followup-dimensions`, or the proposed `m4-followup-results`; all are registry keys awaiting asset provisioning. `AcademyLessonReaderScreen.tsx` renders missing images as `"image unavailable"` placeholder.
7. **No named reviewers exist** in the repository; all review domains are `pending`; no approvals were fabricated.
8. **Programme I** absent/inaccessible; not reconstructed or inferred.
9. **Session-only progress** means cross-session spaced repetition is not available; M4-03 is designed as a single 7–8 minute session.

---

## Conclusion

M4-03's educational theme — understanding results over time without self-interpretation, schedule-free and threshold-free — is well supported by the Tunisian National AES Guide 2025 (§7.4–§7.6), Law 2004-63 Art. 23, and peer-reviewed Tunisian literature on discontinuation and psychological impact. International guidelines (WHO 2024, CDC/USPHS 2025, HAS 2024) provide comparison context explaining why schedules diverge, reinforcing the schedule-free design. All six proposed learning objectives are safe and evidence-aligned; none requires G-1/CR-10 or G-2 closure.

The recommended lesson architecture uses existing Academy renderers (`comparison`, `constructed_recall`, `scenario_branch`) and a proposed static SVG diagram (`bundled://educational/m4-followup-results`), with an optional P15 animated video contingent on owner decision RM-0.2.

**M4-03 remains `placeholder_blocked` / `category_c` / `publicationEligible: false`.** Authoring requires owner curriculum authorization, named reviewer assignment, and an authorized authoring batch; all review domains remain pending. No code, lesson, or placeholder was modified by this dossier.

---

*End of SANAD A22 M4-03 Research and Curriculum Foundation Report. One comprehensive report only. No `modules.ts` changes. No live M4-03 placeholder modification.*
