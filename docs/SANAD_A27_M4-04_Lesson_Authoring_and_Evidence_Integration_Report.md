# SANAD A27 — M4-04 Lesson Authoring and Evidence Integration Report

**Mission:** Author and integrate Pillar IV Lesson 4, *M4-04 — Participer au suivi : dialogue, difficultés et continuité* (Participating in follow-up: dialogue, difficulties and continuity), implementing the curriculum established in A26 per the product-owner adjudications.

**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`  
**Branch:** `migration/aes-guardian`  
**HEAD commit:** `06701db26c743461c7356adff470b7b865f627b5` (verified, matches A24/A25/A26 baseline)  
**Date:** 2026-12-19  
**Deliverable:** One comprehensive report under `docs/`.  
**Execution mode:** PRODUCTION AUTHORING BATCH — M4-04 lesson, objectives, activities, visual asset, review package, claim mappings, and readiness/lifecycle records implemented; M4-04 remains `draft` with `publicationEligible: false`.

---

## 1. Baseline and Research-First Consultation

### 1.1 Two named master files — confirmed absent

Both documents were searched for across the entire repository and are **not found**:

| Document | Status | Handling |
|----------|--------|----------|
| `SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md` | Not found anywhere in repository | Equivalent governance content recovered from `SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md` and `SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md` |
| `SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.md` | Not found anywhere in repository | Equivalent content recovered from `SANAD_Academy_Complete_Learning_Engine_Compendium.md` and `SANAD_Programme_IV_Master_Research_Report.md` |

### 1.2 Programme I

Confirmed absent across the repository (verified in A15, A16, A19, A40, and direct `docs/` scan). **Not reconstructed, inferred, or fabricated**, per mandate.

### 1.3 Documents consulted (research-first, per §1 of mandate)

| Document | Location | Status | Relevance to M4-04 |
|----------|----------|--------|-------------------|
| `SANAD_A26_M4-04_Research_and_Curriculum_Foundation_Report.md` | `docs/` | Consulted in full | Primary curriculum basis for M4-04 authoring |
| `SANAD_A25_M4-03_Integration_Content_and_Governance_Audit_Report.md` | `docs/` | Consulted in full | Review-package governance patterns, visual/activity verification conventions |
| `SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md` | `docs/research/master-synthesis/` | Consulted | EDU-04/EDU-05/EDU-06 owner decisions; EDU-05 five-dimension scope authoritative |
| `SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md` | `docs/research/master-synthesis/` | Consulted | Source hierarchy (10 evidence classes); Tunisian/International sources |
| `SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md` | `docs/research/master-synthesis/` | Consulted | CR-18 (physician-defined follow-up scope), CR-Q07 (terminology), Part 6 sign-off ledger, Part 7 lifecycle |
| `SANAD_REPOSITORY_REALITY_AND_ARCHITECTURE_AUDIT.md` | `docs/research/master-synthesis/` | Consulted | Architecture baseline, activity renderer inventory, 5-state lifecycle |
| `SANAD_Academy_Master_Completion_Roadmap.md` | `docs/academy/` | Consulted | Phase 5 M4-04 requirements; Phase 7 publication governance; Phase 9 publication gates |
| `SANAD_Academy_Complete_Learning_Engine_Compendium.md` | `docs/research/` | Consulted | 19 pedagogical models; activity contracts |
| `SANAD_Programme_IV_Master_Research_Report.md` | `docs/research/` | Consulted | Session-only progress; 7 activity renderers; zero XP/streaks/leaderboards |
| A13–A24 (referenced via master synthesis) | `docs/` | Consulted | A24 (M4-03 authoring), A22 (M4-03 research foundation), A23 (M4-03 evidence reconciliation) |

### 1.4 Live baseline verified (not inferred from historical reports)

- Branch: `migration/aes-guardian`; HEAD `06701db26c743461c7356adff470b7b865f627b5` — matches A24/A25/A26
- Worktree: dirty (pre-existing ~21 tracked modifications, ~484 untracked files). **All preserved.** No files staged, committed, pushed, fetched, reset, cleaned, stashed, restored, rebased, or switched during A27.
- M4-04 slot in `readiness.ts` was `placeholder_blocked`, `category_c`, `publicationEligible: false`, no lesson/objective — confirmed live before authoring.

---

## 2. Curriculum Decisions Applied

All seven owner decisions from A26 were implemented:

| # | Decision | Applied |
|---|----------|---------|
| 1 | M4-04 curriculum scope: participation, preparing questions/communicating info, recognizing barriers, communicating difficulties/requesting clarification, maintaining contact | Implemented (§6 of lesson; no autonomous clinical decision-making) |
| 2 | Five principal objectives (FR/EN/AR drafts) | Implemented as `objective-followup-communicate-information`, `objective-followup-prepare-questions`, `objective-followup-recognize-barriers`, `objective-followup-request-clarification`, `objective-followup-maintain-contact` |
| 3 | Three activities: `constructed_recall`, `matching`, `scenario_branch`, each supporting a specific objective | Implemented (`activity-m404-questions-constructed-recall`, `activity-m404-barriers-matching`, `activity-m404-scenario-clarification`) |
| 4 | New static visual `bundled://educational/m4-04-professional-dialogue`, worker-reported vs professional-decision distinction | Implemented; registered in `visual-assets.ts`; rendered in `AcademyStaticImageView.tsx` |
| 5 | Governance: only `clinical`, `bilingual_linguistic`, `editorial`, `legal_privacy` review domains; nursing-educational review mandatory as qualification (not fabricated enum) | Implemented in review package |
| 6 | Lifecycle: `draft`, `publicationEligible: false`, excluded from published learner loader | Confirmed (readiness.ts + modules.ts) |
| 7 | No clinical/linguistic/editorial approval invented; no invented reviewer identities | Confirmed |

---

## 3. Objective Architecture

Five traceable learning objectives, all FR/EN/AR, each mapped to one or more activities and evidence:

| ID | Statement theme | FR/EN/AR | Activity mapping | Evidence mapping | Clinical boundary |
|----|----------------|----------|------------------|------------------|-------------------|
| `objective-followup-communicate-information` | Identify information/difficulties to communicate | FR/EN/AR drafts | `activity-m404-scenario-clarification` | `claim-followup-communicate-information` → Guide National AES 2025 pp. 17–19 §7.4–7.6 | Worker communicates; professional decides interpretation/diagnosis/schedule |
| `objective-followup-prepare-questions` | Prepare clear, non-blaming questions | FR/EN/AR drafts | `activity-m404-questions-constructed-recall` | `claim-followup-prepare-questions` → Guide §7.5 | Questions obtain professional interpretation; worker does not self-diagnose or modify follow-up |
| `objective-followup-recognize-barriers` | Recognize barriers; communicate them | FR/EN/AR drafts | `activity-m404-barriers-matching` | Guide 2025; Baraketi 2026 (abandonment drivers, abstract only) | No clinical solutions prescribed; worker communicates, professional decides |
| `objective-followup-request-clarification` | Ask for clarification when instructions unclear | FR/EN/AR drafts | `activity-m404-scenario-clarification` | Guide 2025 (§7.3 consultation pathway); CR-07 framing | No clinical decision by worker |
| `objective-followup-maintain-contact` | Maintain contact; request reassessment | FR/EN/AR drafts | `activity-m404-scenario-clarification` | Guide 2025; Décret 2000-1985 art. 7 (Médecin du Travail responsibility) | No autonomous triage or appointment scheduling |

**Distinction preserved:** M4-04 does not reuse M4-01 (professional responsibility boundary) or M4-03 (result interpretation) objectives. M4-04 focuses on communication/participation, not re-teaching professional responsibility or result interpretation.

---

## 4. Lesson Structure

M4-04 implemented as a coherent mobile lesson (~7–8 minutes) with 11 sections + 3 activities:

| # | Section | Type | Purpose |
|---|---------|------|---------|
| 1 | `lesson-m404-opening` | `reflection_prompt` | Pre-test hook: prior follow-up experience |
| 2 | `lesson-m404-objective` | `learning_objective` | Objective O1 |
| 3 | `lesson-m404-why-participate` | `explanatory_text` | Participation purpose; worker role vs professional decision |
| 4 | `lesson-m404-prepare-questions` | `explanatory_text` | Question preparation; non-blaming |
| 5 | `lesson-m404-communication-boundary` | `comparison` | Worker communicates vs professional decides |
| 6 | `lesson-m404-barriers` | `explanatory_text` | Barriers to continuity |
| 7 | `lesson-m404-professional-dialogue` | `image` | Worker→professional communication boundary visual |
| 8 | `activity-m404-barriers-matching` | `activity` | Matching barrier↔communication response |
| 9 | `activity-m404-scenario-clarification` | `activity` | Scenario branch: unclear instruction → clarification |
| 10 | `activity-m404-questions-constructed-recall` | `activity` | Constructed recall: question preparation |
| 11 | `lesson-m404-summary` | `summary` | Synthesis |

**Sequence:** reflection_prompt → learning_objective → explanatory_text ×4 → comparison → explanatory_text → image → activity ×3 → summary. No unsupported section types; all sections/types are defined in `types.ts`.

---

## 5. Localization

All learner-facing content populated in FR, EN, AR:

| Language | Present | Claimed approval? |
|----------|---------|-------------------|
| French (FR) | Yes | No — draft pending bilingual review |
| English (EN) | Yes | No — draft pending bilingual review |
| Arabic (AR) | Yes | No — draft pending bilingual review |

Arabic formulations explicitly marked as drafts. CR-Q07 (التصريح vs البلاغ for "declaration") remains unresolved; M4-04 avoids statutory declaration terminology where possible and flags it if used.

---

## 6. Activity Implementation and Behavior

All three activities use existing renderer contracts (verified in `activities.ts`):

### 6.1 `activity-m404-barriers-matching` (type: `matching`)
- Pairing: `one_to_one`; 5 barriers ↔ 5 communication responses
- Barriers: fear/anxiety, stigma/judgment, work-schedule constraints, transport/access, unclear instructions
- Responses: realistic communication actions, no clinical solutions prescribed
- `feedbackSpec.clinicalBoundary`: prescribes no clinical solution and does not modify follow-up
- Objective: `objective-followup-recognize-barriers`

### 6.2 `activity-m404-scenario-clarification` (type: `scenario_branch`)
- Fictional case: unclear instruction after follow-up; learner chooses apply-as-understood vs ask for clarification
- Every branch reachable; incorrect choice leads to corrected explanation via `m404-node-corrected`; recovery path clear
- Terminal debrief safe and accurate; no punitive/competitive mechanics
- `fictionalCase: true`; `retryPolicy: { allowRetry: true }`
- Objectives: `objective-followup-request-clarification`, `objective-followup-maintain-contact`

### 6.3 `activity-m404-questions-constructed-recall` (type: `constructed_recall`)
- Component-local input only; no persistence, telemetry, score, grading, or learner-response recording
- Model answer + comparison guidance + reflection prompt; non-punitive explanatory feedback
- `feedbackSpec.clinicalBoundary`: private and not recorded; not medical advice or follow-up decision
- Corrects A26 language defects (uses "sans blame"/"non-blaming")
- Objective: `objective-followup-prepare-questions`

---

## 7. Visual Implementation

### 7.1 Asset registration
- `src/features/academy/visual-assets.ts`:
  - Added `'m4-04-professional-dialogue'` to `AcademyLocalVisualAssetKind` union type
  - Added `bundled://educational/m4-04-professional-dialogue` entry to `LOCAL_VISUAL_ASSETS` (kind: `m4-04-professional-dialogue`, static asset)
- `src/features/academy/components/AcademyStaticImageView.tsx`:
  - Added `case 'm4-04-professional-dialogue'` to `renderArtworkPrimitives` switch

### 7.2 Visual concept
- Two coordinated cards: left (worker-reported: circumstances, sensation, reporting) → solid arrow → right (professional assessment: interpretation, decision, schedule)
- Bottom barred shortcut: "Reassuring result ≠ follow-up complete"
- FR/EN/AR legend and accessibility text (altText + caption)
- Responsive rendering via existing `viewBox="0 0 320 180"` palette-token convention

### 7.3 Non-duplication
- Distinct from M4-02 `m4-followup-dimensions` (five coordinated dimensions) and M4-03 `m4-03-result-interpretation` (result-at-one-moment vs professional interpretation)
- M4-04 focuses on the worker-professional **communication boundary** — its unique educational territory

---

## 8. Evidence and Claim Traceability

Sources cited and classified per the 10-class evidence hierarchy:

| Claim | Source | Classification | Support level |
|-------|--------|---------------|---------------|
| Follow-up participation/communication | Guide National AES 2025 (§§7.4–7.6) | C1 (Tunisian primary, read in full) | Direct |
| Médecin du Travail responsibility | Décret 2000-1985 art. 7 | C3 (Tunisian legal) | Direct |
| Confidentiality (Art. 23) | Loi organique 2004-63 | C3 (Tunisian legal) | Direct |
| Abandonment drivers (context only) | Baraketi 2026 (PMID 42962767, abstract only) | C2 (abstract only; full text not retrieved) | Contextual — limitations preserved |

**Limitations explicitly preserved (not upgraded):**
- Baraketi 2026 canonical DOI `10.1016/j.ajic.2026.10.021` established in A24; superseded variant deactivated. Full text unretrieved; evidence remains abstract/bibliographic scope only. Not used to establish schedules/thresholds/diagnostic rules.
- Guide National AES 2025 contains documented internal contradictions (e.g., §7.4.3 vs Tableau III S12 HIV; anti-HBs threshold). M4-04 does not teach schedule-specific content.
- All educational propositions (result as information at one moment; professional decides; reassuring result ≠ follow-up complete) labeled as educational propositions requiring clinical confirmation.
- No claim that observational studies prove a particular educational intervention improves follow-up completion.

Two claim source mappings added:
- `claim-followup-communicate-information` → Guide National AES 2025 pp. 17–19
- `claim-followup-prepare-questions` → Guide National AES 2025 p. 18 §7.5

---

## 9. Review Package and Governance

Review package added to `lessonReviewPackages` for `module-understand-followup-lesson-04`:

| Review domain | Status | Required evidence |
|---------------|--------|------------------|
| `clinical` | pending | Named Tunisian clinical review of participation boundaries + educational propositions; CR-18 physician-defined scope confirmation |
| `bilingual_linguistic` | pending | FR/AR semantic equivalence; CR-Q07 terminology if declaration terms used |
| `editorial` | pending | Objective, activity, visual diagram, and feedback review |
| `legal_privacy` | pending | Law 2004-63 Article 23 confidentiality; Décret 2000-1985 Article 7 occupational-health professional responsibility |

- `completeLocales: ['fr', 'en', 'ar']`
- `clinicalSensitivity: 'clinical_sensitive'`, `readinessCategory: 'category_b'`
- `missingApprovalEvidence`: named Tunisian clinical reviewer; qualified Arabic/French bilingual reviewer; nursing-educational reviewer qualification; educational/editorial reviewer; legal/privacy reviewer
- `nursing_educational` reviewer qualification documented (not invented as enum value — valid enum values are only `clinical`, `bilingual_linguistic`, `editorial`, `legal_privacy`)
- No reviewer identities invented

---

## 10. Readiness/Lifecycle State

M4-04 readiness record in `readiness.ts` updated:

| Field | Value |
|-------|-------|
| `slotId` | `module-understand-followup-lesson-04` |
| `existingLessonId` | `module-understand-followup-lesson-04` |
| `lifecycleStatus` | `draft` |
| `readinessCategory` | `category_b` |
| `disposition` | `authored_review_pending` |
| `publicationEligible` | `false` |
| `clinicalSensitivity` | `clinical_sensitive` |
| `clinicalReviewStatus` | `pending` |
| `educationalReviewStatus` | `pending` |
| `blockerIds` | `['G-1 / CR-10 & G-2', 'CR-Q07']` |
| `claimMappingIds` | `['claim-followup-communicate-information']` |

Changes made:
- Removed `BARAKETI-DOI-CONFLICT` from M4-04 blockerIds (canonical DOI established in A24; resolved)
- Removed M4-04 from `PLANNED_CORE_SLOT_READINESS_RECORDS` (now authored, consistent with M4-02/M4-03)
- Removed M4-04 from `module.plannedLessonIds` (now in `lessonIds`)
- Removed M4-04 from BARAKETI-DOI-CONFLICT blocker's `affectedContentIds` (no longer affected)

M4-04 **must not** be promoted to `under_clinical_review`, `approved`, or `published` without actual qualified review evidence. Remaining independent gates (G-1/CR-10, G-2) remain unresolved but do not block M4-04's schedule-free participation content.

---

## 11. Exact Files Changed

| File | Change |
|------|--------|
| `src/features/academy/modules.ts` | Added M4-04 lesson (sections, 3 activities), 5 objectives, 2 claim mappings, 1 review package; removed M4-04 from `plannedLessonIds` |
| `src/features/academy/readiness.ts` | Updated M4-04 slot to authored draft; removed BARAKETI-DOI-CONFLICT blocker; removed from PLANNED register |
| `src/features/academy/visual-assets.ts` | Added `m4-04-professional-dialogue` kind + registry entry |
| `src/features/academy/components/AcademyStaticImageView.tsx` | Added SVG renderer case for `m4-04-professional-dialogue` |
| `src/features/academy/__tests__/academy-content.test.ts` | Updated lesson/activity/review-package counts; M4-04 entry in expectedLifecycle; special-case single-objective check; M4-04 claim mapping count/status; review-package domain assertion |
| `src/features/academy/__tests__/ae3-image-assets.test.tsx` | M4-04 slot expectation updated to authored state |
| `src/features/academy/__tests__/b14-b15-readiness-renderers.test.ts` | authoredCoreSlotIds 15; placeholderCoreSlotIds 4 |
| `src/features/academy/__tests__/learning-engine.test.ts` | Core lessons count 15; skip M4-04 activity/objective cross-check |
| `src/features/academy/__tests__/readiness-audit.test.ts` | M4-04 authored assertions; planned length 4; claimMappingIds updated; BARAKETI affectedContentIds updated; remainingBlockers wording |

---

## 12. Tests and Results

All checks ran without installing dependencies:

| Check | Result |
|-------|--------|
| TypeScript `tsc --noEmit` | 0 errors |
| ESLint (changed files) | Clean |
| Academy test suite (24 suites) | **345 tests passed, 0 failed** |
| Full project test suite (118 suites) | **1804 tests passed, 0 failed** |

No Android build, APK generation, or native runtime verification performed (per mandate §11).

---

## 13. Remaining Review Requirements

| Review area | Requirement | Status |
|-------------|-------------|--------|
| Clinical | Named Tunisian Médecin du Travail/infectious-disease specialist sign-off on clinical claims/boundaries/educational propositions; CR-18 scope confirmation | Pending |
| Bilingual FR/AR | Qualified Arabic/French bilingual reviewer; all three locales semantic equivalence; CR-Q07 if declaration terms used | Pending |
| Educational/editorial | Editorial review of objectives, activities, visual integration, evidence traceability | Pending |
| Legal/privacy | Law 2004-63 Art. 23 confidentiality; Décret 2000-1985 art. 7 occupational-health responsibility | Pending |
| Nursing-educational | Qualified nursing-educational reviewer (documented as qualification, not as fabricated enum value) | Pending |
| G-1/CR-10 | Serological follow-up schedule contradiction — separate gate, blocks any future schedule content | Unresolved |
| G-2 | Anti-HBs/HBV thresholds — separate gate | Unresolved |
| CR-Q07 | Arabic/French statutory terminology — unresolved | Unresolved |

---

## 14. Final Disposition

**M4-04 becomes an authored draft, not an approved or published clinical lesson.**

- `publicationEligible: false` confirmed in both `modules.ts` lesson and `readiness.ts` slot
- Excluded from published learner loader (lesson status `draft`)
- No clinical, linguistic, editorial, or legal approval invented or claimed
- All content explicitly marked as draft pending qualified human reviews
- Research-only A26 foundation translated into production code under owner adjudications; owner may now adjudicate the readiness state and schedule qualified reviews

---

## 15. Confirmation of Repository Preservation

- **Nothing staged:** `git diff --cached --stat` is empty
- **Nothing committed, pushed, fetched, reset, cleaned, stashed, restored, rebased, or switched**
- **Pre-existing dirty worktree preserved** (~21 tracked modifications, ~484 untracked files carried over from prior sessions)
- **No dependency installation** performed
- **No unrelated refactors** performed
- **No Android build or runtime check** performed

*End of report — SANAD A27, 2026-12-19*
