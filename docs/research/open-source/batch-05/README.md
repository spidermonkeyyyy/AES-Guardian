# SANAD — Open-Source Integration Opportunity Audit: Batch 05

**Research Date:** 2026-11-25  
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`  
**Branch:** `migration/aes-guardian`  
**HEAD:** `31b5582f113f86b4e609eb292d80d038b2bc5d9a`  
**Auditor:** Antigravity (AI Research Agent)  
**Status:** Research only — no implementation authorised

---

## Executive Summary

Batch 05 is the fifth and final research sweep for the SANAD / AES-Guardian open-source integration programme. Batches 01–04 (conducted 2026-11-23) covered 100+ candidates across UI systems, offline sync, forms, charts, notifications, navigation, and reference applications. This batch completes the audit across eight remaining domains: forms/questionnaires, document management, scheduling, dashboards/surveillance, timeline/audit presentation, notifications (in-app UI and local scheduling), healthcare/incident-management applications, and accessibility/RTL.

---

## Key Numbers

| Metric | Value |
|---|---|
| Genuinely new candidates discovered | 28 |
| Inspected at metadata + package level | 28 |
| Inspected at source / npm manifest level | 18 |
| Domains covered | 8 (A–H) |
| Candidates recommended (direct or adapted reuse) | 7 |
| Candidates deferred for later evaluation | 8 |
| Candidates rejected | 13 |

---

## Strongest Five Candidates (Batch 05)

| Rank | Candidate | Score | Classification | Domain |
|---|---|---|---|---|
| 1 | `react-native-gifted-charts` | **88/100** | Adapted reuse | D — Dashboards |
| 2 | `eslint-plugin-react-native-a11y` | **86/100** | Direct reuse | H — Accessibility |
| 3 | `react-native-accessibility-engine` | **85/100** | Direct reuse | H — Accessibility |
| 4 | `react-native-share` | **80/100** | Adapted reuse | B — Documents |
| 5 | `react-native-timeline-flatlist` | **79/100** | Adapted reuse | E — Timeline |

---

## Best Immediate Integration Opportunities

### 1. `eslint-plugin-react-native-a11y` — Zero-Risk A11y Linting (Domain H)
- **What SANAD gains:** Static linting catches missing `accessibilityLabel`, nested touchables, invalid `accessibilityState`, and other TalkBack/VoiceOver issues at build time — no runtime risk.  
- **Effort:** Add dev dependency, extend ESLint config. 30 minutes.  
- **Files affected:** `.eslintrc.js` or `eslint.config.js`. Zero production source change.

### 2. `react-native-accessibility-engine` — Jest A11y Assertions (Domain H)
- **What SANAD gains:** Adds `toBeAccessible()` Jest matcher enabling automated accessibility tree assertions in existing test suite (1305 tests already running).  
- **Effort:** Add dev dependency, one line in `jest.config.js`. 30 minutes.  
- **Files affected:** `jest.config.js`. Zero production source change.

### 3. `react-native-gifted-charts` — Richer Surveillance Charts (Domain D)
- **What SANAD gains:** Replaces manual View-based bar charts in `SurveillanceDashboardScreen` with professionally rendered bar + line + pie charts using already-installed `react-native-svg@15.12.1`. Directly fixes the visual quality gap identified in Batch 03.  
- **Effort:** Add dependency, replace chart primitives inside `SurveillanceDashboardScreen.tsx` and `PreventionOverviewScreen.tsx`.  
- **Risk:** Requires also fixing the `aesColors` → `useTheme()` migration (known defect from Batch 04) in those two screens.

### 4. `react-native-share` — Export/Share Incident Reports (Domain B)
- **What SANAD gains:** Allows professionals to share incident report summaries as text or attach a generated file (PDF via `react-native-html-to-pdf`) from within SANAD.  
- **Effort:** Medium. Requires both `react-native-share` and a PDF-generation companion.  
- **Risk:** No offline risk; purely output-only. Must validate AndroidManifest `<provider>` configuration.

### 5. `react-native-timeline-flatlist` — AES Lifecycle Timeline (Domain E)
- **What SANAD gains:** Replaces the static `AesLifecycleVisual` with a scrollable, data-driven event timeline showing declaration → review → OH coordination → closure progression.  
- **Effort:** Medium. Pure JS/TS, no native module. Wraps around existing AES workflow state data.  
- **Risk:** Pure-JS; no arch compatibility concern. Customisation needed for SANAD theme tokens.

---

## Candidates from Previous Batches (Not Re-investigated)

See `PREVIOUS_BATCH_RECONCILIATION.md` for the full register. Summary:

| Batch | Count | Key Decisions Preserved |
|---|---|---|
| Batch 01 | 50 candidates | commcare (arch ref), expo-sqlite (reject Expo dep), wyxan-reports (no licence reject) |
| Batch 02 | 54 candidates | UI Kitten (keep), RHF (defer), Paper (prototype only), bottom-sheet (defer), Gifted Charts (defer → now promoted) |
| Batch 03 | Feasibility analysis | No global UI migration, charts native SVG adequate at that time |
| Batch 04 | A11y + pre-implementation gate | Accessibility validation first; aesColors defect identified |

---

## Rejected Candidates (Batch 05)

| Candidate | Reason |
|---|---|
| `victory-native` (XL/Skia) | Requires `@shopify/react-native-skia` — major new native dependency; Skia render engine incompatible with old arch in many setups |
| `margelo/react-native-graph` | Same Skia requirement; old-arch risk; line-only chart |
| `zo0r/react-native-push-notification` | ARCHIVED January 2025 |
| `react-native-notify-kit` | Apache-2.0 acceptable but adds heavy foreground-service native module; no product requirement for push notifications yet |
| `opensrp/fhir-core` | Kotlin/Android native only — not React Native |
| `aehrc/smart-forms` | Web-only React app (Material UI); not React Native |
| `@jabbr/react-native-jsonschema-form` | Thin wrapper; unmaintained; no RTL evidence |
| `24ark/react-native-step-indicator` | Last release 2020; unmaintained |
| `react-native-encrypted-storage` | Largely unmaintained; better alternatives exist in SANAD's SQLite boundary |
| `medplum/medplum` | Apache-2.0; server-required FHIR platform; overkill for SANAD's offline-first scope |
| `DHIS2 Android Capture` | Kotlin native, not React Native; BSD-3 |
| `react-native-compressor` | No attachment feature implemented yet; premature |
| `react-native-fast-image` / `@d11/react-native-fast-image` | No attachment previews in SANAD yet; defer until attachments are product-confirmed |

---

## Deferred Candidates

| Candidate | Reason for Deferral |
|---|---|
| `react-native-html-to-pdf` | Useful for report export; defer until "export report" is a confirmed user story |
| `react-native-reanimated-carousel` | Could improve dashboard navigation; not a priority gap |
| `rn-declarative` / conditional form engine | Declaration wizard is adequate; SANAD does not have a confirmed dynamic-form requirement |
| `react-native-gifted-charts` (bar extended) | Promoted to immediate; line/pie charts remain deferred until KPI scope is defined |
| `@coffeebeanslabs/react-native-form-builder` | MIT, lightweight; defer until SANAD needs a reusable form-generation layer |
| `wix/react-native-notifications` | In-app inbox already implemented; push backend not ready |
| `@react-native-community/datetimepicker` | Previously deferred in Batch 02; no change to status |
| `@gorhom/bottom-sheet` | Previously deferred in Batch 02; no change to status |

---

## Recommended Next Implementation Batch

**Implementation Batch A (Accessibility & Linting) — Zero Risk, Immediate**
1. Install `eslint-plugin-react-native-a11y` (dev, ESLint config update only)
2. Install `react-native-accessibility-engine` (dev, jest.config.js update only)
3. Run ESLint a11y scan on all 26 RTL-migrated screens; triage findings
4. Add `toBeAccessible()` assertions to 5–10 high-traffic component tests

**Implementation Batch B (Surveillance Chart Upgrade) — Medium Risk**
1. Fix `aesColors` → `useTheme()` defect in `SurveillanceDashboardScreen` and `PreventionOverviewScreen` (prerequisite)
2. Install `react-native-gifted-charts`
3. Replace View-based chart primitives with Gifted Charts bar charts
4. Add line chart for declaration trend; add donut for severity distribution
5. Validate dark-mode token propagation

**Implementation Batch C (Timeline) — Medium Risk**
1. Install `react-native-timeline-flatlist`
2. Create `AesEventTimeline` component wrapping it, themed with SANAD tokens
3. Replace static `AesLifecycleVisual` where scrollable history is needed
4. No new native module; pure-JS integration

---

## Report Files

| File | Description |
|---|---|
| `README.md` | This file — executive summary |
| `PREVIOUS_BATCH_RECONCILIATION.md` | Full register of Batches 01–04 candidates |
| `NEW_CANDIDATE_CATALOGUE.md` | All 28 newly investigated repositories |
| `FEATURE_GAP_MAPPING.md` | SANAD functionality gaps vs candidate solutions |
| `INTEGRATION_OPPORTUNITIES.md` | Detailed integration recommendations |
| `REJECTED_AND_DEFERRED.md` | Rejected and postponed candidates with rationale |
| `NEXT_IMPLEMENTATION_BATCHES.md` | Proposed implementation roadmap |
| `FINAL_REPORT.md` | Consolidated conclusions |

---

## Research Limitations

- All research conducted via web search and npm/GitHub metadata only. No local builds were run.
- Arch compatibility claims for old-arch (`newArchEnabled=false`) are INFERRED from published documentation and npm metadata unless explicitly stated as VERIFIED.
- RTL/Arabic support claims are README/DEMO unless a source file or test was found confirming it.
- No real patient or clinical data was used at any point.
- Quota exhaustion on subagent execution caused all research to be performed serially by the primary agent rather than in full parallel — coverage depth is consistent but discovery breadth may be slightly narrower than a fully parallel sweep.
- `react-native-timeline-flatlist` was listed in Batch 02's candidate list but was not scored or inspected at source level there; it has been fully evaluated in Batch 05.
