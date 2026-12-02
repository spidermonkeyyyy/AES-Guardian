# SANAD Wave 8 — End-to-End Workflow Integration Report

## 1. Baseline and repository safety

- Branch: `migration/aes-guardian`
- HEAD: `490a302c3263c04d686ac85d0c96cc59220884ba`
- Baseline command: `git status --porcelain=v2 --untracked-files=all`
- Baseline status entries: 700. All paths and status codes present before Wave 8 were preserved.
- The Wave 8 report target did not exist before this work.
- No stage, commit, push, fetch, branch switch, reset, clean, or stash was performed. No Android build ran and no generated Android artifacts were changed.

## 2. Integration coverage map

The database API is backed by the existing SQLite schema/migrations. The Wave 8 regression uses a fresh `NativeSQLiteAdapter` in-memory SQLite connection per test and initializes it through `AesGuardianDatabase.initialize()`. It exercises the following persisted operations:

| Journey step | Production entry points | Persisted records / checks |
|---|---|---|
| Declaration draft and edit | `createDraft`, `updateDraft`, `getDeclarationById` | Draft ownership, edited narrative, and persisted status. |
| Submit and review | `submitDeclaration`, `createAdministrativeReview` | Submitted/correction/resubmitted/under-review status, review rows, and recipient-targeted notifications. |
| Correction response | `createCorrectionResponse`, `getCorrectionResponses`, `getDeclarationReviewHistory` | Response text remains linked to its correction review; duplicate response is rejected. |
| OH referral and follow-up | `createOhCoordination`, `acknowledgeOhCoordination`, `createOhFollowUpEvent`, `completeOhCoordination` | Coordination state, follow-up row, role-specific projection, audit events, and notifications. |
| CAPA | `reserveCapaCreationOperation`, `createPreventionActionForOperation`, `updatePreventionActionStatus`, `getCapaCreationOperation` | Durable operation identity, one linked action, completion note, audit events, notifications, and status. |
| Notification and routing | `getNotifications`, `markNotificationRead`, `getNotificationById`, `getUnreadNotificationCount`, `resolveNotificationNavigation` | Recipient-scoped read state, role-specific target resolution, and persisted recipient/event types. |
| Aggregates | `getSurveillanceDashboardMetrics`, `getPreventionOverview` | One declaration remains one declaration despite related reviews/OH events; CAPA completed count stays in its own aggregate. |

## 3. Journeys tested and coverage level

The added `src/core/database/__tests__/workflow-integration-wave8.test.ts` completes one connected synthetic journey against real SQLite: create/edit/submit a declaration; request correction; submit a correction response; review the resubmission; create, acknowledge, record a milestone for, and complete OH coordination; create and complete a CAPA using a persisted operation ID; then reload records, notifications, audit rows, and aggregates. The notification resolver is called with the real database and synthetic role contexts for declaration submission, correction, OH creation, and CAPA creation.

This is database/service integration coverage with real SQLite and real notification-navigation resolution. It does not render the app navigator or destination screens, and it does not simulate an OS/device process. Existing `notification-e2e-journeys.test.ts` also uses Native SQLite and the resolver, while `capa-workflow-integration.test.tsx` uses Native SQLite with React screens and a mocked navigation host. Declaration/review/OH screen tests in the focused set exercise UI behavior separately and use their established test doubles where configured; they are not described here as full database-backed UI journeys.

Existing database integration suites continue to cover atomic rollback when notification or audit insertion fails, duplicate notification idempotency, concurrent OH acknowledgements/CAPA transitions, CAPA operation replay and reconciliation, and role authorization. No production workflow change was required by this audit; the Wave 8 code change adds missing connected-persistence regression coverage only.

## 4. Invariants verified

- Rejected duplicate submission, draft mutation after submission, duplicate correction response, premature OH follow-up, repeated OH completion, duplicate CAPA completion, and non-quality CAPA mutation do not produce additional successful state transitions.
- Declaration creation/submission does not create OH or CAPA records. OH creation does not create a CAPA action. CAPA remains separate from the declaration and OH data.
- Review history contains two review rows and the correction response remains attached to its correction-request row. The filtered declaration aggregate remains one declaration; review and OH event totals are reported separately.
- OH notifications target the OH professional for creation and the exposed professional for status/milestone/completion. Declaration submission and correction response target the admin reviewer; review/correction notifications target the declaration owner. CAPA notifications target quality staff.
- OH audit rows are persisted for create, acknowledge, and complete; CAPA audit rows are persisted for create and each valid status transition. The follow-up event is persisted separately and is not counted as a coordination or declaration.
- The exposed professional receives only the five-field OH coordination status projection and cannot read follow-up notes. Quality staff cannot read OH coordination. The admin reviewer is rejected from CAPA status mutation. Existing database hardening tests cover additional role and ownership denials.
- Notification read state is recipient-scoped: the exposed professional cannot read or mark the admin reviewer’s submission notification, while the intended recipient can mark it read and see its unread count decrease.
- Re-resolved supported notifications return a successful role-appropriate destination result; notification payloads continue to use existing neutral localized keys rather than exposing internal narrative fields.

Administrative review history is persisted in `administrative_reviews` and `correction_responses`. The current declaration draft/edit/submit/review/response entry points do not emit corresponding rows in the general `audit_events` table; this is existing behavior, and no separate requirement that every declaration operation produce a general audit row was established in the current contract. The report therefore treats the declaration review/response history as its applicable history record, not as evidence of general audit events.

## 5. Confirmed defects and fixes

No cross-feature production defect was demonstrated, so no workflow state machine, authorization policy, transaction, or schema was changed. The confirmed coverage gap was the absence of one direct persisted integration assertion joining the declaration correction cycle, OH lifecycle, CAPA operation, notifications, audit history, and aggregate separation. The new native-SQLite test closes that gap and will detect inconsistencies across those existing boundaries.

## 6. Tests and validation

| Command | Result |
|---|---|
| `npm test -- --runInBand src/core/database/__tests__/workflow-integration-wave8.test.ts` | Passed: 1 suite, 1 connected real-SQLite integration test. |
| Focused command covering `workflow-integration-wave8`, `notification-workflow`, `notification-workflow-hardening`, `capa-operation-idempotency`, `notification-e2e-journeys`, `capa-workflow-integration`, `declaration-workflow`, `correction-workflow`, `admin-review-workflow`, `oh-coordination-batch6-acceptance`, and `surveillance-dashboard` | Passed: 11 suites, 235 tests. |
| `npm test -- --runInBand` | Passed: 68 suites, 1,403 tests. |
| `npm run typecheck` | Passed. |
| `npx eslint src/core/database/__tests__/workflow-integration-wave8.test.ts` | Passed with exit code 0. |
| `git diff --check` | Passed; Git printed only a pre-existing line-ending notice for `src/features/aes-guardian/prevention-date-format.ts`. |

## 7. Mocked layers, unresolved rules, and limitations

- SQLite was real, but in-memory (`:memory:`), not a file-backed restart test.
- Workflow services and notification resolver calls in the new test used the real database and migrations. UI routing, React Navigation container behavior, and destination-screen mounting were not part of this test.
- Existing screen tests retain their established mocks. The CAPA screen integration uses a mocked navigation host around real database-backed screens; it is not OS-level navigation acceptance.
- Existing notification navigation can resolve authorization and a target before navigation, but destination loading occurs afterward. The notification press path cannot confirm that destination loading successfully completed; this previously documented limitation is not claimed as solved here.
- The current review outcome `transmission_verified` transitions a resubmitted declaration to `under_review`, not to a separate terminal “accepted” state. This existing state-machine behavior was preserved.
- OH follow-up requires an acknowledged coordination. Completion may be performed through the existing explicit completion method or the established `follow_up_completed` event path; no new transition or automatic OH/CAPA linkage was introduced.
- No visual/device acceptance or true app-process/device restart was performed.

## 8. Final worktree comparison

The baseline had 700 status entries. At completion, all baseline paths and their porcelain status codes remain unchanged. Two new paths were added, yielding 702 total entries:

- `src/core/database/__tests__/workflow-integration-wave8.test.ts`
- `docs/SANAD_WAVE_8_WORKFLOW_INTEGRATION_REPORT.md`

No pre-existing modified or untracked path was removed or altered by this wave.

## 9. Git and Android constraints

No prohibited Git operation was performed. No Android build was run, no generated Android artifact was modified, and no device-level acceptance is claimed.
