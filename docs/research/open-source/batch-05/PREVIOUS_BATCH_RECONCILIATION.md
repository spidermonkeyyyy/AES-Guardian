# Batch 05 — Previous Batch Reconciliation

**Purpose:** Complete consolidated register of all candidates from Batches 01–04, with batch reference, scores, decisions, and preservation status entering Batch 05.

---

## Legend

| Column | Meaning |
|---|---|
| Batch | First batch in which the candidate was investigated |
| Score | 100-point score assigned (0 = not scored in that batch) |
| Decision | Decision at time of last evaluation |
| Batch 05 status | Whether Batch 05 changes the decision |

---

## Batch 01 — 2026-11-23 (50 candidates)

### Scored / Source-Inspected (Batch 01)

| Candidate | Repo | Licence | Score | Decision | B05 Status |
|---|---|---|---|---|---|
| `luko13/expo-sqlite-offline-sync` | GitHub | MIT | 90 | Reject — Expo dependency | Unchanged |
| `Osama1916/wyxan-field-reports` | GitHub | None found | 84 | Reject — no licence | Unchanged |
| `dimagi/commcare-android` | GitHub | Apache-2.0 | 82 | Arch reference | Unchanged |
| `Amoc73/tasker` | GitHub | MIT | 78 | Deferred | Unchanged |
| `kelvinagyareyeboah/Driftnote` | GitHub | MIT | 76 | Deferred | Unchanged |
| `icrc/openmrs-android-fhir` | GitHub | BSD-3 | 74 | Arch reference | Unchanged |
| `sofiapm/boletim-saude` | GitHub | Unknown | 72 | Deferred | Unchanged |
| `muhammedelnady/qadaa` | GitHub | Unknown | 70 | Deferred | Unchanged |
| `ranjan7kumar/CareFlow` | GitHub | Unknown | 64 | Deferred | Unchanged |
| `bietkul/react-native-form-builder` | GitHub | MIT | 62 | Reject — legacy/stale | Unchanged |

### Discovery-only (Batch 01, not scored)

35 additional candidates were noted in Batch 01 as discovery-only. None have been promoted in Batch 05.

---

## Batch 02 — 2026-11-23 (54 candidates)

### UI Libraries

| Candidate | Licence | Score | Decision | B05 Status |
|---|---|---|---|---|
| `akveo/react-native-ui-kitten` | MIT | 95 | **Keep — canonical UI** | Unchanged |
| `callstack/react-native-paper` v5 | MIT | 92 | Prototype only for specific controls | Unchanged |
| `Shopify/restyle` | MIT | 76 | Deferred | Unchanged |
| `gluestack-ui` | NOASSERTION | — | **Reject — licence blocker** | Unchanged |
| `tamagui` | MIT | 68 | Reject — complexity | Unchanged |
| `react-native-elements` | MIT | 70 | Deferred | Unchanged |
| `NativeBase` | MIT | 65 | Reject — EOL signals | Unchanged |

### Form Libraries

| Candidate | Licence | Score | Decision | B05 Status |
|---|---|---|---|---|
| `react-hook-form` v7.92.0 | MIT | 92 | **Deferred** (no defect in wizard) | Unchanged |
| `formik` | MIT | 72 | Reject — inferior to RHF | Unchanged |
| `hookform/resolvers` | MIT | — | Deferred with RHF | Unchanged |

### Date & Calendar

| Candidate | Licence | Score | Decision | B05 Status |
|---|---|---|---|---|
| `@react-native-community/datetimepicker` | MIT | 89 | **Deferred** — prototype when needed | Unchanged |
| `henninghall/react-native-date-picker` | MIT | 85 | Deferred | Unchanged |
| `mmazzarolo/react-native-modal-datetime-picker` | MIT | 83 | Deferred | Unchanged |
| `web-ridge/react-native-paper-dates` | MIT | 87 | Deferred | Unchanged |
| `wix/react-native-calendars` | MIT | 87 | **Deferred** | Unchanged |

### Charts

| Candidate | Licence | Score | Decision | B05 Status |
|---|---|---|---|---|
| `Abhinandan-Kushwaha/react-native-gifted-charts` | MIT | 85 | Deferred — native bars adequate at time | **PROMOTED to immediate** |
| `react-native-chart-kit` | MIT | — | **Reject — incompatible peers** | Unchanged |
| `FormidableLabs/victory` (web) | NOASSERTION | — | **Reject — licence blocker** | Unchanged |
| `JesperLekland/react-native-svg-charts` | MIT | — | Reject — stale | Unchanged |

### Navigation & Layout

| Candidate | Licence | Score | Decision | B05 Status |
|---|---|---|---|---|
| `@gorhom/bottom-sheet` v5.2.14 | MIT | 91 | **Deferred** — no concrete workflow | Unchanged |
| `callstack/react-native-pager-view` | MIT | — | Deferred | Unchanged |
| `software-mansion/react-native-screens` | MIT | — | Already installed | Unchanged |
| `software-mansion/react-native-svg` | MIT | — | **Already installed** (15.12.1) | Unchanged |

### Notifications

| Candidate | Licence | Score | Decision | B05 Status |
|---|---|---|---|---|
| `invertase/notifee` | — | — | **Reject — ARCHIVED** | Unchanged |
| `wix/react-native-notifications` | MIT | — | Deferred — delivery layer, no backend | Unchanged |
| `calintamas/react-native-toast-message` | MIT | — | Already integrated as `AesToast` | Unchanged |
| `lucasferreira/react-native-flash-message` | MIT | — | Reject — ARCHIVED | Unchanged |

### Documents & Media

| Candidate | Licence | Decision | B05 Status |
|---|---|---|---|
| `WebsiteBeaver/react-native-document-scanner-plugin` | MIT | No action — no product req | Unchanged |
| `react-native-image-picker` | MIT | Deferred | Unchanged |
| `ivpusic/react-native-image-crop-picker` | MIT | Deferred | Unchanged |
| `wonday/react-native-pdf` | MIT | No action | Unchanged |
| `alpha0010/react-native-pdf-viewer` | MIT | No action | Unchanged |
| `YanYuanFE/react-native-signature-canvas` | MIT | No action | Unchanged |
| `itinance/react-native-fs` | MIT | Reject — stale | Unchanged |
| `bamlab/react-native-image-resizer` | MIT | Deferred | Unchanged |
| `react-native-documents/document-picker` | MIT | Deferred | Unchanged |

### Timeline (Batch 02 Discovery only)

| Candidate | Licence | Decision | B05 Status |
|---|---|---|---|
| `Eugnis/react-native-timeline-flatlist` | MIT | Discovery-only in B02; not scored | **Fully evaluated in B05 — score 79, Adapted reuse** |

### Reference Applications

| Candidate | Decision | B05 Status |
|---|---|---|
| Expensify/App | Arch ref — navigation patterns | Unchanged |
| mattermost/mattermost-mobile | Arch ref — offline sync | Unchanged |
| bluesky-social/social-app | Arch ref — performance patterns | Unchanged |
| RocketChat/Rocket.Chat.ReactNative | Arch ref | Unchanged |
| obytes/react-native-template-obytes | Reference | Unchanged |

### Localization

| Candidate | Decision | B05 Status |
|---|---|---|
| `zoontek/react-native-localize` | Deferred | Unchanged |
| `i18next/react-i18next` | Deferred | Unchanged |

### Accessibility (Batch 02)

| Candidate | Decision | B05 Status |
|---|---|---|
| `callstack/react-native-testing-library` | Already standard | Unchanged |

---

## Batch 03 — 2026-11-23 (Feasibility analysis)

No new candidates scored. Key decisions:

| Decision | B05 Status |
|---|---|
| UI Kitten/Eva confirmed as canonical UI provider | Unchanged |
| DateTimePicker prototype deferred | Unchanged |
| No form migration justified | Unchanged |
| Bottom sheet deferred | Unchanged |
| Native SVG bars adequate for current chart scope | **Revisited in B05 — Gifted Charts promoted** |
| No document scanner/PDF without product requirement | Unchanged |

---

## Batch 04 — 2026-11-23 (Accessibility audit + pre-implementation gate)

No new library candidates scored. Key findings affecting Batch 05:

| Finding | B05 Impact |
|---|---|
| `SurveillanceDashboardScreen` uses static `aesColors` (KNOWN DEFECT) | Theme fix is prerequisite to Gifted Charts integration |
| `PreventionOverviewScreen` same defect | Same |
| Accessibility validation first (TalkBack not device-tested) | Drives immediate a11y tooling recommendations |
| Provider: `ThemeContext` → `SanadUiKittenProvider` | Confirmed architecture — no change |
| Implementation gated on user confirmation | Lifted in Batch 05 |

---

## Unresolved Questions Entering Batch 05

1. **Declaration date timezone bug** — UTC ISO slicing risk. No date picker adopted yet. Remains open.
2. **TalkBack device testing** — ESLint a11y plugin (B05 H-01) addresses static checks but device test still needed.
3. **Attachment user story** — Not confirmed. All attachment-related candidates remain deferred.
4. **Push/OS reminders** — Not in product scope. All push libraries remain deferred or rejected.
5. **OH follow-up scheduling UI** — The `wix/react-native-calendars` candidate (B02 score 87) remains deferred. If a "schedule follow-up appointment" UI is confirmed, it becomes the first calendar candidate to prototype.
