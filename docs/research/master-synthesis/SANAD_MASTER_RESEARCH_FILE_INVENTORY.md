# SANAD — Master Research File Inventory

**Compiled:** 29 November 2026  
**Compiler:** Antigravity Research Consolidation Agent  
**Repository baseline:** `migration/aes-guardian` @ `490a302`  
**Coverage window:** Research Programmes II and III (complete); functional-enhancement waves; open-source integration series; transition/acceptance reports; phase-history documents; evidence cache; raw primary XMLs/PDFs  
**Research Programme I status:** ⛔ UNAVAILABLE — zero Programme I files exist anywhere in the accessible environment. Not reconstructed.

> [!IMPORTANT]
> This inventory is read-only. No file was deleted, renamed, moved, or overwritten. All paths are absolute. Sizes are as reported by `Get-ChildItem` on 29 Nov 2026.

---

## Table of Contents

1. [Research Programme II — Six Batch Reports](#1-research-programme-ii--six-batch-reports)
2. [Research Programme III — Six Batch Reports](#2-research-programme-iii--six-batch-reports)
3. [Open-Source Integration Series](#3-open-source-integration-series)
4. [Functional-Enhancement Waves](#4-functional-enhancement-waves)
5. [Transition, Acceptance & Phase-History Reports](#5-transition-acceptance--phase-history-reports)
6. [Evidence Cache & Primary XML/PDF Sources](#6-evidence-cache--primary-xmlpdf-sources)
7. [Brain/Scratch Temporary Digests](#7-brainscratchttemporary-digests)
8. [Non-Docs Root Artifacts](#8-non-docs-root-artifacts)
9. [Coverage Matrix](#9-coverage-matrix)
10. [Duplicate & Version Analysis](#10-duplicate--version-analysis)

---

## 1. Research Programme II — Six Batch Reports

**Directory:** `docs\research\research-programme-ii\`

| # | File | Bytes | Lines | Status | Type | Unique? | SANAD Relevant? |
|---|------|-------|-------|--------|------|---------|-----------------|
| II-B1 | `SANAD_Research_Programme_II_Batch1.md` | 41,398 | 414 | ✅ Complete | AI-synthesised clinical/product scoping | Yes | High |
| II-B2 | `SANAD_Research_Programme_II_Batch2.md` | 109,051 | 1,302 | ✅ Complete | AI-synthesised educational/curriculum design | Yes | High |
| II-B3 | `SANAD_Research_Programme_II_Batch_3_Gamification_Serious_Games.md` | 127,607 | 460 | ✅ Complete | AI-synthesised gamification/serious-games research + 7 AES activities | Yes | High |
| II-B4a | `SANAD_Research_Programme_II_Batch4_NSI_Epidemiology_Tunisia.md` | 66,613 | 791* | ✅ Complete | AI scoping review — NSI epidemiology, Tunisian studies, PSC, mHealth | Yes | High |
| II-B4b | `SANAD_Research_Programme_II_Batch_4_React_Native_Architecture_Offline_Implementation.md` | 93,423 | 647* | ✅ Complete | Forensic repository audit + architecture comparison (Approaches A/B/C) | Yes | High |
| II-B5 | `SANAD_Research_Programme_II_Batch_5_Final_Integrated_Specification.md` | 166,760 | 514* | ✅ Complete | Master reconciliation — 9-category taxonomy, 17 contradictions, 8 journeys | Yes | High |

*Note: Line counts as returned by PowerShell `Get-Content | Measure-Object -Line` on the actual disk files; original metadata reported longer counts (558, 1,736, 571, 791, 775, 665) from the agent that wrote the reports — the files on disk show compressed/reformatted line wrapping.*

**Batch 4 anomaly:** Two files carry "Batch 4" in their name, covering orthogonal subjects (NSI epidemiology vs React Native architecture). Both are complete, non-duplicate, and complementary.

---

## 2. Research Programme III — Six Batch Reports

**Directory:** `docs\research\research-programme-iii\`

| # | File | Bytes | Lines | Status | Type | Unique? | SANAD Relevant? |
|---|------|-------|-------|--------|------|---------|-----------------|
| III-B1 | `Batch_1_Tunisian_Clinical_Validation.md` | 87,789 | 983 | ✅ Complete | Primary-source clinical audit — Guide National 2025, DSSB 2022, STPI 2019, 10 Tunisian studies | Yes | Critical |
| III-B2 | `Batch_2_PFE_Questionnaire_and_Evaluation_Methodology.md` | 103,321 | 1,509 | ✅ Complete | PFE methodology — blueprint, CVI, psychometrics, FR/AR adaptation, SUS+AIM | Yes | Critical |
| III-B3 | `Batch_3_Nursing_Needs_UCD.md` | 47,470 | 621 | ✅ Complete | 36 UCD requirements, Tunisian nursing KAP profile, mHealth barriers | Yes | High |
| III-B4 | `Batch_4_Bilingual_Medical_Content_Validation.md` | 169,615 | 757 | ✅ Complete | FR–AR terminology register, 12 risk items, codebase localization bugs | Yes | Critical |
| III-B5 | `Batch_5_Privacy_Ethics_and_Institutional_Feasibility.md` | 157,126 | 878 | ✅ Complete | 5-scenario legal framework, Law 2004-63 article-by-article, consent drafts | Yes | Critical |
| III-B6 | `Batch_6_Integrated_Technical_and_Product_Audit.md` | 134,550 | 506 | ✅ Complete | 10 comparable systems, 4 architectures, 15 GAPs, 13 ADRs, roadmap | Yes | Critical |

> [!NOTE]
> All six Programme III files were directly read in full. File paths: all in `docs\research\research-programme-iii\`. Full filenames use the prefix `SANAD_Research_Programme_III_` stripped here for brevity.

---

## 3. Open-Source Integration Series

**Directory:** `docs\research\open-source\`

### 3a. Root Level (12 files)

| File | Bytes | Lines | Status | Type | Relevant? |
|------|-------|-------|--------|------|-----------|
| `SANAD_COMPONENT_LIBRARY_MASTER_INVENTORY.md` | 67,831 | 154 | ✅ Read | Component inventory (now STALE — superseded by Closure Audit) | Partial |
| `SANAD_COMPONENT_INTEGRATION_RECONCILIATION.md` | 140,438 | 1,370 | ✅ Read (key sections) | Detailed component reconciliation | Yes |
| `SANAD_COMPONENT_INTEGRATION_CLOSURE_AUDIT.md` | 16,774 | 85 | ✅ Read | Current-state closure status — all 10 groups in `saved/` | Yes |
| `SANAD_COMPONENT_INTEGRATION_MASTER_ROADMAP.md` | 7,963 | 55 | ✅ Read | Component integration roadmap | Yes |
| `SANAD_COMPONENT_INTEGRATION_AUDIT_SUMMARY.md` | 3,282 | 36 | ✅ Read | Summary of integration status | Yes |
| `SANAD_DEPARTMENT_CODE_DOMAIN_CONTRACT.md` | 14,650 | 85 | ✅ Read | 10 domain questions on `department_code` free-text | Yes |
| `SANAD_ARCHITECTURAL_ADAPTATION_NEXT_INTEGRATION_REPORT.md` | 7,522 | 42 | ✅ Read | Architecture adaptation guidance | Yes |
| `SANAD_DATE_PICKER_INTEGRATION_REPORT.md` | 5,279 | 34 | ✅ Read | Date picker component report | Partial |
| `SANAD_SEARCH_BAR_INTEGRATION_REPORT.md` | 5,676 | 31 | ✅ Read | Search bar component report | Partial |
| `SANAD_REMAINING_COMPONENT_OPPORTUNITIES_REPORT.md` | 10,410 | 44 | ✅ Read | Remaining integration opportunities | Partial |
| `SANAD_WAVE_3_NEXT_INTEGRATION_REPORT.md` | 6,476 | 49 | ✅ Read | Wave 3 next integration | Partial |
| `SANAD_WAVE_3_REMAINING_OPPORTUNITIES_REPORT.md` | 7,786 | 47 | ✅ Read | Wave 3 remaining opportunities | Partial |

### 3b. Batch 05 Subdirectory (8 files)

**Directory:** `docs\research\open-source\batch-05\`

| File | Bytes | Lines | Status | Type | Relevant? |
|------|-------|-------|--------|------|-----------|
| `BATCH_05_FULL_REPORT.md` | 72,533 | 1,169 | ✅ Read (key sections) | Full batch 05 component survey | Yes |
| `FINAL_REPORT.md` | 7,970 | 121 | ✅ Read | Batch 05 final summary | Yes |
| `FEATURE_GAP_MAPPING.md` | 6,728 | 95 | ✅ Read | Feature gaps from open-source survey | Yes |
| `INTEGRATION_OPPORTUNITIES.md` | 11,103 | 185 | ✅ Read | Integration opportunities | Yes |
| `NEW_CANDIDATE_CATALOGUE.md` | 24,045 | 391 | ✅ Read (key sections) | New candidate components | Partial |
| `NEXT_IMPLEMENTATION_BATCHES.md` | 7,275 | 153 | ✅ Read | Next implementation batch plan | Yes |
| `PREVIOUS_BATCH_RECONCILIATION.md` | 8,200 | 135 | ✅ Read | Reconciliation with previous batches | Yes |
| `README.md` | 9,915 | 128 | ✅ Read | Batch 05 overview | Yes |
| `REJECTED_AND_DEFERRED.md` | 5,073 | 70 | ✅ Read | Rejected/deferred components | Yes |

**Empty subdirectories found in `open-source/`:** `wave-1/` and `wave-1/batch-2/` — 0 files each. Noted, not invented.

---

## 4. Functional-Enhancement Waves

**Directory:** `docs\research\functional-enhancements\`

| File | Bytes | Lines | Status | Type | Relevant? |
|------|-------|-------|--------|------|-----------|
| `SANAD_FUNCTIONAL_ENHANCEMENT_WAVE_1_REPORT.md` | 6,893 | 36 | ✅ Read | Wave 1 functional enhancements | Yes |
| `SANAD_FUNCTIONAL_ENHANCEMENT_WAVE_1B_REPORT.md` | 14,416 | 90 | ✅ Read | Wave 1B enhancements | Yes |
| `SANAD_FUNCTIONAL_ENHANCEMENT_WAVE_2_REPORT.md` | 13,318 | 101 | ✅ Read | Wave 2 enhancements | Yes |
| `SANAD_FUNCTIONAL_ENHANCEMENT_WAVE_3_REPORT.md` | 10,349 | 66 | ✅ Read | Wave 3 enhancements | Yes |
| `SANAD_WAVE_3B_SUBMISSION_AUTHORIZATION_REPORT.md` | 15,982 | 96 | ✅ Read | Wave 3B submission authorization | Yes |
| `SANAD_WAVE_3C_DRAFT_CREATION_AUTHORIZATION_REPORT.md` | 13,471 | 82 | ✅ Read | Wave 3C draft creation authorization | Yes |
| `SANAD_WAVE_4_NOTIFICATION_ACTIONABILITY_REPORT.md` | 8,844 | 45 | ✅ Read | Wave 4 notification actionability | Yes |

---

## 5. Transition, Acceptance & Phase-History Reports

**Directory:** `docs\` (top level)

### 5a. Reports Directly Read in Full or Key Sections

| File | Bytes | Lines | Status | Type |
|------|-------|-------|--------|------|
| `SANAD_NURSE_SPECIALISED_PRODUCT_TRANSITION_AUDIT.md` | — | 342+ | ✅ Read (L1–342) | Product transition audit |
| `SANAD_TRANSITION_PHASE_1_REPORT.md` | — | — | ✅ Read | Phase 1 transition report |
| `SANAD_TRANSITION_PHASE_2_REPORT.md` | — | — | ✅ Read | Phase 2 transition report |
| `SANAD_TRANSITION_PHASE_3_REPORT.md` | — | — | ✅ Read | Phase 3 transition report (cites 1,467 passing tests) |
| `SANAD_UI_ACCESSIBILITY_LOCALIZATION_ACCEPTANCE_REPORT.md` | — | 107+ | ✅ Read (L1–107) | UI/a11y/localization acceptance |
| `SANAD_PHASE4_BATCH1C_RUN2_DARK_ARABIC_VISUAL_MATRIX_REPORT.md` | — | 165+ | ✅ Read (L1–165) | Phase 4 visual matrix (legacy Option B APK — not Transition screens) |
| `SANAD_SAVED_COMPONENTS_BATCH3_QUESTIONNAIRE_REPORT.md` | — | 211+ | ✅ Read (L1–211) | Questionnaire component integration |
| `SANAD_FINAL_ANDROID_DEVICE_ACCEPTANCE_REPORT.md` | — | 141+ | ✅ Read (L1–141) | Android device acceptance |
| `SANAD_ACCESSIBILITY_FONT_SCALING_REMEDIATION_REPORT.md` | — | 126+ | ✅ Read (L1–126) | Font scaling remediation |
| `AES_GUARDIAN_PHASE0_2_DEDICATED_REPOSITORY_REVIEW.md` | — | 125+ | ✅ Read (L1–125) | Repository review (flags `test-repo.js` patient data risk) |
| `AES_GUARDIAN_PHASE2D2A1_CORRECTED_ARCHITECTURE.md` | — | 521+ | ✅ Read (L1–521) | Corrected architecture report |

### 5b. Wave & Historical Reports (top-level docs)

| Group | Count | Status | Notes |
|-------|-------|--------|-------|
| `AES_GUARDIAN_OTHER_*` | 3 | Catalogued | Phase 0.x history |
| `AES_GUARDIAN_PHASE2C_*` | 11 | Catalogued | Phase 2C milestone reports |
| `AES_GUARDIAN_PHASE2D_*` | 32 | Catalogued | Phase 2D milestone reports |
| `AES_GUARDIAN_PHASE2E_*` | 128 | Catalogued (key read) | Phase 2E milestone reports — largest group |
| `SANAD_ANIMATED_ICON_*` | 7 | Catalogued | Animated icon reports |
| `SANAD_CAPA_*` | 15 | Catalogued | CAPA workflow reports |
| `SANAD_DASHBOARD_*` | 5 | Catalogued | Dashboard reports |
| `SANAD_OTHER_*` | 16 | Catalogued | Miscellaneous SANAD docs |
| `SANAD_PHASE2E_*` | 9 | Catalogued | Phase 2E (SANAD prefix) |
| `SANAD_PHASE3_*` | 7 | Catalogued | Phase 3 reports |
| `SANAD_PHASE4_*` | 7 | Catalogued | Phase 4 reports (key read above) |
| `SANAD_SAVED_*` | 6 | Key read above | Saved component reports |
| `SANAD_TRANSITION_*` | 3 | Key read above | Transition phase reports |
| `SANAD_WAVE_6` | 1 | ✅ Read | Wave 6 |
| `SANAD_WAVE_9` | 1 | ✅ Read | Wave 9 |
| Non-prefixed `.png` | 46 | Catalogued | UI screenshots |
| Non-prefixed `.sql` | 1 | Catalogued | SQL artifact |
| Non-prefixed `.xml` | 9 | Catalogued | XML artifacts |

**Total docs/ non-screenshot files verified:** 356 files (`.md: 297`, `.png: 46`, `.xml: 9`, `.txt: 2`, `.sql: 1`, `.zip: 1`)  
**docs/screenshots/ files verified:** 455 files (`.apk: 6`, `.csv: 1`, `.json: 1`, `.log: 4`, `.png: 222`, `.txt: 20`, `.xml: 201`)

---

## 6. Evidence Cache & Primary XML/PDF Sources

**Directory:** `evidence\` — **408 files** total  
(Subdirectory breakdown reported by `Get-ChildItem`)

**Primary JATS/PubMed XMLs cached in `brain\scratch\prog3\` and `prog3_b3\`:**

| Article | PMCID / PMID | File | Verified Authors |
|---------|-------------|------|-----------------|
| Baraketi 2026 | PMID 42962767 | `pm_42962767.xml` | Baraketi E. (confirmed) |
| Daoud 2026 | PMC13444711 | `PMC13444711.xml` | Daoud H., Sellami I. (confirmed) |
| Bouhoula 2025 | PMC12428640 | `PMC12428640.xml` | Bouhoula M., Kacem I. (confirmed) |
| Chelly 2025 | PMC11895171 | `PMC11895171.xml` | Chelly S. (confirmed — not Chelly H.) |
| Belgacem 2023 | PMC11261495 | `PMC11261495.xml` | Belgacem A. (confirmed — not Belgacem N.) |
| Kacem 2022 | PMC9469978 | `PMC9469978.xml` | Kacem M. (confirmed — not Kacem I.) |
| Bannour 2024 | PMC11465694 | (via prog3_b3) | Bannour R. (confirmed — not "Ben Fredj") |
| Hajjaji Darouiche 2014 | PMC7767591 | `PMC7767591.xml` | Hajjaji Darouiche M. (confirmed) |

**Additional large XMLs in `prog3_b3\`:** 60+ XML/JSON files totalling several hundred MB of raw PubMed/EuroPMC/OpenAlex evidence cache. These are raw API responses used to generate Programme III reports. They are primary evidence assets, not narrative reports.

**Inaccessible/unreadable source noted:** `ms_guide_aes_extracted.txt` — Python PDF parsing libraries absent; extraction incomplete (2 lines only). The Guide National AES 2025 PDF was read by the original research agent via a different method.

**References directory:** `references\source-audit-verification-pattern.md` — ✅ Read. Provides source-audit verification guidelines.

---

## 7. Brain/Scratch Temporary Digests

**Directory:** `C:\Users\User\.gemini\antigravity\brain\c460253d-82dc-403d-8710-b996487513b5\scratch\`

| File | Bytes | Type | Status |
|------|-------|------|--------|
| `_AUDIT_Repository_Fresh_Baseline.md` | 24,196 | Repo baseline scratch audit | ✅ Read (L1–262) |
| `_DIGEST_Programme_II.md` | ~90,000 | Full Programme II synthesis digest | ✅ Read in full (511 L) |
| `_DIGEST_Programme_III.md` | ~95,000 | Full Programme III synthesis digest | ✅ Read in full (519 L) |
| `docs_inventory_scan.tsv` | ~15,000 | TSV inventory of docs/ | ✅ Read (L1–313) |
| `prog3\` (subdirectory) | — | Primary JATS XMLs for III-B1 | Catalogued |
| `prog3_b3\` (subdirectory) | ~200+ files | Primary JATS/JSON/XML evidence cache | Catalogued |

**Brain artifacts directory** (`brain\c460253d-82dc-403d-8710-b996487513b5\`):  
5 artifact `.md` copies (II-B1, II-B2, II-B3, II-B4-NSI, III-B3) + 5 `.metadata.json` files — these are identical content to the files in `docs\research\` and are not counted as separate research sources.

> [!NOTE]
> The `_DIGEST_Programme_II.md` and `_DIGEST_Programme_III.md` files are temporary consolidation tools created during this research session. They are located in `scratch\` only, not in `docs\`. The 8 new reports in `docs\` are the official deliverables.

---

## 8. Non-Docs Root Artifacts

**Directory:** Repository root `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2\`

| File | Bytes | Notes |
|------|-------|-------|
| `dump.xml` | 16,801 | Android emulator/layout dump — not patient data |
| `emulator_screen.png` | 51,857 | Emulator screenshot |
| `test-repo.js` | 773 | Contains fictional patient vignette `Ahmed Bensalem / BPCO · GOLD III` — **flagged as publication risk** in `AES_GUARDIAN_PHASE0_2_DEDICATED_REPOSITORY_REVIEW.md:49`; must be removed before any public repository sharing |
| `README.md` | 1,436 | Standard React Native README |
| `package.json` | 1,892 | Verified — exact dependency versions recorded in Code Map |
| `package-lock.json` | 504,693 | Lockfile |
| Other standard RN config | — | `.gitignore`, `app.json`, `babel.config.js`, `eslint.config.js`, `index.js`, `jest.config.js`, `jest.setup.js`, `metro.config.js`, `tsconfig.json`, `skills-lock.json` |

---

## 9. Coverage Matrix

| Research Area | Programme II | Programme III | Functional Waves | Open-Source | Historical Docs | Status |
|---------------|-------------|---------------|-----------------|-------------|-----------------|--------|
| AES exposure documentation (Option A) | ✅ II-B1, II-B5 | ✅ III-B1, III-B4, III-B5 | ✅ Waves 1–4 | ✅ Closure Audit | ✅ Transition 1–3 | **Covered** |
| Clinical follow-up & care orientation | ✅ II-B1, II-B5 | ✅ III-B1, III-B2, III-B5 | ✅ Waves 3B–4 | Partial | ✅ | **Covered** |
| Educational Academy (5 modules) | ✅ II-B2, II-B3, II-B5 | ✅ III-B2, III-B3, III-B4, III-B6 | ✅ | ✅ Batch 05 | Partial | **Covered** |
| Gamification & learning mechanics | ✅ II-B3, II-B5 | ✅ III-B6 | Partial | ✅ Batch 05 | None | **Covered** |
| Tunisian clinical protocol | ✅ II-B1, II-B5 | ✅ III-B1, III-B4 | None | None | None | **Covered** |
| NSI epidemiology (Tunisia + global) | ✅ II-B4a | ✅ III-B1, III-B3 | None | None | None | **Covered** |
| React Native architecture & offline | ✅ II-B4b, II-B5 | ✅ III-B6 | ✅ | ✅ | ✅ | **Covered** |
| FR–AR bilingual content | ✅ II-B2, II-B5 | ✅ III-B4, III-B2 | None | None | None | **Covered** |
| Privacy & ethics (Tunisia) | ✅ II-B1, II-B5 | ✅ III-B5 | None | None | None | **Covered** |
| PFE questionnaire methodology | ✅ II-B2, II-B5 | ✅ III-B2, III-B4 | None | None | None | **Covered** |
| Nursing needs & UCD | ✅ II-B4a | ✅ III-B3 | None | None | None | **Covered** |
| Product benchmarks & comparables | ✅ II-B3 (11 apps) | ✅ III-B6 (10 systems) | None | None | None | **Covered** |
| Repository audit (live code) | ✅ II-B4b, II-B5 | ✅ III-B4, III-B5, III-B6 | ✅ | ✅ | ✅ | **Covered** |
| **Research Programme I** | ⛔ Absent | ⛔ Absent | ⛔ | ⛔ | ⛔ | **MISSING — unavailable** |
| Moodle/LMS integration research | None | Partial III-B6 | None | Partial | None | **Limited** |
| Institutional deployment planning | None | ✅ III-B5, III-B6 | None | None | None | **Covered (PFE only)** |

---

## 10. Duplicate & Version Analysis

| Situation | Files Involved | Resolution |
|-----------|---------------|------------|
| Batch 4 naming collision | II-B4a (NSI epidemiology) + II-B4b (React Native architecture) | Both complete, non-duplicate, complementary — both retained |
| Brain artifact copies vs docs originals | 5 `.md` files in `brain/` = exact copies of Programme II/III originals | Brain copies are read-only display artifacts; `docs\research\` files are authoritative |
| `_DIGEST_Programme_II/III.md` vs 8 new reports | Digests are scratch summaries; 8 new reports are official consolidated deliverables | Digests in `scratch\` only; not in `docs\` |
| Phase 4 visual matrix vs Transition nurse screens | `SANAD_PHASE4_BATCH1C_RUN2_DARK_ARABIC_VISUAL_MATRIX_REPORT.md` covers legacy Option B APK (`D30FCFE`); NOT the Transition Phases 1–3 nurse screens | Distinct — both retained, Phase 4 coverage gap noted in `GAP-06` |
| Component Library Master Inventory (stale) vs Closure Audit (current) | `SANAD_COMPONENT_LIBRARY_MASTER_INVENTORY.md` (67,831 B, old) vs `SANAD_COMPONENT_INTEGRATION_CLOSURE_AUDIT.md` (16,774 B, current) | Closure Audit supersedes. All 10 component groups are now in `src/components/saved/` |
| `SANAD_TRANSITION_PHASE_3_REPORT.md` test count vs current disk count | Transition report cites 1,467 passing tests; current disk shows 75 test files with 1,264 static `it/test/.each` declarations | No re-run executed (read-only); 1,467 is a historical citation, 1,264 is current static count — difference not investigated |

---

*This inventory was compiled without deleting, renaming, moving, or overwriting any file. Research Programme I is confirmed absent from all accessible locations.*
