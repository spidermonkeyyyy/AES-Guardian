# SANAD — B01 Consolidated Report (Parts A–F)

**Programme:** SANAD Complete Implementation Programme  
**Batch:** B01 — Authoritative Source Recovery & Requirements Traceability  
**Mode:** Strictly Read-Only Documentary Reconciliation  
**Date:** 2026-12-14  
**Repository:** C:\Users\User\Desktop\sure\AES-Guardian-phase0.2 (HEAD 6613859de9978f0de6ad048cfd758fcd26a70a35, branch migration/aes-guardian)

## Contents

- Part A — Authoritative Source Inventory
- Part B — Requirements Traceability Matrix
- Part C — Academy Curriculum & Publication Reconciliation
- Part D — Decision & Contradiction Register
- Part E — Batch Dependency Map (B00–B22)
- Part F — Executive Consolidation Report

---

# Part A — Authoritative Source Inventory

# SANAD B01 — Authoritative Source Inventory (Deliverable A)

**Programme:** SANAD Complete Implementation Programme  
**Batch:** B01 — Authoritative Source Recovery & Requirements Traceability  
**Mode:** Strictly Read-Only Documentary Reconciliation  
**Date:** 2026-12-14  
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2` (HEAD `6613859de9978f0de6ad048cfd758fcd26a70a35`, branch `migration/aes-guardian`)

---

## 1. Authority Classification Legend

| Code | Classification | Meaning |
|---|---|---|
| **A0** | Current authoritative specification | Binding current engineering/product specification or primary baseline |
| **A1** | Approved product decision | Explicitly approved product-scope or governance decision |
| **A2** | Approved technical or architectural decision | Explicitly approved technical/architectural decision |
| **A3** | Approved evidence or validation record | Verified primary clinical, legal, or validation evidence |
| **H1** | Historical implementation evidence | Dated implementation/audit/batch report from repository history |
| **H2** | Historical research or analysis | Research report, synthesis, or working analysis |
| **H3** | Superseded or outdated material | Earlier proposal/material explicitly overridden by newer A0/A1/A2 decisions |
| **D1** | Draft requiring approval | Candidate register/roadmap/lesson awaiting named human sign-off |
| **U1** | Unresolved or contradictory material | Material containing unresolved conflicts or competing interpretations |
| **M1** | Missing original or unavailable source | Referenced source whose original file could not be recovered |

---

## 2. Primary Authoritative Documents (`C:\Users\User\Desktop\WAZZAAAAA3333\`)

| # | Exact Filename & Location | Date / Version | Programme / Batch | Class | Relevant Sections | Superseded? | Supports Requirements | Confidence | Contradictions / Limitations |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md` | 2026-12-13 / v6.0 (`SANAD-ENG-P1-P6`) | Engineering Spec Phases 1–6 | **A0** | Parts I–XI (7,703 lines): Phase 1 Foundation, Phase 2 Architecture, Phase 3 Pillars A/B, Phase 4 Academy, Phase 5 Security/QA, Phase 6 Roadmap B00–B22 | No (current master) | All families (`SYS`, `UX`, `NAV`, `LOC`, `EXP`, `CARE`, `ACA`, `DATA`, `SEC`, `GOV`, `TST`, `OPS`, `P6-REQ`) | **High** | Authored when local repo was not mounted (`ISS-001`), so its repo observations are historical; B00/B01 now supply live repo & recovered register facts. |
| 2 | `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.docx` | 2026-12-13 / v6.0 | Engineering Spec Phases 1–6 | **A0** | Cover, Navigation, TOC, Parts I–XI (6,061 extracted paragraphs/rows) | No (Word companion to MD) | Same as MD | **High** | **MD vs DOCX Reconciliation:** Heading similarity 0.9869. Same 11 Parts, 30 `P6-REQ`, 79 `DEC`, 53 `OQ`, 23 batches `B00–B22`. Discrepancies are structural/formatting only: DOCX includes `CONTENTS & NAVIGATION` + `TABLE OF CONTENTS` preamble; MD uses backtick code formatting in headings. |
| 3 | `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.docx` | 2026-12-13 / v2 (with Binôme addendum) | Academy Pillars I–IV | **A0** (Governance & Archive) / **D1** (Lesson drafts) | Executive Status, Binôme Integration (§1–9), Academy-Wide Governance, Pillars I–IV, Appendix A (Pillar I v2.0), Appendix B (Learning Engine), Appendix C (Programme IV), Appendix D (Wave 2), Appendix E (Provenance) | No | `ACA-*`, `GOV-*`, `LOC-*`, `P6-REQ-015..023` | **High** | Explicitly states it is not a lossless transcript; PIII L1–L2 and PIV L1–L2 original manuscripts missing; PII L3 intentionally deferred placeholder; Pillar V not included. |

---

## 3. Recovered Project Master Registers & Synthesis (`docs/research/master-synthesis/`)

> **Key B01 Recovery Finding:** These 8 files were marked unavailable (`SRC-12`, `ISS-002`) when the 13 Dec 2026 Engineering Specification was written. They are **recovered in full** inside the repository. However, several recommendations in these 29 Nov 2026 files were **subsequently superseded** by Programme IV (5 Dec) and the Engineering Specification v6.0 (13 Dec).

| # | Exact Filename & Location | Date / Version | Programme / Batch | Class | Relevant Sections | Superseded? | Supports Requirements | Confidence | Contradictions / Limitations |
|---|---|---|---|---|---|---|---|---|---|
| 4 | `docs/research/master-synthesis/SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md` | 2026-11-29 / Final post-consolidation | Master Synthesis | **H2** / **H3** (partially) | §1 Mission & PFE Title, §2 Three Pillars (Option A), §3 Architecture D & 5 Scenarios, §4 Hybrid Model B + Model A restraint, §5 Approach B + Migration 13, §6 PFE Evaluation, §7 Contradiction Register | **Partially superseded** by 13 Dec Eng Spec (`ACA-005`, `DATA-004`, `ISS-009`, `ACA-010`) | `SYS-*`, `EXP-*`, `CARE-*`, `ACA-*` | **High** | Prescribes Academy Migration 13 SQLite tables (superseded by session-only rule) and 6 activity types (repo has 7 renderers). PFE title & Scenario 2 non-transitivity remain key historical/academic context. |
| 5 | `docs/research/master-synthesis/SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md` | 2026-11-29 / Final post-consolidation | Master Synthesis | **U1** / **H3** (partially) | Part A (`REQ-P0-01`..`P3-04`), Part B (`ARCH-01..04`, `ADR-02..11`, Clinical/Technical/PFE decisions) | **Partially superseded** (`REQ-P0-01/02`, `REQ-P0-03` Migration 13, `ADR-11`) | `EXP-*`, `CARE-*`, `ACA-*`, `SEC-*`, `LOC-*` | **High** | `REQ-P0-01/02` (fix/approve `UrgentFirstAidScreen`) conflicts with 13 Dec `ISS-012` (do not revive legacy screen). `REQ-P1-04` (`supportsRtl` missing) is resolved in live repo (`B00`). |
| 6 | `docs/research/master-synthesis/SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md` | 2026-11-29 / Candidate | Master Synthesis | **D1** / **H3** | §1 Scope Boundary (Scenarios 1–2), Staged Roadmap Stages 1–5+ | **Superseded** by Part X B00–B22 roadmap (13 Dec) | `SYS-002`, `P6-REQ-*` | **High** | Explicitly marked "Candidate for approval"; superseded for implementation sequencing by `SANAD-ENG-P1-P6` Part X. |
| 7 | `docs/research/master-synthesis/SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md` | 2026-11-29 | Master Synthesis | **U1** / **D1** | Part 1 (First-Aid, Ocular, Timing, Follow-up J0/J15/M1.5/M3, Anti-HBs), Part 2 (`CR-01`..`CR-22`), Part 3 (30 FR-AR Terms), Part 4 (12 Editorial Rules), Part 5 (Live `index.ts` defects) | No (clinical review still pending) | `CARE-*`, `ACA-008`, `LOC-003` | **High** | Documents `pending_physician_approval` on all clinical items, S12 HIV contradiction in Guide 2025, and live Arabic defects at `src/localization/index.ts:L3131, L3251, L3816`. |
| 8 | `docs/research/master-synthesis/SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md` | 2026-11-29 | Master Synthesis | **A3** (Traceability) / **H2** | 10 Evidence Classes (`C1–C10`), `EV-*` entries, PMC/DOI/JATS XML bibliographic corrections | No | `GOV-001`, `GOV-002` | **High** | Provides verified Tunisian & international source traceability; note `GOV-001` rule: citation is evidence, not clinical approval. |
| 9 | `docs/research/master-synthesis/SANAD_REPOSITORY_REALITY_AND_ARCHITECTURE_AUDIT.md` | 2026-11-29 (HEAD `490a302`) | Master Synthesis | **H1** | Repository audit at `490a302` | **Superseded** by `B00` (HEAD `6613859`) | `P6-REQ-004..007` | **High** | Historical snapshot prior to Batch 05D and Wave 4/Academy A-batches. |
| 10 | `docs/research/master-synthesis/SANAD_MASTER_RESEARCH_FILE_INVENTORY.md` | 2026-11-29 | Master Synthesis | **H2** | Inventory of Programme II/III and Wave files | No (dated snapshot) | `P6-REQ-002` | **High** | Dated 29 Nov 2026; predates Programme IV (5 Dec) and Legal 05C–05G (2 Dec). |
| 11 | `docs/research/master-synthesis/SANAD_RESEARCH_CONSOLIDATION_EXECUTIVE_HANDOVER.md` | 2026-11-29 | Master Synthesis | **H2** | Executive handover summary | **Superseded** by 13 Dec Eng Spec P6.21 | `SYS-*` | **High** | Historical handover. |

---

## 4. Recovered Research Programmes (I–IV) & Legal Research

| # | Exact Filename & Location | Date / Version | Programme / Batch | Class | Relevant Sections | Superseded? | Supports Requirements | Confidence | Contradictions / Limitations |
|---|---|---|---|---|---|---|---|---|---|
| 12 | **Programme I** (Original files) | Unknown | Programme I | **M1** | **ABSENT — NOT RECONSTRUCTED** | N/A | None | **N/A** | Confirmed absent across `WAZZAAAAA3333/`, `docs/`, and `C:\Users\User\Desktop\sure\`. Per `P4-DEC-26` & `P6-REQ-003`, must not be reconstructed. |
| 13 | `docs/research/research-programme-ii/SANAD_Research_Programme_II_Batch1.md` (and `Batch2.md`, `Batch_3_Gamification_Serious_Games.md`, `Batch4_NSI_Epidemiology_Tunisia.md`, `Batch_4_React_Native_Architecture_Offline_Implementation.md`, `Batch_5_Final_Integrated_Specification.md`) | 2026-11-29 | Programme II (Batches 1–5; note two Batch 4 files) | **H2** | AES documentation, curriculum/serious games, Tunisian NSI epidemiology, RN offline architecture, integrated spec | **Partially superseded** by Master Synthesis (29 Nov), Programme IV (5 Dec), and Eng Spec (13 Dec) | `EXP-*`, `CARE-*`, `ACA-*` | **Medium–High** | Recovered originals (previously `SRC-10` indirect-only). Contained early gamification/step-order proposals later corrected by Master Synthesis & Eng Spec. |
| 14 | `docs/research/research-programme-iii/SANAD_Research_Programme_III_Batch_1_Tunisian_Clinical_Validation.md` .. `Batch_6_Integrated_Technical_and_Product_Audit.md` (6 files) | 2026-11-29 | Programme III (Batches 1–6) | **H2** | Tunisian clinical protocols, PFE T0/T1 questionnaire, nursing UCD needs, bilingual validation, privacy/ethics, technical audit | **Partially superseded** by Clinical Register, Legal 05C–05G, and Eng Spec | `CARE-*`, `LOC-*`, `DATA-002`, `EXP-*` | **Medium–High** | Recovered originals (previously `SRC-11` indirect-only). Batch 2 T0/T1 questionnaire explicitly not participant-ready without CEI/clearance (`ISS-011`, §11.7). |
| 15 | `docs/research/SANAD_Programme_IV_Master_Research_Report.md` | 2026-12-05 | Programme IV | **H2** / **A2** (Session-only correction) | Read-only code audit, Academy learning-engine corrections, deferred SQLite Migration 13+, 7 activity renderers | **Partially superseded** on animated video exclusion (`ISS-010`) | `ACA-005`, `DATA-004`, `ACA-012` | **High** | Also embedded as Appendix C in Academy Master Compendium. |
| 16 | `docs/research/SANAD_Academy_Complete_Learning_Engine_Compendium.md` | Pre-2026-12-05 | Academy Learning Engine | **H2** / **H3** (partially) | 15 deliverables on learning methods, activity library, adaptive engine, retention | **Partially superseded** by Programme IV (SQLite & accessibility blockers) & Eng Spec | `ACA-012`, `UX-002` | **High** | Also embedded as Appendix B in Academy Master Compendium. |
| 17 | `docs/SANAD_WHOLE_APP_RESEARCH_CONSOLIDATED_FINDINGS_REGISTER.md` (+ `BATCH_01`..`05G`) | 2026-12-02 | Whole-App Research 05C–05G | **A3** (Legal/Data boundary) / **U1** (`UQ-1..3`) | `F-01`..`F-14`, `UQ-1`..`UQ-3`, `LDR-001`..`012`, PFE vs institutional deployment boundary | No | `DATA-001..004`, `SEC-*`, `PRIV-*` | **High** | Establishes synthetic PFE app is outside Loi 2004-63 Art. 4, while paper PFE research instruments fall under Loi 2004-63. Preserves `UQ-1..3` as unresolved. |

---

## 5. Primary Tunisian Clinical, Legal & Binôme Sources

| # | Exact Filename & Location | Date / Version | Programme / Batch | Class | Relevant Sections | Superseded? | Supports Requirements | Confidence | Contradictions / Limitations |
|---|---|---|---|---|---|---|---|---|---|
| 18 | `docs/evidence/sources/a8/guide-national-aes-tunisie-2025.pdf` (+ `.txt`) | 2025 | Evidence `a8` | **A3** | National AES guide: first aid (p. 13), declaration 24–48h (Tableau III p. 18), follow-up milestones (J0, J15, M1.5, M3), anti-HBs (p. 15) | No | `CARE-*`, `ACA-008`, `GOV-002` | **High** | Contains internal S12 HIV contradiction (3 statements) and p. 13 4h/48h conflation (`SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md` §1.4–1.5). |
| 19 | `docs/evidence/sources/a8/dssb-pnls-arv-tunisie-2020-server-2022.pdf` (+ `.txt`) | 2020 / 2022 | Evidence `a8` | **A3** | Tunisian ARV/PEP national guidance | No | `CARE-*`, `GOV-002` | **High** | PEP drug names & viral-load stop rules explicitly withdrawn from SANAD learner scope (`CR-08`, `CR-19`). |
| 20 | `docs/evidence/sources/a20/tunisia-organic-law-2004-63-ins-official-copy.pdf` (+ root `Loi_2004_63.pdf`, `.txt`, `Loi_2004_63_pymupdf.txt`) | 2004 | Evidence `a20` / Batch 05D | **A3** | Arts. 3, 4, 7, 8, 14–16, 27, 45, 47, 53–54, 62–68 | No | `DATA-*`, `SEC-*`, `PRIV-*` | **High** | Verified via independent JORT archive; official `iort.tn` PDF retrieval noted as limited in `05C-05G`. |
| 21 | `Decret_loi_2023_17.pdf` (+ `.txt`) at repo root | 2023 | Batch 05D | **A3** | ANCS cybersecurity audit/labeling (Art. 6 entity status) | No | `SEC-*` | **High** | Applies conditionally to Art. 6 entities in institutional deployment, not current synthetic PFE app (`F-11`). |
| 22 | `C:\Users\User\Desktop\WAZZAAAAA3333\aes_conduite.pdf` | 2014-04-17 | Binôme `SRC-09` | **H2** (Quarantined clinical details) | 59 slides by Dr Wissem Hachfi (CHU Farhat Hached–Sousse) | **Clinical regimens/timings quarantined** (`BIN-AES-08`) | `ACA-*` (pedagogical concepts `BIN-AES-01..07`) | **High** | Recovered original (previously indirect-only). Old PEP/HBV/follow-up tables quarantined per Compendium §5. |
| 23 | `C:\Users\User\Desktop\WAZZAAAAA3333\AES cours.docx` | Undated / Unattributed | Binôme `SRC-08` | **H2** (Quarantined clinical details) | 12-page course note overlapping `aes_conduite.pdf` | **Clinical regimens/timings quarantined** (`BIN-AES-08`) | `ACA-*` (concepts only) | **Medium** | Recovered original. Internally inconsistent on PEP window (48h vs 72h). |
| 24 | `C:\Users\User\Desktop\WAZZAAAAA3333\Protocole_de_recherche_automedication.docx` | 2026/2027 | Unrelated | **H3** (Out of scope) | L3 self-medication research protocol (M. A. Habbechi) | N/A | None | **High** | **Not a SANAD document.** Recorded for completeness of `WAZZAAAAA3333/` inventory. |

---

## 6. Historical Implementation Reports, Audits & External Working Copies

| # | Exact Filename & Location | Date / Version | Programme / Batch | Class | Relevant Sections | Superseded? | Supports Requirements | Confidence | Contradictions / Limitations |
|---|---|---|---|---|---|---|---|---|---|
| 25 | `docs/SANAD_B00_Read_Only_Repository_Discovery_Report.md` | 2026-12-14 | B00 | **A3** / **H1** (Current repo baseline) | §§1–20: Git baseline (`6613859`), 155 modified/880 untracked files, Pillar A/B/C inventories, B00-D01..D24 | No (current B00 baseline) | `P6-REQ-004..006` | **High** | Read-only discovery; no tests or native builds executed (`B00-D21`). |
| 26 | `docs/SANAD_ACADEMY_WAVE_2_CONSOLIDATED.md` (and `SANAD_ACADEMY_W2_A..H_*.md`, `SANAD_ACADEMY_BATCH_A1..A40_*.md`, `SANAD_ACADEMY_BATCH_P1_A..C_*.md`, `SANAD_ACADEMY_FINAL_MASTER_AUDIT*.md`) | Dec 2026 | Academy Waves & Batches | **H1** | Academy implementation, W2-A..W2-H audits, A1–A40 review packages, P1-B/P1-C | Snapshot superseded by B00 for live counts | `ACA-*`, `GOV-*` | **High** | Wave 2 consolidated is also Appendix D of Academy Compendium. |
| 27 | `docs/AES_GUARDIAN_PHASE0_2..2E*` & `docs/SANAD_WAVE_1..9_*` & `docs/SANAD_VISUAL_INTERACTION_BATCH_E5..E34_*` | 2026 | AES Guardian / SANAD Waves | **H1** | Historical implementation, UI, database, notification, and Android acceptance reports | Historical evidence only | `EXP-*`, `CARE-*`, `UX-*` | **Medium** | Legacy admin/CAPA routes implemented in earlier waves are excluded from core PFE scope (`ISS-020`). |
| 28 | `C:\Users\User\Desktop\sure\AES_Guardian_Master_Research_Synthesis_v2_Expanded_Corpus.docx` (and `AES_Guardian_Master_Research_Synthesis.docx`) | 2026-11-02 / 2026-11-04 | Pre-Programme II/III | **H2** / **H3** | Synthesis of 12 Tunisian nursing-sciences mémoires (2020–2025) | **Superseded** by 29 Nov Master Synthesis | Context only | **Medium** | Earlier corpus synthesis. |
| 29 | `C:\Users\User\Desktop\sure\SANAD_PHASE2E_AUTHORITATIVE_EVIDENCE_RECONCILIATION.md` & `SANAD_PHASE2E_INTEGRATION_READINESS_GATE.md` | 2026-11-23 | Phase 2E | **H1** | Readiness gate at HEAD `c81a50c` | **Superseded** by later commits (`490a302`, `6613859`) and B00 | Historical | **High** | Dated snapshot. |
| 30 | Separate working copies: `C:\Users\User\Desktop\sure\respiracare-backup`, `sanad-rn`, `sanad-rn-migration` | 2026-09 to 2026-11 | Legacy / Parallel copies | **H3** | Excluded working copies | Yes (`AES-Guardian-phase0.2` is active target) | None | **High** | Must not be treated as authoritative unless owner explicitly directs (`B00` §3). |

---

# Part B — Requirements Traceability Matrix

# SANAD B01 — Requirements Traceability Matrix (Deliverable B)

**Programme:** SANAD Complete Implementation Programme  
**Batch:** B01 — Authoritative Source Recovery & Requirements Traceability  
**Date:** 2026-12-14  
**Primary Authority:** `SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md` (v6.0, 2026-12-13)  
**Baseline Reference:** `docs/SANAD_B00_Read_Only_Repository_Discovery_Report.md` (2026-12-14)

---

## 1. Traceability Coverage & Status Rules

- **Preservation rule:** All requirement IDs from Phases 1–6 (`SYS`, `UX`, `NAV`, `LOC`, `EXP`, `CARE`, `ACA`, `DATA`, `SEC`, `GOV`, `TST`, `OPS`, `CLASS`, `LIFE`, `PRIV`, `NET`, `LOG`, `VAL`, `QA`, `TEST`, `PERF`, `ACC`, `P6-REQ-001..030`) are preserved at their original IDs without compression or silent relaxation.
- **Implementation status rule:** Statuses reflect **B00 verified repository reality** only; no runtime test pass or Android acceptance is claimed.

---

## 2. System-Wide, UX, Navigation & Localization (`SYS`, `UX`, `NAV`, `LOC`)

| Req ID | Exact Requirement Summary (Preserving Conditions) | Original Source & Section | Class | Pillar | Batch | B00 Repository Location | B00 Status | Acceptance Criteria | Dependencies | Review / Restrictions | Unresolved Questions |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `SYS-001` | User-facing name is **SANAD**; `AES Guardian` internal only; tagline « Déclarer. Suivre. Prévenir. »; no RespiraCare branding; acronym expansion undecided. | Eng Spec Part I §9 (`SYS-001`), Part X `P6.2.1` | **A0/A1** | System | B03, B04 | `app.json`, `App.tsx`, `AndroidManifest.xml` (`com.sanad`), `src/theme/` | **Implemented** (B00 §12, B00-D17); RespiraCare removed (`9bca10b`) | Product labels say SANAD; green identity preserved; no invented acronym expansion | Brand assets | None | Canonical FR/AR tagline & acronym expansion |
| `SYS-002` | Three bounded PFE pillars: (A) local AES exposure record; (B) care orientation & clinician-defined follow-up; (C) independent Academy as central pillar. | Eng Spec Part I §4.2, §9 (`SYS-002`), `P6.2.2` | **A0/A1** | All | B03, B18 | `src/navigation/AppNavigator.tsx`, `AesGuardianTabNavigator.tsx` | **Implemented** structurally (B00 §6); legacy admin/CAPA routes also present | All 3 pillars exposed without collapsing Academy into A/B | `NAV-001` | Exclude legacy admin/CAPA from core (`ISS-020`) | Disposition of legacy admin/CAPA & `academyMissions` routes |
| `SYS-003` | Offline-only operation; no backend, cloud CMS, remote sync, OTA content delivery, or streaming. | Eng Spec Part I §9 (`SYS-003`), Part VIII `P5.6` | **A0/A1** | System / Ops | B07, B19 | `AesGuardianDatabase.ts`, `AsyncStorage`, `modules.ts`; `package.json` has dormant `@supabase/supabase-js` & `@tanstack/react-query` | **Mostly compliant** (`B00-D01`, `B00-D03`); dormant deps & `INTERNET` permission remain (`B00-D22`, `B00-D23`) | Core journeys & media work offline; zero outbound network traffic | `NET-*`, B07 | Security/manifest audit | Remove/gate dormant deps & `INTERNET` permission (`P6-OQ-008`) |
| `SYS-004` | Demonstrations & tests use synthetic data only; real source-patient data & identifiable records outside PFE app. | Eng Spec Part I §9 (`SYS-004`), `P6.2.3` | **A0/A1** | System / Sec | B06, B20 | `src/core/database/types.ts` (`is_synthetic`), test fixtures | **Implemented** in schema/fixtures | All seeded/test records synthetic & marked; no real patient IDs | `TST-001` | Privacy audit | UI distinction of demo vs operational records |
| `SYS-005` | No institutional authentication, HIS/EHR integration, backend services, or telemetry backend. | Eng Spec Part I §9 (`SYS-005`), `P6.2.3` | **A0/A1** | System / Sec | B03, B07 | `src/core/auth/boundaries.ts`, `use-demo-role.ts`, `DemoUser` | **Implemented** (`B00-D02`: 5-role synthetic demo model) | No SSO/LDAP/HIS/telemetry in codebase | B07 | Security audit | Local-only role retention & authorization scope |
| `UX-001` | Preserve approved SANAD green visual identity and coherent healthcare presentation. | Eng Spec Part I §9 (`UX-001`) | **A0/A1** | UX / System | B04 | `src/theme/ThemeContext.tsx`, `SanadUiKittenProvider.tsx`, `aesColors.ts` | **Implemented** (`B00-D16`, `B00-D17`) | Approved SANAD palette & UI Kitten/Eva tokens used consistently | B04 | Design review | Contrast/token verification |
| `UX-002` | Academy engaging, varied, intuitive without points, XP, streaks, rankings, reward pressure, or competitive gamification. | Eng Spec Part I §9 (`UX-002`), Part VI | **A0/A1** | Academy / UX | B15, B16 | `src/features/academy/` | **Partially verified**; `missions.ts` / `AcademyMissionsScreen.tsx` present (`UI-12`) | Meaningful activities & explanatory feedback; zero prohibited mechanics | `ACA-007` | Educational review | Disposition of `academyMissions` (`ISS-020`) |
| `NAV-001` / `NAV-002` | Independent Academy access at will without AES event, Pillar A/B completion, research participation, or specific clinical role. | Eng Spec Part I §9 (`NAV-001..002`), `P6-REQ-012` | **A0/A1** | Navigation / Academy | B03, B18 | `src/navigation/academy-access.ts`, `AppNavigator.tsx`, `AesGuardianTabNavigator.tsx` | **Implemented** (`academy-access.ts` guest bypass; `B00` §6); verify all role tabs | User with no AES event or clinical role can enter & browse published Academy | B03 | Navigation tests | Confirm role-neutral tab visibility (`ADR-02` vs live tabs) |
| `LOC-001` | Working locale set FR/EN/AR (default FR); final production-language commitment requires owner confirmation. | Eng Spec Part I §9 (`LOC-001`), `P6-REQ-022` | **A0/U1** | Localization | B05 | `src/localization/index.ts`, `@sanad/locale` | **Implemented** (FR/EN/AR, default FR) | Complete strings in approved production locales | B05 | Bilingual review | Confirm if EN is full product locale or internal (`P6-OQ-026`) |
| `LOC-002` | Arabic RTL layout and mixed Arabic/Latin bidi isolation (`\u2066...\u2069`) and Western numerals. | Eng Spec Part I §9 (`LOC-002`), Clinical Reg Part 4 | **A0/A2** | Localization | B05 | `AndroidManifest.xml` (`supportsRtl=true`), `DirectionalStackBackButton.tsx`, `src/localization/` | **Partially implemented** (`supportsRtl=true` verified in B00; device RTL unverified) | Coherent Arabic RTL flows & bidi tokens on Android device | B05, B22 | Bilingual + device QA | Physical device RTL/font matrix (`ISS-011`, `P6-OQ-027`) |
| `LOC-003` / `LOC-004` | Semantically equivalent human-reviewed clinical content; fail-closed localization gate (no silent French fallback for missing clinical Arabic). | Eng Spec Part I §9 (`LOC-003..004`), `P6-REQ-023` | **A0/A1** | Localization / Academy | B05, B13, B14 | `src/features/academy/validation.ts`, `src/localization/index.ts` (3 live bugs at L3131, L3251, L3816) | **Not satisfied** for clinical content; 3 live AR defects in `index.ts` | Attributable bilingual clinical review; missing clinical locale blocks publication | `ACA-008`, `ACA-009` | Named bilingual clinical reviewer | Fix `index.ts` L3131/L3251/L3816 & `CR-Q07` terminology (`التصريح` vs `البلاغ`) |

---

## 3. Pillar A — Structured AES Exposure Record (`EXP`)

| Req ID | Exact Requirement Summary (Preserving Conditions) | Original Source & Section | Class | Pillar | Batch | B00 Repository Location | B00 Status | Acceptance Criteria | Dependencies | Review / Restrictions | Unresolved Questions |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `EXP-001` | Structured local record of an accidental exposure to blood or potentially contaminating biological material supporting care/follow-up continuity. | Eng Spec Part I §9 (`EXP-001`), Part IV `P4.3–P4.11` | **A0/A1** | Pillar A | B09, B10 | `DeclarationFormScreen.tsx`, `DeclarationListScreen.tsx`, `DeclarationDetailsScreen.tsx`, `AesGuardianDatabase.ts` | **Implemented** (5-step wizard, CRUD, audit events) | Synthetic flow creates, views, amends local AES record offline | B06, B08 | Field & privacy approval | Exact approved field set (`P6-OQ-010`) |
| `EXP-002` | Separate SANAD record from official occupational accident declaration, AT/CMI/CNAM filing, HR record, or insurance claim. | Eng Spec Part I §9 (`EXP-002`), Master Synthesis §2.1 | **A0/A1** | Pillar A | B09, B10 | `DeclarationFormScreen.tsx`, `AdminReview*` screens, `index.ts` | **Partial / Contested** (legacy `AdminReviewQueueScreen` & `administrative_reviews` table exist) | Copy & exports do not imply statutory filing; legacy admin/CAPA excluded | `SYS-002` | Legal/institutional wording | Approved FR/AR disclaimer; disposition of `AdminReview*` |
| `EXP-003` | No source-patient identifiers, source-patient records, or confidential source data collected, stored, or exposed. | Eng Spec Part I §9 (`EXP-003`), Compendium §2.3 | **A0/A1** | Pillar A / Sec | B06, B09 | `AesDeclaration` (`types.ts`), `NurseIncident` (`source_context_status`, `source_context_ref`) | **Implemented** (no direct patient ID fields; free-text risk remains) | Schema, UI, exports, logs contain no source-patient identifiers | `SEC-001` | Privacy review | Allowable non-identifying source-context descriptors; free-text warning (`P5.4.1`) |
| `EXP-004` (`EXP-007..017`) | Define exact field-level data dictionary, required/optional rules, uncertainty/unknown semantics, amendment, duplicate handling, and lifecycle before persistence freeze. | Eng Spec Part I §9 (`EXP-004`), Part IV `P4.6–P4.9` | **D1/U1** | Pillar A | B06, B08, B09 | `types.ts` (`AesDeclaration`, `NurseIncident`), `AesGuardianDatabase.ts` (Migration 13 uncertainty fields) | **Implemented in code** (`draft→submitted→under_review→correction_requested→resubmitted→closed`; `sexual_assault` retained) | Signed field dictionary & lifecycle before code-level acceptance | B06, B08 | Owner + clinical/privacy review | `P6-OQ-010` (fields/lifecycle), `REQ-P1-07` (relax validation), `sexual_assault` removal (`B00` §7) |

---

## 4. Pillar B — Care Orientation & Clinician-Defined Follow-Up (`CARE`)

| Req ID | Exact Requirement Summary (Preserving Conditions) | Original Source & Section | Class | Pillar | Batch | B00 Repository Location | B00 Status | Acceptance Criteria | Dependencies | Review / Restrictions | Unresolved Questions |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `CARE-001` | Help user understand need for professional evaluation and organize consultation info (5 prompts + uncertainty principle) without determining individual clinical risk. | Eng Spec Part I §9 (`CARE-001`), Part IV `P4.12–P4.14`, `P6.6` | **A0/A1** | Pillar B | B11, B12 | `PersonalCareScreen.tsx`, `NurseJourneyScreens.tsx` | **Partially implemented**; legacy `UrgentFirstAidScreen` still in `NurseJourneyScreens.tsx` (`ISS-012`) | Directs to professional evaluation; renders 5 prompts + uncertainty; no risk score | B06 | Clinical copy review | Exclude/keep gated `UrgentFirstAidScreen` (`ISS-012`); local referral neutral wording (`ISS-021`) |
| `CARE-002` | Organize follow-up information **defined by qualified clinicians**; distinguish user-reported vs clinician-confirmed provenance; never infer care requirements. | Eng Spec Part I §9 (`CARE-002`), Part IV `P4.16` | **A0/A1** | Pillar B | B11, B12 | `ClinicianCarePlanScreens.tsx`, `care-plan-follow-up.ts`, `care_plans`, `follow_up_milestones` (`consultation_provenance`, `j0_provenance`, `updated_by_role`) | **Implemented** (Migration 12, provenance fields present) | Only clinician-defined items displayed; user-reported vs clinician-confirmed clearly separated | B06, B11 | Clinical review | Whether persistent `care_plans` / reminders are retained or transient (`P6-OQ-012`) |
| `CARE-003` | No diagnostic engine, PEP decision engine, personal risk calculator, treatment recommendation engine, or autonomous lab interpreter. | Eng Spec Part I §9 (`CARE-003`), `P6.2.2` | **A0/A1** | Pillar B / Sec | B11, B12 | `care-plan-follow-up.ts`, `clinicalProtocolConfig.ts` | **Compliant** (no PEP/risk engine found in B00 §8) | Zero computed risk, PEP choice, or lab interpretation | `P6-DEC-012` | Clinical/negative tests | `clinicalProtocolConfig.ts` still `pending_physician_approval` (`REQ-P0-02`) |
| `CARE-004` | No universal clinical follow-up scheduler; must not invent testing intervals, thresholds, or referral steps. | Eng Spec Part I §9 (`CARE-004`), `P6.6` | **A0/A1** | Pillar B | B11, B12 | `clinicalProtocolConfig.ts` (`J0: 0, J15: 15 [conditional], M1_5: 45, M3: 90`), `care-follow-up-reminders.ts` | **Tension / Review needed**: `J0/J15/M1_5/M3` derived from Guide 2025, `pending_physician_approval` | App displays clinician-defined plan only; never auto-generates universal schedule | `CARE-002` | Physician sign-off; `P6-OQ-012` | Whether reminders/appointments remain in scope (`CARE-004`, `P6-OQ-012`) |
| `CARE-005` (`CARE-009..020`) | Specify consultation-to-follow-up handoff, provenance, entry actor, amendment, and closure behavior. | Eng Spec Part I §9 (`CARE-005`), Part IV `P4.18–P4.21` | **D1/U1** | Pillar B | B06, B11, B12 | `AesGuardianDatabase.ts`, `ClinicianCarePlanScreens.tsx`, `OhCoordination*` | **Implemented in repo** (OH coordination + Care plans) | Signed workflow & state-transition spec | B06 | Owner + clinical review | `P6-OQ-011` (A→B handoff), `P6-OQ-012` (B persistence) |

---

## 5. Pillar C — Academy & Publication Governance (`ACA`, `GOV`)

| Req ID | Exact Requirement Summary (Preserving Conditions) | Original Source & Section | Class | Pillar | Batch | B00 Repository Location | B00 Status | Acceptance Criteria | Dependencies | Review / Restrictions | Unresolved Questions |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ACA-001` | Standalone, independent core pillar for HCWs & nursing learners; accessible at will. | Eng Spec Part I §9 (`ACA-001`) | **A0/A1** | Academy | B03, B16, B18 | `src/navigation/academy-access.ts`, `src/features/academy/` | **Implemented** | Launches without A/B or clinical role | `NAV-002` | None | Tab visibility parity across roles |
| `ACA-002` | Five educational pillars (Comprendre, Réagir, Consulter, Suivi, Prévenir) and 19 core lesson slots (4+4+4+4+3); Pillar V incomplete/not invented. | Eng Spec Part I §9 (`ACA-002`), Part X `P6.12` | **A0/A1** | Academy | B14 | `modules.ts` (`ACADEMY_MODULES`, `BUNDLED_ACADEMY_CONTENT`) | **Partial** (5 draft modules, 12 core lessons, 7 `plannedLessonIds`, 8 supplementary) | 19 core slots individually mapped; Pillar V gaps labelled | B13, B14 | Curriculum owner | 6 Pillar I archive lessons vs 4 M1 slots (`P6-OQ-022`); Pillar V (`P6-OQ-024`) |
| `ACA-003` / `ACA-004` | Published-only production loader; lifecycle `draft → under_clinical_review → approved → published`; `withdrawn` terminal. | Eng Spec Part I §9 (`ACA-003..004`), `P6-DEC-014` | **A0/A1** | Academy / Gov | B13, B14 | `loader.ts`, `validation.ts` (`filterActiveAcademyContent`), `usePublishedAcademy.ts` | **Implemented** (`modules: []`, 1 supplementary `lesson-active-retrieval` published) | Draft/review/approved/withdrawn excluded from production | B13 | Human review gates | Versioning/re-publication rule for withdrawn lessons |
| `ACA-005` / `DATA-004` | Session-only Academy progress; no persistent learner identity or learning history in ordinary SQLite. | Eng Spec Part I §9 (`ACA-005`, `DATA-004`), `P6-DEC-013` | **A0/A2** | Academy / Data | B16, B08 | `learner-progress.ts` (Zustand RAM); no Academy tables in `AesGuardianDatabase.ts` | **Implemented** (`B00-D12`) | Progress volatile in memory; zero SQLite writes | B16 | Architecture check | Exact session-reset event (`P6-OQ-019`) |
| `ACA-006` / `ACA-007` / `ACA-012` | No AI/LLM/NLP grading; no XP, points, streaks, badges, leaderboards, timers, locks, certificates, or competence claims; explanatory feedback only. | Eng Spec Part I §9 (`ACA-006..007`, `ACA-012`), `P6-DEC-018` | **A0/A1** | Academy | B15, B16 | `activities/*` (7 renderers), `learning-orchestrator.ts`, `missions.ts` | **Implemented** for 7 renderers; `image_hotspot` orphaned; `missions.ts` needs audit | Explanatory feedback only; zero score/timer/AI/badge | B15 | Educational review | Audit `AcademyMissionsScreen` (`UI-12`) |
| `ACA-008` / `ACA-009` / `GOV-001..003` | Distinct human review gates (clinical, nursing/educational, bilingual FR/AR, editorial, technical, publication auth); citations/evidence are not approval. | Eng Spec Part I §9 (`ACA-008..009`, `GOV-001..003`), `P6-DEC-014` | **A0/A1** | Academy / Gov | B13, B14 | `modules.ts` (12 source refs, 16 claim mappings, 16 review packages; 0 signed core approvals) | **Unfulfilled for content** (`B00-D09`: 0 signed core approvals) | Attributable named reviewer sign-off per domain on frozen version hash | B13, B14 | Clinical, bilingual & editorial authorities | Named reviewers (`P6-OQ-020`) |
| `ACA-010` / `ACA-011` | Offline bundled animated educational videos (illustrated characters, motion graphics, silent comprehension, FR/AR subtitles); do not claim storyboards are produced videos. | Eng Spec Part I §9 (`ACA-010..011`), `P6-DEC-019` | **A0/A1** | Academy / Media | B17 | `*AnimationAssets.tsx` (3 animations in `modules.ts`; storyboards/SVGs, no MP4 videos) | **Direction only** (no production MP4s verified) | Reviewed offline video + synchronized subtitles; zero network fetch | B13, B14, B17 | Media & clinical review | Codec, budget, subtitle format, narration (`P6-OQ-025`) |

---

## 6. Security, Privacy, Data Governance, Testing & Operations (`DATA`, `SEC`, `PRIV`, `NET`, `LOG`, `TST`, `OPS`, `P6-REQ`)

| Req ID | Exact Requirement Summary (Preserving Conditions) | Original Source & Section | Class | Pillar | Batch | B00 Repository Location | B00 Status | Acceptance Criteria | Dependencies | Review / Restrictions | Unresolved Questions |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `DATA-001` | Local operational storage only; no remote sync or external patient record linkage. | Eng Spec Part I §9 (`DATA-001`), Part VIII `P5.3` | **A0/A1** | Data | B08 | `AesGuardianDatabase.ts` (SQLite migrations 1–13) | **Implemented** (`B00-D13`) | Records stay on device; no sync | B07, B08 | Privacy audit | Exact persisted A/B fields (`P6-OQ-010`, `P6-OQ-012`) |
| `DATA-002` | Research-data isolation: T0/T1 codes, survey responses, participant IDs excluded from ordinary operational SQLite. | Eng Spec Part I §9 (`DATA-002`), Part VIII `P5.4.4`, `05C-05G` | **A0/A1** | Data / Sec | B06, B08 | `AesGuardianDatabase.ts` (no T0/T1 tables) | **Implemented** | Zero research linkage fields in app schema | `SYS-004` | Ethics / legal | External paper protocol (`SND-XXX` cards) |
| `DATA-003` | Define retention, amendment, deletion (logical vs physical), backup, and export policies before release. | Eng Spec Part I §9 (`DATA-003`), Part VIII `P5.4.3` | **U1** | Data / Sec | B08, B09 | `AesGuardianDatabase.ts` (draft delete only; `allowBackup=false` in manifest) | **Incomplete** (`B00` §10) | Documented retention/deletion triggers & tested purge behavior | Owner + legal | Legal/institutional review | `P6-OQ-013`, `P6-OQ-015`, `P6-OQ-016` |
| `SEC-001`..`SEC-025`, `PRIV-001`..`007` | Encryption at rest, key management, local app lock, screenshot protection, safe temp files, zero-sensitive logging (`LOG-001..007`). | Eng Spec Part VIII `P5.5`, `P5.7` | **U1 / D1** | Security | B07, B08, B19 | `AesGuardianDatabase.ts` (unencrypted), `src/privacy/biometric.ts` (optional lock), `AndroidManifest.xml` (`usesCleartextTraffic=true`, `INTERNET`) | **Gaps identified** (`B00-D14`: no SQLCipher; `B00-D22`: cleartext traffic) | Encryption decision resolved; logs redacted; `INTERNET`/cleartext removed or justified | B07, B08 | Security owner | `P6-OQ-014` (encryption/keys), `P6-OQ-017` (app lock/screenshots) |
| `TST-001`..`012`, `QA-*`, `TEST-*` | Synthetic fixtures only; contract tests; separate software verification from clinical/linguistic validation. | Eng Spec Part I §9 (`TST-001..003`), Part VIII `P5.10` | **A0/A1** | Testing | B20 | 111 Jest test files (`B00` §13) | **Not executed in B00** (`B00-D21`); W2-G reported 2 legacy CAPA UI test failures | Full suite executed & reported with commands/env/counts | B00–B19 | QA gate | Establish live test baseline in authorized batch |
| `OPS-001..003`, `P6-REQ-001..030` | Offline Android delivery (`com.sanad`, SDK 24–35); B00–B22 ordered execution; B21 source gate before B22 Android/APK acceptance. | Eng Spec Part X `P6.15`, `P6.20` | **A0/A1** | Ops / Gov | B00–B22 | `android/app/build.gradle`, `AndroidManifest.xml` | **B00 complete; B01 in progress; B22 gated** | B00→B21 gates passed before B22 APK/device run | B21 | Owner build authorization | `P6-OQ-027`, `P6-OQ-028` |

---

# Part C — Academy Curriculum & Publication Reconciliation

# SANAD B01 — Academy Curriculum & Publication Reconciliation (Deliverable C)

**Programme:** SANAD Complete Implementation Programme  
**Batch:** B01 — Authoritative Source Recovery & Requirements Traceability  
**Date:** 2026-12-14  
**Sources Reconciled:**  
- `SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md` (v6.0, 2026-12-13, Part VI & `P6.12`)  
- `SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.docx` (v2, 2026-12-13)  
- Live Repository: `src/features/academy/modules.ts`, `validation.ts`, `loader.ts`, `types.ts`, `learner-progress.ts`, `learning-orchestrator.ts`  
- `docs/SANAD_B00_Read_Only_Repository_Discovery_Report.md` (2026-12-14)

---

## 1. Curriculum Architecture Reconciliation (Pillars I–IV & Pillar V)

### 1.1 Blueprint Target vs. Compendium vs. Live Repository

| Module / Pillar | Blueprint Target (`P6.12`, 19 Core Slots) | Compendium v2 Archive | Live `modules.ts` (`ACADEMY_MODULES`) | Reconciliation & Gap |
|---|---|---|---|---|
| **M1 — Comprendre les AES** (`module-understand-aes`) | 4 core slots (`01–04`) | **6 lessons, 52 steps** in Appendix A (Pillar One Compendium v2.0) | `status: 'draft'`; 4 `lessonIds`: `lesson-aes-definition`, `lesson-aes-routes-categories`, `lesson-aes-fluids-and-risk`, `lesson-aes-exposure-and-reporting` | **Mismatch (`ISS-005` / `P6-OQ-022`):** 6 archival Pillar I lessons vs 4 M1 slots. Do not force-merge without owner crosswalk. |
| **M2 — Réagir immédiatement** (`module-react-immediately`) | 4 core slots (`05–08`) | 4 slots: L1/L2/L4 substantive, L3 intentionally deferred placeholder | `status: 'draft'`; 4 `lessonIds`: `lesson-immediate-response-boundary`, `module-react-immediately-lesson-02`, `module-react-immediately-lesson-03` (in `plannedLessonIds`, no lesson record), `module-react-immediately-lesson-04` | **Matches.** L3 has unresolved ocular/duration clinical conflicts; must not be reconstructed (`P6-DEC-017`). |
| **M3 — Consulter sans délai** (`module-consult-promptly`) | 4 core slots (`09–12`) | 4-lesson architecture (`Recognize → Find → Communicate → Understand`); L1–L2 original manuscripts missing | `status: 'draft'`; 4 `lessonIds`: `lesson-professional-consultation-boundary` + `lesson-02/03/04` in `plannedLessonIds` (placeholders) | **Archive > Code (`ISS-006`):** Compendium has 4-lesson design & « 5 repères + 1 vérité »; code has 1 substantive + 3 placeholders. |
| **M4 — Comprendre le suivi** (`module-understand-followup`) | 4 core slots (`13–16`) | 4 lessons, 5-dimension model, 22 interaction scripts (PIV-01..11), 4 animation concepts; original L1–L2 manuscripts missing | `status: 'draft'`; 4 `lessonIds`: `lesson-professional-follow-up-boundary` + `lesson-02/03/04` in `plannedLessonIds` (placeholders) | **Archive > Code (`ISS-006`):** Compendium has 4-lesson design + 22 draft interactions; code has 1 substantive + 3 placeholders. |
| **M5 — Prévenir les AES** (`module-prevent-aes`) | 3 core slots (`17–19`) | **Pillar V NOT included** in Pillars I–IV Compendium (only Binôme §2.8/§3 system-learning concept) | `status: 'draft'`; 3 `lessonIds`: `lesson-prevention-system-safety`, `lesson-prevention-standard-precautions`, `lesson-prevention-sharps-workspace` | **Research Gap (`ISS-007`):** 3 draft lessons exist in code, but comprehensive Pillar V research compendium is missing. |

---

## 2. Complete Lesson & Supplementary Unit Inventory (`modules.ts`)

### 2.1 Core Curriculum Slots (19 Target Slots: 12 Substantive Records + 7 Placeholders)

| Slot | Module | Original ID (`modules.ts`) | Title (FR) | Code Status | Substantive? | Review / Evidence Notes | Batch |
|---|---|---|---|---|---|---|---|
| 01 | M1 | `lesson-aes-definition` | Comprendre ce qu'est un AES | `under_clinical_review` | Yes | Reconcile with Pillar I L1; preserve MATIÈRE+CONTACT+VOIE | B14 |
| 02 | M1 | `lesson-aes-routes-categories` | Reconnaître les mécanismes / voies | `under_clinical_review` | Yes | Reconcile with Pillar I L2 & Arabic review | B14 |
| 03 | M1 | `lesson-aes-fluids-and-risk` | Liquides biologiques et facteurs | `under_clinical_review` | Yes | Archive L3 (fluids) & L5 (risk) separate (`P6-OQ-022`) | B14 |
| 04 | M1 | `lesson-aes-exposure-and-reporting` | Information et déclaration | `draft` | Yes | Reconcile with Pillar I L6; distinguish from AT/CNAM | B14 |
| 05 | M2 | `lesson-immediate-response-boundary` | Réagir immédiatement (boundary) | `under_clinical_review` | Yes | No unapproved first-aid timings/products | B14 |
| 06 | M2 | `module-react-immediately-lesson-02` | Lesson 2 | `draft` | Yes | Clinical/bilingual review pending | B14 |
| 07 | M2 | `module-react-immediately-lesson-03` | *(Placeholder)* | `plannedLessonIds` only | **No** | Intentionally deferred; source/duration conflict (`P6-OQ-023`) | B14 |
| 08 | M2 | `module-react-immediately-lesson-04` | Lesson 4 | `draft` | Yes | Legacy 300s timer excluded | B14 |
| 09 | M3 | `lesson-professional-consultation-boundary` | Pourquoi consulter sans délai ? | `under_clinical_review` | Yes | No universal Tunisian pathway assumed | B14 |
| 10 | M3 | `module-consult-promptly-lesson-02` | *(Placeholder)* | `plannedLessonIds` only | **No** | Needs verified local pathway source | B14 |
| 11 | M3 | `module-consult-promptly-lesson-03` | *(Placeholder)* | `plannedLessonIds` only | **No** | « 5 repères + 1 vérité » concept in Compendium | B14 |
| 12 | M3 | `module-consult-promptly-lesson-04` | *(Placeholder)* | `plannedLessonIds` only | **No** | Professional-only evaluation boundary | B14 |
| 13 | M4 | `lesson-professional-follow-up-boundary` | Pourquoi le suivi médical ? | `under_clinical_review` | Yes | Clinician-defined follow-up only | B14 |
| 14 | M4 | `module-understand-followup-lesson-02` | *(Placeholder)* | `plannedLessonIds` only | **No** | 5-dimension model in Compendium | B14 |
| 15 | M4 | `module-understand-followup-lesson-03` | *(Placeholder)* | `plannedLessonIds` only | **No** | Understanding results over time in Compendium | B14 |
| 16 | M4 | `module-understand-followup-lesson-04` | *(Placeholder)* | `plannedLessonIds` only | **No** | Staying active participant in Compendium | B14 |
| 17 | M5 | `lesson-prevention-system-safety` | Sécurité systémique | `draft` | Yes | Pillar V research package missing (`ISS-007`) | B14 |
| 18 | M5 | `lesson-prevention-standard-precautions` | Précautions standard | `draft` | Yes | Pillar V research package missing (`ISS-007`) | B14 |
| 19 | M5 | `lesson-prevention-sharps-workspace` | Sécurité piquants/tranchants | `draft` | Yes | Pillar V research package missing (`ISS-007`) | B14 |

### 2.2 Supplementary & Versioned Lesson Units (8 Records in `BUNDLED_ACADEMY_CONTENT.lessons`)

| Original ID | Linked Module | Scope | Code Status | In `supplementaryLessonIds`? | Notes |
|---|---|---|---|---|---|
| `lesson-active-retrieval` | `module-understand-aes` | `supplementary` | **`published`** | Yes | **Only published lesson in bundle (v1.0.0)** |
| `lesson-active-retrieval-v1-1` | `module-understand-aes` | `supplementary` | `draft` | No | Version candidate |
| `lesson-active-retrieval-v1-2` | `module-understand-aes` | `supplementary` | `draft` | No | Version candidate |
| `lesson-active-retrieval-v1-3` | `module-understand-aes` | `supplementary` | `draft` | No | A40 frozen draft candidate (not published) |
| `lesson-p14-reporting-and-prevention-scenario` | `module-react-immediately` | `supplementary` | `under_clinical_review` | Yes | P14 branching scenario |
| `lesson-immediate-exposure-response` | `module-react-immediately` | `supplementary` | `under_clinical_review` | Yes | Linked to animation asset (`P16-D` blocked/review) |
| `lesson-hand-hygiene-rubbing-movements` | `module-prevent-aes` | `supplementary` | `under_clinical_review` | Yes | Linked to WHO handrub animation (`P16-B`) |
| `lesson-ppe-donning-doffing-cdc-example-1` | `module-prevent-aes` | `supplementary` | `under_clinical_review` | Yes | Linked to CDC animation (`P16-C`) |

**Live `modules.ts` Totals Verified:** 5 `ACADEMY_MODULES` (all `draft`), 20 declared `lessons` (1 `published`, 9 `draft`, 10 `under_clinical_review`), 5 `supplementaryLessonIds`, 27 `activities` (1 `published`, 16 `draft`, 10 `under_clinical_review`), 20 `objectives` (1 `published`, 9 `draft`, 10 `under_clinical_review`), 28 `glossaryTerms` (14 `draft`, 14 `under_clinical_review`, 0 `published`).

---

## 3. Academy Publication Reconciliation (B00 Discrepancy Resolution)

**Why B00 reported "5 draft modules, 20 lessons, 1 published lesson, published-only loader":**
1. In `src/features/academy/validation.ts:L1842-1918` (`filterActiveAcademyContent`), the loader strictly filters:
   - `modules = pack.modules.filter((m) => m.status === 'published')` → **Returns `[]` (0 modules)** because all 5 modules in `ACADEMY_MODULES` are `draft`.
   - `lessons = pack.lessons.filter((l) => l.status === 'published')` → **Returns 1 lesson (`lesson-active-retrieval`)** with `curriculumScope: 'supplementary'`.
   - `activities = pack.activities.filter((a) => a.status === 'published')` → **Returns 1 activity**.
   - `glossaryTerms = pack.glossaryTerms.filter((t) => t.status === 'published')` → **Returns `[]` (0 terms)**.
   - `supplementaryLessonIds` → Preserves `lesson-active-retrieval` because `publishedLessonMap.get('lesson-active-retrieval')?.curriculumScope === 'supplementary'`.
2. **Production Visibility Impact:**
   - **Core curriculum:** Completely empty (`0` modules, `0` core lessons) in production, which is **correct fail-closed behavior** because 0 core lessons have signed clinical/bilingual approval.
   - **Technically published but module-inaccessible:** `lesson-active-retrieval` has `moduleId: 'module-understand-aes'`, whose parent module is `draft`. Therefore, `AcademyModuleScreen.tsx` (`lines 76–85`) renders `academy.module.notFound` if navigated to by module. However, because `lesson-active-retrieval` has `curriculumScope: 'supplementary'` and is in `supplementaryLessonIds` (`modules.ts:6199`), `AcademyLandingScreen.tsx` (`lines 97–103`), `usePublishedAcademy.ts` (`lines 49–54`), `AcademyLessonReaderScreen.tsx` (`lines 137–140`), and `learning-orchestrator.ts` (`lines 147–149`) expose it in production as a standalone supplementary lesson. All other 19 lessons, 26 activities, 18 objectives, and 28 glossary terms are filtered out.

---

## 4. Learning-Engine Requirements & Prohibited Mechanics

- **Approved Principles (`ACA-001`, `ACA-005`, `ACA-012`, `UX-002`):**
  - Learning continuity across a single active session (in-memory Zustand `learner-progress.ts`), varied non-punitive activities (7 live renderers: `mcq`, `true_false`, `multi_select`, `ordering`, `matching`, `constructed_recall`, `scenario_branch`; `image_hotspot` remains orphaned/unattached), explanatory feedback (3-part: correct answer, why distractor is wrong, clinical implication), offline-only operation, and mandatory human clinical/educational/bilingual review.
- **Strictly Prohibited Mechanics (`ACA-006`, `ACA-007`, `P6-DEC-018`):**
  - Zero AI/LLM/NLP grading; zero persistent learner identity in SQLite; zero competitive gamification, points, XP, streaks, timers, lesson locks, badges, leaderboards, certificates, or clinical competence claims.

---

## 5. Pillar V Status

- **Pillar V (`Prévenir les AES`):** Not included in `SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.docx`. Three draft lessons exist in `modules.ts` (`lesson-prevention-system-safety`, `lesson-prevention-standard-precautions`, `lesson-prevention-sharps-workspace`), plus Binôme conceptual additions (`BIN-AES-07`: non-punitive incident-learning loop). Full curriculum, evidence mapping, and clinical/OH reviews are **missing (`ISS-007`, `P6-OQ-024`)** and must **not** be inventively reconstructed.

---

## 6. Clinical & Educational Publication Governance

1. **Approved Lifecycle (`ACA-004`, `GOV-003`):**
   - `draft` → `under_clinical_review` → `approved` → `published`.
   - `withdrawn` is terminal (cannot re-enter production without a new version and full re-approval).
2. **Mandatory Gates (`ACA-008`, `ACA-009`, `LOC-003`, `GOV-001`):**
   - **Evidence traceability** (source IDs, locators, jurisdiction, limitations) is **not** approval.
   - **Technical validation** (schema/loader checks) is **not** approval.
   - **Six distinct human review domains required:** (1) Clinical review (named Tunisian MD), (2) Nursing/educational review, (3) Bilingual clinical review (FR/AR equivalence, non-combinable if clinical reviewer is not bilingual), (4) Editorial review, (5) Technical validation, (6) Explicit publication authorization on frozen version hash.
3. **Repository Metadata Sufficiency Gap:**
   - Existing `modules.ts` metadata (`sourceReferences`, `claimMappings`, `reviewPackages`) tracks provenance and pending packages, and `validation.ts` enforces `status === 'published'`, but **signed named reviewer attestations across all six gates are absent** (`0` core approvals). Thus, metadata structure exists partially, but governance execution is incomplete.

---

# Part D — Decision & Contradiction Register

# SANAD B01 — Decision & Contradiction Register (Deliverable D)

**Programme:** SANAD Complete Implementation Programme  
**Batch:** B01 — Authoritative Source Recovery & Requirements Traceability  
**Date:** 2026-12-14  
**Rule:** Contradictions are recorded explicitly and NEVER silently reconciled. Unresolved owner decisions remain open.

---

## 1. Documentary Contradiction Register

| ID | Source A | Source B | Conflicting Statements | Authority (A vs B) | Superseding? | Impact on Implementation | Required Owner Decision | Blocks Batch? |
|---|---|---|---|---|---|---|---|---|
| **CON-01** | `SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md` §5.3 & `REQ-P0-03` (2026-11-29) | Eng Spec v6.0 `ACA-005`, `DATA-004`, `ISS-009`, `P6-DEC-013` (2026-12-13) & Live `AesGuardianDatabase.ts` | **A:** Prescribes SQLite Migration 13 with 5 Academy tables (`academy_lesson_progress`, etc.). **B:** Prohibits Academy SQLite persistence; progress is session-only (Zustand RAM). Live Migration 13 is Pillar B `incident_uncertainty`. | **H3** vs **A0/A1** | **Yes — B supersedes A** | Do not add Academy SQLite tables; keep `learner-progress.ts` volatile. | None unless owner reverses `ACA-005` (`P6-OQ-019` defines reset event). | B08, B16 |
| **CON-02** | `SANAD_Programme_IV_Master_Research_Report.md` §§21–22 (2026-12-05) | Eng Spec v6.0 `ACA-010`, `ISS-010`, `P6-DEC-019` & Academy Compendium v2 (2026-12-13) | **A:** Lists video/audio narration packs as excluded options. **B:** Selects offline bundled animated educational videos as core media direction. | **H3** vs **A0/A1** | **Yes — B supersedes A** | B17 must build offline animated video + subtitle pipeline (not static SVGs alone). | Approve codec, size budget, subtitle format, narration (`P6-OQ-025`). | B17 |
| **CON-03** | `SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md` `REQ-P0-01/02` (2026-11-29) | Eng Spec v6.0 `ISS-012`, `UI-13` (2026-12-13) | **A:** Treats `UrgentFirstAidScreen.tsx` & `clinicalProtocolConfig.ts` as P0 patient-safety fix to branch & approve. **B:** Owner states not to revive legacy `UrgentFirstAidScreen` template; keep excluded/gated. | **H3/U1** vs **A0/A1** | **Yes — B supersedes A** | Keep `UrgentFirstAidScreen` unreachable/excluded unless separately authorized. | Confirm permanent removal vs gated exclusion (`ISS-012`). | B11, B12 |
| **CON-04** | `SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md` `REQ-P2-02` / `ADR-11` (2026-11-29) | Eng Spec v6.0 `ACA-007`, `P6-DEC-018` (2026-12-13) | **A:** Proposes optional neutral Academy milestones/badges post-PFE. **B:** Strictly prohibits badges, points, streaks, locks, certificates, or competence claims. | **D1/H3** vs **A0/A1** | **Yes — B supersedes A** | No badges or milestone rewards in Academy UI/schema. | Confirm `academyMissions` route disposition (`ISS-020`). | B15, B16 |
| **CON-05** | `SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md` §5.4 (2026-11-29) | Eng Spec v6.0 `B15`, `P6.6` & Live `src/features/academy/activities/` | **A:** Closed 6-type ActivityRenderer (`mcq`, `true_false`, `multi_select`, `ordering`, `matching`, `scenario_branch`). **B:** 7 live renderers (adds `constructed_recall` ungraded) + 3 orphan `image_hotspot` records. | **H3** vs **A0/H1** | **Yes — B supersedes A** | Support 7 renderers (keep `constructed_recall` ungraded); keep `image_hotspot` orphaned until approved. | Approve/exclude `image_hotspot` (`B15`). | B15 |
| **CON-06** | Academy Compendium Appendix A (6 Pillar I lessons, 52 steps) | Eng Spec `P6.12` & Live `modules.ts` (4 M1 lesson slots) | 6 archival Pillar I lessons vs 4 M1 code slots (`ISS-005`). | **A0/H2** vs **A0/H1** | **No** (Unresolved) | Cannot compress or drop archival content silently. | Approve canonical Pillar I → M1 crosswalk (`P6-OQ-022`). | B14 |
| **CON-07** | `Guide National AES 2025` (p. 13 vs Tableau III p. 18; S12 HIV 3 statements; Anti-HBs ≥ 10 vs > 100 UI/L) | `SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md` §§1.4–1.6 | Guide p. 13 conflates 4h consultation with 48h declaration; S12 HIV has 3 contradictory statements; STPI/STGE recommends > 100 UI/L anti-HBs vs Guide ≥ 10 mUI/ml. | **A3** vs **U1** | **No** (Clinical dispute) | Block any clinical copy on S12, anti-HBs, or antiseptic/timing without named MD sign-off (`C-1`, `F-1`, `G-1`, `G-2`, `H-1`). | Named Tunisian MD clinical sign-off (`P6-OQ-020`). | B11, B14 |
| **CON-08** | Live `clinicalProtocolConfig.ts` (`J0, J15, M1_5, M3`) & `care-plan-follow-up.ts` | Eng Spec `CARE-004`, `P6-DEC-012` | Live repo encodes Tunisian Guide 2025 milestone offsets (`J0:0, J15:15, M1_5:45, M3:90`) & `care_plans` persistence; Eng Spec prohibits universal schedulers & defaults Pillar B persistence to off. | **H1/D1** vs **A0/A1** | **Eng Spec governs** | `J0/J15/M1_5/M3` must never auto-schedule; clinician-defined only; `care_plans` persistence requires owner decision. | Decide B persistence & reminder scope (`P6-OQ-012`). | B08, B11, B12 |
| **CON-09** | `SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md` (2026-12-13) | `...Blueprint.docx` (2026-12-13) | MD omits TOC/navigation preamble and uses backticks in headings; DOCX includes preamble and plain-text headings. | **A0** vs **A0** | Equivalent content | No substantive requirement conflict; 0.9869 heading similarity, identical IDs (`30 P6-REQ`, `79 DEC`, `53 OQ`, `23 batches`). | None. | None |
| **CON-10** | `SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md` `REQ-P1-04` (2026-11-29) | `AndroidManifest.xml` & `B00` §11 (2026-12-14) | **A:** Reported `android:supportsRtl="true"` missing. **B:** Live `AndroidManifest.xml` has `android:supportsRtl="true"`. | **H1** vs **H1 (Current)** | **Yes — B is current** | Already fixed in repo; verify RTL on device in B22. | None. | None |
| **CON-11** | `aes_conduite.pdf` (2014) & `AES cours.docx` (undated) | Eng Spec `ISS-013` & Compendium §5 (`BIN-AES-08`) | Old PEP windows (48h vs 72h), drug regimens, odds ratios, and follow-up tables conflict internally and with current guidance. | **H2** vs **A0** | **Yes — Quarantined** | Pedagogical concepts retained (`BIN-AES-01..07`); clinical regimens/timings strictly quarantined. | Clinical review before any derived lesson publishes. | B14 |

---

## 2. Cross-Specification Coverage Gaps (Eng Spec vs. Academy Compendium)

- **In Engineering Spec v6.0 but absent from Academy Compendium:**
  - Whole-app architecture (`Part II`), Pillar A & B functional/domain specs (`Part IV`), whole-app security/privacy/threat model/network-zero/logging (`Part VIII`), and 23-batch implementation roadmap `B00–B22` (`Part X`).
- **In Academy Compendium v2 (or Master Registers) but absent/summarized in Engineering Spec v6.0:**
  - Full Binôme integration details (`BIN-AES-01..08`, page/slide maps of `aes_conduite.pdf` & `AES cours.docx`), full Appendix A Pillar I 6-lesson/52-step archive, Pillar IV `PIV-01..11` 22-interaction scripts, live `src/localization/index.ts` bug line numbers (`L3131, L3251, L3816`), `test-repo.js` publication risk (`REQ-P1-08`), and Tunisian Loi 2004-63 / Décret-loi 2023-17 (`05C–05G`) findings (`F-01..F-14`, `UQ-1..3`).

---

## 3. Security, Privacy & Data Governance Classification

| Area | Explicitly Approved Decision | Proposed Solution | Unresolved Owner Decision | Historical Implementation Choice | Regulatory / Technical Consideration Requiring Verification |
|---|---|---|---|---|---|
| **Local data storage** | Offline-only local storage (`SYS-003`, `DATA-001`); no backend/sync/cloud CMS. | Modular feature-owned repositories. | Exact persisted Pillar A/B fields (`P6-OQ-010`, `P6-OQ-012`). | `@op-engineering/op-sqlite` (Migrations 1–13) + `AsyncStorage` (`@sanad/locale`, biometric, theme). | Synthetic data outside Loi 2004-63 (`F-01`); real health data triggers Arts. 14–16, 62–65 (`UQ-1..3`). |
| **Database encryption & Key management** | None approved yet (`P5.5.4`). | SQLCipher or platform Keystore-backed encryption if real data stored. | **Required (`P6-OQ-014`):** Is encryption at rest required for PFE, and what key management is acceptable? | **Unencrypted SQLite** (`AesGuardianDatabase.ts` has no SQLCipher/PRAGMA key). | Master Synthesis recommended deferring SQLCipher to Stage 5+ (`REQ-P3-01`); B00 flags as critical debt (`B00-D14`). |
| **Biometric protection / App lock** | No mandatory biometric gate; no biometric template stored (`P5.5.5`). | Optional local convenience lock only; never proof of clinical role. | **Required (`P6-OQ-017`):** Is local app lock or screenshot (`FLAG_SECURE`) protection required? | `src/privacy/biometric.ts` + `BiometricLockGate.tsx` (locks on resume; includes `biometric-lock-disable` "Disable and continue" bypass without biometric check; preference in `AsyncStorage`); `USE_BIOMETRIC`/`USE_FINGERPRINT` in manifest. | Must not be conflated with institutional authentication or database encryption (`B00` §11); bypass button weakens lock posture. |
| **Sensitive free text & Data minimization** | No source-patient identifiers (`EXP-003`); minimize persisted fields (`P5.4.1`). | Length limits + visible non-identification warning (`ERR-14`). | Allowable non-identifying source-context descriptors (`P6-OQ-010`). | Free-text `circumstances`, `exposure_description`, `notes`, `clinician_private_note` in SQLite; `sexual_assault` compatibility type retained. | Risk of user typing identifiers in free text (`P5.5.3`); `sexual_assault` disposition (`B00` §7). |
| **Retention, Deletion, Export & Backup** | No automatic backup/export without approval (`P5.4.3`); `allowBackup=false`. | Transactional/idempotent delete; document physical flash limits. | **Required (`P6-OQ-013`, `P6-OQ-015`, `P6-OQ-016`):** Retention periods, deletion triggers, backup/transfer, export/PDF share rules. | `allowBackup="false"` in `AndroidManifest.xml`; draft delete + full reset only; `incident-summary-pdf.ts` + `FileProvider` exist. | Flash wear-leveling/WAL remnants prevent forensic "secure erase" claims (`P5.4.3`). |
| **Android permissions & Network access** | Zero unauthorized network traffic (`P5.6`); no telemetry/analytics/OTA. | Remove `INTERNET` permission & dormant SDKs (`B07`). | **Required (`P6-OQ-008`):** Remove/justify `INTERNET`, `usesCleartextTraffic=true`, `@supabase/supabase-js`, `@tanstack/react-query`. | `AndroidManifest.xml` has `INTERNET` and `usesCleartextTraffic="true"`; `package.json` has dormant Supabase & React Query. | Static + dynamic packet capture required in B07/B22 (`P5.6.2`). |
| **Auditability** | Local audit only; no remote logging or sensitive values in logs (`P5.7`). | Generic error codes; redacted production logger allowlist. | Persistent diagnostic log retention/TTL if ever added (`P5.7.3`). | `audit_events` table explicitly commented as *NOT legally immutable or tamper-proof* (`types.ts:L7`). | Do not represent `audit_events` as tamper-proof legal audit trail. |
| **Synthetic & Research data separation** | Synthetic-only app data (`SYS-004`); zero T0/T1 research codes in ordinary SQLite (`DATA-002`). | Paper-based T0/T1 with `SND-XXX` cards (`Master Synthesis §6`). | Institutional/controller identity for external PFE study (`F-13`). | `is_synthetic` flags in DB; zero T0/T1 tables in `AesGuardianDatabase.ts`. | External paper research falls under Loi 2004-63 (`F-02`, `F-06`); synthetic app does not (`F-01`). |

---

## 4. Consolidated Unresolved Owner Decisions (Pre-Implementation Gates)

1. **Repository & Legacy Scope:** Confirm `AES-Guardian-phase0.2` dirty worktree as baseline (`P6-OQ-007`); disposition legacy `AdminReview*`/CAPA routes, `UrgentFirstAidScreen` (`ISS-012`), `academyMissions` (`UI-12`), `sexual_assault` type (`B00` §7), and `test-repo.js` (`REQ-P1-08`).
2. **Pillar A & B Data/Lifecycle:** Approve exact Pillar A field dictionary, edit/retention/deletion rules (`P6-OQ-010`, `P6-OQ-013`), A→B handoff (`P6-OQ-011`), and Pillar B persistence/reminder scope (`P6-OQ-012`, `CARE-004`).
3. **Security & Android Posture:** Decide SQLite encryption/key management (`P6-OQ-014`), app lock/`FLAG_SECURE` (`P6-OQ-017`), PDF export/share (`P6-OQ-016`), removal of `INTERNET`/`usesCleartextTraffic`/dormant Supabase & React Query (`P6-OQ-008`).
4. **Academy Content & Governance:** Approve Pillar I 6-to-4 crosswalk (`P6-OQ-022`), M2 L3 status (`P6-OQ-023`), Pillar V scope (`P6-OQ-024`), named clinical/educational/bilingual reviewers (`P6-OQ-020`), `image_hotspot` disposition, video media spec (`P6-OQ-025`), FR/EN/AR release commitment (`P6-OQ-026`), and session-reset rule (`P6-OQ-019`).
5. **Release & Android Acceptance:** Approve Android OS/device matrix (`P6-OQ-027`) and explicit APK build authorization at B22 (`P6-OQ-028`).

---

# Part E — Batch Dependency Map (B00–B22)

# SANAD B01 — Batch Dependency Map (Deliverable E)

**Programme:** SANAD Complete Implementation Programme  
**Batch:** B01 — Authoritative Source Recovery & Requirements Traceability  
**Date:** 2026-12-14  
**Authoritative Sequence Source:** `SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md` (v6.0, Part X `P6.8–P6.11`, `P6.20`, `P6.28`)

---

## 1. Execution Readiness Overview

- **Completed:** `B00` (Read-only repository discovery, 2026-12-14).
- **Current:** `B01` (Authoritative source recovery — this batch).
- **Next:** `B02` (Discrepancy audit & architecture mapping — read-only, no owner blockers).
- **Independent after B02:** `B03` (Shell), `B04` (Design System), `B05` (Localization/RTL), `B06` (Domain Contracts), `B07` (Privacy/Security/Network), `B13` (Academy Loader Infra) — can proceed in parallel once `B02` stabilizes contracts, subject to specific owner decisions noted below.
- **Decision-Gated:** `B08` (Persistence), `B09/B10` (Pillar A), `B11/B12` (Pillar B), `B14` (19-Slot Content Readiness), `B17` (Animated Media), `B22` (Final Android Acceptance — **hard-gated on B21**).

---

## 2. Batch-by-Batch Dependency & Readiness Matrix (B00–B22)

| Batch | Objective | Required Sources | Relevant Reqs | Affected Repo Components (Verified in B00) | Upstream Deps | Downstream Deps | Acceptance Criteria | Review Reqs | Unresolved Owner Decisions | Premature Implementation Risk |
|---|---|---|---|---|---|---|---|---|---|---|
| **B00** | Read-only repo discovery & baseline | Eng Spec `P6.9` | `P6-REQ-004..005` | Entire repo (read-only) | None | B01, B02 | `SANAD_B00_Read_Only_Repository_Discovery_Report.md` delivered; 0 mutations | None | None | Overwriting 155 modified / 880 untracked files |
| **B01** | Authoritative source recovery & traceability | Eng Spec MD/DOCX, Academy Compendium, `docs/research/*` | `P6-REQ-002..003` | `docs/`, `WAZZAAAAA3333/` (read-only) | B00 | B02 | 6 B01 deliverables; Programme I recorded absent (`M1`) | None | None | Building on superseded Nov 29 specs or missing Programme I |
| **B02** | Repo/spec discrepancy audit & architecture map | B00, B01, Eng Spec Parts I–XI | `P6-REQ-006..007` | `src/`, `android/`, `package.json` (read-only) | B00, B01 | B03–B07, B13 | Requirement-to-code discrepancy matrix; route & schema map | None | `P6-OQ-007` (baseline confirm) | Targeting wrong paths or reviving legacy routes |
| **B03** | App shell & independent pillar routing | B02, `NAV-*` | `SYS-001..002`, `NAV-001..002`, `P6-REQ-012` | `App.tsx`, `src/navigation/AppNavigator.tsx`, `AesGuardianTabNavigator.tsx`, `academy-access.ts` | B02 | B09, B11, B18 | All 3 pillars independently reachable; no Academy gate; legacy routes dispositioned | Navigation review | `P6-OQ-009`, legacy CAPA/`academyMissions` disposition | Leaking sensitive state in route params or gating Academy |
| **B04** | Shared design-system & UI component integration | B00/B02, `UX-*` | `UX-001..002`, `P6-REQ-008`, `P6-REQ-022` | `src/theme/`, `src/components/`, `SanadUiKittenProvider.tsx` | B02 | B10, B12, B15 | Consistent SANAD green theme; 48dp touch targets; OS font scaling preserved | Design/a11y review | Minimum Android a11y floor (`ISS-011`) | Breaking existing UI Kitten/Eva theme or disabling font scaling |
| **B05** | FR/EN/AR localization & RTL foundation | B00/B02, `LOC-*`, Clinical Reg Part 4 | `LOC-001..004`, `P6-REQ-022..023` | `src/localization/index.ts`, `DirectionalStackBackButton.tsx` | B02 | B10, B12, B14, B15, B17 | Complete keys; RTL/bidi isolation; fix `index.ts` L3131/3251/3816; fail-closed clinical fallback | Bilingual clinical review (`LOC-003`) | `P6-OQ-026` (EN scope, fallback), `CR-Q07` | Shipping unreviewed clinical Arabic or silent French fallback |
| **B06** | Pure domain contracts, validation & serialization | B02, Parts IV/V/VI/VIII | `EXP-003..004`, `CARE-003..005`, `P6-REQ-013..014` | `src/core/database/types.ts`, domain validators | B02 | B08, B09, B11 | Deterministic validators; unknown/incomplete states; zero patient IDs/T0-T1 | Clinical/privacy review | `P6-OQ-010`, `P6-OQ-011`, `REQ-P1-07`, `sexual_assault` | Persisting unapproved fields or clinical scoring logic |
| **B07** | Privacy, local security & zero-network foundation | B00/B02, Part VIII `P5.5–P5.7` | `SYS-003`, `SEC-*`, `NET-*`, `LOG-*`, `P6-REQ-017` | `AndroidManifest.xml`, `package.json`, `src/privacy/`, `AuditLogger.ts` | B02 | B08, B19 | No unauthorized network surface; logs redacted; dormant SDKs/`INTERNET` addressed | Security review | `P6-OQ-008`, `P6-OQ-014`, `P6-OQ-017` | Network/cleartext leak or sensitive data in logs |
| **B08** | Approved local persistence & schema migrations | B06, B07, Part VIII `P5.3–P5.4` | `DATA-001..004`, `LIFE-*`, `P6-REQ-014` | `src/core/database/AesGuardianDatabase.ts` (Migrations 1–13) | B06, B07 | B09 | Only approved fields persisted; Academy session-only; atomic migrations; no silent wipe | Owner + legal/privacy | `P6-OQ-010`, `P6-OQ-012..016` (**HARD BLOCKER**) | Implementing unapproved retention/deletion or unencrypted sensitive data |
| **B09** | Pillar A domain behavior & record lifecycle | B06, B08 (if persisted), Part IV | `EXP-001..017`, `P6-REQ-014` | `AesGuardianDatabase.ts`, Pillar A domain logic | B06, B07, B08 | B10, B18 | Validated local AES record lifecycle; no AT/CMI/CNAM or patient IDs | Clinical/privacy | `P6-OQ-010`, `P6-OQ-013` | Confusing local record with statutory AT declaration |
| **B10** | Pillar A forms, screens & interaction integration | B03–B05, B09 | `EXP-001..004`, `P6-REQ-014` | `DeclarationFormScreen.tsx`, `DeclarationListScreen.tsx`, `DeclarationDetailsScreen.tsx` | B03, B04, B05, B09 | B20 | Accessible FR/EN/AR forms; clear incomplete states; no unapproved export | UX/clinical copy | `P6-OQ-016` (PDF/export) | UI creating fields not backed by approved domain model |
| **B11** | Pillar B orientation & consultation-prep domain | B06, B05, Part IV `P4.12–P4.21` | `CARE-001..020`, `P6-REQ-014` | `care-plan-follow-up.ts`, `clinicalProtocolConfig.ts` | B05, B06 | B12, B18 | 5 prompts + uncertainty principle; user vs clinician provenance; no PEP/schedule engine | Named MD review (`REQ-P0-02`) | `P6-OQ-011`, `P6-OQ-012`, `ISS-012` | Automated clinical scheduling (`J0/J15/M1_5/M3`) or reviving `UrgentFirstAidScreen` |
| **B12** | Pillar B screens & consultation experience | B03–B05, B11 | `CARE-001..005`, `P6-REQ-014` | `PersonalCareScreen.tsx`, `ClinicianCarePlanScreens.tsx`, `NurseJourneyScreens.tsx` | B03, B04, B05, B11 | B20 | Clear clinician-defined framing; no universal Tunisian referral claims | Clinical/bilingual review | `ISS-021` (local referral), `P6-OQ-012` | Displaying unapproved first-aid timers or hardcoded hospital contacts |
| **B13** | Academy content schemas, manifests & loader | B02, B05, B06, B07, Part VI | `ACA-003..004`, `GOV-001..003`, `P6-REQ-016`, `P6-REQ-018` | `src/features/academy/types.ts`, `validation.ts`, `loader.ts`, `usePublishedAcademy.ts` | B02, B05, B06, B07 | B14, B15, B16, B17 | Fail-closed published-only loader; withdrawn terminal; no silent clinical fallback | Technical + governance | `P6-OQ-020` (reviewers), `P6-OQ-026` | Bypassing review gates via technical validation |
| **B14** | Academy 19-slot inventory & content readiness | B13, B05, Compendium v2 | `ACA-002`, `ACA-008..009`, `P6-REQ-015..016` | `src/features/academy/modules.ts`, `glossary.ts` | B13, B05 | B15, B17, B20 | All 19 slots mapped; 6-to-4 M1 preserved; placeholders/Pillar V not fabricated; signed reviews | Clinical, nursing, bilingual, editorial | `P6-OQ-020..024`, `ISS-005..007` (**HARD BLOCKER for publication**) | Publishing unreviewed drafts or inventing M2 L3 / Pillar V |
| **B15** | Academy activity renderers & P28 boundaries | B13, B04, B05, B14 | `ACA-006..007`, `ACA-012`, `P6-REQ-019` | `src/features/academy/activities/*`, `activities.ts` | B13, B04, B05, B14 | B16, B20 | 7 renderers deterministic; malformed fallback; explanatory feedback only; zero score/timer/AI | Educational review | `image_hotspot` disposition | Adding points/timers or promoting orphan `image_hotspot` |
| **B16** | Academy session-only learning engine | B13, B15, B17 (media) | `ACA-001`, `ACA-005`, `DATA-004`, `P6-REQ-015`, `P6-REQ-019` | `learner-progress.ts`, `learning-orchestrator.ts`, `Academy*Screen.tsx` | B13, B15, (B17) | B18, B20 | In-memory session continuity; zero SQLite writes; independent of A/B | Educational/arch review | `P6-OQ-019` (session reset), `UI-12` (`academyMissions`) | Persisting learner history or linking to AES records |
| **B17** | Animated educational media pipeline | B13, B14, B05, Compendium | `ACA-010..011`, `OPS-002`, `P6-REQ-020` | `*AnimationAssets.tsx`, media manifest/player | B13, B14, B05 | B16, B20 | Reviewed offline animated videos + FR/AR subtitles; no network fetch; diagrams supplemental | Clinical + bilingual + media review | `P6-OQ-025` (codec/size/narration) | Claiming storyboards are produced videos |
| **B18** | Cross-pillar integration & isolation | B03–B16 | `SYS-002`, `NAV-001..002`, `P6-REQ-012..013` | `AppNavigator.tsx`, feature boundaries | B03–B16 | B20 | Independent A/B/C; zero cross-pillar sensitive state leakage | Architecture review | `P6-OQ-011` | Shared Zustand/DB state leaking across pillars |
| **B19** | Diagnostics, error recovery & reliability | B07, B08, Part VIII `P5.7`, `P5.11` | `ERR-01..15`, `LOG-*`, `PERF-*`, `P6-REQ-017` | Error boundaries, DB recovery, logging | B07, B08 | B20 | Safe localized errors; redacted logs; no silent DB wipe on corruption | Security/QA review | Diagnostic TTL (`P5.7.3`) | Silent database wipe or raw input in logcat |
| **B20** | Comprehensive automated testing & QA gate | B09–B19, Part VIII `P5.10` | `TST-*`, `P6-TC-013..053`, `P6-REQ-024..025` | 111+ Jest suites, `npm test`, `typecheck`, `lint` | B09–B19 | B21 | Full suite green or documented blockers; synthetic-only fixtures; separate test/clinical status | QA review | Test baseline acceptance | Weakening assertions or claiming clinical validity from Jest |
| **B21** | Documentation, source audit & pre-Android gate | B00–B20 | `P6-REQ-026..027`, `P6-REQ-030`, `P6-TC-054` | `docs/`, diffs, registers | B20 | **B22 (Hard Gate)** | All non-Android work complete; diffs mapped; registers current; open decisions signed/deferred | Owner sign-off | All open release blockers | Proceeding to APK build with unresolved blockers |
| **B22** | Final Android build, emulator & device acceptance | B21 accepted, Android config | `OPS-001`, `P6-REQ-028..029` | `android/`, APK, emulator/device | **B21** | None (Final) | Clean build; emulator/device smoke, offline packet capture, RTL, media, a11y verified | Owner final acceptance | `P6-OQ-027`, `P6-OQ-028` (**HARD BLOCKER**) | Building/installing APK before B21 or without owner authorization |

---

# Part F — Executive Consolidation Report

# SANAD B01 — Executive Consolidation Report (Deliverable F)

**Programme:** SANAD Complete Implementation Programme  
**Batch:** B01 — Authoritative Source Recovery & Requirements Traceability  
**Mode:** Strictly Read-Only Documentary Reconciliation  
**Date:** 2026-12-14  
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2` (HEAD `6613859de9978f0de6ad048cfd758fcd26a70a35`, branch `migration/aes-guardian`)

---

## 1. Executive Summary

B01 successfully recovered and reconciled SANAD's documentary foundation across the three primary authoritative specifications (`C:\Users\User\Desktop\WAZZAAAAA3333\`) and the extensive historical/primary archives inside `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2\docs\`.

**Key Documentary Outcomes:**
1. **Primary Specifications Reconciled:** `SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md` (v6.0, 13 Dec 2026) and its `.docx` companion are **substantively identical** (heading similarity 0.9869; identical 11 Parts, 30 `P6-REQ`, 79 `DEC`, 53 `OQ`, and 23 batches `B00–B22`), differing only in the DOCX's navigation/TOC preamble and MD's heading backticks.
2. **Previously Unavailable Sources Recovered:** All 8 Master Synthesis/Register files (`docs/research/master-synthesis/`, 29 Nov 2026), Programme II (6 files), Programme III (6 files), Programme IV (5 Dec 2026), Legal Research 05C–05G (2 Dec 2026), primary Tunisian texts (`guide-national-aes-tunisie-2025.pdf`, `dssb-pnls-arv-tunisie-2020-server-2022.pdf`, `Loi_2004_63.pdf`, `Decret_loi_2023_17.pdf`), and both Binôme sources (`aes_conduite.pdf`, `AES cours.docx`) were recovered and classified.
3. **Programme I Confirmed Absent:** Zero Programme I files exist anywhere in the workspace or external directories. Per `P4-DEC-26` and `P6-REQ-003`, Programme I was **not** reconstructed.
4. **Critical Chronological Supersession Identified:** Several 29 Nov 2026 Master Synthesis recommendations (Academy SQLite Migration 13, 6-type renderer limit, `UrgentFirstAidScreen` P0 revival, optional post-PFE badges) and Programme IV's 5 Dec video exclusion were **explicitly superseded** by the 13 Dec 2026 Engineering Specification v6.0 and Academy Compendium v2.

---

## 2. Pillar-by-Pillar Reconciliation Summary

### Pillar A — AES Exposure Record
- **Authoritative Boundary:** Structured local occupational AES exposure record (`EXP-001`); **not** an official AT/CMI/CNAM filing, HR system, or source-patient record (`EXP-002`, `EXP-003`).
- **Repository vs. Spec:** `AesDeclaration` (`types.ts`), 5-step `DeclarationFormScreen.tsx`, and lifecycle (`draft → submitted → under_review → correction_requested → resubmitted → closed`) are implemented, along with legacy `AdminReview*` screens/tables. However, the **exact approved field dictionary, retention/deletion rules (`P6-OQ-010`, `P6-OQ-013`), `sexual_assault` compatibility type removal, and `REQ-P1-07` validation relaxation remain unresolved owner decisions**.

### Pillar B — Care Orientation & Clinician-Defined Follow-Up
- **Authoritative Boundary:** Informational care orientation, consultation preparation (5 cues + uncertainty principle), and organization of **clinician-defined** follow-up (`CARE-001..004`). Zero diagnostic, PEP, risk-scoring, or universal scheduling engines permitted.
- **`J0`, `J15`, `M1_5`, `M3` Basis:** Verified in `clinicalProtocolConfig.ts`, `AesGuardianDatabase.ts` (Migration 12), and `SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md` §1.5 as originating from the **Tunisian Guide National AES 2025** (with `J15` conditional and `M6` intentionally absent). They are **not** universal international schedules, `clinicalProtocolConfig.ts` remains `pending_physician_approval`, and persistent `care_plans`/reminders require explicit owner confirmation (`P6-OQ-012`) against Eng Spec's transient-by-default Pillar B rule.
- **Legacy Hazard:** `UrgentFirstAidScreen` (300s countdown) is excluded from revival (`ISS-012`) and must remain gated/unreachable.

### Pillar C — Academy & Publication Governance
- **Repository Reality (`modules.ts`, `validation.ts`):** 5 `ACADEMY_MODULES` (all `draft`), 20 declared lessons (12 core, 8 supplementary; 1 `published`, 9 `draft`, 10 `under_clinical_review`), 5 `supplementaryLessonIds`, 27 activities (1 `published`), 20 objectives (1 `published`), 28 glossary terms (0 `published`), and 3 animation records (storyboards/SVGs only — **0 production videos**).
- **Publication Discrepancy Resolved:** `filterActiveAcademyContent` (`validation.ts:L1842`) filters to `status === 'published'`, returning `modules: []` and 1 supplementary lesson (`lesson-active-retrieval`). Because its parent module `module-understand-aes` is `draft`, `lesson-active-retrieval` is technically published but inaccessible through module-browsing UI.
- **Governance & Pillar V:** Evidence citations and technical validation do **not** constitute clinical approval (`GOV-001`). Zero core lessons have signed approvals across the 6 mandatory review domains (`P6-OQ-020`). Pillar V (`Prévenir les AES`) lacks a research compendium (`ISS-007`) and was not inventively reconstructed.

---

## 3. Security, Privacy & Legal Posture

- **Synthetic PFE Boundary (`05C–05G`):** Current synthetic, non-identifying app data falls outside Tunisian `Loi 2004-63` (Art. 4) and `Décret-loi 2023-17` (ANCS Art. 6 entity condition). External paper-based PFE instruments (`SND-XXX` cards, T0/T1 scores) *do* trigger `Loi 2004-63` obligations at the research-entity/protocol level, and must remain outside ordinary SANAD SQLite (`DATA-002`).
- **Unresolved Technical Security Decisions:** SQLite is currently **unencrypted** (`B00-D14`), `AndroidManifest.xml` retains `INTERNET` and `usesCleartextTraffic="true"` (`B00-D22`), `package.json` retains dormant `@supabase/supabase-js` and `@tanstack/react-query`, and encryption at rest, key management, app lock/`FLAG_SECURE`, PDF export/share, and retention/deletion policies (`P6-OQ-008`, `P6-OQ-013..017`) remain open owner decisions.

---

## 4. Recommended Next Step (B02 Readiness)

1. **B01 is complete.** No repository files, source documents, tests, or build artifacts were modified.
2. **Wait for Project-Owner Review** of the unresolved decisions in Deliverable D (`SANAD_B01_Decision_and_Contradiction_Register.md`).
3. **B02 (Discrepancy & Architecture Map)** is the next read-only batch once authorized; `B08`, `B09–B12`, `B14`, `B17`, and `B22` remain gated on the owner decisions documented in Deliverables D and E.

---
