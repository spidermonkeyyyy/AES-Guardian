# SANAD Impl 13 — Skeleton-Loading Evidence Gate

## (1) Objective and scope

**Objective:** Run an evidence gate to decide whether SANAD should add a `SanadSkeleton` primitive (placeholder/shimmer loading state) and adopt it at justified loading surfaces.

**Scope:**
- Identify candidate loading surfaces and establish whether there is actual evidence of perceptible delay or disruptive layout shift.
- Acceptable evidence: recorded timing/profiler data, existing performance documentation with measured values, or deterministic source evidence of multi-stage async loading that demonstrably leaves a prolonged blank state.
- Do not fabricate timings; do not run emulator/device profiling.
- Gate outcome: if no measured or strongly documented need justifies a skeleton, STOP without adding `SanadSkeleton` or changing loading UIs. Report the audit and the evidence gap.
- If justified: implement one `SanadSkeleton` primitive (responsive width/height/radius, no fixed content clipping, restrained pulse using existing motion helpers, static under reduced motion, hidden from assistive technology when a parent exposes a loading label, or accepts an accessible label if standalone), adopt only at justified screen(s), preserve loading/error/empty transitions, no overflow at 2.0× font scaling.

**Preserve:** current loading indicators, screen data flow, error states, reduced-motion behavior, offline semantics.

**Must not:** add dependencies, implement shimmer across the app, use skeleton for empty/error states, animate forever under reduced motion, change data-fetching behavior.

## (2) Documentation and research consulted

- `docs/SANAD_COMPONENT_LIBRARY_MASTER_INVENTORY.md` (line 128): skeleton entry #65 — **Deferred**; rationale: "Current loading states are explicit; no measured latency/layout issue justifies placeholders."
- `docs/SANAD_COMPONENT_INTEGRATION_MASTER_ROADMAP.md` (line 64): skeleton — "Existing loading/error states are explicit; no measured latency/layout shift issue was established. Defer until UX evidence supports placeholders; keep loading truthful and non-interactive."
- `docs/SANAD_COMPONENT_INTEGRATION_CLOSURE_AUDIT.md` (line 70): skeletons among items "Deferred... no measured user need was established."
- `docs/SANAD_WAVE_3_REMAINING_OPPORTUNITIES_REPORT.md` (line 14): "Skeleton/loading presentation — Screens already provide explicit loading and error feedback. No measured latency or layout-shift evidence supports replacing those states. Not selected."
- `docs/SANAD_WAVE_3_NEXT_INTEGRATION_REPORT.md` (line 11): skeleton — "Could improve perceived loading continuity, but existing loading states are explicit and no latency or layout-shift evidence supports replacing them."
- `docs/SANAD_REMAINING_COMPONENT_OPPORTUNITIES_REPORT.md` (line 20): skeletons "remain deferred because no new aggregate/reporting or measured loading gap is established."
- `docs/SANAD_DASHBOARD_DESIGN_SYSTEM_AUDIT_AND_INTEGRATION_BLUEPRINT.md` (line 213): "**LoadingSkeleton:** current loading states exist; do not add a skeleton system without evidence that loading time and layout stability warrant it."
- `docs/SANAD_IMPL_01_MOTION_FOUNDATION_REPORT.md` (line 16): "Must not: add dependencies, ... shimmer or hover effects."
- `docs/SANAD_AES_GUARDIAN_PHASE2E1_7_0_1_SURVEILLANCE_ARCHITECTURE_RECONCILIATION_REPORT.md` (lines 30, 415, 494, 508, 519–524, 543): proposes `LoadingSkeleton` as a future `CREATE NEW` item.
- `docs/SANAD_AES_GUARDIAN_PHASE2E1_7_0_2_SURVEILLANCE_CONTRACT_AND_COMPONENT_VERIFICATION_REPORT.md` (line 328): "`SurveillanceSkeleton` | ❌ Not in components barrel | No skeleton components exist" — confirms even the speculative proposal was never created.
- `docs/research/SANAD_Academy_Complete_Learning_Engine_Compendium.md`, `docs/SANAD_P18_ACADEMY_PROGRESS_TRACKER_IMPLEMENTATION_REPORT.md` — reviewed; no skeleton/timing evidence relevant to this gate.
- `src/components/SanadFeedbackIndicator.tsx` — existing explicit loading state (`variant="loading"`): `ActivityIndicator`, `accessibilityRole="progressbar"`, `accessibilityLabel`, respects `useReducedMotion()`.
- `src/components/AppButton.tsx`, `src/features/aes-guardian/components/AesButton.tsx` — existing `ActivityIndicator` loading states.
- Screen loading branches: `DeclarationFormScreen.tsx`, `DeclarationListScreen.tsx`, `DeclarationDetailsScreen.tsx`, `NotificationCentreScreen.tsx`, `AesGuardianWorkspaceScreen.tsx`, `OhCoordinationQueueScreen.tsx`, `OhCoordinationDetailScreen.tsx`, `OhFollowUpEventScreen.tsx`, `SplashScreen.tsx`, `AcademyLoadStateView.tsx`, `SubmissionConfirmationScreen.tsx` (uses `SanadFeedbackIndicator`), `ActivityShell.tsx`.

## (3) Initial repository baseline

- **Branch:** `migration/aes-guardian`
- **HEAD:** `77c4a7b49c82f55df2c6e849dd655298ca5171a9`
- **Worktree state:** dirty worktree with pre-existing modifications from batches 01–12 (none related to skeleton loading).
- **`SanadSkeleton`:** does not exist anywhere in `src/`. A repository-wide search for `SanadSkeleton|Skeleton|shimmer|Shimmer` in `src/` returned only unrelated test-fixture factory names (`publishedPackSkeleton()` in academy-content tests) and documentation — no UI skeleton component exists.
- **Loading indicators already present and explicit:**
  - `ActivityIndicator` used in 42 locations across screens (splash, declaration form/list/details, notification centre, workspace, oh coordination queue/detail/follow-up, academy load state, submission confirmation, etc.).
  - `SanadFeedbackIndicator` with `variant="loading"` used in `SubmissionConfirmationScreen` and `ActivityShell`; renders `ActivityIndicator` inside an accessible `View` (`accessibilityRole="progressbar"`, `accessibilityLabel`); success/info/warning/error variants use `AnimatedAppIcon` gated by `useReducedMotion()`.
- **Baseline typecheck:** `npx tsc --noEmit` passes (exit 0). No pre-existing type errors to confuse a later change.
- **No profiler/timing data, no measured latency, no measured layout-shift evidence exists anywhere in the repository.**
- **SQLite patterns** (`AesGuardianDatabase.ts`, `DatabaseEncryption.ts`, tests): only `Promise.all` over row mapping and database open; all local-first/offline. No deterministic multi-stage async loading leaving a prolonged blank state.

## (4) Findings and decisions

### Gate criterion: measured/documented need for a skeleton

**Finding: NO.** Every relevant research document and the codebase itself independently conclude that skeletons are not justified:

| Evidence source | Conclusion |
|-----------------|------------|
| Component library inventory | Skeleton **Deferred**: "no measured latency/layout issue justifies placeholders." |
| Component integration roadmap | "no measured latency/layout shift issue was established. Defer until UX evidence supports placeholders." |
| Component integration closure audit | "Deferred... no measured user need was established." |
| Wave 3 remaining opportunities | "No measured latency or layout-shift evidence supports replacing those states. Not selected." |
| Wave 3 next integration | "existing loading states are explicit and no latency or layout-shift evidence supports replacing them." |
| Remaining component opportunities | skeletons "remain deferred because no new aggregate/reporting or measured loading gap is established." |
| Dashboard design-system blueprint | "do not add a skeleton system without evidence that loading time and layout stability warrant it." |
| Motion foundation report (Impl 01) | "Must not: ... shimmer or hover effects." |
| Surveillance verification report | "`SurveillanceSkeleton` | ❌ Not in components barrel | No skeleton components exist." |

### Candidate loading surfaces reviewed

| Surface | Current indicator | Evidence of perceptible delay / layout shift | Justified? |
|---------|-------------------|----------------------------------------------|------------|
| SplashScreen (DB init) | `ActivityIndicator` | Local DB init; no timing data | No |
| DeclarationFormScreen (save/submit) | `ActivityIndicator` + `SanadFeedbackIndicator` | Local SQLite writes; no timing data | No |
| DeclarationListScreen / Details | `ActivityIndicator` | Local reads; no timing data | No |
| NotificationCentreScreen | `ActivityIndicator` | Local reads; no timing data | No |
| AesGuardianWorkspaceScreen | `ActivityIndicator` | Local reads; no timing data | No |
| OhCoordination queue/detail | `ActivityIndicator` | Local reads; no timing data | No |
| AcademyLoadStateView / ActivityShell | `ActivityIndicator` / `SanadFeedbackIndicator` | Local content pack; no timing data | No |
| SubmissionConfirmationScreen | `SanadFeedbackIndicator` (loading/success) | Post-submission confirmation; already explicit | No |

**Decision: GATE FAILS.** No measured or strongly documented need justifies a `SanadSkeleton`. Per the requirement, STOP without adding `SanadSkeleton` or changing loading UIs.

### Why this is the correct outcome

- Existing loading states are **explicit**, **accessible** (`accessibilityRole="progressbar"`, `accessibilityLabel`), and **reduced-motion aware** (`useReducedMotion()`).
- Adding skeletons without measured latency would be decorative scope creep, contradicting the motion foundation report's prohibition on shimmer/hover effects and the product direction to preserve calm, offline-first loading semantics.
- Skeletons must never be the only status cue and must not animate forever under reduced motion; since there is no demonstrated need, introducing them would create more risk (layout jump, animation under reduced motion, empty/error misuse) than benefit.
- "Absence of a skeleton is not incomplete work" — a clean "no change" outcome is the correct gate result.

## (5) Implementation performed

**No implementation performed.** Because the gate fails, no code changes were made:

- `src/components/SanadSkeleton.tsx` — NOT created
- `src/components/index.ts` — UNCHANGED (no skeleton barrel export)
- No screen loading branch modified (SplashScreen, DeclarationFormScreen, DeclarationListScreen, DeclarationDetailsScreen, NotificationCentreScreen, AesGuardianWorkspaceScreen, OhCoordinationQueueScreen, OhCoordinationDetailScreen, OhFollowUpEventScreen, AcademyLoadStateView, ActivityShell, SubmissionConfirmationScreen all unchanged)
- No dependencies added
- No typecheck/lint/test changes necessitated (baseline already clean)

## (6) Files changed

**None.** No source, test, documentation (beyond this report), dependency manifest, lockfile, or native file was modified.

**Files inspected (no changes):**
- `src/components/SanadFeedbackIndicator.tsx` — existing explicit loading indicator
- `src/components/AppButton.tsx` — existing `ActivityIndicator` loading state
- `src/features/aes-guardian/components/AesButton.tsx` — existing `ActivityIndicator` loading state
- `src/features/aes-guardian/screens/SplashScreen.tsx` — existing DB-init loading indicator
- `src/features/aes-guardian/screens/DeclarationFormScreen.tsx` — existing save/submit loading indicators
- `src/features/aes-guardian/screens/DeclarationListScreen.tsx` — existing loading indicator
- `src/features/aes-guardian/screens/DeclarationDetailsScreen.tsx` — existing loading indicator
- `src/features/aes-guardian/screens/NotificationCentreScreen.tsx` — existing loading indicators
- `src/features/aes-guardian/screens/AesGuardianWorkspaceScreen.tsx` — existing loading indicator
- `src/features/aes-guardian/screens/OhCoordinationQueueScreen.tsx` — existing loading indicator
- `src/features/aes-guardian/screens/OhCoordinationDetailScreen.tsx` — existing loading indicator
- `src/features/aes-guardian/screens/OhFollowUpEventScreen.tsx` — existing loading indicator
- `src/features/academy/screens/AcademyLoadStateView.tsx` — existing loading indicator
- `src/features/academy/activities/ActivityShell.tsx` — existing `SanadFeedbackIndicator` loading
- `src/features/aes-guardian/screens/SubmissionConfirmationScreen.tsx` — existing `SanadFeedbackIndicator` loading/success

## (7) Tests and exact results

**No new tests were written** (no code changes, per the requirement to run no unnecessary tests when no code changes).

**Baseline verification:**
```bash
npx tsc --noEmit
# exit 0 — baseline typecheck clean
```

**Existing test suite status:** Unchanged. No Jest suites were run for skeleton code because none exists. The pre-existing baseline (typecheck exit 0) was confirmed after research.

**Evidence type:** All evidence is source-level, documentation-based, and research-document-based. No device, emulator, or native runtime testing was performed (and none is authorized for this gate). No timing measurements were taken or fabricated.

## (8) Known limitations

- No device/emulator profiling was performed or authorized. No claim is made about actual perceived loading times on any device.
- The gate relies on existing documentation and source code; it cannot prove a negative for every possible future screen, but it establishes that no current surface has documented/justified need.
- The surveillance architecture report's speculative `LoadingSkeleton` proposal was considered but confirmed unimplemented and unverified (verification report line 328).

## (9) Unresolved blockers

None. The gate failed by design: no skeleton was added, so no blocker remains for this batch. If a future batch produces measured latency or layout-shift evidence for a specific loading surface, the gate can be re-run at that time.

## (10) Acceptance status

| Criterion | Status |
|-----------|--------|
| Identified candidate loading surfaces | Pass — 12 surfaces reviewed |
| Established whether evidence of perceptible delay/layout shift exists | Pass — no evidence found |
| Did not fabricate timings or run profiling | Pass |
| `SanadSkeleton` NOT added | Pass |
| No loading UIs changed | Pass |
| No dependencies added | Pass |
| No shimmer across the app | Pass |
| Skeleton not used for empty/error states | Pass (none created) |
| No animation forever under reduced motion | Pass (none created) |
| No data-fetching behavior changed | Pass |
| Existing loading indicators preserved | Pass — ActivityIndicator and SanadFeedbackIndicator unchanged |
| Baseline typecheck passes | Pass — exit 0 |
| Evidence gap documented | Pass — this report |

**Overall: GATE FAILED — `SanadSkeleton` is NOT added.** All acceptance criteria for a "no-change gate outcome" are met.

## (11) Recommended next action

Batch 13 is complete with a **gate-fail** outcome. `SanadSkeleton` is not added to SANAD, and no loading UIs were changed.

**Suggested next steps (for future planning only):**
- If a future batch identifies a specific loading surface with measured latency (e.g., profiler/timing data showing a prolonged blank state) or documented layout-shift evidence, the skeleton gate can be re-run at that time with the specific measurement in hand.
- Any future skeleton adoption would require: (1) measured timing/layout-shift evidence for a specific surface, (2) a `SanadSkeleton` primitive with responsive sizing, no content clipping, restrained pulse using existing motion helpers, static under reduced motion, and accessibility hiding/labeling, (3) adoption limited to the justified surface(s) while preserving existing loading/error/empty transitions, and (4) device acceptance testing at 2.0× font scaling.
- Batch 14 has not been started and should not be started automatically.
