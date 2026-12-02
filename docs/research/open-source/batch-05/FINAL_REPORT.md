# Batch 05 — Final Report

**Audit:** SANAD / AES-Guardian Open-Source Integration Opportunity Audit — Batch 05  
**Date:** 2026-11-25  
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`  
**Branch:** `migration/aes-guardian` @ `31b5582f`  
**Status:** Research complete — no implementation executed

---

## 1. Programme Summary

The five-batch open-source audit programme has now concluded its research phase. Across all five batches (Batches 01–05, 2026-11-23 to 2026-11-25), the team investigated **128+ distinct open-source candidates** across all major functional domains relevant to SANAD's occupational-health incident-management mission.

Batch 05 specifically targeted eight domains: forms, document management, scheduling, dashboards, timelines, notifications, healthcare applications, and accessibility/RTL. It covered 28 new candidates, promoting 7 to recommended status and providing a phased implementation roadmap.

---

## 2. SANAD Architecture Confirmed (Batch 05 Baseline)

| Aspect | Confirmed Value |
|---|---|
| React Native | 0.76.9 |
| React | 18.3.1 |
| TypeScript | 5.9.3 |
| Architecture | Old arch (`newArchEnabled=false`) |
| JS Engine | Hermes |
| Database | `@op-engineering/op-sqlite` 11.4.9 (JSI, WAL, FK) |
| State | Zustand 4.5.7 + TanStack Query 5.102.8 |
| UI | UI Kitten 6.2.1 + Eva |
| Navigation | React Navigation 6 (Stack + custom Liquid Glass Tab) |
| Animation | Reanimated 3.19.5 |
| Charting (current) | Native View-based bars |
| SVG | `react-native-svg` 15.12.1 (installed) |
| Localization | Custom `useLocale()` FR/EN/AR, `useLayoutDirection()` |
| Notifications | In-app inbox (fully implemented), no OS push |
| Offline | Fully offline-first; Supabase declared but not used in clinical workflows |
| Roles | 5: exposed_professional, admin_reviewer, oh_professional, quality_staff, tech_admin |
| Screens | 26 screens, all RTL-migrated |

---

## 3. All-Batch Candidate Summary

| Batch | New Candidates | Source-Inspected | Recommended | Rejected | Deferred |
|---|---|---|---|---|---|
| 01 | 50 | 10 | 3 (arch refs) | 7 | 10 |
| 02 | 54 | 26 | 3 (direct/adapted) | 10 | 20+ |
| 03 | 0 (feasibility) | — | — | — | — |
| 04 | 0 (a11y audit) | — | — | — | — |
| 05 | 28 | 18 | 7 | 15 | 8 |
| **Total** | **132+** | **54+** | **13+** | **32+** | **38+** |

---

## 4. Strongest Candidates Across All Batches

| Rank | Candidate | Score | Status |
|---|---|---|---|
| 1 | `react-hook-form` v7.92.0 | 92 | Deferred — no wizard defect confirmed |
| 2 | `callstack/react-native-paper` v5 | 92 | Prototype-only for specific controls |
| 3 | `@gorhom/bottom-sheet` v5.2.14 | 91 | Deferred — no concrete workflow |
| 4 | `@react-native-community/datetimepicker` | 89 | Deferred — no confirmed trigger |
| 5 | `react-native-gifted-charts` | 88 | **Immediate — chart upgrade** |
| 6 | `eslint-plugin-react-native-a11y` | 86 | **Immediate — dev tooling** |
| 7 | `react-native-accessibility-engine` | 85 | **Immediate — dev tooling** |
| 8 | `react-native-share` | 80 | Deferred — pending export user story |
| 9 | `react-native-timeline-flatlist` | 79 | Medium priority — event timeline |

---

## 5. Strongest Five Batch 05 Candidates

| Rank | Candidate | Score | Classification | Immediate? |
|---|---|---|---|---|
| 1 | `react-native-gifted-charts` | 88 | Adapted reuse | Yes (after theme fix) |
| 2 | `eslint-plugin-react-native-a11y` | 86 | Direct reuse | **Yes** |
| 3 | `react-native-accessibility-engine` | 85 | Direct reuse | **Yes** |
| 4 | `react-native-share` | 80 | Adapted reuse | Deferred |
| 5 | `react-native-timeline-flatlist` | 79 | Adapted reuse | Medium priority |

---

## 6. Confirmed SANAD Gaps and Resolution Status

| Gap | Resolution | Wave |
|---|---|---|
| Surveillance/Prevention theme defect (`aesColors` not `useTheme()`) | Internal fix — no library | B (prerequisite) |
| No a11y linting | `eslint-plugin-react-native-a11y` | A (immediate) |
| No automated a11y test assertions | `react-native-accessibility-engine` | A (immediate) |
| No line/pie/donut charts | `react-native-gifted-charts` | C |
| Static lifecycle visual | `react-native-timeline-flatlist` | D |
| Declaration date timezone risk | `@react-native-community/datetimepicker` | F (deferred) |
| No export/share | `react-native-share` + `react-native-html-to-pdf` | E (deferred) |
| TalkBack device testing | Manual testing (no library solution) | Ongoing |
| No appointment scheduling | `wix/react-native-calendars` | Backlog |

---

## 7. What Should NOT Be Done

Based on five batches of research, the following are definitively not recommended:

1. **Replace UI Kitten/Eva** — No candidate library offers a compelling enough advantage to justify a global UI migration. UI Kitten is confirmed canonical.
2. **Add Skia** (`@shopify/react-native-skia`) — Incompatibility risk with `newArchEnabled=false`. Charts can be served by `react-native-gifted-charts` via existing SVG.
3. **Add OS push notifications** — No backend push infrastructure exists. The in-app inbox is complete and working. No product requirement for OS push.
4. **Add a document scanner** — No confirmed attachment product requirement across five batches.
5. **Add a second state manager** — Zustand is well-integrated. TanStack Query handles server-state. No gap.
6. **Add Expo dependencies** — SANAD is React Native CLI. No Expo.
7. **Use FHIR libraries directly** — SANAD's data model is bespoke to AES incident management. FHIR provides useful reference patterns but its resource types (Patient, Encounter) don't map cleanly to SANAD's declaration-review-coordination lifecycle.

---

## 8. Recommended Next Steps (Prioritized)

### Immediate (this sprint)
1. **Wave A.1:** Add `eslint-plugin-react-native-a11y` → run audit → triage findings
2. **Wave A.2:** Add `react-native-accessibility-engine` → add `toBeAccessible()` to component tests
3. **Wave B.1:** Fix `aesColors` → `useTheme()` in `SurveillanceDashboardScreen` and `PreventionOverviewScreen`

### Next sprint
4. **Wave C.1:** Install `react-native-gifted-charts` → create SANAD chart wrappers → upgrade surveillance charts

### Following sprint
5. **Wave D.1:** Install `react-native-timeline-flatlist` → create `AesEventTimeline` → replace static lifecycle visual

### Backlog (pending triggers)
6. Date picker prototype (trigger: date accuracy user story)
7. Report export (trigger: export user story)
8. Calendar scheduling (trigger: appointment scheduling user story)

---

## 9. Research Limitations and Evidence Quality

| Limitation | Impact |
|---|---|
| All research via web search and npm metadata only — no local builds | Old-arch compatibility claims are INFERRED unless otherwise noted |
| RTL/Arabic support claims rely on README/DEMO unless source file found | Actual RTL behaviour must be validated on device |
| Quota exhaustion prevented parallel subagent research; primary agent conducted serial sweep | Discovery breadth slightly narrower than a fully parallel sweep; core domains fully covered |
| No real patient or clinical data used | Compliant with research-only constraint |
| `react-native-svg` peer dependency compatibility with `react-native-gifted-charts` is INFERRED — must verify before PR | Low risk (SVG 15.x is a recent release) |

---

## 10. Preservation Verification

All batch-05 output is documentation only (`docs/research/open-source/batch-05/`). No application source files (`src/`) were modified. No dependencies were installed. No package.json or lockfile was changed. No git commits were staged.

Verification command (run after audit to confirm):
```powershell
Push-Location 'C:\Users\User\Desktop\sure\AES-Guardian-phase0.2'
git status --porcelain | Where-Object { $_ -notmatch '^[?][?] docs/research/open-source/batch-05' -and $_ -match 'src/' }
# Expected: no output
Pop-Location
```

---

*End of Batch 05 Final Report. Research programme concluded.*
