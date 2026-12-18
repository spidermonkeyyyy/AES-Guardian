# SANAD Wave 3-A: Whole-Application Integration Audit

## Result

The application has three implemented pillars, but it is not yet a fully unified or clinically validated product. The audit found two data/authority defects and one role-path visibility gap that could be corrected within the approved scope. It also found unresolved content and architecture boundaries that must remain visible rather than being coded around.

## Integration map

| Area | Live implementation evidence | Integration status |
|---|---|---|
| Application entry and navigation | `src/navigation/AppNavigator.tsx`, `src/navigation/academy-access.ts`, `src/navigation/AesGuardianTabNavigator.tsx` | Root routes distinguish public access, public Academy and role-sensitive clinical screens. |
| Declaration | `DeclarationFormScreen.tsx` and `NurseIncidentCaptureScreen.tsx`; SQLite methods in `AesGuardianDatabase.ts` | Both a declaration-draft path and a nurse incident-record path exist. They are not demonstrably interchangeable; no route or schema was removed. |
| Care and follow-up | `PersonalCareScreen.tsx`, `ClinicianCarePlanScreens.tsx`, care-plan projections and role checks in `AesGuardianDatabase.ts` | Nurse event recording and clinician-owned clinical plans coexist. J0 controls were not consistently restricted before this wave. |
| Academy | `AccessScreen.tsx`, `NurseEducationHomeScreen`, `AcademyLandingScreen.tsx`, `features/academy/loader.ts`, `learner-progress.ts` | Guest entry is independent of declaration and role setup; nurse and clinician homes now have direct entry. Content and progress are local. |
| Persistence/offline | SQLite through `AesGuardianDatabase.ts`; bundled Academy pack; no network client usage found in `src` | Core workflows do not require a remote content service in the inspected source. Device-level offline acceptance remains pending. |
| Shared UX/localization | shared AES components, `AppText`, `AppTextInput`, theme and localization utilities | French, English and Arabic code paths exist. RTL/device acceptance was not performed. |

## Pillar inventory

| Pillar | Implemented | Partially implemented | Missing | Blocked by decision/evidence |
|---|---|---|---|---|
| Declaration | Local draft/save/record flows, validation, resume and duplicate-submit safeguards | Two distinct declaration/incident record paths; exact-time and circumstance requirements | No approved approximate/unknown-time representation in nurse capture | Relaxing exact time or mandatory circumstances is `REQ-P1-07`, awaiting owner approval |
| Care/follow-up | Incident-to-care plans, nurse consultation events, clinician care plans and individual milestone display | Some clinical content and protocols remain pending; status meaning must remain explicit | No validated universal schedule or PEP decision workflow | Tunisian protocol conflicts and clinical approval remain open |
| Independent Academy | Public route, guest access, nurse access and clinician-home access; local published-content loader | Core curriculum is not available in the learner pack; one published supplementary lesson is available | Core lessons remain unpublished | Clinical, educational and linguistic review/publication decisions |
| Shared navigation | Root stack and role-specific screens | Two declaration paths and different role homes remain separate | No authorized legacy-route cleanup | Legacy cleanup is not justified by appearance alone |
| Offline/data handling | Local SQLite workflows, bundled content, in-memory learner progress | Real device interruption/restart behavior is not verified in this operation | Device acceptance | Device/emulator unavailable; no build/install authorized |
| Localization | FR/EN/AR translation keys and RTL helpers | No connected-device Arabic acceptance | Device-rendered RTL acceptance | Linguistic sign-off is not replaced by code tests |
| Privacy/security | Synthetic demo records; no remote API/client usage found in `src`; Academy state is isolated from AES tables | Raw exception objects are logged in a small number of operational catches; no sensitive-value leak was reproduced | Device log and storage inspection | Production privacy/legal controls and institutional authorization remain outside this prototype audit |

## Prioritized integration defect register

| ID | Priority | Finding and evidence | Affected files | Dependency/status |
|---|---|---|---|---|
| W3-01 | High | A nurse-facing care screen exposed a write path for J0 serology status, and the database method did not require the requesting clinician identity. J0 is a clinician-authorized clinical status. | `PersonalCareScreen.tsx`, `ClinicianCarePlanScreens.tsx`, `AesGuardianDatabase.ts`, `migration12-care-plans.test.ts` | Corrected; database regression now rejects nurse writes and accepts the assigned clinician. |
| W3-02 | High | Capture-to-care navigation advanced in a `finally` path even when draft persistence failed; ordinary back/removal could also discard a recent edit before the debounced write completed. | `NurseIncidentCaptureScreen.tsx`, `nurse-phase2.test.tsx` | Corrected; care transition now requires a successful save, and `beforeRemove` saves before dispatching or prevents removal on failure. |
| W3-03 | Medium | Academy routes were classified as public, and entry existed from access and the nurse Education screen, but the clinician-mode home had no direct Academy action. | `NurseJourneyScreens.tsx`, `workspace-screen.test.tsx` | Corrected with a public Academy action on clinician home; tested without changing the app entrance. |
| W3-04 | Medium | Declaration drafts and nurse incident records are distinct persistence/workflow concepts. No evidence authorizes merging tables or removing a legacy route. | `DeclarationFormScreen.tsx`, `NurseIncidentCaptureScreen.tsx`, `AesGuardianDatabase.ts`, navigation routes | Deferred pending an approved data/route decision; preserve both flows. |
| W3-05 | Medium / blocked | The incident form requires exact time and circumstances and does not model approximate/unknown time. | `NurseIncidentCaptureScreen.tsx`, requirements register `REQ-P1-07` | No change: relaxing requirements needs owner approval. Do not silently substitute an exact time. |
| W3-06 | High / blocked | Clinical protocol and follow-up decisions remain pending or conflicting. Existing individual clinician plans must not be interpreted as a universal schedule. | `clinicalProtocolConfig.ts`, `ClinicianCarePlanScreens.tsx`, clinical validation register | No new clinical advice, protocol values, schedule or PEP logic added. |

## Route and state observations

- The access screen can enter Academy as a guest before demo-role selection. Academy routes remain classified as public; clinical route checks remain separate.
- Nurses can reach Academy from Education. Clinicians can now reach it directly from clinician mode. This is navigation access, not an authorization to view AES records.
- AES records and clinician plans are SQLite-backed and role/owner-scoped. Academy progress uses an in-memory Zustand store keyed by content version and has no AES-record key.
- No routes or schema were removed. The separately maintained declaration and incident paths need a future, explicitly approved integration decision.

## Recommended next work

Obtain owner decisions for `REQ-P1-07` and the declaration/incident record relationship; then perform device-backed offline, interruption, localization and role-journey acceptance. Clinical and educational content decisions must proceed through their existing registers, not through implementation assumptions.
