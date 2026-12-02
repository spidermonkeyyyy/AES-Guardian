# SANAD Component Integration — Master Roadmap

## Planning guardrails

This roadmap uses the verified 125-folder inventory and current SANAD source, not visual novelty. Preserve React Native CLI/TypeScript, UI Kitten/Eva, AppText/AppTextInput, AppIcon/Hugeicons, existing theme and locale/RTL helpers, navigation, role permissions, and local SQLite. Keep declaration, OH follow-up and CAPA state machines distinct. Use synthetic data only. Do not add clinical advice/scoring, cloud sync, real worker/patient data, or cross-role exposure. No new batch numbering is assigned.

**Immediate recommendation: two candidates only.** Other candidates are deferred or reference-only because current SANAD screens already provide the behavior, prerequisites are undefined, or no measurable task is improved.

## Wave 1 — Interaction and UI foundations

| Component | Current state | Disposition / gate |
|---|---|---|
| `clinical-toast` | Integrated and accepted | AesToast/provider and selected result call sites exist; do not add another provider. |
| `alert-dialog` | Integrated and accepted | AesConfirmDialog is integrated only for Notification Centre mark-all-read; retain native alerts for sensitive/clinical/governance decisions. |
| `alert`, `empty-state` | Integrated and accepted | Existing SANAD families are exported and tested; no parallel primitives. |
| `banner` | Deferred | Existing SANAD Alert covers notice semantics; reopen only for a distinct persistent-notice requirement. |
| `badge` | Deferred | AesStatusBadge is established; count badge only if a real unread-count placement is approved. |
| `connection-banner` | Deferred | Requires a truthful local connection-state source; no cloud/offline-sync implication. |
| `swipeable-list-item` | Deferred | Keep visible accessible buttons; gesture actions need explicit value, RTL and accessible alternatives. |
| `swipe-confirm` | Rejected for current scope | Gesture cannot be the sole route to consequential actions; prior exclusion and unresolved license provenance remain. |
| `back-to-bottom-button`, `theme-switch` | Deferred | Reconsider only with measured long-list need or approved persisted appearance preference. |

## Wave 2 — Assessment and input

### Recommended group: safer date entry and local search

#### 1. `date-picker` — High priority, ready for integration

- **Source:** `date-picker\sanad-adapted\index.tsx`, catalogue #17.
- **Targets:** Date-only fields in `DeclarationFormScreen.tsx` and `OhFollowUpEventScreen.tsx`; surveillance date filters are optional later scope.
- **Benefit/equivalent:** Reduce format-entry errors. Current equivalent is `AppTextInput` plus custom validation; no reusable date selection exists.
- **Adaptation/dependencies:** Reconcile imports with installed RN 0.76.9 before implementation; reuse a compatible installed primitive where possible. Do not add dependencies without a separate blocker/approval. Preserve stored date representation; do not invent date limits or infer clinical urgency.
- **Localization/RTL:** FR/EN/AR labels and month/day strings; dynamic RTL; verify calendar assumptions against stored values; no silent date migration.
- **Accessibility:** Announce current/selected dates; accessible grid/navigation; keyboard/back dismissal; minimum 48dp controls and text-entry fallback.
- **Security, roles, offline:** Preserve existing authorization and local SQLite writes; no network calendar or extra personal data.
- **Tests:** Invalid/valid/boundary dates, leap day, timezone/date-only stability, cancel/confirm, FR/EN/AR, RTL, theme, reduced motion if used, accessibility, draft persistence, follow-up submission and role denial.
- **Grouping/prerequisite:** First assessment-input implementation group; review source imports and current date validation first.

#### 2. `search-bar` — Medium priority, ready for integration

- **Source:** `search-bar\sanad-adapted\index.tsx`, catalogue #22.
- **Targets:** Choose one local list—`DeclarationListScreen.tsx` or `NotificationCentreScreen.tsx`—after confirming the user task. `HelpGlossaryScreen.tsx` already has localized in-memory search and is not the reason to adopt this component.
- **Benefit/equivalent:** Find an already-visible local record. Current equivalent is generic `AppTextInput`; lists lack a shared reusable search control.
- **Adaptation/dependencies:** Filter only the records already returned to the authorized screen. Do not search raw internal IDs, hidden fields, or store query history. Reuse app typography/icons/theme; no upstream framework dependencies.
- **Localization/RTL:** Localized label, placeholder and clear action; Arabic input and dynamic RTL; language-aware matching where supported.
- **Accessibility:** Named input; 48dp clear target; stable focus order; avoid announcing every keystroke.
- **Security, roles, offline:** Local SQLite/in-memory filtering after existing authorization; no network, telemetry or wider data query.
- **Tests:** Match/no-match/clear, role-scoped results, case/diacritic/Arabic behavior, FR/EN/AR, RTL, empty/loading states, accessibility and unchanged navigation/actions.
- **Grouping/prerequisite:** Second input group; select one list and prove no record outside that role's query is reachable.

### Conditional controls — not immediate recommendations

`select`, `combobox`, `autocomplete`, `checkbox`, `radio`, `form-control`, `input`, `textarea` and `label` require app-specific adaptation. Existing `AppTextInput`, questionnaire primitives and domain controls already cover much of this space. No authoritative department catalogue or new controlled field vocabulary was found; do not convert free-text `department_code` into invented options. Reconsider only after domain owners define allowed values and persistence semantics. Preserve validation, permissions, accessibility, touch size, RTL and offline operation.

## Wave 3 — Data presentation and polish

No immediate Wave 3 integration is recommended.

| Candidate/reference | Current SANAD evidence | Decision / prerequisite |
|---|---|---|
| `charts` | Surveillance already renders role-filtered aggregate KPI/distribution views. | Defer; compare only against documented accessibility/maintenance gaps. Never add fabricated metrics or clinical scores. |
| `data-table` / `table` | No distinct aggregate table task is established. | Defer until a role-authorized report/table use case exists; do not expose identified records. |
| `incident-timeline` | OH detail already shows dated event cards and gates private events to `oh_professional`; declaration detail has review history. | Defer until a timeline demonstrably improves review without changing access or exposing notes/identities. |
| `skeleton` | Existing loading/error states are explicit; no measured latency/layout shift issue was established. | Defer until UX evidence supports placeholders; keep loading truthful and non-interactive. |
| `animated-number`, `stat-card` | Existing DashboardMetricCard, CircleProgress and aggregate views already communicate counts. | No adoption now; avoid decorative motion or duplicate cards. |
| `accordion`, `collapsible`, `expandable-view`, `segmented-control`, `chip` | Help/Glossary and prevention filters already use expandable sections, tabs and chips. | Keep current behavior; consolidate only for an evidenced accessibility/maintenance benefit, not a broad redesign. |

## Order and release gates

1. Review date-only selection for one existing field; preserve stored semantics and current validation.
2. Add one role-safe local search surface to the list chosen by validated need.
3. Reassess conditional candidates only after focused tests and role/RTL/accessibility validation. No Android/device acceptance follows from this audit.

No dependency additions, broad redesign, duplicate provider, new navigation, onboarding animation, bottom sheet, swipe-confirm or theme-switch integration is authorized by this audit.
