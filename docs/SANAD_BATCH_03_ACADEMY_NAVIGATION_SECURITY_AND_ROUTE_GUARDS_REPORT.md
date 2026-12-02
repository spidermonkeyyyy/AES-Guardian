# SANAD Batch 3: Academy Navigation Security and Route Guards Report

**Implementation date:** 2026-11-30  
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`  
**Branch:** `migration/aes-guardian`  
**HEAD:** `490a302c3263c04d686ac85d0c96cc59220884ba`

## 1. Repository baseline

### Before Batch 3

- Batch 2 implementation was present.
- Branch remained `migration/aes-guardian`.
- HEAD remained `490a302c3263c04d686ac85d0c96cc59220884ba`.
- Batch 2 had added the Academy guest store, public Academy route, landing screen and route helper.
- The working tree was preservation-sensitive with the pre-Batch-2 modifications, the one deleted tracked file and generated Android artifacts.

### After Batch 3

- HEAD remains unchanged.
- No commit, staging, reset, stash, branch switch, fetch or push occurred.
- Final snapshot: 92 modified tracked entries, 1 deleted tracked file and 493 untracked entries.
- The count includes the Batch 2 and Batch 3 source/test/report work plus the existing dirty working tree.

## 2. Preservation and conflict assessment

Batch 2 files remained present and were hardened rather than recreated:

- `src/core/auth/academy-access.ts`
- `src/navigation/academy-access.ts`
- `src/navigation/AppNavigator.tsx`
- `src/navigation/AesGuardianTabNavigator.tsx`
- `src/navigation/routes.ts`
- `src/features/aes-guardian/screens/AccessScreen.tsx`
- `src/features/aes-guardian/screens/AcademyLandingScreen.tsx`

Existing Batch 2 modifications were preserved. No existing clinical source, migration or deleted file was restored or discarded.

## 3. Complete root-route inventory

The route inventory is defined in `src/navigation/academy-access.ts`.

| Route | Classification | Allowed contexts |
|---|---|---|
| `aesSplash`, `aesAccess`, `aesLanguageSelect`, `aesDisclaimer`, `aesDemoPicker` | PUBLIC_ACCESS | Everyone |
| `academy`, `helpGlossary` | PUBLIC_ACADEMY | Everyone, including guest |
| `aesGuardianWorkspace` | CLINICAL_SHARED | Explicitly selected nurse, physician, admin or quality demo role |
| `declarations`, `newDeclaration`, `declarationDetails`, `submissionConfirmation`, `declarationCoordinationStatus`, `personalCare`, `urgentFirstAid`, `incidentCapture`, `correctionResponse` | CLINICAL_NURSE | Nurse/exposed professional, subject to existing database checks |
| `clinicianCareQueue`, `clinicianCareDetail`, `clinicianCarePlanDetail`, `ohCoordinationQueue`, `ohCoordinationDetail`, `recordFollowUpEvent` | CLINICAL_PHYSICIAN | Occupational-health physician |
| `adminReviewQueue`, `adminReviewAction`, `createCoordination` | CLINICAL_ADMIN_REVIEWER | Administrative reviewer |
| `surveillanceDashboard`, `preventionOverview`, `preventionRegister`, `preventionCreate`, `preventionActionDetail` | CLINICAL_QUALITY | Quality, with physician/admin route visibility defined by existing boundaries |
| `aesGuardianProfile`, `notificationCentre` | CLINICAL_SHARED | Explicitly selected clinical demo role; technical admin remains restricted by existing rules |

Unknown route names are unclassified and fail closed.

### Nested navigator routes

`AesGuardianTabNavigator` contains nested tabs:

- `home`
- `education`
- `report`
- `care`
- `profile`

The tab navigator is protected by explicit demo-role selection. In guest context the navigator renders `AcademyLandingScreen` and is not reused as the clinical tab stack.

## 4. Guest and clinical access matrix

| Context | Public Academy/glossary | Public access/demo picker | Nurse records | Physician care | Admin review | Quality/CAPA |
|---|---|---|---|---|---|---|
| Guest | Allowed | Allowed | Denied | Denied | Denied | Denied |
| Nurse/exposed professional | Allowed | Allowed | Allowed | Denied | Denied | Denied |
| Physician/OH | Allowed | Allowed | Denied | Allowed | Denied | Existing read/aggregate rules only |
| Admin reviewer | Allowed | Allowed | Denied | Coordination rules only | Allowed | Existing surveillance/read rules |
| Quality staff | Allowed | Allowed | Denied | Denied | Denied | Allowed |
| Tech admin | Allowed | Allowed | Denied | Denied | Denied | Denied |

## 5. Route guard implementation

The implementation now uses:

- Exhaustive `ROUTE_ACCESS_INVENTORY`
- `getRouteAccessClass()`
- `canGuestEnterRoute()`
- `canRoleEnterRoute()`
- `findFirstDisallowedGuestRoute()`

Unclassified routes return `UNCLASSIFIED` and cannot be entered by a guest.

`AppNavigator` now uses `createNavigationContainerRef` and:

- Resets the navigation root to `academy` whenever guest state becomes active.
- Calls `onStateChange` to reset protected or nested clinical state.
- Calls `onUnhandledAction` to reset unknown-route attempts.
- Requires `demoRoleSelected === true` before registering nurse or physician routes.
- Registers `aesDemoPicker` explicitly.

The demo-role store now requires explicit role selection:

- `demoRoleSelected: false` initially.
- `setRole()` sets `demoRoleSelected: true`.
- `clearRoleSelection()` sets it to false.

Entering guest mode does not mutate or impersonate `activeRole`. Leaving guest and entering demo mode clears stale role selection before the explicit demo picker workflow.

## 6. Guest transition behavior

### Fresh launch

- The store starts with no selected demo role.
- The app starts at public splash/access navigation.
- No clinical route is registered until a demo role is selected.

### Guest to demo

- Guest exits public context.
- The first-launch/disclaimer workflow remains.
- The demo account picker is used for explicit role selection.
- Only `setRole()` grants `demoRoleSelected`.

### Demo to guest

- Entering Academy clears role selection.
- Guest state takes precedence over nurse and physician navigation.
- The clinical root is reset to `academy`.

### Restart

- Both guest state and demo-role selection are non-persistent.
- App restart returns to splash/public startup.
- No stale guest or clinical role state is restored.

## 7. Back-stack and nested navigation

When guest mode becomes active, `AppNavigator` resets the root to:

```text
[{ name: 'academy' }]
```

This removes prior clinical root and detail routes. `onStateChange` additionally checks root and nested navigator state for disallowed guest route names.

An existing nested clinical tab remains unable to become guest-visible because guest mode also makes `AesGuardianTabNavigator` return `AcademyLandingScreen`.

## 8. Deep-link assessment

No `linking` configuration or external URL scheme was found in the repository source. No new deep-link functionality was added.

Direct navigation and unknown actions are guarded by:

- Exhaustive route classification
- `onStateChange`
- `onUnhandledAction`
- Explicit root reset
- Existing screen-level role checks

## 9. Exact files created or modified

### Created

- `src/navigation/__tests__/AppNavigator.academy-security.test.tsx`
- `docs/SANAD_BATCH_03_ACADEMY_NAVIGATION_SECURITY_AND_ROUTE_GUARDS_REPORT.md`

### Modified

- `src/core/auth/use-demo-role.ts`
- `src/navigation/academy-access.ts`
- `src/navigation/AppNavigator.tsx`
- `src/navigation/AesGuardianTabNavigator.tsx`
- `src/features/aes-guardian/screens/AccessScreen.tsx`
- `src/features/aes-guardian/screens/AcademyLandingScreen.tsx`
- `src/features/aes-guardian/screens/PrototypeDisclaimerScreen.tsx`
- `src/navigation/__tests__/academy-navigation-foundation.test.ts`
- `src/navigation/__tests__/AesGuardianTabNavigator.test.tsx`
- `src/features/aes-guardian/__tests__/onboarding-demo-entry.test.tsx`
- `App.test.tsx`

No clinical database, migration or Android source file was modified.

## 10. Automated tests

### Exact commands

```text
npm test -- --runInBand --watch=false --no-cache src/navigation/__tests__/academy-navigation-foundation.test.ts src/navigation/__tests__/AppNavigator.academy-security.test.tsx src/navigation/__tests__/AesGuardianTabNavigator.test.tsx src/features/aes-guardian/__tests__/onboarding-demo-entry.test.tsx App.test.tsx
npm run typecheck
```

### Results

- 5 test suites passed.
- 109 tests passed.
- TypeScript `tsc --noEmit` passed.

Coverage included:

- Guest Academy and glossary access
- Nurse/physician/quality/admin/technical route denial
- Unknown-route fail-close
- Nested state detection
- Explicit demo-role selection
- Guest/demo role separation
- Back-stack reset
- Existing tab and onboarding behavior
- French, English and Arabic route labels

## 11. Existing role regression

Existing role and tab tests remain passing. Nurse, physician and excluded-role behavior was not replaced with guest permissions.

The following implementation boundaries remain intact:

- Nurse declarations and incident capture
- Physician care-plan and OH routes
- Quality surveillance/CAPA routes
- Technical-admin clinical denial
- Clinician-private database projections
- Notification routing
- Clinical first-aid and care content

## 12. Remaining security limitations

- This is navigation isolation, not production authentication.
- A future real app will require server/domain authorization; UI and navigation guards are not a substitute.
- The `onStateChange` guard depends on React Navigation route state and explicit route registration.
- Android deep links are absent, so no external deep-link URL entry point was tested.
- No physical-device, TalkBack or OS-level back-stack acceptance was performed.

## 13. Mutations excluded

No database migration, dependency installation, package upgrade, Android build, commit, stage, reset, stash, branch switch, fetch, push or destructive cleanup occurred.

## 14. Batch 4 recommendation

Proceed only with the next Academy content architecture if the navigation boundary remains in place. Keep all content drafts non-authoritative until clinical and Arabic review approval. Do not add persistence, migration 13 or PFE research storage in that batch.
