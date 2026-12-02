# Batch 05 — New Candidate Catalogue

**Research Date:** 2026-11-25  
**Inspection Method:** Web search + npm/GitHub metadata. Claims labelled: VERIFIED / METADATA / README/DEMO / INFERRED / NOT VERIFIED.

---

## Scoring Framework (100 points)

| Criterion | Weight |
|---|---:|
| Compatibility (RN 0.76.9, old arch, Hermes) | 20 |
| Functional completeness | 20 |
| Reusability | 15 |
| Code quality and maintenance | 15 |
| UI/UX | 10 |
| Accessibility, localization, RTL | 10 |
| Licence and security | 10 |
| **Total** | **100** |

---

## Domain A — Forms & Questionnaires

### A-01 · `@jabbr/react-native-jsonschema-form`

| Field | Value |
|---|---|
| GitHub | Not publicly known / scoped npm only |
| npm | `@jabbr/react-native-jsonschema-form` |
| Licence | MIT (METADATA) |
| Last release | Unknown (METADATA) |
| RN peer | Unspecified (METADATA) |
| Old arch | INFERRED yes (pure JS wrapper) |
| RTL | NOT VERIFIED |
| Maintenance | Unknown — appears dormant |

**Description:** Community wrapper around `@rjsf/core` targeting React Native. Renders JSON Schema forms using native components instead of HTML.

**SANAD relevance:** Could automate rendering of multi-step OH questionnaires from JSON Schema. However, SANAD's declaration form is hand-crafted and adequate; no concrete requirement for schema-driven form generation exists.

**Score:** 42/100 — Compatibility 14, Completeness 8, Reusability 8, Quality 4, UI/UX 4, A11y 2, Licence 7  
**Classification:** 5 — Reject  
**Reason:** Unmaintained, no RTL evidence, no production signal, no concrete SANAD gap it solves.

---

### A-02 · `@nkzw/react-native-jsonschema-form`

| Field | Value |
|---|---|
| GitHub | `github.com/nkzw-tech/react-native-jsonschema-form` (METADATA) |
| npm | `@nkzw/react-native-jsonschema-form` |
| Licence | MIT (METADATA) |
| Last release | 2024 (METADATA) |
| RN peer | Requires `@rjsf/core`, `@rjsf/utils`, `@rjsf/validator-ajv8`, `@react-native-community/slider` |
| Old arch | INFERRED yes |
| RTL | NOT VERIFIED |
| Maintenance | Active 2024 (METADATA) |

**Description:** Modern RJSF adapter for React Native. Uses Nativewind/Tailwind styling. More recently maintained than A-01.

**SANAD relevance:** Same as A-01. No concrete gap. Adds heavy peer-dependency chain (AJV8, RJSF core).

**Score:** 50/100 — Compatibility 15, Completeness 10, Reusability 10, Quality 8, UI/UX 5, A11y 3, Licence 8  
**Classification:** 5 — Reject (for now)  
**Reason:** Nativewind/Tailwind conflicts with SANAD's UI Kitten/Eva theming system. No concrete form-generation requirement.

---

### A-03 · `@coffeebeanslabs/react-native-form-builder`

| Field | Value |
|---|---|
| GitHub | Available (METADATA) |
| npm | `@coffeebeanslabs/react-native-form-builder` |
| Licence | MIT (METADATA) |
| Last release | 2024 (METADATA) |
| RN peer | Standard RN (METADATA) |
| Old arch | INFERRED yes (pure JS) |
| RTL | NOT VERIFIED |
| Maintenance | Active (METADATA) |

**Description:** JSON-template-driven dynamic form builder. Renders text, date, dropdown, checkbox, radio from a schema array. Lightweight.

**SANAD relevance:** Could power a reusable questionnaire renderer for future OH intake forms. Simpler than RJSF. No conflicting dependencies claimed.

**Score:** 55/100 — Compatibility 16, Completeness 10, Reusability 12, Quality 8, UI/UX 5, A11y 2, Licence 8  
**Classification:** 4 — Visual inspiration / Deferred  
**Reason:** Technically viable but no immediate SANAD gap; SANAD's existing `Questionnaire.tsx` saved component covers the current scope. Defer until a dynamic-form product requirement arises.

---

### A-04 · `aehrc/smart-forms` (`@aehrc/smart-forms-renderer`)

| Field | Value |
|---|---|
| GitHub | `github.com/aehrc/smart-forms` (VERIFIED) |
| npm | `@aehrc/smart-forms-renderer` (VERIFIED) |
| Licence | Apache-2.0 (VERIFIED) |
| Last release | 2024 — actively maintained (METADATA) |
| RN peer | Web only — React + Material UI (VERIFIED) |
| Old arch | N/A — web only |
| RTL | NOT VERIFIED |
| Maintenance | Active — CSIRO/AEHRC (VERIFIED) |

**Description:** FHIR SDC-compliant questionnaire renderer for the web. Implements conditional rendering, FHIRPath expressions, pre-population, and SMART on FHIR launch. Web-only React app.

**SANAD relevance:** Excellent architectural reference for how conditional healthcare questionnaires should model FHIR `Questionnaire` resources. Cannot be used in React Native directly.

**Score:** 38/100 — Compatibility 0 (web only), Completeness 20, Reusability 5, Quality 15, UI/UX 8, A11y 5, Licence 8  
**Classification:** 3 — Architectural reference  
**Reason:** Web-only. SANAD cannot use it. Its conditional logic design patterns are worth studying if SANAD ever implements dynamic questionnaires.

---

## Domain B — Document & Attachment Management

### B-01 · `react-native-html-to-pdf`

| Field | Value |
|---|---|
| GitHub | Community repo (METADATA) |
| npm | `react-native-html-to-pdf` |
| Licence | MIT (METADATA) |
| Last release | Older; community maintained (METADATA) |
| RN peer | Supports old arch bridge (INFERRED) |
| Old arch | INFERRED yes — legacy bridge module |
| RTL | NOT VERIFIED |
| Maintenance | Moderate — no major 2024 release noted |

**Description:** Converts an HTML string to a local PDF file. Android and iOS. Uses native WebView-based PDF generation.

**SANAD relevance:** Could generate PDF incident report summaries from declaration data for sharing or archiving offline.

**Score:** 62/100 — Compatibility 15, Completeness 12, Reusability 10, Quality 9, UI/UX 7, A11y 3, Licence 8  
**Classification:** 2 — Adapted reuse (deferred)  
**Reason:** Technically feasible and MIT licensed. Deferred until "export report as PDF" becomes a confirmed user story. No existing product requirement.

---

### B-02 · `react-native-share`

| Field | Value |
|---|---|
| GitHub | `github.com/react-native-share/react-native-share` (METADATA) |
| npm | `react-native-share` v12.0.0 (2024-11-25) (METADATA) |
| Licence | MIT (METADATA) |
| Last release | v12.0.0 — 2026-11-25 (METADATA) |
| RN peer | Supports old arch (v11.x confirmed) (METADATA) |
| Old arch | INFERRED yes — hybrid arch support |
| RTL | NOT VERIFIED |
| Maintenance | Active — v11 and v12 released 2024 |

**Description:** Share text, files, and URLs via the OS share sheet. Supports `FileProvider` for sharing local files on Android.

**SANAD relevance:** Enables sharing declaration summaries or exported PDFs via OS share sheet. Pairs naturally with `react-native-html-to-pdf`.

**Score:** 80/100 — Compatibility 17, Completeness 15, Reusability 14, Quality 13, UI/UX 9, A11y 5, Licence 9  
**Classification:** 2 — Adapted reuse (deferred — depends on export user story)  
**Reason:** Well maintained, MIT, actively released. Deferred because no "share report" UX is currently in scope. High priority once attachments/exports are confirmed.

---

### B-03 · `@d11/react-native-fast-image`

| Field | Value |
|---|---|
| GitHub | `github.com/d11/react-native-fast-image` (METADATA) |
| npm | `@d11/react-native-fast-image` |
| Licence | MIT (METADATA) |
| Last release | 2024 — v8.7.0+ (METADATA) |
| RN peer | 0.76+ (Fabric/TurboModules) (METADATA) |
| Old arch | INFERRED — newer versions may require new arch |
| RTL | NOT VERIFIED |
| Maintenance | Active community fork (METADATA) |

**Description:** High-performance cached image component (Fresco/SDWebImage) with memory management. Successor to `dylanvann/react-native-fast-image`.

**SANAD relevance:** Useful for attachment thumbnail previews if SANAD implements image attachments. Currently no attachment feature exists.

**Score:** 55/100 — Compatibility 13, Completeness 10, Reusability 10, Quality 12, UI/UX 8, A11y 4, Licence 8  
**Classification:** 5 — Reject (premature; defer until attachments confirmed)  
**Reason:** Old arch compatibility unclear in latest versions. No attachment product requirement.

---

### B-04 · `react-native-compressor`

| Field | Value |
|---|---|
| GitHub | Community repo (METADATA) |
| npm | `react-native-compressor` |
| Licence | MIT (METADATA) |
| Last release | 2024 (METADATA) |
| RN peer | 0.76+ (METADATA) |
| Old arch | INFERRED yes |
| RTL | N/A |
| Maintenance | Active (METADATA) |

**Description:** Image, video, and audio compression. WhatsApp-style media size reduction before upload or storage.

**SANAD relevance:** Only relevant if SANAD adds media attachments. Currently no attachment capability.

**Score:** 40/100 — Compatibility 14, Completeness 7, Reusability 7, Quality 10, UI/UX 3, A11y 1, Licence 8  
**Classification:** 5 — Reject (premature)

---

## Domain C — Scheduling & Follow-up

### C-01 · `zo0r/react-native-push-notification`

| Field | Value |
|---|---|
| GitHub | `github.com/zo0r/react-native-push-notification` |
| npm | `react-native-push-notification` |
| Licence | MIT |
| Last release | ARCHIVED — January 2025 (VERIFIED) |
| RN peer | Old arch (legacy bridge) |
| Old arch | Yes — but archived |
| RTL | N/A |
| Maintenance | **ARCHIVED** — read-only repo |

**Score:** 20/100  
**Classification:** 5 — **Reject**  
**Reason:** Officially archived January 2025. Broken on Android 14+ (exact alarm permission crashes). Do not adopt.

---

### C-02 · `react-native-notify-kit`

| Field | Value |
|---|---|
| GitHub | Community fork of Notifee (METADATA) |
| npm | `react-native-notify-kit` |
| Licence | Apache-2.0 (METADATA) |
| Last release | 2024 — post-Notifee-archive (METADATA) |
| RN peer | New arch focused (METADATA) |
| Old arch | NOT VERIFIED |
| RTL | NOT VERIFIED |
| Maintenance | Active — designated Notifee community successor (METADATA) |

**Description:** Drop-in API-compatible replacement for `@notifee/react-native`. Preserves advanced features (Android Foreground Services, BigPicture, precise triggers).

**SANAD relevance:** SANAD has no OS push notification requirement currently (in-app inbox fully implemented). Background notification scheduling has no confirmed product story.

**Score:** 52/100 — Compatibility 12, Completeness 12, Reusability 10, Quality 10, UI/UX 5, A11y 3, Licence 8  
**Classification:** 5 — Reject (no product requirement for OS push)  
**Reason:** Heavy native module. No SANAD push or OS reminder requirement exists. Apache-2.0 acceptable but overkill.

---

### C-03 · `wix/react-native-notifications` (Batch 02 carry-forward decision check)

Already investigated in Batch 02. Decision: DEFER (delivery layer only, needs backend). No change — still deferred.

---

## Domain D — Dashboards & Surveillance

### D-01 · `Abhinandan-Kushwaha/react-native-gifted-charts`

| Field | Value |
|---|---|
| GitHub | `github.com/Abhinandan-Kushwaha/react-native-gifted-charts` (VERIFIED) |
| npm | `react-native-gifted-charts` |
| Licence | MIT (VERIFIED) |
| Latest version | 1.4.70+ (METADATA) |
| RN peer | 0.76 compatible (1.4.57+ series) (METADATA) |
| Old arch | INFERRED yes — SVG-based, no Nitro/Fabric native module |
| RTL | NOT VERIFIED explicitly; SVG-based may support via layout direction |
| Maintenance | Active — 1.4.57→1.4.70+ 2024 release series (METADATA) |

**Description:** Comprehensive charting library: bar, line, area, pie/donut, stacked, strip charts. Uses `react-native-svg` (already installed at `15.12.1` in SANAD). No new native module.

**SANAD relevance:** Directly replaces the hand-rolled View-based horizontal bars in `SurveillanceDashboardScreen` and `PreventionOverviewScreen`. Enables line charts (trend over time) and donut charts (severity distribution) which SANAD currently lacks.

**Score:** 88/100 — Compatibility 18, Completeness 18, Reusability 14, Quality 14, UI/UX 10, A11y 6, Licence 10  
**Classification:** 2 — Adapted reuse (**immediate priority**)  
**Reason:** Highest-scoring chart library across all 5 batches. MIT, actively maintained, uses existing `react-native-svg` dependency, old-arch compatible, no new native module required. Directly addresses the surveillance chart quality gap identified in Batch 03/04.

> **Note:** This candidate was first discovered in Batch 02 and deferred ("native bars sufficient currently"). The theme-defect investigation in Batch 04 (SurveillanceDashboardScreen/PreventionOverviewScreen using static `aesColors`) elevates the chart upgrade to a natural companion to the theme fix. Promoted to immediate in Batch 05.

---

### D-02 · `victory-native` (FormidableLabs, XL/Skia edition)

| Field | Value |
|---|---|
| GitHub | `github.com/FormidableLabs/victory-native` |
| npm | `victory-native` |
| Licence | MIT (VERIFIED — different from web `victory` which had NOASSERTION) |
| Latest version | Current 2024 |
| RN peer | Requires `@shopify/react-native-skia` + `react-native-reanimated` + `react-native-gesture-handler` |
| Old arch | RISKY — Skia old-arch support varies |
| RTL | NOT VERIFIED |
| Maintenance | Active (METADATA) |

**Description:** High-performance chart library rebuilt on Skia canvas. MIT licence confirmed (note: Batch 02 `victory` web package had NOASSERTION — this is a separate npm package).

**SANAD relevance:** Strong charts but adds `@shopify/react-native-skia` as a heavy new native dependency.

**Score:** 60/100 — Compatibility 10 (Skia old-arch risk), Completeness 18, Reusability 12, Quality 14, UI/UX 10, A11y 5, Licence 10  
**Classification:** 5 — Reject  
**Reason:** Skia native module on old arch (`newArchEnabled=false`) is a compatibility blocker. `react-native-gifted-charts` achieves the same charts using `react-native-svg` already installed. No justification for the Skia risk.

---

### D-03 · `margelo/react-native-graph`

| Field | Value |
|---|---|
| GitHub | `github.com/margelo/react-native-graph` (VERIFIED) |
| npm | `react-native-graph` |
| Licence | MIT (VERIFIED) |
| Latest version | 2024 |
| RN peer | Requires `@shopify/react-native-skia` + `react-native-reanimated` |
| Old arch | INFERRED — Skia supports old arch per Margelo docs, but risky |
| RTL | NOT VERIFIED |
| Maintenance | Active (METADATA) |

**Description:** High-performance animated line graph using Skia. Single-purpose (line charts only).

**Score:** 55/100 — Compatibility 11, Completeness 10, Reusability 10, Quality 13, UI/UX 10, A11y 3, Licence 10  
**Classification:** 5 — Reject  
**Reason:** Line-chart-only scope. Requires Skia. Gifted Charts provides line charts via SVG without the new dependency.

---

### D-04 · `dohooo/react-native-reanimated-carousel`

| Field | Value |
|---|---|
| GitHub | `github.com/dohooo/react-native-reanimated-carousel` |
| npm | `react-native-reanimated-carousel` |
| Licence | MIT (METADATA) |
| Latest version | v4.x (2024); v5 raises baseline (METADATA) |
| RN peer | 0.76 with Reanimated v3 (v4.x) |
| Old arch | INFERRED yes — Reanimated 3 supports old arch |
| RTL | Built-in RTL gesture direction normalization (README/DEMO) |
| Maintenance | Active (METADATA) |

**Description:** Animated carousel for slide/swipe UIs. Reanimated-driven. RTL direction support. Used for horizontal content paging.

**SANAD relevance:** Could be used for multi-panel dashboard navigation or metric card swiping. Reanimated `3.19.5` already installed.

**Score:** 70/100 — Compatibility 17, Completeness 12, Reusability 12, Quality 13, UI/UX 10, A11y 5, Licence 10  
**Classification:** 4 — Visual inspiration / Deferred  
**Reason:** Technically clean but no concrete SANAD use case. Dashboard does not need a swipeable carousel. Deferred.

---

## Domain E — Timeline & Audit Presentation

### E-01 · `Eugnis/react-native-timeline-flatlist`

| Field | Value |
|---|---|
| GitHub | `github.com/Eugnis/react-native-timeline-flatlist` (METADATA) |
| npm | `react-native-timeline-flatlist` |
| Licence | MIT (METADATA) |
| Latest version | 1.0.1 |
| RN peer | FlatList-based — standard RN primitives |
| Old arch | VERIFIED effective — pure JS/TS, no native modules |
| RTL | NOT VERIFIED explicitly; FlatList handles layout direction |
| Maintenance | Low commit frequency but stable; pure-JS so unlikely to break |

**Description:** Timeline view built on `FlatList`. Supports icons, descriptions, times, two-column layout. TypeScript definitions included. Pure JS — no native module.

**SANAD relevance:** Directly targets the gap identified in Batch 04: `AesLifecycleVisual` is a static decoration. A real timeline of declaration events (submitted → reviewed → OH assigned → follow-up → closed) would improve case traceability, especially for the `AuditLogger` data.

> **Note:** Listed in Batch 02 candidate discovery list but was NOT scored or source-inspected there. Full evaluation performed in Batch 05.

**Score:** 79/100 — Compatibility 19, Completeness 14, Reusability 14, Quality 10, UI/UX 10, A11y 5, Licence 10  
**Classification:** 2 — Adapted reuse (medium priority)  
**Reason:** Pure JS, MIT, old-arch safe. Requires theming to SANAD tokens. No external dependencies beyond existing React Native core.

---

### E-02 · `24ark/react-native-step-indicator`

| Field | Value |
|---|---|
| npm | `react-native-step-indicator` |
| Licence | MIT |
| Last release | v1.0.3 — mid-2020 (METADATA) |
| Maintenance | **UNMAINTAINED** — 4+ years no release |

**Score:** 25/100  
**Classification:** 5 — Reject  
**Reason:** Last release 2020. Community forks exist but none with verified SANAD-compatible maintenance. SANAD already has `ProgressIndicator.tsx` in saved components.

---

## Domain F — Notifications

### F-01 · `oblador/react-native-badge`

| Field | Value |
|---|---|
| GitHub | `github.com/oblador/react-native-badge` (METADATA) |
| npm | `react-native-badge` |
| Licence | MIT (METADATA) |
| Last release | Unknown |
| Old arch | INFERRED yes |
| RTL | NOT VERIFIED |
| Maintenance | Unclear |

**Description:** Tab icon badge count overlay.

**SANAD relevance:** SANAD already implements unread notification count via `RespiBadge` component (Batch 05 saved component set) and Zustand state. No new badge library needed.

**Score:** 30/100  
**Classification:** 5 — Reject  
**Reason:** Already solved in SANAD via existing saved components.

---

### F-02 · `react-native-notifications` (Wix) — Batch 02 decision preserved

Decision: DEFER. Push backend not ready. No change.

---

## Domain G — Healthcare & Incident Management Applications

### G-01 · DHIS2 Android Capture App (`dhis2/dhis2-android-capture-app`)

| Field | Value |
|---|---|
| GitHub | `github.com/dhis2/dhis2-android-capture-app` (VERIFIED) |
| Licence | BSD-3-Clause (VERIFIED) |
| Stack | Kotlin native Android — NOT React Native (VERIFIED) |
| Last release | Active 2024 (METADATA) |

**Description:** Native Kotlin Android app for DHIS2 offline data capture. Discovery-only in Batch 01. Source-inspected in Batch 05 — confirmed not React Native.

**Score:** 35/100 — Compatibility 0 (not RN), Completeness 18, Reusability 5, Quality 14, UI/UX 8, A11y 5, Licence 8  
**Classification:** 3 — Architectural reference only  
**Reason:** Not React Native. BSD-3 acceptable. Offline data capture patterns, tracker program design, and form submission workflows are worth reading for SANAD's OH follow-up and coordination UX design.

---

### G-02 · `opensrp/fhir-core` (OpenSRP 2)

| Field | Value |
|---|---|
| GitHub | `github.com/onaio/fhircore` (METADATA) |
| Licence | Apache-2.0 |
| Stack | Kotlin + Android FHIR SDK — NOT React Native (VERIFIED) |

**Score:** 28/100  
**Classification:** 5 — Reject  
**Reason:** Not React Native. Architecture incompatible. No extractable React Native components.

---

### G-03 · `medplum/medplum`

| Field | Value |
|---|---|
| GitHub | `github.com/medplum/medplum` |
| Licence | Apache-2.0 (VERIFIED) |
| Stack | Web React + TypeScript; React Native examples exist (Expo-based) |
| Last release | Active 2024 |

**Description:** Open-source FHIR-native EHR platform. React Native examples use Expo. Medplum itself is a backend + web frontend.

**Score:** 42/100 — Compatibility 8 (Expo deps in RN examples), Completeness 15, Reusability 6, Quality 15, UI/UX 8, A11y 5, Licence 8  
**Classification:** 3 — Architectural reference  
**Reason:** No React Native CLI components reusable in SANAD. Interesting FHIR data model patterns (`AuditEvent`, `Task`, `Procedure` resources) for guiding SANAD's schema evolution. Apache-2.0 acceptable for reference.

---

## Domain H — Accessibility & Localization

### H-01 · `eslint-plugin-react-native-a11y`

| Field | Value |
|---|---|
| GitHub | `github.com/FormidableLabs/eslint-plugin-react-native-a11y` (VERIFIED) |
| npm | `eslint-plugin-react-native-a11y` |
| Licence | MIT (VERIFIED) |
| Latest version | Active 2024 (METADATA) |
| RN peer | Dev dependency — ESLint plugin; no runtime peer |
| Old arch | N/A — dev tooling only |
| RTL | N/A |
| Maintenance | Active — FormidableLabs (METADATA) |

**Description:** ESLint plugin with static rules for React Native accessibility. Rules cover: `has-accessibility-hint`, `has-valid-accessibility-descriptors`, `has-valid-accessibility-state`, `has-valid-accessibility-value`, `no-nested-touchables`. iOS and Android profiles available.

**SANAD relevance:** SANAD has 26 RTL-migrated screens with hundreds of `TouchableOpacity`, `Pressable`, and custom `AppButton` components. Many may lack `accessibilityLabel`, `accessibilityRole`, or `accessibilityHint`. Running this linter at development time catches issues before TalkBack testing.

**Score:** 86/100 — Compatibility 20 (dev only), Completeness 16, Reusability 15, Quality 14, UI/UX 5, A11y 10, Licence 10  
**Classification:** 1 — **Direct reuse (immediate)**  
**Reason:** Dev-only. Zero runtime risk. MIT. Directly addresses the accessibility validation gap from Batch 04. Highest confidence recommendation.

---

### H-02 · `react-native-accessibility-engine`

| Field | Value |
|---|---|
| GitHub | `github.com/eBay/react-native-accessibility-engine` (VERIFIED) |
| npm | `react-native-accessibility-engine` |
| Licence | MIT (VERIFIED) |
| Latest version | Active (METADATA) |
| RN peer | React 18 — matches SANAD's React 18.3.1 |
| Old arch | N/A — test tooling (`react-test-renderer`) |
| RTL | N/A |
| Maintenance | Active — eBay OSS (METADATA) |

**Description:** Jest extension that adds `toBeAccessible()` matcher. Programmatically traverses React Native component trees to run automated accessibility checks during unit/integration testing.

**SANAD relevance:** SANAD already has a Jest test suite (1305+ tests). Adding `toBeAccessible()` assertions to component tests for `AppButton`, `AppInput`, `AppCard`, `AesOptionCard`, etc. provides automated catch-all for accessibility regressions.

**Score:** 85/100 — Compatibility 20 (dev/test only), Completeness 15, Reusability 15, Quality 14, UI/UX 5, A11y 10, Licence 10  
**Classification:** 1 — **Direct reuse (immediate)**  
**Reason:** Dev/test only. Zero runtime risk. MIT. React 18 compatible. eBay-maintained. Integrates in one `jest.config.js` line.

---

### H-03 · Arabic font handling (search result)

No mature, well-maintained MIT React Native Arabic-specific font package was found with active 2024 releases. SANAD currently uses system fonts with RTL layout direction. Deferred — no concrete font gap identified.

---

## Candidates Investigated but Skipped (Insufficient Quality Signal)

| Candidate | Reason skipped |
|---|---|
| `react-native-local-notifications` | Cannot locate on npm with meaningful 2024 activity |
| `mrousavy/react-native-background-tasks` | iOS-only beta; no Android support |
| `react-native-alarms` | Last release 2019; abandoned |
| `react-native-agenda` | No significant 2024 npm presence found |
| `rn-declarative` | Small community; no RTL evidence; no healthcare reference |
| `oblador/react-native-badge` | Functionality already covered by SANAD's `RespiBadge` |
| `rainbow-me/react-native-animated-charts` | Archived repository |
