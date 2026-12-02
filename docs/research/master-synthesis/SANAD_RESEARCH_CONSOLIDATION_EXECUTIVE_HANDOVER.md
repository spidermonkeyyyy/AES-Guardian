# SANAD — Research Consolidation Executive Handover

**Document type:** Concise executive handover — project leadership reference  
**Status:** Final (post-consolidation)  
**Session:** Master Research File Consolidation, Evidence Audit & Project Synthesis  
**Date produced:** 2026-11-29  
**Audience:** PFE supervisor, project owner, jury panel, incoming collaborators  
**Cross-references:** Seven companion reports in `docs\` — see §9 for exact paths

> [!IMPORTANT]
> This document is the entry point for anyone joining SANAD or reviewing it for the first time. It answers eight core questions in direct, verifiable terms. Every claim traces to a companion report or directly audited source.

---

## Q1 — What Is SANAD?

SANAD is an academic mobile application developed as a *Projet de Fin d'Études* (PFE) in Tunisia. It targets healthcare workers exposed to blood and biological fluid hazards — referred to under the French acronym **AES** (*Accidents d'Exposition au Sang*).

**PFE authoritative title (verbatim — must not be modified):**

> *"SANAD : Conception et évaluation d'une application numérique éducative pour la prévention et la gestion des accidents d'exposition au sang chez les professionnels de santé en Tunisie"*

**Technology:** React Native 0.76.9, Android, offline-first, SQLite local storage (schema v12 at audit date).

**Three complementary pillars:**

| Pillar | Purpose | Option A scope |
|---|---|---|
| 1 — AES Documentation | Structured personal exposure record | Personal nurse-side only — no HR/AT/CNAM filing |
| 2 — Care Orientation | Immediate first-aid guidance, medical orientation, clinician follow-up | Orientation only — no remote clinical decisions, no PEP drug names |
| 3 — Academy | Independent FR/AR educational modules: AES prevention, standard precautions, first aid, follow-up | Open to all roles — not gated behind AES declaration |

**What SANAD is not:** A hospital information system. A teleconsultation platform. An administrative AT/CMI/CNAM filing tool. A real-time clinical decision support system. A multi-hospital deployment. A source-patient registry.

---

## Q2 — Where Is the Repository?

| Item | Value |
|---|---|
| Path | `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2` |
| Branch | `migration/aes-guardian` |
| HEAD commit | `490a302` |
| Working tree | 90 modified tracked files, 1 deleted tracked file |
| Untracked files | ~484 |
| Schema version | `CURRENT_SCHEMA_VERSION = 12` |
| Android config | `newArchEnabled=false`, `hermesEnabled=true`, `minSdk 24`, `targetSdk 35` |

**Repository contents (counts at audit date):**
- `docs/` non-screenshot files: 356
- `docs/screenshots/`: 455 files
- `evidence/`: 408 files
- Research archive ZIP: `docs/research/research programme 2 + 3.zip` (482,088 bytes)

The repository is a research and development prototype. It is not a production system. It contains no real patient data. All seeded records are synthetic (`is_synthetic = 1`).

---

## Q3 — What Is the Recommended Architecture?

**Architecture D — Hybrid Offline-First Academic Prototype** is recommended for the PFE stage, based on consolidated analysis across Research Programmes II and III.

| Dimension | Specification |
|---|---|
| All three pillars | Preserved |
| Data | Local SQLite only; `is_synthetic = 1` on all seeded records |
| Connectivity | Fully offline-first; no cloud database; no Supabase; no remote auth |
| Encryption | Standard SQLite (no SQLCipher required at PFE stage) |
| Authentication | Local role simulation |
| Academy content | Bundled static FR/AR JSON/TS packs; no remote CMS |
| Evaluation | Scenario 2 — educational study, pseudonymous `SND-XXX` code cards |

**Why not Architecture A (Education-only):** Eliminates Pillars 1 and 2; contradicts PFE title's "gestion des AES."  
**Why not Architecture B (Full integrated):** Requires production clinical governance, institutional auth and SQLCipher — beyond PFE capacity.  
**Why not Architecture C (Institutional platform):** Requires multi-role admin, multi-CHU deployment, institutional reporting — Scenario 4–5 territory.

Architecture D serves as the PFE prototype. Architecture B remains the long-term product vision.

---

## Q4 — What Are the Critical Blockers?

Six critical gaps (all P0 — must be resolved before participant deployment):

| GAP | Description | Current state |
|---|---|---|
| GAP-01 | Academy has zero published modules | `NurseEducationHomeScreen` renders zero modules; `Questionnaire.tsx` has zero live callers |
| GAP-02 | `UrgentFirstAidScreen` patient safety defect | 300s countdown unconditional; no ocular/cutaneous branching; antiseptic contraindicated for ocular; inverted step order |
| GAP-03 | `clinicalProtocolConfig.ts` unapproved | `validationStatus: 'pending_physician_approval'` at lines 2, 10, 14 |
| GAP-04 | Education tab hidden from primary roles | `AesGuardianTabNavigator.tsx` lines 81–82 hide tab for `oh_professional` and restricted modes |
| GAP-05 | Arabic localization clinical bugs | L3131 (squeezing omission), L3251 (percutaneous mistranslation), L3816 (Sérologie mistranslation) + terminology inconsistency |
| GAP-06 | Device accessibility unverified | `AppButton small` = 36dp (< 48dp); no `supportsRtl`; no `useReducedMotion()`; no physical device testing conducted |

**GAP-02 is a patient safety issue.** The `UrgentFirstAidScreen` must not be used with any real user population until the physician sign-off on Decision C-1 (antiseptic) and Decision CR-Q02 (ocular rinse) resolves the branching logic.

---

## Q5 — What Are the PFE Evaluation Boundaries?

**The PFE study can claim:**
- Statistically significant improvement (or not) in AES knowledge scores (pre/post, same instrument)
- Usability rating of SANAD Academy (SUS + AIM scores)
- Participant-reported acceptability and ease of use

**The PFE study cannot claim:**
- Reduced AES incidence among participants
- Behaviour change in the workplace
- Long-term knowledge retention (T1 is a point-in-time measure)
- Causal effectiveness of the app (single group, no control)
- Generalisability beyond the specific study population and hospital
- Clinical efficacy of Pillars 1 or 2

**Study design parameters:**

| Parameter | Value |
|---|---|
| Design | Single-group pre/post (no control group) |
| Instrument | 25–30 item MCQ; same form T0 and T1 |
| Timing | T0 before Academy access; T1 ≥ 2 weeks after T0 |
| Sample | N = 40–60 recruited → 30–45 complete pairs expected |
| Effect size target | d = 0.50 |
| Validity thresholds | I-CVI ≥ 0.78; S-CVI/Ave ≥ 0.90; κ* ≥ 0.74 |
| Usability | SUS (10 items) + AIM (4 items) |
| Pseudonymisation | `SND-XXX` sealed code cards (not self-generated) |
| Score storage | Paper only — never in SANAD SQLite |
| Ethics body | CEI (Tunisian) — not French CPP |
| Helsinki version | 2024 revision |

---

## Q6 — What Approvals Are Outstanding?

### Clinical (Named Physician Required)

| Decision | Topic |
|---|---|
| C-1 | Antiseptic agent, concentration, duration |
| CR-Q02 | Ocular rinse duration |
| G-1 | S12 HIV contradiction |
| G-2 | Anti-HBs threshold interpretation |
| F-1 | Anti-HBs numerical threshold |
| H-1 | Consultation vs declaration priority |

### Arabic Clinical Reviewer (Named Reviewer Required)

| Decision | Topic |
|---|---|
| CR-Q07 | `التصريح` vs `البلاغ` terminology |
| CR-Q08 | AES category label consistency FR/AR |
| L3131, L3251, L3816 | Three localization bug text fixes |

### Supervisor

- ADR-01: Overall PFE scope and Architecture D confirmation
- ADR-07: Scenario 2 boundary enforcement
- PFE-02: SND-XXX code card system
- REQ-P0-07: Device accessibility verification protocol
- REQ-P0-04: Education tab unlock approach
- Roadmap overall: staged delivery plan approval

### Legal and Institutional

- CEI clearance (Tunisian research ethics)
- ISSI *note d'appui*
- Hospital DG/DRS written permission
- INPDP boundary confirmation (does Scenario 2 require Art. 15/63 prior authorisation?)
- Data retention and destruction timeline for paper instruments and code cards
- Impact of Proposition de loi n° 095/2025 (ARP review pending as of Jul 2025) on Art. 62 health-data bases

### Owner/User

- REQ-P1-07: Relax exposure capture validation (approximate time, optional circumstances)
- REQ-P1-08: Remove/quarantine test-repo.js
- ADR-11: Optional neutral milestones/badges post-PFE

---

## Q7 — What Is Research Programme I?

**Research Programme I is unavailable.**

Zero Research Programme I files were found anywhere in the accessible filesystem — including the primary repository at `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`, the `docs/` directory, the `evidence/` directory, the research ZIP archive, the brain/scratch directories and all accessible subagent workspaces.

Its content was **not reconstructed, inferred or invented.** Any references to Programme I findings in earlier working documents are unverifiable and were not used in this synthesis.

---

## Q8 — Where Are the Eight Consolidated Reports?

All eight reports are located in:

`C:\Users\User\Desktop\sure\AES-Guardian-phase0.2\docs\`

| # | Filename | Purpose |
|---|---|---|
| 1 | [`SANAD_MASTER_RESEARCH_FILE_INVENTORY.md`](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_MASTER_RESEARCH_FILE_INVENTORY.md) | Complete inventory of all research files found, their formats, sizes, programmes and coverage status |
| 2 | [`SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md`](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md) | Full bibliographic and evidence register with verified citations, corrections and source reliability ratings |
| 3 | [`SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md`](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md) | Clinical protocol values, unresolved clinical decisions, Tunisian legal analysis and validation status |
| 4 | [`SANAD_REPOSITORY_REALITY_AND_ARCHITECTURE_AUDIT.md`](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_REPOSITORY_REALITY_AND_ARCHITECTURE_AUDIT.md) | Verified repository state: schema, routes, components, gaps, accessibility defects and dormant dependencies |
| 5 | [`SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md`](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md) | Flagship synthesis: mission, pillars, architecture, pedagogy, methodology, contradiction resolution |
| 6 | [`SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md`](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md) | Full requirements register (P0–P3) and architectural decision log with eight authorised status tags |
| 7 | [`SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md`](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md) | Staged delivery roadmap (Stages 1–5+): scope, gates, in/out of scope — zero implementation prompts |
| 8 | [`SANAD_RESEARCH_CONSOLIDATION_EXECUTIVE_HANDOVER.md`](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_RESEARCH_CONSOLIDATION_EXECUTIVE_HANDOVER.md) | This document — concise handover answering the eight core questions |

---

## Annex — Consolidation Statistics

### Research Material Analysed

| Category | Count | Notes |
|---|---|---|
| Research Programme II reports fully read | 6 | B1 through B5 (two B4 files) |
| Research Programme III reports fully read | 6 | B1 through B6 |
| Functional-enhancement wave reports | 7 | Waves 1–7 |
| Open-source integration / closure audit reports | 12+ | Including CLOSURE_AUDIT, MASTER_ROADMAP, DEPARTMENT_CODE_DOMAIN_CONTRACT, batch-05 |
| Transition / acceptance reports | 10+ | Phase 1–3 transition, nurse specialised audit, UI accessibility acceptance, dark Arabic visual matrix, questionnaire batch, final Android acceptance, font scaling remediation |
| Programme II/III digest files | 2 | `_DIGEST_Programme_II.md` (511 lines); `_DIGEST_Programme_III.md` (519 lines) |
| Total research files in `docs/` (non-screenshot) | 356 | — |
| Screenshot files in `docs/screenshots/` | 455 | — |
| Evidence files in `evidence/` | 408 | — |

### Live Repository Files Read

| File | Sections verified |
|---|---|
| `package.json` | All dependencies confirmed |
| `App.tsx` | Entry point, navigation wiring |
| `jest.config.js` | Test configuration |
| `AndroidManifest.xml` | Permissions, RTL, cleartext |
| `build.gradle` / `gradle.properties` | minSdk, targetSdk, arch, Hermes |
| `MainActivity.java` | FLAG_SECURE absence confirmed |
| `SanadSecureRandomModule.java` | Native crypto module |
| `routes.ts` | All 32 route declarations |
| `AppNavigator.tsx` | Route mounting (21 mounted, 11 unmounted) |
| `AesGuardianTabNavigator.tsx` | Role-based tab visibility |
| `boundaries.ts` | Prototype boundary enforcement |
| `DatabaseService.ts` / `AesGuardianDatabase.ts` | Schema v12, migration chain, WAL mode |
| `clinicalProtocolConfig.ts` | Lines 2, 10, 14 — pending approval |
| `NurseJourneyScreens.tsx` | Nurse flow entry points |
| `PersonalCareScreen.tsx` | Pillar 2 care screen |
| `ClinicianCarePlanScreens.tsx` | Clinician flow |
| `HelpGlossaryScreen.tsx` | 4-term glossary — sole Academy content |
| `NotificationCentreScreen.tsx` | Follow-up notification display |
| `AesGuardianProfileScreen.tsx` | Profile and role switching |
| `notification-navigation-resolver.ts` | Routing defect confirmed |
| `src/localization/index.ts` | Lines 3131, 3251, 3816 — bugs confirmed |
| `AesButton.tsx` / `AppButton.tsx` | 36dp small variant confirmed |
| `BreathingAnimation.tsx` | Missing `useReducedMotion()` confirmed |
| `__mocks__/@op-engineering/op-sqlite.js` | Mock structure |
| `Questionnaire.tsx` | 502 lines, 0 live callers confirmed |

### Contradictions Resolved

| Domain | Resolution |
|---|---|
| First-aid step order | Exposure → First Aid → Medical Orientation → Documentation (not step 6) |
| Antiseptic agent | Decision C-1 open — physician sign-off required |
| 7 bibliographic author corrections | Chelly H.→S., Bouhoula A.→M., Kacem I.→M., Belgacem N.→A., Daoud S.→H., Bannour (not Ben Fredj), INRS AA 775 (not ED 6035) |
| PFE methodology | Single instrument T0/T1; SND-XXX cards; CEI not CPP; Helsinki 2024 |
| Architecture selection | D for PFE (not B or C) |
| Component library status | Closure Audit authoritative (all 10 in `saved/`) |
| Tunisian legal Art. 14 | Does not mandate SQLite/AES-256; encryption = Arts. 18–20, 65 |

### Unresolved Questions

| Category | Count | Detail |
|---|---|---|
| Clinical decisions requiring physician sign-off | 6 | C-1, CR-Q02, G-1, G-2, F-1, H-1 |
| Arabic content decisions requiring reviewer sign-off | 3 | CR-Q07, CR-Q08, L3131/L3251/L3816 |
| Legal and institutional clarifications | 8 | See §6 above |
| Architectural decisions awaiting supervisor | 5 | ADR-01, ADR-07, PFE-02, REQ-P0-07, REQ-P0-04 |

### Repository Baseline

| Metric | Value |
|---|---|
| Branch | `migration/aes-guardian` |
| HEAD | `490a302` |
| Schema version | 12 |
| Test files | 75 |
| Static type declarations | 1,264 |
| Declared routes | 32 |
| Mounted routes | 21 |
| Unmounted routes | 11 |
| Academy published modules | 0 |
| Dormant npm dependencies | 2 (`@supabase/supabase-js`, `@tanstack/react-query`) |

### P0 Priorities (Ordered)

1. **GAP-01** — Academy implementation (5+ modules; wire Questionnaire.tsx; Migration 13)
2. **GAP-02** — `UrgentFirstAidScreen` ocular branching fix (patient safety)
3. **GAP-03** — Physician sign-off on `clinicalProtocolConfig.ts`
4. **GAP-04** — Education tab unlock for all roles
5. **GAP-05** — Arabic localization bug fixes (after Stage 1 reviewer sign-off)
6. **GAP-06** — Device accessibility verification (TalkBack, 200% font, RTL, 48dp)

---

*This handover document was produced at the conclusion of the SANAD Master Research File Consolidation session. All eight companion reports are located in `docs\` as listed in §8. No research files were modified, deleted or moved during this session. No code changes were made to the repository.*
