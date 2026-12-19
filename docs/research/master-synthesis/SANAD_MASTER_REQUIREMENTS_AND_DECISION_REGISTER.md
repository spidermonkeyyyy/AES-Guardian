# SANAD — Master Requirements and Decision Register

**Document type:** Requirements register and architectural decision log  
**Status:** Final (post-consolidation)  
**Session:** Master Research File Consolidation, Evidence Audit & Project Synthesis  
**Date produced:** 2026-11-29  
**Cross-references:** `SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md`, `SANAD_REPOSITORY_REALITY_AND_ARCHITECTURE_AUDIT.md`, `SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md`

> [!IMPORTANT]
> This register uses **exactly** these eight status tags and no others:
> `confirmed` · `recommended` · `awaiting_user_approval` · `awaiting_clinical_approval` · `awaiting_supervisor_approval` · `awaiting_legal_or_institutional_clarification` · `deferred` · `rejected`
>
> No requirement or decision may carry a status tag not in this list.

---

## Part A — Requirements Register

Requirements are classified by priority tier (P0 through P3) and by domain. Each entry carries:
- **REQ-ID** — unique identifier
- **Status** — from the eight authorised tags
- **Source** — GAP, ADR or research programme reference
- **Summary** — what must happen
- **Approval needed** — specific approver or body

---

### A.1 Priority P0 — Prerequisite to PFE Deployment

P0 requirements must all be satisfied before the application is used with any participant population, including pilot participants. They are hard blockers.

---

#### REQ-P0-01 — Fix UrgentFirstAidScreen Ocular/Cutaneous Branching

**Status:** `awaiting_clinical_approval`  
**Source:** GAP-02; `SANAD_REPOSITORY_REALITY_AND_ARCHITECTURE_AUDIT.md` §6.2  
**Approval needed:** Named physician (Decision C-1 and Decision CR-Q02)

**Summary:**  
`UrgentFirstAidScreen.tsx` lines 399–405 and 476–480 apply a 300-second antiseptic countdown unconditionally across all exposure types. There is no branching between:
- Cutaneous/percutaneous pathway: wound wash + antiseptic application (Dakin or 70% ethanol per Decision C-1 pending sign-off)
- Ocular/mucosal pathway: gentle eye/mucosa rinse with water or saline — antiseptics are **contraindicated** for ocular exposure

The correct first-aid step sequence (Exposure → Immediate First Aid → Medical Orientation → Documentation) must be enforced. The current inversion places administrative steps before first aid in some branch paths.

This is a patient safety defect. It must not be deployed to any user population until physician sign-off resolves Decision C-1, Decision CR-Q02 and the branching is implemented.

---

#### REQ-P0-02 — Physician Sign-off on clinicalProtocolConfig.ts

**Status:** `awaiting_clinical_approval`  
**Source:** GAP-03; `clinicalProtocolConfig.ts` lines 2, 10, 14  
**Approval needed:** Named physician for PV-5, PV-7 and all dependent parameters

**Summary:**  
`clinicalProtocolConfig.ts` currently declares `validationStatus: 'pending_physician_approval'` at multiple positions. Protocol values covering antiseptic agent (PV-5), ocular rinse duration (PV-7), HIV S12 contradiction (Decision G-1), anti-HBs threshold (Decision F-1) and consultation priority (Decision H-1) are all unvalidated. No clinical content in Pillars 1–2 is approved for use until a named physician records sign-off and the `validationStatus` field is updated to `'approved'` with the approver's name and date.

---

#### REQ-P0-03 — Implement Academy Engine (5-Module Core)

**Status:** `recommended`  
**Source:** GAP-01; `SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md` §4–5  
**Approval needed:** Supervisor (ADR-01 scope sign-off)

**Summary:**  
Academy currently has zero published modules. The required implementation comprises:
- Migration 13: five isolated SQLite tables (see §5.3 of Synthesis report)
- Bundled static FR/AR JSON/TS content packs under `src/features/academy/content/`
- Six-type ActivityRenderer (`mcq`, `true_false`, `multi_select`, `ordering`, `matching`, `scenario_branch`)
- Pure `reduceActivitySession` reducer with immutable `firstAttemptCorrect`
- `getPublishableModules` gate (status + clinicalReviewerName + arabicReviewerName)
- Wire `Questionnaire.tsx` and `CircleProgress` from `saved/` into live Academy screens
- Zero new npm packages

---

#### REQ-P0-04 — Unlock Education Tab for All Roles

**Status:** `recommended`  
**Source:** GAP-04; ADR-02; `AesGuardianTabNavigator.tsx` lines 81–82  
**Approval needed:** Supervisor (architecture approval)

**Summary:**  
`AesGuardianTabNavigator.tsx` currently hides the Education tab for `oh_professional` and restricted modes. The confirmed product decision (ADR-02) is that Academy is open and unlocked — not gated behind AES declaration completion or role restrictions. The tab visibility condition must be removed or inverted so all authenticated roles can access the Education tab.

---

#### REQ-P0-05 — Fix Three Arabic Localization Bugs and Terminology

**Status:** `awaiting_clinical_approval`  
**Source:** GAP-05; `src/localization/index.ts` lines 3131, 3251, 3816  
**Approval needed:** Named Arabic clinical reviewer for all three fixes and CR-Q07 terminology decision

**Summary:**  
Three confirmed clinical content bugs exist in the Arabic localization:

| Line | Current state | Required fix |
|---|---|---|
| L3131 | Squeezing/milking instruction omitted | Add correct Arabic instruction for wound-site milking/squeezing step |
| L3251 | Percutaneous mistranslated | Correct to accurate Arabic clinical term for percutaneous exposure |
| L3816 | "Sérologie" mistranslated | Correct Arabic term for serology |

Additionally, terminology inconsistency between `التصريح` and `البلاغ` for "declaration" must be resolved to a single consistent term throughout the Arabic UI (Decision CR-Q07).

All changes require a named Arabic clinical reviewer's written sign-off before deployment.

---

#### REQ-P0-06 — PFE Consent, Pseudonymisation and Ethics Clearance

**Status:** `awaiting_legal_or_institutional_clarification`  
**Source:** GAP-05; `SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md` §6; Research Programme III Batch 5  
**Approval needed:** CEI clearance; ISSI *note d'appui*; hospital DG/DRS written permission; supervisor sign-off; INPDP boundary confirmation

**Summary:**  
Before participant recruitment, all of the following must be in place:
- CEI (or CEBM/CNEM) research ethics clearance
- ISSI *note d'appui*
- Hospital DG and/or DRS written permission
- Supervisor written sign-off on study design
- `SND-XXX` sealed code card system prepared (pre-assigned, sealed at enrolment)
- Paper-based T0/T1 instruments prepared and not stored in SANAD SQLite
- Informed consent forms in French and Arabic
- INPDP boundary confirmed: Scenario 2 PFE study does not require prior Art. 15/63 authorisation (open question — requires legal clarification)

---

#### REQ-P0-07 — Device Accessibility Verification

**Status:** `awaiting_supervisor_approval`  
**Source:** GAP-06; `SANAD_REPOSITORY_REALITY_AND_ARCHITECTURE_AUDIT.md` §7  
**Approval needed:** Supervisor (scope approval for verification protocol)

**Summary:**  
Before participant recruitment, physical Android device testing must verify:
- TalkBack screen reader: all interactive elements labelled, traversal order logical
- Font scaling at 200%: no text truncation, no overflow clipping in clinical content
- RTL layout: Arabic UI renders correctly; `android:supportsRtl="true"` present in `AndroidManifest.xml`
- Touch target minimum: all interactive controls ≥ 48dp (AppButton small currently 36dp — must be corrected)
- Colour contrast: WCAG 2.1 AA minimum across all clinical screens
- `useReducedMotion()` hook added to `BreathingAnimation.tsx` (vestibular safety)
- Cognitive debrief with 5–10 nurses to validate educational content clarity and UI comprehension

---

### A.2 Priority P1 — Required Before Hospital Deployment or Publication

P1 requirements are not hard blockers for internal prototype testing but must be completed before any hospital deployment, public release or academic publication of repository findings.

---

#### REQ-P1-01 — Unmount Option B UI Routes

**Status:** `recommended`  
**Source:** ADR-03; `SANAD_REPOSITORY_REALITY_AND_ARCHITECTURE_AUDIT.md` §4  
**Approval needed:** None (housekeeping)

**Summary:**  
Legacy Option B routes remain mounted in `AppNavigator.tsx`. These routes correspond to a workflow variant (hospital occupational health administrative routing) that is out of scope for the current product. They must be unmounted (comment out or flag `__OPTION_B_DEFERRED__`) without removing or modifying v1–v12 migration logic, which must be preserved for schema continuity.

---

#### REQ-P1-02 — Fix Notification Navigation Resolver

**Status:** `recommended`  
**Source:** ADR-04; `notification-navigation-resolver.ts`  
**Approval needed:** None (bug fix)

**Summary:**  
`notification-navigation-resolver.ts` currently routes follow-up notification taps to an incorrect screen. The correct target is `clinicianCarePlanDetail`. This must be corrected so that follow-up milestones in Pillar 2 navigate the user to the appropriate clinician care plan detail view.

---

#### REQ-P1-03 — Remove or Gate Dormant Supabase and React Query

**Status:** `recommended`  
**Source:** GAP-09; `SANAD_REPOSITORY_REALITY_AND_ARCHITECTURE_AUDIT.md` §5  
**Approval needed:** None (housekeeping)

**Summary:**  
`@supabase/supabase-js` and `@tanstack/react-query` are declared in `package.json` but have zero active callers in `src/`. Their presence creates a misleading impression of cloud connectivity and increases bundle size unnecessarily. They must be removed from `package.json` or formally gated with a `__CLOUD_DEFERRED__` flag and documented as deferred to Scenario 4+.

---

#### REQ-P1-04 — Add android:supportsRtl="true" to Manifest

**Status:** `recommended`  
**Source:** ADR-10; `AndroidManifest.xml` audit  
**Approval needed:** None (standards compliance)

**Summary:**  
`AndroidManifest.xml` is missing the `android:supportsRtl="true"` attribute on the `<application>` element. This is required for correct RTL layout rendering in Arabic mode on Android. Its absence means system-level RTL mirroring may not apply consistently, potentially producing mis-ordered UI elements in Arabic.

---

#### REQ-P1-05 — Fix Sub-48dp Interactive Controls

**Status:** `recommended`  
**Source:** GAP-10; `SANAD_REPOSITORY_REALITY_AND_ARCHITECTURE_AUDIT.md` §7  
**Approval needed:** None (standards compliance)

**Summary:**  
`AppButton` in its `small` variant uses `minHeight: 36` — below the Android accessibility minimum of 48dp. Additional controls in `AesLifecycleVisual`, `AesScreenHeader` and `AesCalendar` require audit. All interactive touchable targets must meet the 48dp minimum to comply with WCAG 2.1 and Android Material Design accessibility guidance.

---

#### REQ-P1-06 — Add useReducedMotion() to BreathingAnimation

**Status:** `recommended`  
**Source:** GAP-06 (accessibility); `BreathingAnimation.tsx`  
**Approval needed:** None (accessibility standard)

**Summary:**  
`BreathingAnimation.tsx` does not check the system `useReducedMotion()` preference. Users with vestibular disorders (motion sensitivity) may experience discomfort from animated breathing guides. The hook must be added so that users who have enabled "Reduce motion" in Android accessibility settings receive a static alternative.

---

#### REQ-P1-07 — Relax Exposure Capture Validation

**Status:** `awaiting_user_approval`  
**Source:** GAP-08; Research Programme III Batch 3 (nursing needs)  
**Approval needed:** Owner/user approval

**Summary:**  
Current AES exposure capture requires exact time input and mandatory circumstance fields. User research (Programme III Batch 3) confirms that nurses under post-exposure stress cannot reliably provide exact timestamps or detailed circumstances in the immediate aftermath of an incident. Approximate time (e.g. shift period) and optional circumstances would better serve real nursing workflows without compromising the clinical utility of the record. This relaxation requires owner approval before implementation.

---

#### REQ-P1-08 — Remove or Quarantine test-repo.js

**Status:** `awaiting_user_approval`  
**Source:** Publication risk; repository audit  
**Approval needed:** Owner/user approval

**Summary:**  
A file identified as `test-repo.js` (or equivalent) is present in the repository and contains content that creates a publication risk (potential credential exposure or sensitive configuration). It must be removed from the working tree and history-cleaned or formally quarantined before any public repository access, academic supervisor review or institutional demonstration. Owner must confirm removal is authorised.

---

### A.3 Priority P2 — Recommended Before Academic Presentation

P2 requirements improve quality and academic credibility but are not safety-critical blockers.

---

#### REQ-P2-01 — Translate Seeded Synthetic Database Text to FR/AR

**Status:** `deferred`  
**Source:** GAP-11  
**Approval needed:** None (content work)

**Summary:**  
Synthetic seeded database records currently contain English placeholder text. For a credible demonstration to a Tunisian jury panel, synthetic exposure records, follow-up notes and care plan entries should be in French or Arabic. Deferred to allow P0 priorities to be completed first.

---

#### REQ-P2-02 — Optional Neutral Academy Milestones/Badges

**Status:** `awaiting_user_approval`  
**Source:** ADR-11  
**Approval needed:** Owner/user approval and supervisor review

**Summary:**  
Neutral, non-competitive milestones (e.g. "Module 1 completed") without XP, points, leaderboards or punitive mechanics may be introduced post-PFE if the owner approves and the supervisor agrees they do not bias the knowledge-effect study. These must remain completely absent at P0. ADR-11 is pending owner decision.

---

### A.4 Priority P3 — Post-PFE / Stage 5+

P3 requirements are deferred to after the PFE study is completed and evaluated. They belong to the production product trajectory, not the academic prototype.

---

#### REQ-P3-01 — SQLCipher Encryption for Local Database

**Status:** `deferred`  
**Source:** GAP-14; Loi 2004-63 Arts. 18–20, 65  
**Approval needed:** None deferred — activate when moving to Scenario 3+

**Summary:**  
SQLCipher (database-level AES-256 encryption) is recommended for any deployment where real nurse AES records are stored. It is not mandated for the PFE Scenario 2 educational prototype with synthetic data. Deferred to Stage 5+.

---

#### REQ-P3-02 — FLAG_SECURE and minifyEnabled in Production Build

**Status:** `deferred`  
**Source:** GAP-15; Android security audit  
**Approval needed:** None deferred

**Summary:**  
`MainActivity.java` lacks `FLAG_SECURE` to prevent screenshot capture of clinical screens. `minifyEnabled` is not set to `true` for release builds. Both are required production hardening measures. Deferred to Stage 5+.

---

#### REQ-P3-03 — Real Institutional Authentication

**Status:** `deferred`  
**Source:** ADR-08 inverse  
**Approval needed:** Institutional IT and legal — activate with Scenario 4

**Summary:**  
SSO, LDAP or institutional credential authentication (inverse of ADR-08's current local role simulation) is required for any deployment involving real patient data or multi-user institutional access. Deferred to Scenario 4+.

---

#### REQ-P3-04 — INPDP Prior Authorisation for Scenario 4

**Status:** `awaiting_legal_or_institutional_clarification`  
**Source:** Loi 2004-63 Arts. 15, 63; Décret-loi 2023-17  
**Approval needed:** INPDP; legal counsel

**Summary:**  
Any deployment involving real nurse AES records (Scenario 3+) requires INPDP prior authorisation under Articles 15 and 63 of Loi organique 2004-63. Scenario 4 (institutional deployment) additionally triggers mandatory ANCS security audit under Décret-loi 2023-17. These are deferred but must be initiated well in advance of any pilot deployment with real data.

---

## Part B — Master Architectural Decision Register

Each ADR carries:
- **ADR-ID** — unique identifier
- **Status** — from the eight authorised tags
- **Domain** — Architecture / Clinical / Technical / Educational / PFE / Legal
- **Decision** — what was decided
- **Rationale** — why
- **Approval source** — research programme, consensus or pending body

---

### B.1 Architecture Decisions

| ADR-ID | Domain | Decision | Status | Rationale | Approval source |
|---|---|---|---|---|---|
| ARCH-01 | Architecture | Architecture D selected for PFE | `recommended` | A, B, C exceed PFE capacity or eliminate pillars; D provides prototype boundary with all three pillars | Programme III Batch 6 — pending supervisor confirmation |
| ARCH-02 | Architecture | Option A scope (not AT/CMI/CNAM) | `confirmed` | Administrative filing requires institutional system integration beyond PFE scope | Owner decision |
| ARCH-03 | Architecture | Academy open and unlocked (not gated behind AES declaration) | `confirmed` | Educational access must be independent; gating creates inappropriate barrier; ADR-02 | Owner decision |
| ARCH-04 | Architecture | Synthetic prototype boundary — `is_synthetic = 1` on all seeded records | `confirmed` | Prevents any confusion between demo data and real clinical records during PFE | Owner decision |
| ADR-02 | Architecture | Education tab visible to all roles | `recommended` | Current role restriction contradicts open Academy requirement | Programme III Batch 3 — pending supervisor |
| ADR-03 | Architecture | Unmount Option B UI routes (keep v1–v12 migrations) | `recommended` | Option B scope rejected; legacy routes create navigation confusion | Repository audit |
| ADR-04 | Architecture | Fix notification resolver to `clinicianCarePlanDetail` | `recommended` | Current resolver routes to incorrect screen; Pillar 2 follow-up broken | Repository audit |
| ADR-07 | Architecture | PFE scope = Scenario 2 only (educational study) | `awaiting_supervisor_approval` | Non-transitivity principle — Scenario 2 does not authorise Scenario 3–5 | Programme III Batch 5 — pending supervisor |
| ADR-08 | Architecture | Local role simulation (no institutional SSO/LDAP at PFE) | `confirmed` | Institutional auth requires Scenario 4+ authorisations | Owner decision |
| ADR-10 | Architecture | Add `android:supportsRtl="true"` to `AndroidManifest.xml` | `recommended` | Required for correct RTL rendering in Arabic mode | Repository audit |

---

### B.2 Clinical Decisions

| ADR-ID | Domain | Decision | Status | Rationale | Approval source |
|---|---|---|---|---|---|
| CLIN-01 | Clinical | No PEP drug names or risk calculators | `confirmed` | Pharmaceutical liability; requires real-time clinical assessment | Owner + Programme II B1 |
| CLIN-02 | Clinical | No GAD-7 or mental health screening | `confirmed` | Out of scope; requires separate clinical governance | Owner decision |
| CLIN-03 | Clinical | M6 follow-up milestone is not universal | `confirmed` | Not all AES exposures mandate 6-month follow-up; physician discretion required | Programme II B1; Programme III B1 |
| CLIN-04 | Clinical | Antiseptic wording/agent (Decision C-1) | `awaiting_clinical_approval` | INRS AA 775 vs WHO/CDC vs Guide 2025 conflict | Named physician required |
| CLIN-05 | Clinical | Ocular rinse duration (Decision CR-Q02) | `awaiting_clinical_approval` | 5 min vs 15 min vs 20 min conflict across sources | Named physician required |
| CLIN-06 | Clinical | S12 HIV contradiction (Decision G-1) | `awaiting_clinical_approval` | PV-5 vs PV-7 at schema v12 conflict | Named physician required |
| CLIN-07 | Clinical | Anti-HBs threshold (Decision F-1) | `awaiting_clinical_approval` | Numerical threshold specification required | Named physician required |

---

### B.3 Technical Decisions

| ADR-ID | Domain | Decision | Status | Rationale | Approval source |
|---|---|---|---|---|---|
| TECH-01 | Technical | Zero new npm packages at P0 | `confirmed` | Stability; zero new dependency risk; existing deps sufficient | Owner decision |
| TECH-02 | Technical | No drag-and-drop gestures | `confirmed` | Accessibility; architecture constraint; `ordering` uses tap + Up/Down fallback | Owner decision |
| TECH-03 | Technical | No Reanimated 4.0+, no MMKV v4, no Rive v0.5+, no Skia, no Lottie v7 | `confirmed` | Breaking changes; incompatible with current RN 0.76.9 setup | Repository audit + owner decision |
| GAP-09 | Technical | Remove/gate dormant `@supabase/supabase-js` and `@tanstack/react-query` | `recommended` | Zero callers in `src/`; misleading cloud connectivity suggestion; bundle bloat | Repository audit |

---

### B.4 Educational Decisions

| ADR-ID | Domain | Decision | Status | Rationale | Approval source |
|---|---|---|---|---|---|
| EDU-01 | Educational | Hybrid Model B + Model A restraint | `recommended` | Evidence from Programme II B3 (gamification review); Programme III B3 (nursing needs) | Programme II/III synthesis |
| EDU-02 | Educational | P0 = zero XP, zero badges, zero streaks, zero leaderboards | `confirmed` | Gamification freeze for PFE study validity; trivialisation risk on clinical content | Owner decision |
| EDU-03 | Educational | No gamification inside `UrgentFirstAidScreen` | `confirmed` | Critical safety screen; gamification is clinically inappropriate | Owner decision |
| ADR-11 | Educational | Optional neutral milestones/badges post-PFE | `awaiting_user_approval` | May improve engagement after study; must not bias PFE knowledge-effect result | Owner decision pending |
| EDU-04 | Educational | Retain current Arabic title `ماذا تشمل المتابعة الطبية؟` (live M4-02) as approved temporary wording; do not restore historical `ماذا يشمل المتابعة الطبية؟`; qualified Arabic/French bilingual linguistic review remains mandatory and is not substituted by owner approval; review package remains outstanding | `confirmed` | Owner adjudication 2026-12-19 by product owner; live temporary title retained pending qualified Arabic/bilingual review; no publication impact beyond documentation; pending reviews block promotion | Owner decision 2026-12-19 / product owner |
| EDU-05 | Educational | Five-dimension Pillar IV scope is authoritative — clinical follow-up, biological follow-up, treatment follow-up when prescribed, psychological support, informational/communication continuity incl. confidentiality; five complementary educational categories, not five mandatory procedures; individualized adaptation cross-cutting, not a sixth dimension | `confirmed` | Owner adjudication 2026-12-19 by product owner; historical schedule-centered M4-02 roadmap row marked superseded (non-authoritative, preserved verbatim); schedule-specific material remains blocked behind G-1/CR-10 & G-2 | Owner decision 2026-12-19 / product owner |
| EDU-06 | Educational | M4-03 lesson *Comprendre les résultats au fil du suivi* / *Understanding results throughout follow-up* / *فهم النتائج على امتداد المتابعة* (lesson ID `module-understand-followup-lesson-03`) authorized as draft; five A23 objectives (result as information at one moment; different examinations provide different information; information considered together; additional examination does not establish diagnosis; reassuring result does not authorize stopping follow-up; learners prepare non-blaming questions for clinician); three approved activities (`comparison`, `constructed_recall`, `scenario_branch`); schedule-free and threshold-free theme; Tunisian National AES Guide 2025 as primary local clinical source; `publicationEligible: false`; clinical, bilingual FR/AR, educational, editorial, and legal/privacy reviews all pending | `confirmed` | Owner adjudication 2026-12-19 by product owner; authorizing is authorized but clinical approval, bilingual approval and publication are not; G-1/CR-10, G-2 and CR-Q07 remain unresolved independent gates | Owner decision 2026-12-19 / product owner |

---

### B.5 PFE Methodology Decisions

| ADR-ID | Domain | Decision | Status | Rationale | Approval source |
|---|---|---|---|---|---|
| PFE-01 | PFE | Single-group pre/post (not parallel Forms A/B) | `confirmed` | Parallel forms require independent psychometric validation; single instrument eliminates confound | Programme III Batch 2 |
| PFE-02 | PFE | SND-XXX sealed code cards (not self-generated codes) | `recommended` | Self-generated codes = pseudonymous under Art. 4 Loi 2004-63; SND-XXX achieves equivalent pseudonymisation more cleanly | Programme III Batch 5 — pending supervisor |
| PFE-03 | PFE | T0/T1 scores not stored in SANAD SQLite | `confirmed` | Privacy; methodological separation; paper-based only | Owner decision |

---

### B.6 Legal Decisions

| ADR-ID | Domain | Decision | Status | Rationale | Approval source |
|---|---|---|---|---|---|
| LEGAL-01 | Legal | Art. 14 Loi 2004-63 does not mandate SQLite/AES-256 | `confirmed` | Art. 14 textually does not name any technology; encryption obligations are Arts. 18–20, 65 | Programme III Batch 5 (legal text analysis) |
| LEGAL-02 | Legal | Five-scenario non-transitivity | `confirmed` | Each scenario requires independent authorisation; Scenario 2 completion does not unlock Scenario 3+ | Programme III Batch 5 |
| LEGAL-03 | Legal | CEI (not French CPP) for Tunisian ethics clearance | `confirmed` | CPP is a French legal body; Tunisian research ethics bodies are CEI/CEBM/CNEM | Programme III Batch 5 |
| LEGAL-04 | Legal | Helsinki 2024 revision applies | `confirmed` | WMA Declaration of Helsinki 2024 is the current version; earlier citations of 2013 version are outdated | Programme III Batch 2 |
| LEGAL-05 | Legal | Art. 62 provides five health-data bases (not consent-only) | `confirmed` | Full text of Art. 62 specifies five distinct legal bases; consent is one of five | Programme III Batch 5 |

---

## Part C — Open Approval Actions

The following approvals are outstanding and block specific requirements or decisions. They are not actionable by the development team unilaterally.

### C.1 Clinical Approvals Required (Named Physician)

1. Decision C-1: Antiseptic agent, concentration, duration — blocks REQ-P0-01 fix
2. Decision CR-Q02: Ocular rinse duration — blocks REQ-P0-01 fix
3. Decision G-1: S12 HIV contradiction — blocks REQ-P0-02 sign-off
4. Decision G-2: Anti-HBs threshold interpretation — blocks REQ-P0-02 sign-off
5. Decision F-1: Anti-HBs numerical threshold — blocks REQ-P0-02 sign-off
6. Decision H-1: Consultation vs declaration priority — blocks Pillar 2 care pathway

### C.2 Arabic Clinical Reviewer Approvals Required

1. Decision CR-Q07: `التصريح` vs `البلاغ` terminology — blocks REQ-P0-05
2. Decision CR-Q08: AES category label consistency FR/AR — blocks REQ-P0-05
3. All three localization bug fixes (L3131, L3251, L3816) — blocks REQ-P0-05
4. Decision F04: qualified Arabic/French bilingual linguistic review of live temporary title `ماذا تشمل المتابعة الطبية؟` — owner adjudication is not a substitute; review package remains outstanding; blocks publication impact statement.

### C.3 Supervisor Approvals Required

1. ADR-01: Overall PFE scope and architecture D confirmation
2. ADR-07: Scenario 2 boundary enforcement
3. PFE-02: SND-XXX code card system
4. REQ-P0-07: Device accessibility verification protocol
5. REQ-P0-04: Education tab unlock approach

### C.4 Legal and Institutional Clarifications Required

1. INPDP boundary for Scenario 2 (does the PFE study require Art. 15/63 prior authorisation?)
2. CEI application process and timeline at the target hospital
3. ISSI *note d'appui* process and timeline
4. Hospital DG/DRS written authorisation form
5. Data retention and destruction timeline for `SND-XXX` cards and paper T0/T1 instruments
6. Impact of Proposition de loi n° 095/2025 on Art. 62 bases (if enacted before PFE submission)
7. ANCS audit requirements and timeline for future Scenario 4 planning
8. Clinical trial registry requirement (if applicable to educational studies under Tunisian CEI practice)

### C.5 Owner/User Approvals Required

1. REQ-P1-07: Relax exposure capture validation (approximate time, optional circumstances)
2. REQ-P1-08: Remove/quarantine test-repo.js
3. ADR-11: Optional neutral milestones/badges post-PFE
4. Decision F04/F05: owner decisions recorded in register B.4 (EDU-04/EDU-05, date 2026-12-19, product owner); pending clinical, bilingual FR/AR, educational, editorial, and legal/privacy reviews remain unapproved — blocks any M4-02 promotion or publication.
5. Decision F06/EDU-06: owner decision recorded in register B.4 (EDU-06, date 2026-12-19, product owner); M4-03 lesson authorized as draft with `publicationEligible: false`; pending clinical, bilingual FR/AR, educational, editorial, and legal/privacy reviews remain unapproved — blocks any M4-03 promotion or publication; G-1/CR-10, G-2 and CR-Q07 remain unresolved independent gates.

---

*For the implementation roadmap showing how these requirements map to staged delivery, see `SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md`. For the evidence supporting each finding, see `SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md`.*
