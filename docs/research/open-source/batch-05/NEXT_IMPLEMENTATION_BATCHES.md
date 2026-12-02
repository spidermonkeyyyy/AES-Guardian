# Batch 05 — Next Implementation Batches

**Purpose:** Proposed phased implementation roadmap. Ordered by risk, dependency, and product value.

> **Important:** All implementation must be authorized by the product owner before execution. This roadmap is a recommendation only.

---

## Wave A — Accessibility Tooling (Immediate, Zero Risk)

**Effort:** 1–2 hours total  
**Risk:** None — dev-only dependencies, zero production bundle impact  
**Prerequisites:** None

### A.1 — Add `eslint-plugin-react-native-a11y`

```
1. npm install --save-dev eslint-plugin-react-native-a11y
2. Extend .eslintrc.js with plugin:react-native-a11y/all
3. Run eslint src/ and capture findings
4. Create a backlog issue for each finding category
5. Fix P0 findings (nested touchables, completely missing labels on interactive elements)
```

**Expected output:** ESLint A11y report across 26 screens + shared components

### A.2 — Add `react-native-accessibility-engine`

```
1. npm install --save-dev react-native-accessibility-engine react-test-renderer
2. Add to jest.config.js setupFilesAfterEnv
3. Add toBeAccessible() to AppButton, AppCard, AppInput, AesOptionCard tests
4. Run test suite — confirm existing 1305 tests still pass
5. Add toBeAccessible() failing tests for components with known a11y issues (from A.1 findings)
```

**Expected output:** Automated a11y regression tests in CI

---

## Wave B — Theme Fix (Prerequisite for Wave C)

**Effort:** 2–4 hours  
**Risk:** Low — confined to two screens  
**Prerequisites:** None (but must be completed before Wave C)

### B.1 — Fix `aesColors` → `useTheme()` in Surveillance and Prevention screens

```
1. Open SurveillanceDashboardScreen.tsx
2. Remove all imports from aesColors.ts
3. Replace every static color reference with useTheme() token equivalents:
   - aesColors.primary → colors.primary
   - aesColors.cardBackground → colors.cardBackground
   - aesColors.textPrimary → colors.text
   - etc.
4. Repeat for PreventionOverviewScreen.tsx
5. Test in both light and dark mode on emulator
6. Run existing test suite — confirm no regressions
```

**Files:**  
- `src/screens/aes/SurveillanceDashboardScreen.tsx`  
- `src/screens/aes/PreventionOverviewScreen.tsx`

---

## Wave C — Chart Upgrade (Depends on Wave B)

**Effort:** 4–8 hours  
**Risk:** Medium — new production dependency  
**Prerequisites:** Wave B complete

### C.1 — Install and wrap `react-native-gifted-charts`

```
1. npm install react-native-gifted-charts
2. Verify react-native-svg@15.12.1 satisfies Gifted Charts peer requirements
3. Create src/components/charts/SanadBarChart.tsx
4. Create src/components/charts/SanadLineChart.tsx
5. Create src/components/charts/SanadDonutChart.tsx
   - All wrappers consume tokens from useTheme()
   - All wrappers accept accessibilityLabel prop for screen readers
6. Replace View-based bar chart in SurveillanceDashboardScreen with SanadBarChart
7. Add SanadLineChart for declaration trend (requires date-grouped query)
8. Add SanadDonutChart for severity distribution
9. Validate in light mode, dark mode, AR/EN/FR locales
10. Validate offline (kill network, verify charts render from SQLite data)
```

**Files:**  
- New: `src/components/charts/SanadBarChart.tsx`  
- New: `src/components/charts/SanadLineChart.tsx`  
- New: `src/components/charts/SanadDonutChart.tsx`  
- Modified: `src/screens/aes/SurveillanceDashboardScreen.tsx`  
- Modified: `src/screens/aes/PreventionOverviewScreen.tsx`  
- Modified: `src/database/AesGuardianDatabase.ts` (add date-grouped aggregate queries)

---

## Wave D — Event Timeline (Medium Priority, Independent)

**Effort:** 4–6 hours  
**Risk:** Low — pure JS dependency  
**Prerequisites:** None (can run in parallel with Wave B/C)

### D.1 — Install and wrap `react-native-timeline-flatlist`

```
1. npm install react-native-timeline-flatlist
2. Create src/components/AesEventTimeline.tsx
   - Props: declarationId, events array
   - Render timeline using SANAD theme tokens
   - Support RTL text direction for Arabic locale
3. Add "get events for declaration" query to AuditLogger.ts or AesGuardianDatabase.ts
4. Integrate AesEventTimeline into AesReviewDetailScreen (replace or augment AesLifecycleVisual)
5. Optional: add to OhCoordinationDetailScreen
6. Validate: timeline renders in correct chronological order
7. Validate: RTL — event labels display correctly in Arabic
8. Validate: dark mode
9. Validate: offline
```

**Files:**  
- New: `src/components/AesEventTimeline.tsx`  
- Modified: `src/database/AuditLogger.ts` (new query)  
- Modified: `src/screens/aes/AesReviewDetailScreen.tsx`

---

## Wave E — Report Export (Requires Product Confirmation)

**Trigger:** "Export/share incident report" confirmed as a user story by product owner.

**Effort:** 6–10 hours  
**Risk:** Medium — two new native dependencies

### E.1 — PDF generation + share

```
1. npm install react-native-html-to-pdf react-native-share
2. Add FileProvider to AndroidManifest.xml
3. Create src/utils/reportGenerator.ts
   - Accepts declaration data object
   - Returns HTML string (incident summary, timestamps, role chain)
4. Add "Share Report" action button to AesDeclarationDetailScreen
5. On press: generate HTML → convert to PDF → open OS share sheet
6. Validate PDF content in both AR (RTL) and EN/FR layouts
7. Validate share sheet opens on Android
8. Confirm generated file is temporary (not persisted)
```

---

## Wave F — Date Picker (Requires Trigger Condition)

**Trigger:** User reports date error in declaration, OR date accuracy confirmed as critical requirement.

**Effort:** 3–5 hours  
**Risk:** Low-medium — OS date picker integration

### F.1 — Native date input for declaration

```
1. npm install @react-native-community/datetimepicker
2. Create src/components/AppDatePicker.tsx
   - Wraps DateTimePicker with SANAD theme and locale
   - Outputs date as local ISO string (not UTC-sliced)
3. Replace AppTextInput for incidentDate in AesDeclarationStep1Screen
4. Validate: date stored correctly in SQLite
5. Validate: RTL/Arabic locale date display
6. Validate: timezone correctness (compare device timezone with stored value)
```

---

## Backlog (No Trigger Yet)

| Item | Trigger |
|---|---|
| `wix/react-native-calendars` — Follow-up scheduling | "Schedule appointment" UX confirmed |
| `react-hook-form` — Declaration wizard | Demonstrated wizard defect |
| `@gorhom/bottom-sheet` — Filter sheet | Concrete filter UX workflow |
| Attachment system | Attachment feature confirmed |
| OS push notifications | Backend push infrastructure ready |

---

## Architecture Constraints Reminder

Before any Wave implementation:

- Do NOT introduce a second navigation system
- Do NOT introduce a second state manager (Zustand is canonical)
- Do NOT introduce a second database (op-sqlite is canonical)
- Do NOT introduce a second theme system (UI Kitten/Eva is canonical)
- Do NOT add an Expo dependency
- All new components MUST work offline (no network calls in clinical workflows)
- All new components MUST respect `useLayoutDirection()` for RTL
- All new colour references MUST use `useTheme()` tokens, never static `aesColors`
- All new dependencies MUST be compatible with `newArchEnabled=false`
