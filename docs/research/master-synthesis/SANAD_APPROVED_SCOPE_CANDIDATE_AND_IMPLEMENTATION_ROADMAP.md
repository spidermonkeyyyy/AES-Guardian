# SANAD — Approved Scope Candidate and Implementation Roadmap

**Document type:** Scope definition and staged delivery roadmap  
**Status:** Candidate for approval (supervisor and owner review required)  
**Session:** Master Research File Consolidation, Evidence Audit & Project Synthesis  
**Date produced:** 2026-11-29  
**Cross-references:** `SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md`, `SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md`, `SANAD_REPOSITORY_REALITY_AND_ARCHITECTURE_AUDIT.md`

> [!IMPORTANT]
> This roadmap contains **zero implementation prompts**. It describes what must happen, the order and the approval gates — not how to code it. All implementation decisions remain with the development team and supervisor.

> [!NOTE]
> This roadmap covers the PFE delivery trajectory (Stages 1–5) within **Scenario 2** boundaries. Post-PFE stages (5+) are listed for reference but are strictly out of PFE scope.

---

## 1. Scope Boundary Statement

### 1.1 In Scope — PFE Delivery (Scenarios 1–2, within 1 academic semester)

The PFE delivers a fully functional academic prototype demonstrating all three SANAD pillars:

- **Pillar 1:** Structured AES exposure documentation (Option A personal, synthetic data at PFE)
- **Pillar 2:** Care orientation and clinician follow-up support (physician-approved content only)
- **Pillar 3:** Independent FR/AR educational Academy (5+ modules, retrieval practice, 6 activity types)

The PFE evaluation study (Scenario 2) measures whether SANAD Academy produces a statistically significant improvement in AES knowledge scores among Tunisian nursing staff (single-group pre/post design, N = 40–60 recruited).

### 1.2 Explicitly Out of PFE Scope (Deferred or Rejected)

The following are out of PFE scope and must not appear in the application, documentation or presentations as PFE deliverables:

| Feature or capability | Disposition |
|---|---|
| Administrative HR declaration (AT), CMI, CNAM filing | `rejected` — Option A exclusion |
| Source-patient registry | `deferred` — Scenario 3+ |
| Multi-role institutional administration | `deferred` — Scenario 5 |
| Real nurse AES records (non-synthetic) | `deferred` — Scenario 3+ requires INPDP prior authorisation |
| Multi-CHU deployment | `deferred` — Scenario 5 |
| Remote CMS or OTA Academy JSON fetch | `deferred` — Scenario 4+ |
| Supabase or React Query activation | `deferred` — Scenario 4+ |
| SQLCipher database encryption | `deferred` — Stage 5+ production hardening |
| FLAG_SECURE or minifyEnabled=true | `deferred` — production hardening |
| Real institutional authentication (SSO/LDAP) | `deferred` — Scenario 4+ |
| Background OS push notifications or AlarmManager alarms | `deferred` — Scenario 4+ |
| Competitive leaderboards, punitive streaks, XP/gamification on First Aid screen | `rejected` — P0 gamification freeze + clinical safety |
| Drag-and-drop gestures | `rejected` — accessibility; architecture constraint |
| PEP drug names, risk calculators | `rejected` — clinical liability |
| Teleconsultation | `rejected` — clinical liability; Scenario 4+ |
| GAD-7 or mental health screening | `rejected` — out of scope |
| M6 follow-up as universal automatic rule | `rejected` — physician discretion required |
| Parallel Forms A/B knowledge instrument | `rejected` — psychometric inequivalence risk |
| Self-generated participant codes (`FA15IB` pattern) | `rejected` — superseded by SND-XXX |
| Unity/WebGL, Rive v0.5+, Lottie v7, Skia, MMKV v4, Reanimated 4 | `rejected` — breaking changes; zero new npm packages |
| Generic dynamic DSL/CMS engine | `rejected` — over-engineering; bundled static packs sufficient |
| Academy gated behind AES declaration | `rejected` — ADR-02 open Academy |

---

## 2. Staged Delivery Plan

The roadmap is organised into five stages. Each stage has a gate condition: the stage should not begin until its gate conditions are met. Stages 1–4 are within PFE scope. Stage 5 is the field study and is conditional on all prior stages clearing.

---

### Stage 1 — Clinical Governance (Prerequisite for All Stages)

**Gate condition to begin:** None — Stage 1 can begin immediately.  
**Gate condition to pass:** All named approvals recorded; `clinicalProtocolConfig.ts` values confirmed by physician.

#### 1.1 Clinical Sign-off Batch

Physician engagement is required to resolve the following open decisions before any clinical content is modified or deployed:

| Decision | Topic | Current state |
|---|---|---|
| C-1 | Antiseptic agent, concentration, duration | Unspecified — `pending_physician_approval` |
| CR-Q02 | Ocular rinse duration | Unspecified — 5/15/20 min conflict |
| G-1 | S12 HIV contradiction (PV-5 vs PV-7) | Contradiction in schema v12 |
| F-1 | Anti-HBs threshold | Not specified |
| G-2 | Anti-HBs interpretation | Not specified |
| H-1 | Consultation vs declaration priority in care pathway | Not specified |

**Outputs required from Stage 1:**
- Named physician's written sign-off (name, date, institution, signature)
- Specific protocol values for each decision item
- Updated `clinicalProtocolConfig.ts` with `validationStatus: 'approved'` and approver metadata

#### 1.2 Arabic Clinical Review Batch

A named Arabic clinical reviewer (physician or senior nurse with AES expertise) is required to resolve:

| Decision | Topic |
|---|---|
| CR-Q07 | Terminology: `التصريح` vs `البلاغ` — confirm one term |
| CR-Q08 | AES category labels consistency FR/AR |
| L3131 | Squeezing/milking instruction Arabic fix — sign-off on wording |
| L3251 | Percutaneous Arabic term — sign-off on correction |
| L3816 | "Sérologie" Arabic term — sign-off on correction |

**Outputs required from Stage 1:**
- Named Arabic reviewer's written sign-off (name, date, institution, signature)
- Confirmed correct Arabic text for each item

---

### Stage 2 — Repository Hygiene Batch

**Gate condition to begin:** Stage 1 physician sign-off received (not all items — C-1 and CR-Q02 suffice to unblock most of Stage 2).  
**Gate condition to pass:** All items below completed and verified; repository state confirmed clean.

#### 2.1 AndroidManifest.xml

Addition of `android:supportsRtl="true"` to the `<application>` element. Required for correct RTL rendering in Arabic mode on all Android versions.

#### 2.2 Package.json Dependency Housekeeping

Removal or formal gating of `@supabase/supabase-js` and `@tanstack/react-query`, which currently have zero callers in `src/`. Documentation of their deferred status.

#### 2.3 Touch Target Corrections

All interactive touchable elements must meet the 48dp minimum:
- `AppButton` small variant: currently `minHeight: 36` — must reach 48dp
- `AesLifecycleVisual`, `AesScreenHeader`, `AesCalendar`: audit and correct where below threshold

#### 2.4 BreathingAnimation Accessibility

Addition of `useReducedMotion()` hook to `BreathingAnimation.tsx` so users who have enabled "Reduce motion" in Android accessibility settings receive a static alternative.

#### 2.5 Option B Route Unmounting

Legacy Option B routes in `AppNavigator.tsx` unmounted (comment out or flag `__OPTION_B_DEFERRED__`). v1–v12 migration logic preserved — not removed.

#### 2.6 Notification Navigation Fix

`notification-navigation-resolver.ts` corrected to route follow-up notification taps to `clinicianCarePlanDetail`.

#### 2.7 test-repo.js Removal (Pending Owner Approval)

Removal or quarantine of `test-repo.js` after owner confirms authorisation (REQ-P1-08).

---

### Stage 3 — Pillar 3 Academy Core

**Gate condition to begin:** Stage 2 complete; Stage 1 Arabic review sign-off received (required before Arabic content deployment); supervisor scope approval (ADR-01, ADR-02).  
**Gate condition to pass:** At least 5 published modules accessible in-app, FR and AR; Questionnaire.tsx wired; Education tab open to all roles; content passes `getPublishableModules` gate with named reviewers recorded.

#### 3.1 Database Migration 13

Five isolated SQLite tables added in a new migration (schema version 13):
- `academy_lesson_progress`
- `academy_activity_outcomes`
- `academy_review_queue`
- `academy_milestones`
- `research_study_attempts`

v1–v12 existing migrations preserved without modification.

#### 3.2 Content Bundle

Static FR/AR JSON/TS content packs under `src/features/academy/content/`. Minimum five modules covering:
- Module 1: AES epidemiology and prevalence (Tunisia context)
- Module 2: Standard precautions and PPE
- Module 3: Immediate first aid (after Stage 1 physician sign-off)
- Module 4: Medical orientation and care pathway
- Module 5: Follow-up and serology monitoring

Each module carries `clinicalReviewerName`, `arabicReviewerName` and `status` fields. Only modules where all three conditions pass `getPublishableModules` are surfaced to learners.

#### 3.3 Six-Type ActivityRenderer

ActivityRenderer supporting: `mcq`, `true_false`, `multi_select`, `ordering` (tap-to-reorder + Up/Down accessible fallback — no drag-and-drop), `matching`, `scenario_branch`.

#### 3.4 Reducer

Pure `reduceActivitySession` reducer with immutable `firstAttemptCorrect` recording. No side effects. Fully testable without UI.

#### 3.5 Wiring Existing Components

`Questionnaire.tsx` (502 lines, RTL-ready, fully tested) wired into live Academy screens. `CircleProgress` component from `saved/` integrated into Academy progress display.

#### 3.6 Education Tab Unlock

Role-based restriction removed from `AesGuardianTabNavigator.tsx` (lines 81–82) so the Education tab is visible to all authenticated roles.

#### 3.7 Arabic Localization Bug Fixes

After Stage 1 Arabic reviewer sign-off is received:
- L3131: Squeezing instruction added to Arabic
- L3251: Percutaneous term corrected
- L3816: Sérologie term corrected
- CR-Q07: Terminology standardised to confirmed term

#### 3.8 UrgentFirstAidScreen Remediation

After Stage 1 physician sign-off on C-1 and CR-Q02:
- Cutaneous/percutaneous pathway: wound wash + antiseptic (physician-approved agent and duration)
- Ocular/mucosal pathway: eye rinse with water or saline — antiseptic contraindicated
- Step order enforced: Exposure → Immediate First Aid → Medical Orientation → Documentation
- 300-second countdown retained for cutaneous pathway only, with correct physician-approved duration
- Ocular countdown set to physician-approved duration (CR-Q02 decision value)

---

### Stage 4 — PFE Evaluation Infrastructure

**Gate condition to begin:** Stage 3 complete; CEI clearance obtained; ISSI *note d'appui* obtained; hospital DG/DRS written permission obtained; supervisor written sign-off on study design; INPDP boundary confirmed.  
**Gate condition to pass:** All ethics and institutional authorisations in hand; consent materials ready in FR and AR; paper instruments prepared; `research_study_attempts` schema in place.

#### 4.1 Research Ethics and Institutional Authorisations

All of the following must be obtained before recruitment begins:
- CEI (or CEBM/CNEM) research ethics clearance
- ISSI *note d'appui*
- Hospital DG and/or DRS written permission
- Supervisor written sign-off on study design and instruments

These are **not application features** — they are institutional processes. They are listed here as Stage 4 gate conditions.

#### 4.2 PFE Opt-in Entry

A clearly labelled, isolated opt-in entry point in Profile or Settings screen: `Étude PFE — Participation à la recherche`. This entry:
- Is visible only during the PFE study period
- Records participation status and `academy_exposure_at_baseline` flag in `research_study_attempts`
- Does not store T0/T1 scores

#### 4.3 SND-XXX Code Card System

Pre-assigned sequential pseudonymous codes (`SND-001`, `SND-002`, ...) prepared on sealed physical cards before recruitment. Each participant receives one card at enrolment. The researcher holds the matching sealed consent envelope keyed to the same code. Cards are prepared outside the app.

#### 4.4 Paper-Based T0/T1 Instruments

25–30 item MCQ instrument prepared in French (and optionally Arabic, language-locked) for T0 and T1 administration. Instruments are identical at T0 and T1. T1 administered ≥ 2 weeks after T0. Instruments never enter the SANAD app. Data processed in separate statistical dataset identified by `SND-XXX` code only.

#### 4.5 SUS and AIM Instruments

SUS (10 items) + AIM (4 items) = 14-item usability instrument. May be administered digitally within SANAD as an optional in-app survey, or on paper. Language-locked to match T0/T1 instrument language.

---

### Stage 5 — Device Verification and Field PFE Study

**Gate condition to begin:** Stage 4 complete; all ethics authorisations in hand; physical Android test devices available.  
**Gate condition to pass:** PFE data collection complete; N = 30–45 complete pairs achieved.

#### 5.1 Physical Device Accessibility Testing

Before participant deployment, physical Android device testing must verify:
- TalkBack: all interactive elements labelled; traversal order logical
- Font scaling at 200%: no text truncation or clipping in clinical content
- RTL layout: Arabic UI renders correctly
- Touch targets: all controls ≥ 48dp (confirmed after Stage 2 fixes)
- Colour contrast: WCAG 2.1 AA across all clinical screens
- `useReducedMotion()`: confirmed functional on devices with motion reduction enabled

#### 5.2 Cognitive Debrief

5–10 nurses (outside the main study) review MCQ items for comprehension, clinical relevance and language clarity. Item modifications based on debrief feed back into the instrument before Stage 5 main data collection.

#### 5.3 Pilot

10–15 nurses complete the full protocol (T0, Academy access, T1, SUS/AIM). Pilot data used to refine logistics, estimate dropout rate and confirm sample-size planning.

#### 5.4 Main Data Collection

N = 40–60 nurses recruited (targeting 30–45 complete T0/T1 pairs after expected dropout). All consented, pseudonymised with `SND-XXX` codes. T0 before Academy; T1 ≥ 2 weeks after. SUS/AIM post-T1.

---

## 3. Post-PFE Trajectory (Stage 5+ — Strictly Out of PFE Scope)

The following belong to the product's long-term development trajectory. They are listed here for completeness and to ensure PFE decisions do not accidentally foreclose them. They require independent authorisations and must not be implied as PFE deliverables.

| Capability | Prerequisite authorisations |
|---|---|
| SQLCipher/Keystore database encryption | Architecture decision; production build |
| FLAG_SECURE + minifyEnabled=true | Production build |
| Real institutional authentication (SSO/LDAP) | Hospital IT agreement; Scenario 4 |
| Real nurse AES records | INPDP prior authorisation Art. 15/63; Scenario 3+ |
| INPDP Art. 15/63 prior authorisation | Legal process; several months |
| ANCS security audit (Décret-loi 2023-17) | Institutional engagement; Scenario 4 |
| Multi-CHU deployment | Scenario 5; multi-institutional data agreements |
| Remote CMS/OTA Academy JSON fetch | Architecture evolution; Scenario 4+ |
| Supabase/React Query activation | Cloud infrastructure; Scenario 4+ |
| Background push notifications (OS/AlarmManager) | Platform review; Scenario 4+ |
| Optional neutral milestones/badges | ADR-11 owner approval; post-PFE |
| Synthetic database translated to FR/AR | REQ-P2-01; post-Stage 2 |

---

## 4. Approval Gates Summary

| Stage | Required before stage begins |
|---|---|
| Stage 1 | None — begin immediately |
| Stage 2 | Stage 1: physician sign-off on C-1, CR-Q02 (at minimum) |
| Stage 3 | Stage 2 complete; Arabic reviewer sign-off; supervisor ADR-01/ADR-02 approval |
| Stage 4 | Stage 3 complete; CEI clearance; ISSI *note d'appui*; DG/DRS permission; supervisor study design sign-off; INPDP boundary confirmed |
| Stage 5 | Stage 4 complete; physical devices available |
| Stage 5+ (post-PFE) | PFE study complete and evaluated; independent authorisations per capability |

---

## 5. Assumptions and Risks

| Assumption | Risk if violated |
|---|---|
| A named physician with AES clinical expertise is accessible within the academic timeline | Stage 1 blocked; all clinical content frozen; PFE delayed |
| A named Arabic clinical reviewer is accessible | Stage 3 Arabic content blocked; Arabic UI ships with known errors |
| CEI process timeline is compatible with PFE submission deadline | Stage 4 delayed or impossible; PFE scope must be reduced to Scenario 1 only |
| At least one Tunisian hospital provides DG/DRS written permission | Stage 4 impossible; study cannot recruit |
| Physical Android test devices are accessible for Stage 5 verification | Accessibility claims cannot be verified; potential deployment of accessibility defects to participants |
| PFE student can sustain all five stages within one academic semester | Timeline risk — Stages 1 and 2 must begin immediately after context summary is accepted |

---

*This roadmap is a scope candidate pending supervisor and owner approval. It should be reviewed against the requirements register in `SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md` and the technical findings in `SANAD_REPOSITORY_REALITY_AND_ARCHITECTURE_AUDIT.md` before formal approval.*
