# Batch 05 — Integration Opportunities

**Purpose:** Detailed integration recommendations for each approved candidate. Ordered by implementation priority.

---

## Priority 1 — Immediate (Zero Production Risk)

### IO-01 · `eslint-plugin-react-native-a11y`

**What SANAD gains:**  
Static build-time detection of accessibility defects across all 26 RTL-migrated screens. Rules fire in IDE and CI before code ships. Covers: missing `accessibilityLabel`, missing `accessibilityRole`, nested touchables, invalid `accessibilityState` values, missing `accessibilityHint` on ambiguous interactive elements.

**Which workflow it improves:**  
All screens. Highest impact on interactive screens: `AesDeclarationScreen` (multi-step form with many `Pressable` controls), `AesReviewQueueScreen`, `NotificationsScreen`, `AesOptionCard` usages.

**Files likely affected:**  
- `.eslintrc.js` or `eslint.config.js` — add plugin and extend recommended config  
- No production source files modified on installation  
- Source files flagged by linter will need manual remediation (separate engineering task)

**New dependency required:**  
`eslint-plugin-react-native-a11y` — dev dependency only

**Can integration remain isolated:**  
Yes. ESLint-only. Zero production bundle impact.

**Validation required:**  
1. Run `npx eslint src/ --ext .ts,.tsx` and verify no crash  
2. Triage first lint run — expect findings on `TouchableOpacity` / `Pressable` usages without `accessibilityLabel`  
3. Create a tracking issue for each finding category

**Risks:**  
None for the library itself. ESLint findings may reveal a large backlog of a11y remediation work.

**Implementation steps:**  
```bash
# Install
npm install --save-dev eslint-plugin-react-native-a11y

# .eslintrc.js addition
module.exports = {
  ...existing,
  plugins: [...existing, 'react-native-a11y'],
  extends: [...existing, 'plugin:react-native-a11y/all'],
};
```

---

### IO-02 · `react-native-accessibility-engine`

**What SANAD gains:**  
Automated `toBeAccessible()` Jest assertions on React Native component trees. Can be added to existing tests for `AppButton`, `AppCard`, `AppInput`, `AesOptionCard`, `AesStatusBadge`, `RespiBadge`, etc. Catches accessibility regressions in CI.

**Which workflow it improves:**  
Test suite (1305 existing tests). Adds a new assertion category — accessibility correctness — alongside existing functional assertions.

**Files likely affected:**  
- `jest.config.js` — add `setupFilesAfterEnv` entry  
- Individual test files — add `expect(component).toBeAccessible()` calls

**New dependency required:**  
`react-native-accessibility-engine` + `react-test-renderer` (if not already present) — dev dependencies only

**Can integration remain isolated:**  
Yes. Test-only. Zero production bundle impact.

**Validation required:**  
1. Run `npx jest` after config change — confirm existing 1305 tests still pass  
2. Add `toBeAccessible()` to 5 representative component tests  
3. Verify at least one intentional failing test (e.g., component without `accessibilityLabel`) correctly fails

**Risks:**  
None. Dev-only. The only risk is discovering existing accessibility failures in the test suite (which is the point).

**Implementation steps:**  
```js
// jest.config.js
module.exports = {
  ...existing,
  setupFilesAfterEnv: [
    ...existing,
    'react-native-accessibility-engine',
  ],
};

// Example test addition
it('AppButton is accessible', () => {
  const { getByTestId } = render(<AppButton label="Submit" onPress={() => {}} />);
  expect(getByTestId('app-button')).toBeAccessible();
});
```

---

## Priority 2 — Medium (Requires Prerequisite: G-01 Theme Fix)

### IO-03 · `react-native-gifted-charts` (Chart Upgrade)

**Prerequisite:** Fix `aesColors` → `useTheme()` migration in `SurveillanceDashboardScreen` and `PreventionOverviewScreen` FIRST. Installing Gifted Charts into screens that use static colour tokens would not benefit from the live dark-mode theme.

**What SANAD gains:**  
- Bar charts: replace hand-rolled `View`-based horizontal bars with professional, animated, touch-interactive bars  
- Line charts: add declaration trend over time (new capability)  
- Pie/donut charts: add severity and status distribution (new capability)  
- Stacked bars: incident category breakdown  
- All charts use the already-installed `react-native-svg@15.12.1` — no new native module

**Which workflow it improves:**  
- `SurveillanceDashboardScreen` (all roles) — richer aggregate metrics  
- `PreventionOverviewScreen` (quality_staff, admin_reviewer) — CAPA trend visualization  
- `DashboardMetricCard` component may be extended to host a mini sparkline

**Files likely affected:**  
- `src/screens/aes/SurveillanceDashboardScreen.tsx`  
- `src/screens/aes/PreventionOverviewScreen.tsx`  
- `src/components/DashboardMetricCard.tsx` (optional sparkline)  
- New file: `src/components/charts/SanadBarChart.tsx` (themed wrapper)  
- New file: `src/components/charts/SanadLineChart.tsx` (themed wrapper)  
- New file: `src/components/charts/SanadDonutChart.tsx` (themed wrapper)

**New dependency required:**  
`react-native-gifted-charts` — production dependency. `react-native-svg` already installed.

**Can integration remain isolated:**  
Yes — wrap each chart type in a SANAD-themed component (`SanadBarChart`, `SanadLineChart`, `SanadDonutChart`) that accepts token colors from `useTheme()`. The dashboard screens import SANAD wrappers, not Gifted Charts directly. Removal = delete wrappers and revert to Views.

**Validation required:**  
1. Build succeeds after installation  
2. Bar chart renders correctly in both light and dark mode  
3. Line chart renders with correct colour tokens (not static `aesColors`)  
4. Charts accessible via `accessibilityLabel` on each data point  
5. RTL layout direction does not distort chart axis labels  
6. Offline operation confirmed (charts render from local SQLite query results)

**Risks:**  
- `react-native-svg` version compatibility — verify `15.12.1` satisfies Gifted Charts peer dependency (INFERRED yes based on SVG version range; VERIFY before PR merge)  
- Chart a11y: Gifted Charts does not provide automatic screen-reader descriptions per data point. Must add manual `accessibilityLabel` aggregates.  
- Prerequisite dependency: theme fix must land first

**Implementation sketch:**  
```tsx
// src/components/charts/SanadBarChart.tsx
import { BarChart } from 'react-native-gifted-charts';
import { useTheme } from '../../context/ThemeContext';

export function SanadBarChart({ data }: { data: { value: number; label: string }[] }) {
  const { colors } = useTheme();
  return (
    <BarChart
      data={data.map(d => ({ ...d, frontColor: colors.primary }))}
      barWidth={22}
      barBorderRadius={4}
      xAxisColor={colors.border}
      yAxisColor={colors.border}
      xAxisLabelTextStyle={{ color: colors.text }}
      yAxisTextStyle={{ color: colors.text }}
    />
  );
}
```

---

## Priority 3 — Medium (New Interactive Component)

### IO-04 · `react-native-timeline-flatlist` (AES Event Timeline)

**What SANAD gains:**  
A scrollable, data-driven event timeline for displaying the AES lifecycle of a declaration: submitted → under review → OH assigned → OH events recorded → CAPA created → closed. Replaces the static `AesLifecycleVisual` decoration where a full history matters (e.g., case detail screen).

**Which workflow it improves:**  
- AdminReview detail view — show full case history  
- OH Professional view — show declaration history in coordination context  
- Potential: CAPA history timeline in `PreventionActionDetailScreen`

**Files likely affected:**  
- New component: `src/components/AesEventTimeline.tsx` (wraps `react-native-timeline-flatlist`)  
- `src/screens/aes/AesReviewDetailScreen.tsx` — replace `AesLifecycleVisual` with `AesEventTimeline` where full history is needed  
- `src/screens/aes/OhCoordinationDetailScreen.tsx` — optional

**New dependency required:**  
`react-native-timeline-flatlist` — production dependency. Pure JS, no native module.

**Can integration remain isolated:**  
Yes. Single new component. `AesLifecycleVisual` can remain for the compact wizard-step view.

**Validation required:**  
1. Timeline renders with correct event sequence from local SQLite audit log  
2. Timestamps display in correct locale (AR/FR/EN)  
3. RTL layout direction: event dots and labels flip correctly  
4. Dark mode: all tokens from `useTheme()`  
5. Offline: data sourced from `AuditLogger` SQLite — no network dependency

**Risks:**  
- Timeline component requires the `AuditLogger` to surface event types in a consistent query interface. Currently `AuditLogger.ts` stores typed events but no "get all events for declaration X" query exists. This query must be added.  
- RTL: pure-JS FlatList, but custom styling may need manual `writingDirection` / `textAlign` adjustments for Arabic text in event descriptions.

---

## Priority 4 — Deferred (Pending Product Confirmation)

### IO-05 · `react-native-share` + `react-native-html-to-pdf` (Report Export)

**What SANAD gains:**  
Ability to generate a PDF summary of an incident declaration and share it via OS share sheet (email, Drive, messaging apps).

**Trigger condition:** "Export/share incident report" is confirmed as a user story by product owner.

**Integration sketch:**  
1. Build HTML string from declaration data (TypeScript template literal)  
2. `react-native-html-to-pdf` converts to local file path  
3. `react-native-share` opens OS share sheet with the file  
4. File is temporary; not persisted beyond the share operation

**Files likely affected (when triggered):**  
- New utility: `src/utils/reportGenerator.ts`  
- New screen or action: share button in `AesDeclarationDetailScreen`  
- `AndroidManifest.xml` — `<provider>` for FileProvider required

---

### IO-06 · `@react-native-community/datetimepicker` (Date Picker)

**What SANAD gains:**  
Native OS date picker replacing the manual `YYYY-MM-DD` text field in the declaration form. Eliminates timezone UTC-slice risk.

**Trigger condition:** User reports a date error in declaration, OR date accuracy is confirmed as a critical requirement.

**Integration sketch:**  
- Wrap `DateTimePicker` in `src/components/AppDatePicker.tsx`  
- Replace `AppTextInput` for `incidentDate` field in `AesDeclarationStep1Screen`  
- Validate date stored as local ISO string (not UTC sliced)

---

## Not Recommended

The following opportunities are explicitly not recommended based on Batch 05 findings:

| Opportunity | Reason not recommended |
|---|---|
| OS push notifications | No backend push infrastructure; in-app inbox sufficient |
| Dynamic form engine (RJSF/FHIR) | No dynamic-form product requirement; existing wizard adequate |
| Document scanning | No attachment product requirement |
| Skia-based charts (victory-native, react-native-graph) | Old-arch Skia risk; Gifted Charts via SVG is better |
| Global UI system replacement | UI Kitten/Eva confirmed canonical; no migration justified |
