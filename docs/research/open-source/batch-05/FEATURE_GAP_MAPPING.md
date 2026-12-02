# Batch 05 — Feature Gap Mapping

**Purpose:** Map identified SANAD functionality gaps to candidate solutions from Batches 01–05.

---

## Gap Register

| ID | Gap | Severity | Current State | Best Candidate(s) | Batch |
|---|---|---|---|---|---|
| G-01 | Surveillance/Prevention screens use static `aesColors` instead of live `useTheme()` | **HIGH** — dark-mode broken | `SurveillanceDashboardScreen`, `PreventionOverviewScreen` | Internal fix (no library needed) | B04 |
| G-02 | No line/pie/donut charts | **MEDIUM** | View-based horizontal bars only | `react-native-gifted-charts` | B05 |
| G-03 | Declaration date uses UTC ISO slicing (timezone bug) | **MEDIUM** | Manual text input `YYYY-MM-DD` | `@react-native-community/datetimepicker` | B02 |
| G-04 | No accessibility linting at build time | **MEDIUM** | No ESLint a11y rules | `eslint-plugin-react-native-a11y` | B05 |
| G-05 | No automated a11y assertions in test suite | **MEDIUM** | Manual review only | `react-native-accessibility-engine` | B05 |
| G-06 | `AesLifecycleVisual` is static decoration only | **LOW** | Static visual, no interaction | `react-native-timeline-flatlist` | B05 |
| G-07 | No follow-up appointment scheduling UI | **LOW** | Manual date text entry | `wix/react-native-calendars` (deferred) | B02 |
| G-08 | No report export / sharing capability | **LOW** | No export feature | `react-native-share` + `react-native-html-to-pdf` | B05 |
| G-09 | No OS-level push or scheduled reminders | **LOW** | In-app inbox only | No suitable candidate — no product req | — |
| G-10 | No document/image attachments | **LOW** | No attachment feature | `react-native-image-picker` (deferred) | B02 |
| G-11 | No dynamic/conditional form engine | **LOW** | Hardcoded 5-step wizard | `react-hook-form` (deferred) / `@coffeebeanslabs/react-native-form-builder` | B02/B05 |
| G-12 | TalkBack not device-tested | **MEDIUM** | RTL layout migrated; TalkBack not validated | Manual testing + H-01/H-02 tooling | B05 |

---

## Gap-Candidate Matrix

### G-01 — Theme defect in Surveillance/Prevention screens

**Prerequisite for:** G-02 (chart upgrade), since chart tokens must use the same live theme system.

| Candidate | Classification | Available now? |
|---|---|---|
| Internal theme migration (`useTheme()` replacement of `aesColors`) | No library needed | Yes — engineering task |

**Files affected:**  
- `src/screens/aes/SurveillanceDashboardScreen.tsx`  
- `src/screens/aes/PreventionOverviewScreen.tsx`  
- Any component using `aesColors` imported from `src/theme/aesColors.ts`

---

### G-02 — No line/pie/donut charts

| Candidate | Score | Licence | Classification | Note |
|---|---|---|---|---|
| `react-native-gifted-charts` | 88 | MIT | Adapted reuse — **immediate** | Uses existing react-native-svg |
| `victory-native` (XL/Skia) | 60 | MIT | Reject | Skia old-arch risk |
| `margelo/react-native-graph` | 55 | MIT | Reject | Skia + line-only |
| `react-native-chart-kit` | — | MIT | Reject | Incompatible peers (B02) |

**Gap closure:** `react-native-gifted-charts` closes this gap fully. Prerequisite: G-01 theme fix.

---

### G-03 — Declaration date timezone risk

| Candidate | Score | Licence | Classification | Note |
|---|---|---|---|---|
| `@react-native-community/datetimepicker` | 89 | MIT | Deferred | Best option when usability issue confirmed |
| `henninghall/react-native-date-picker` | 85 | MIT | Deferred | Alternative |
| `react-native-paper-dates` | 87 | MIT | Deferred | Paper dependency required |

**Gap closure:** Deferred. The UTC ISO slicing issue has not caused a confirmed user-reported defect. Prototype `@react-native-community/datetimepicker` when date accuracy becomes a user priority.

---

### G-04 — No accessibility linting

| Candidate | Score | Licence | Classification | Note |
|---|---|---|---|---|
| `eslint-plugin-react-native-a11y` | 86 | MIT | Direct reuse — **immediate** | Dev only, zero risk |

**Gap closure:** Full closure. Add to `.eslintrc.js` in one line. Runs on all 26 screens automatically.

---

### G-05 — No automated a11y assertions in tests

| Candidate | Score | Licence | Classification | Note |
|---|---|---|---|---|
| `react-native-accessibility-engine` | 85 | MIT | Direct reuse — **immediate** | Test-only, React 18 compatible |

**Gap closure:** Partial closure. Automated tree assertions supplement but do not replace device testing (G-12).

---

### G-06 — Static AES lifecycle visual

| Candidate | Score | Licence | Classification | Note |
|---|---|---|---|---|
| `react-native-timeline-flatlist` | 79 | MIT | Adapted reuse — medium priority | Pure JS, no native module |
| `24ark/react-native-step-indicator` | 25 | MIT | Reject — unmaintained | — |

**Gap closure:** `react-native-timeline-flatlist` closes this gap. Requires SANAD-themed wrapper component `AesEventTimeline`.

---

### G-07 — No appointment scheduling UI

| Candidate | Score | Licence | Classification | Note |
|---|---|---|---|---|
| `wix/react-native-calendars` | 87 | MIT | Deferred — no product req confirmed | — |

---

### G-08 — No report export/sharing

| Candidate | Score | Licence | Classification | Note |
|---|---|---|---|---|
| `react-native-share` | 80 | MIT | Adapted reuse — deferred | Needs export user story |
| `react-native-html-to-pdf` | 62 | MIT | Adapted reuse — deferred | PDF generation companion |

---

### G-10 — No document/image attachments

| Candidate | Score | Licence | Classification | Note |
|---|---|---|---|---|
| `react-native-image-picker` | 86 | MIT | Deferred (B02) | No product req |
| `react-native-compressor` | 40 | MIT | Reject (premature) | — |
| `@d11/react-native-fast-image` | 55 | MIT | Reject (premature) | — |

---

### G-11 — No dynamic/conditional form engine

| Candidate | Score | Licence | Classification | Note |
|---|---|---|---|---|
| `react-hook-form` | 92 | MIT | Deferred (B02) | No wizard defect confirmed |
| `@coffeebeanslabs/react-native-form-builder` | 55 | MIT | Deferred (B05) | Simpler option |
| `@nkzw/react-native-jsonschema-form` | 50 | MIT | Reject | NativeWind conflicts |
| `aehrc/smart-forms` | 38 | Apache-2.0 | Arch ref — web only | Cannot use |

---

### G-12 — TalkBack not device-tested

No library covers this gap — requires a physical Android device running TalkBack or an emulator with TalkBack enabled. The a11y linting tools (G-04, G-05) catch static issues but cannot replace device testing.

**Recommendation:** After implementing G-04 and G-05, run a TalkBack accessibility audit on the 5 most-used screens: `AesDeclarationScreen` (step 1), `AesReviewQueueScreen`, `SurveillanceDashboardScreen`, `NotificationsScreen`, `PreventionOverviewScreen`.
