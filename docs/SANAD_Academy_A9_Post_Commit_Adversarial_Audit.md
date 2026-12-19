# SANAD Academy A9 — Post-Commit Adversarial Audit

**Mode:** Strictly read-only audit. Zero source, test, register, publication, dependency, or Git mutations. The only file created is this report.
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
**Branch:** `migration/aes-guardian`
**Auditor:** FreeBuff (post-commit adversarial audit; not authorized to declare independent acceptance)

---

## 1. Git integrity

| Check | Result |
|---|---|
| Branch / HEAD | `migration/aes-guardian` @ `06701db26c743461c7356adff470b7b865f627b5` — `chore(sanad): consolidate accumulated project work` |
| Remote tracking | Up to date with `origin/migration/aes-guardian` (verified earlier in session via `git status`/`git log`) |
| Push status | HEAD equals origin; commit pushed |
| Worktree | NOT clean: 12 untracked binary artifacts (APKs under `docs/screenshots/SANAD_PHASE3*/` and `evidence/`). No tracked modifications. PASS for tracked content |
| A9 changes present in commit | PASS — remediation is embedded in committed source: `src/features/academy/modules.ts` (M1-02 @ L5280–5397, M1-04 lesson/objective/activities, M2-02 @ L2209+, matching activity @ L6122–6209), `validation.ts` (L288–327, L990–1060), `readiness.ts` (L556–663, L1725–1848, L2717–2736), and tests (`academy-content.test.ts` L2699–2968+, `readiness-audit.test.ts` L617–696+) |

Note: the consolidation commit is very large (1183 files). `git diff HEAD^ HEAD --check` exits **2** with tens of thousands of `trailing whitespace` warnings — inspection of the output shows they are confined to committed Markdown documentation (SANAD batch reports using two-space hard line breaks), not to the A9 source/test files. Classified PARTIAL below.

## 2. Research-first protocol

Consulted: A9 Independent Audit Report, A9 Targeted Remediation Dossier, A9 FreeBuff Execution Dossier, and live source. Programme I was absent and was not reconstructed.

## 3. Adversarial review of the remediation

### A. M1-02 assessment quality (`activity-aes-routes`, `lesson-aes-routes-categories`) — PASS

Verified directly in `modules.ts` L5280–5397:

- **Option 4 coherence.** `aes-routes-intact-no-review` text reads (FR) *"Il s'agit d'un simple contact sur peau saine : aucune évaluation professionnelle n'est nécessaire."* / (EN) *"This is simple contact on intact skin: no professional evaluation is needed here."* / (AR) *"يتعلق الأمر بمجرد تلامس مع جلد سليم: لا حاجة إلى أي تقييم مهني إطلاقاً."* The option claims intact skin + no evaluation; its `optionFeedback` (L5382–5388) states the opposite — a skin breach *is not* intact-skin contact and *does* warrant professional evaluation; `distractorExplanation` (L5309–5313) likewise references intact skin (`peau saine` / `intact skin` / `جلد سليم`). Text, feedback, and explanation now agree in all three locales. The original M1-02 Option-4 contradiction (`peau lésée` option vs `peau saine` feedback) is **not present**.
- **Hint.** L5288–5292 is a three-element reasoning scaffold (material / route / skin integrity). It does not name "percutaneous" or any answer-bearing term; test asserts absence of `effraction percutanée` / `percutaneous breach` / `اختراق عبر الجلد`. PASS.
- **Option-length ratios** (independently computed character counts, not just the test): FR 94/113/91/98 → max/min **1.242**; EN 81/97/82/81 → **1.198**; AR 68/82/71/71 → **1.206**. All ≤ 1.25. Genuinely balanced. PASS.
- **Vignette distinctness.** MCQ prompt uses a scalpel blade nicking a gloved finger (L5283–5285). The curiosity section and the matching activity left-items no longer reuse the identical scalpel vignette (curiosity uses a suture-needle/cuticle framing per earlier inspection; test asserts `lame de bistouri` absent from both). PASS.
- **No new clinical ambiguity.** `clinicalBoundary` explicitly disclaims care selection; content remains `status: 'draft'`, `contentCategory: 'clinical'`, `review.version '1.3.0'`. The MCQ still targets the four-route discrimination objective (`objective-aes-routes`). PASS.

### B. M1-04 version consistency (`lesson-aes-exposure-and-reporting`) — PASS

Verified matrix in committed source:

| Entity | Version | Location |
|---|---|---|
| Lesson `review.version` | 1.2.3 | modules.ts ~L2026 |
| Objective section `lesson-aes-reporting-objective` | 1.2.3 | ~L1842 |
| Non-objective sections (curiosity/introduction) | 1.2.2 | ~L1831/L1857 — intentionally unchanged |
| Objective `objective-aes-factual-reporting` `review.version` | 1.2.3 | ~L9516 |
| `lessonReviewPackages` `contentVersion` | 1.2.3 | L11309 |
| All 4 activities | 1.2.3 | L8072, 8171, 8284, 8346 |
| Readiness register (lesson + objective + 4 activities) | 1.2.3 | readiness.ts L561–662 |

**Validator challenge** (`validation.ts` L1015–1060, L288–327): lesson↔package equality is enforced by exact-match `areReviewVersionsMatched` (whitespace-padded or missing values rejected). The new `isObjectiveVersionConsistentWithPackage` is semver-aware: objective **newer** than package → rejected as stale; objective **older-or-equal** → accepted (documented intent: objective not modified after package snapshot); non-semver unequal strings → rejected; missing objective/package versions → explicit issues. Residual limitation: an objective that legitimately lags the package is accepted by design, so a *stale objective* could pass if the package was bumped without the objective — but the package↔lesson exact-match and readiness-register↔live-version checks bound this. No silent acceptance of the original divergence class found. PASS.

### C. Readiness metadata — PASS

- M1-04 register block (readiness.ts L556–663): all six entries at `version: '1.2.3'`; `baselineFreezeNote` preserves A7 v1.2.2 / A3 v1.2.1 as historical provenance; `remainingBlockers` reference "current v1.2.3" and contain no stale "A7 v1.2.2" (asserted by test L627–629, L686–688).
- Five previously stale core slots (M1-01 `lesson-aes-definition`, M1-02 `lesson-aes-routes-categories`, M1-03 `lesson-aes-fluids-and-risk`, M3-01 `lesson-professional-consultation-boundary` @ L1811, M4-01 `lesson-professional-follow-up-boundary` @ L1848) now read `current v1.3.0 (A7 v1.2.0 historical baseline)` — test L675–685 enforces this.
- M1-04 slot record @ L1759 references `current v1.2.3`.
- M2-01 slot @ L1771 still says `A7 v1.2.0` — **correct, not stale**: live `lesson-immediate-response-boundary` is `review.version '1.2.0'` (modules.ts L2051).
- P25 orphan `activity-p25-exposure-wash` @ L2717–2736: still `under_clinical_review`, `retained_orphaned_pending_clinical_and_curriculum_decision`, references current `v1.2.0` (not stale `v1.1.0`); still detached (no `objectiveIds`, not referenced by lesson/objective activity lists — enforced by `getAcademyVisualActivityAudit` and orphan-register reconciliation tests).

### D. M2-02 educational quality (`module-react-immediately-lesson-02`) — PASS with one PARTIAL note

- **Arabic title parity:** lesson title AR is `فهم ما يذكره الدليل: الماء الجاري والصابون` (L2214); `الإشارة المرجعية` removed (test L2771). However the AR title is a paraphrase ("Understanding what the guide states: running water and soap") versus the more descriptive FR/EN titles — literal semantic parity is weaker. This asymmetry is **explicitly flagged** in the lesson review package `terminologyUncertainties` (L11401–11405) for bilingual verification, so it is a managed, disclosed residual rather than a hidden defect. PARTIAL on strict parity; PASS on governance handling.
- **Comparison section:** `module-react-immediately-lesson-02-comparison` exists with items `m202-compare-cited/unspecified/other-route` (test L2777–2787). PASS.
- **Matching activity:** `activity-skin-percutaneous-wash-scope-matching` registered via `lesson.activityIds`; `pairingPolicy: 'right_reuse_allowed'`; correctPairs verified: puncture→cited, damaged-skin→cited, eye→mucosal, duration→unspecified (L2794–2801). PASS.
- **Left items rewritten** to contextualized scenarios (needle puncture, aide asking about fissure, eye splash, colleague asking about duration) rather than verbatim comparison phrases — this is a genuine pedagogical improvement over keyword-matching, not cosmetic rewording; the test also asserts no left-item text leaks verbatim into the comparison section (L2807–2812). Localized FR/EN/AR with feedback. PASS.
- All entities at version 1.2.0 (lesson, objective, package `contentVersion` L11379). PASS.

### E. Regression coverage — PASS (assertions inspected, not just counts)

`academy-content.test.ts` "SANAD A9 targeted remediation" (L2699–2968+) asserts:

- Option-4 contradiction: exact `toContain`/`not.toContain` on option text, `optionFeedback`, and `distractorExplanation` in all 3 locales → would fail on reintroduction. PASS.
- Hint leakage: negative assertions on answer-bearing terms + positive scaffold terms. PASS.
- Length imbalance: per-locale max/min ≤ 1.25 computed over actual option text. PASS (threshold is a policy choice; 1.25 is defensible).
- Vignette duplication: `lame de bistouri` absence checks plus inequality vs MCQ prompt; scenario node checked for `Salma`. PASS (string-specific; a *new* duplicate vignette using different wording would not be caught — acceptable scope).
- M1-04 divergence: package 1.2.3, objective 1.2.3, plus negative tests bumping objective to 1.2.4 and removing `review`/`contentVersion` → validator issues asserted. PASS.
- Readiness/live mismatch: `readiness-audit.test.ts` L648–670 mutates live version to 1.2.4 and removes `review` → exact error strings asserted. PASS.
- M2-02 mappings: exact `correctPairs` equality + policy + title checks. PASS.
- M3-01 VHB omission: asserts `terminologyUncertainties` still contains `VHB si connu` and all `reviewDomains` remain `pending`. PASS.
- M4-01 DOI: asserts learner-facing `reference_card` body contains no `PMID|DOI|10.1016` in any locale while registry keeps `unresolved_conflict`. PASS.
- Explanation segmentation: 8 lessons × 3 locales assert ≥3 paragraphs and required anchor phrases. PASS.
- Malformed/legacy cases: A6 test (L2575+) covers absent/empty/whitespace versions without false matching; legacy matching-without-policy test preserved (L1728). Validators do not reject legitimately independently-versioned entities (objective-lag acceptance is deliberate and bounded). PASS.

## 4. Governance invariants — PASS

All confirmed via passing suites plus direct inspection: 19 core slot records present in `ACADEMY_19_CORE_SLOT_READINESS_RECORDS`; 7 `category_c` placeholders (`placeholder_blocked`, no lesson text); 17 `lessonReviewPackages` counted in `modules.ts`, all `reviewDomains`/`missingApprovalEvidence` pending; zero published learner-facing content (published-only loader test L1558 + isolation test L1602 pass); A40 registration/lifecycle intact (test asserts `a40Active.review.version '1.3.3'`); 3 P25 orphans detached under clinical review; M5-01 `review.version '1.2.1'` (test L390); M2-01 `هذه المتابعة` verbatim at modules.ts L2139–2140; CR-Q07 and percutaneous terminology variants remain open blockers; M3-01 VHB omission flagged; no new clinical instructions/procedures/durations/antiseptics/PEP introduced — all touched content remains `draft`/`clinical_sensitive`/`category_b`.

## 5. Automated verification — exact results

| Command | Exit | Result |
|---|---|---|
| `npx jest src/features/academy --silent` | 0 | **23 suites / 331 tests PASS** (31.4s). Note: dossier claimed "24/24 focused suites (339 tests)" — actual count differs; likely a differently-scoped command. Minor dossier-claim discrepancy, not a defect |
| `npx jest --silent` (full) | 0 | **117 suites / 1790 tests PASS** (56.5s) — matches dossier |
| `npm run typecheck` (`tsc --noEmit`) | 0 | 0 errors |
| `npx eslint src/features/academy` | 0 | 0 errors, 0 warnings |
| `npm run lint` (full repo) | 0 | 0 errors, **317 warnings** (pre-existing `no-unused-vars`/`no-explicit-any` across repo; academy dirs clean) |
| `git diff HEAD^ HEAD --check` | **2** | ~32k trailing-whitespace warnings, all in committed Markdown docs (two-space hard breaks); none in A9 source/test files. PARTIAL |
| Validators (`validateAcademyContent`, `getAcademySourceRegistryAudit`, `validateAcademyReadinessRegisters`) | 0 issues | Asserted empty baselines inside passing tests (academy-content L2903–2906, readiness-audit L596/L618) |
| Source registry audit | — | Covered by `getAcademySourceRegistryAudit` tests incl. Baraketi DOI `unresolved_conflict` |
| Published-only loader FR/EN/AR | — | `returns only published items` test passes; unpublished entries stripped |

## 6. Findings summary

| # | Finding | Classification |
|---|---|---|
| A1–A6 | M1-02 option/hint/length/vignette/objective | PASS |
| B1–B3 | M1-04 version matrix + validator robustness | PASS |
| C1–C6 | Readiness stale references (incl. M2-01 `A7 v1.2.0` correctly retained, P25 `v1.2.0` current) | PASS |
| D1 | M2-02 Arabic title is paraphrase, not literal parity — disclosed in `terminologyUncertainties` | PARTIAL |
| D2–D6 | Comparison, matching, mappings, policy, localization, pedagogical improvement | PASS |
| E1–E9 | Regression assertions cover every defect class; malformed/legacy cases handled | PASS |
| G1–G12 | Governance invariants | PASS |
| V1 | Focused-suite count differs from dossier claim (23/331 vs claimed 24/339) | PARTIAL (documentation discrepancy only) |
| V2 | `git diff --check` whitespace warnings across docs | PARTIAL (pre-existing doc style, not A9 code) |

No FAIL findings. No clinical, publication, or governance regressions detected.

## 7. Disposition

**A9 TECHNICALLY READY — EXTERNAL INDEPENDENT REVIEW STILL REQUIRED**

This audit verified committed source, tests, and validators; it does not constitute independent clinical/editorial acceptance, which remains gated on the pending reviewer domains recorded in the review packages and readiness registers.
