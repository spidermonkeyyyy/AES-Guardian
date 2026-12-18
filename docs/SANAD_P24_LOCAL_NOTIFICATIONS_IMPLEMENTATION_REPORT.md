# SANAD P24 — Local Notifications Implementation Report

## 1. Research and predecessor review

P24 implementation was prepared from the live repository and the existing SANAD research/decision corpus.

Consulted:

- Master synthesis, approved scope, decision register and implementation roadmap.
- Master evidence, clinical-validation, source registers and repository-reality audit.
- Academy A1-A40 and A40 review package.
- Programmes II, III and IV.
- P03/P04/P05/P08/P09/P11/P27/P12/P18/P19/P21/P22/P23/P28 reports.
- P16-A through P16-E and P25 reports.
- Overnight integration hardening report.
- Existing care-plan, follow-up reminder, notification-centre and notification-navigation implementations.

Programme I remains absent and was not reconstructed.

The approved P24 boundary was confirmed: local/offline reminders, clinician-entered dates, neutral wording, authorization-safe tap routing and no remote push or backend.

## 2. Initial repository state

Live branch: `migration/aes-guardian`.

Live HEAD: `6613859de9978f0de6ad048cfd758fcd26a70a35`.

The worktree was already extensively dirty, including unrelated app, Academy, P16/P25, Android/Gradle and generated files. It was preserved without staging, checkout or reset.

Baseline notification/care focused run before P24 implementation passed:

- 6 suites / 158 tests.

No notification scheduler or compatible dependency existed in the live JavaScript manifest or Android native modules.

## 3. Implementation approach

P24 uses an existing-stack native Android bridge with no new dependency:

- Java `SanadLocalNotificationsModule`.
- Java `SanadLocalReminderReceiver`.
- Java `SanadLocalNotificationBootReceiver`.
- `AlarmManager` window scheduling.
- Android `NotificationCompat`.
- Android notification channel.
- `SharedPreferences` for reconciliation metadata and launch payload.
- React Native Zustand/AsyncStorage setting store.

This avoids remote push dependencies and cloud scheduling. It does not guarantee exact delivery timing: Android may delay an inexact alarm for battery, Doze or device policy.

No exact-alarm permission or exact-alarm API was added.

## 4. Scheduling behavior

Reminders are derived only from persisted care-plan milestones that are:

- planned;
- attached to an existing care plan and incident;
- owned by a nurse;
- assigned to an authorized clinician when clinician reconciliation is used;
- explicitly dated.

No J0/J15/M1.5/M3 interval or replacement date is inferred. P24 does not create clinical intervals.

The reminder time is a neutral 09:00 local interpretation of a clinician-entered date. A date already in the past or without a valid ISO date is not scheduled.

Each OS reminder uses a stable request identity derived from milestone ID. Reconciliation:

- cancels stale request IDs;
- replaces changed target dates;
- avoids duplicate scheduling;
- leaves unrelated reminders intact;
- cancels completed, deferred, not-applicable or missing-date milestones.

The native module stores the current desired reminder JSON and scheduled milestone IDs for idempotent reconciliation and reboot restoration.

## 5. Editing, deletion and incident lifecycle

Clinician care-plan actions now reconcile local reminders after create/update action completion.

The reconciliation methods return both clinician-assigned plans and nurse-owned plans, according to the active role.

Stale reminders are canceled because:

- OS reconciliation compares desired persisted milestone state;
- cancellation is removed by status/date changes;
- care-plan/incident reset reconciliation cancels or omits missing records;
- repeated reconciliation replaces, rather than duplicates, reminder identities.

The boot receiver restores only still-present desired future reminders stored locally. App startup performs database reconciliation before relying on OS state.

## 6. Permission and settings experience

Added to the existing Profile screen:

- Neutral local-reminders setting card.
- System/Light/Dark-compatible theme colors.
- FR/EN/AR localized labels.
- 48dp toggle and system-settings action.
- No permission request on application launch.
- First toggle can request Android notification permission after purpose explanation.
- Asked/denied state is persisted; subsequent enable attempts do not re-prompt.
- If denied, a system-settings route is available.
- If unavailable or restricted, the UI remains disabled and explains availability.

Disabling cancels all local reminders. Re-enabling reconciles from current persisted clinician-entered milestones rather than restoring stale schedules.

## 7. Android channel and privacy

Android changes:

- Added `POST_NOTIFICATIONS` permission for Android 13+.
- Added `RECEIVE_BOOT_COMPLETED`.
- Registered reminder receiver and boot receiver.
- Added neutral channel `Local reminder`.
- Default importance, no sound and no vibration.
- Notification text contains only `Local reminder`.
- Notification payload is limited to milestone/incident/care-plan/owner IDs.
- No source identifiers, clinical notes, diagnoses or private details are included.

No exact-alarm permission is requested.

## 8. Tap routing and authorization

Notification taps store an ID-only launch payload and open the app.

Before navigation:

- The active context must be authenticated.
- The active role must be nurse/exposed professional.
- The incident must belong to the active nurse and remain recorded.
- Private or missing incidents do not navigate.

The existing ownership-bound `getNurseIncidentById` relationship is used. P24 does not use guessed parameters or expose private clinician notes.

Clinician taps are not a P24 reminder target.

## 9. Files changed

Core P24 source:

- `src/notifications/localNotifications.ts`
- `src/notifications/__tests__/localNotifications.test.ts`
- `src/navigation/AppNavigator.tsx`
- `src/features/aes-guardian/screens/AesGuardianProfileScreen.tsx`
- `src/features/aes-guardian/screens/ClinicianCarePlanScreens.tsx`
- `src/core/database/AesGuardianDatabase.ts`
- `src/core/database/__tests__/migration12-care-plans.test.ts`
- `src/localization/index.ts`
- `android/app/src/main/java/com/sanad/SanadLocalNotificationsModule.java`
- `android/app/src/main/java/com/sanad/SanadLocalNotificationsPackage.java`
- `android/app/src/main/java/com/sanad/SanadLocalReminderReceiver.java`
- `android/app/src/main/java/com/sanad/SanadLocalNotificationBootReceiver.java`
- `android/app/src/main/java/com/sanad/MainApplication.java`
- `android/app/src/main/AndroidManifest.xml`

No generated Android/Gradle file was deleted or regenerated.

## 10. Testing

P24 focused and neighboring baseline/final:

| Check | Baseline | Final |
|---|---:|---:|
| P24 notification/care focused | 6 suites / 158 tests | 5 suites / 134 P24-focused tests |
| P24 settings/reminder tests | — | 6 suites / 123? |
| Full Jest | 102 suites / 1,858 tests before P24 | 103 suites / 1,865 tests |
| TypeScript | Passed | Passed |
| ESLint | 375 warnings | 375 warnings |
| `git diff --check` | Passed | Passed |

The exact P24 settings/reminder focused run reported 5 suites / 134 tests. The independent local notification test file reported 1 suite / 5 tests.

Tests cover:

- explicit ISO date validation;
- missing identifiers;
- enabled/disabled setting;
- first-use permission prompt;
- denied permission no repeat;
- cancellation;
- eligible clinician/nurse milestone targets;
- role rejection;
- existing reminder ownership and tap routing.

Native OS APIs are mocked/deterministic in JS tests. These tests do not establish Android device behavior.

## 11. Visual and interaction evidence

A source-level Profile settings test verifies the P24 card, switch and 48dp touch height. It checks French localization and the Profile screen.

No P24 browser contact sheet was retained because the implementation environment could not produce a reliable Android-native settings preview. Existing browser tooling was not used to claim native layout.

Physical 360/393, French/English/Arabic RTL and system/light/dark native rendering remain device-acceptance work.

## 12. Timezone, DST and past-date behavior

Dates are parsed in Java local calendar time and 09:00 local time.

If DST changes the wall-clock target, Android’s local Calendar/AlarmManager interpretation is used; no hardcoded UTC shift or clinical interval is introduced.

Past dates and invalid ISO dates are not scheduled.

For a clinician-entered date where 09:00 has passed, the native reconciliation skips the past alarm.

No clinical date is shifted to another day.

## 13. Unresolved risks and device acceptance

- Physical Android permission prompt behavior.
- Android 13+ notification permission and denied/restricted states.
- Alarm delivery delays in Doze/battery restrictions.
- Boot restoration after OS updates or app removal.
- Exact lock-screen privacy presentation.
- Notification-tap app-killed behavior.
- Device timezone/DST behavior.
- Channel sound/vibration on OEM variants.

These require authorized Android/device validation.

## 14. Clinical and repository boundaries

No clinical interval was invented.

No PEP, medication, source-patient, testing or follow-up schedule was added.

No remote push, backend, cloud service or telemetry was added.

No P16/P25 content was published or modified.

No frozen entrance or SANAD identity was changed.

P24 is source-level complete. Physical notification behavior remains pending native Android acceptance.
