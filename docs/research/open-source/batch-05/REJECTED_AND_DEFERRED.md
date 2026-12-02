# Batch 05 — Rejected and Deferred Candidates

---

## Rejected Candidates

### From Batch 05

| Candidate | npm / Repo | Licence | Score | Rejection Reason |
|---|---|---|---|---|
| `@jabbr/react-native-jsonschema-form` | npm | MIT | 42 | Unmaintained, no RTL, no concrete gap |
| `@nkzw/react-native-jsonschema-form` | npm | MIT | 50 | NativeWind conflicts UI Kitten/Eva theming |
| `victory-native` (XL/Skia) | npm | MIT | 60 | Requires `@shopify/react-native-skia` — old-arch risk blocker |
| `margelo/react-native-graph` | GitHub | MIT | 55 | Skia requirement + line-chart-only scope |
| `zo0r/react-native-push-notification` | GitHub/npm | MIT | 20 | ARCHIVED January 2025 — do not adopt |
| `react-native-notify-kit` | npm | Apache-2.0 | 52 | No OS push product requirement; heavy native module |
| `opensrp/fhir-core` | GitHub | Apache-2.0 | 28 | Kotlin/Android native — not React Native |
| `aehrc/smart-forms` | GitHub | Apache-2.0 | 38 | Web-only React (Material UI) — not React Native |
| `DHIS2 Android Capture` | GitHub | BSD-3 | 35 | Kotlin native — not React Native |
| `medplum/medplum` | GitHub | Apache-2.0 | 42 | Server-required FHIR platform; Expo deps in RN examples |
| `24ark/react-native-step-indicator` | npm | MIT | 25 | Last release 2020 — unmaintained |
| `oblador/react-native-badge` | GitHub | MIT | 30 | Already solved by SANAD's `RespiBadge` component |
| `react-native-compressor` | npm | MIT | 40 | No attachment feature in SANAD; premature |
| `@d11/react-native-fast-image` | GitHub | MIT | 55 | Old-arch unclear in latest versions; no attachment req |
| `B-03 dylanvann/react-native-fast-image` (original) | GitHub | MIT | 15 | Stale; superseded by d11 fork |

### From Previous Batches (Preserved Rejections)

| Candidate | Batch | Rejection Reason |
|---|---|---|
| `luko13/expo-sqlite-offline-sync` | B01 | Expo dependency |
| `Osama1916/wyxan-field-reports` | B01 | No licence |
| `bietkul/react-native-form-builder` | B01 | Legacy/stale |
| `gluestack-ui` | B02 | NOASSERTION licence |
| `NativeBase` | B02 | EOL signals |
| `formik` | B02 | Inferior to RHF |
| `react-native-chart-kit` | B02 | Incompatible peers (React≥19.1/RN≥0.81) |
| `FormidableLabs/victory` (web) | B02 | NOASSERTION licence |
| `JesperLekland/react-native-svg-charts` | B02 | Stale |
| `invertase/notifee` | B02 | ARCHIVED |
| `lucasferreira/react-native-flash-message` | B02 | ARCHIVED |
| `itinance/react-native-fs` | B02 | Stale |
| `rainbow-me/react-native-animated-charts` | B05 search | ARCHIVED |

---

## Deferred Candidates

Deferred candidates are not rejected — they are technically feasible but lack a confirmed product requirement or an identified SANAD defect to fix. They should be re-evaluated when their trigger condition is met.

| Candidate | Score | Trigger to Activate | First Investigated |
|---|---|---|---|
| `@react-native-community/datetimepicker` | 89 | Date accuracy user report OR date UX confirmed as requirement | B02 |
| `henninghall/react-native-date-picker` | 85 | Same as above | B02 |
| `react-native-paper-dates` | 87 | Same as above | B02 |
| `wix/react-native-calendars` | 87 | "Schedule follow-up appointment" UI confirmed as user story | B02 |
| `react-hook-form` | 92 | Demonstrated wizard defect OR dynamic form requirement | B02 |
| `@gorhom/bottom-sheet` | 91 | Concrete workflow requiring a bottom sheet (filter panel, detail sheet) | B02 |
| `react-native-share` | 80 | "Export/share incident report" confirmed as user story | B05 |
| `react-native-html-to-pdf` | 62 | Same as above (companion to react-native-share) | B05 |
| `react-native-reanimated-carousel` | 70 | Dashboard multi-panel navigation requirement | B05 |
| `@coffeebeanslabs/react-native-form-builder` | 55 | Dynamic form-generation product requirement | B05 |
| `react-native-image-picker` | 86 | Attachment feature confirmed in product scope | B02 |
| `bamlab/react-native-image-resizer` | — | Same as above | B02 |
| `react-native-documents/document-picker` | — | Same as above | B02 |
| `zoontek/react-native-localize` | — | Locale detection requirement | B02 |
| `i18next/react-i18next` | — | Multi-language form labels requirement | B02 |
| `wix/react-native-notifications` | — | OS push backend ready | B02 |
| `Amoc73/tasker` | 78 | Task assignment UI confirmed | B01 |

---

## Special Classification: Architectural References

These are not rejected (not usable as libraries) but are valuable reading for SANAD design decisions:

| Application | Licence | Value |
|---|---|---|
| `dimagi/commcare-android` | Apache-2.0 | Offline-first form design, submission queue patterns |
| `dhis2/dhis2-android-capture-app` | BSD-3 | Offline data capture, tracker program design, form submission |
| `medplum/medplum` | Apache-2.0 | FHIR data model: `AuditEvent`, `Task`, `Procedure` resources |
| `aehrc/smart-forms` | Apache-2.0 | FHIR SDC conditional questionnaire patterns |
| Expensify/App | MIT | Navigation, offline sync patterns |
| mattermost/mattermost-mobile | MIT | Offline messaging, role-scoped UX |
