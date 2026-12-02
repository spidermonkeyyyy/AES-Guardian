# SANAD Wave 4 — Notification Actionability & Deep-Link Integrity

## Existing journey and findings

Notifications remain local SQLite records. Workflow operations insert recipient-scoped rows transactionally; the database exposes recipient-filtered listing, unread counts, a recipient-scoped lookup by notification ID, and recipient-scoped single/bulk read mutations. The Notification Centre reloads the feed and unread count on focus and identity changes, formats records through the FR/EN/AR localization catalog, and dispatches navigation only after the resolver validates the active identity and target. Existing producer behavior and the offline database architecture were retained.

The audit found two interaction gaps: component state alone did not synchronously prevent a second notification tap while the first asynchronous resolution was pending; malformed event types could fall through inherited JavaScript role-map properties and the list formatter could show unrecognized persisted translation keys. Some destination screens also needed stronger identity-scoped loading, and several database errors were displayed without sanitizing their internal details.

## Supported event-to-destination mapping

The resolver uses the persisted, recipient-verified notification and authorized target record to derive route parameters. The notification's captured identity or route-like payload is not used as an authorization source.

| Event type | Recipient role | Destination and parameters |
|---|---|---|
| `declaration_submitted` | `admin_reviewer` | `adminReviewAction` — `{ declarationId: declaration.id }` |
| `review_completed` | `exposed_professional` | `declarationDetails` — `{ declarationId: review.declaration_id }` |
| `correction_requested` | `exposed_professional` | `correctionResponse` — `{ declarationId: review.declaration_id, reviewId: review.id }` |
| `correction_submitted` | `admin_reviewer` | `adminReviewAction` — `{ declarationId: response.declaration_id }` |
| `oh_coordination_created` | `oh_professional` | `ohCoordinationDetail` — `{ coordinationId: coordination.id }` |
| `oh_coordination_acknowledged` | `exposed_professional` | `declarationCoordinationStatus` — `{ declarationId: coordination.declaration_id }` |
| `oh_milestone_recorded` | `exposed_professional` | `declarationCoordinationStatus` — `{ declarationId: event.declaration_id }` |
| `oh_coordination_completed` | `exposed_professional` | `declarationCoordinationStatus` — `{ declarationId: coordination.declaration_id }` |
| `capa_created` | `quality_staff` | `preventionActionDetail` — `{ actionId: action.id }` |
| `capa_status_changed` | `quality_staff` | `preventionActionDetail` — `{ actionId: action.id }` |
| `capa_finalized` | `quality_staff` | `preventionActionDetail` — `{ actionId: action.id }` |

## Authorization, stale targets, and privacy

- At tap time the Centre reads the latest demo-role context from the role store. The resolver then validates authentication, persisted user/role consistency, notification ownership using `WHERE id = ? AND recipient_user_id = ?`, the event's required role, and target access through the authorized database lookup.
- Destination data loads use their own role and database authorization checks. Identity/request-scope checks prevent stale responses from replacing the active destination data. Correction-response content is hidden immediately when the active role is no longer authorized.
- `tech_admin` remains excluded from operational notifications and clinical destinations. `quality_staff` remains restricted to its prevention-action workflow; no de-identified boundary was broadened.
- Deleted, inaccessible, or malformed targets do not navigate; the Centre retains their unread state and shows a localized recovery message. Unsupported event types render a generic localized row and fail closed. Destination load errors use localized generic messages and available retry states rather than database error text.
- Visible notification content contains no numeric database IDs. Known events use canonical localized title/message keys rather than arbitrary persisted keys, and references are displayed only when they match the existing AES/CAPA public-reference format. Unknown events do not expose stored keys. No declaration detail, OH follow-up detail, or internal database error is inserted into notifications.

## Read-state semantics

SQLite remains authoritative. Resolution is read-only. A notification is marked read only after successful target resolution and navigation dispatch; failed resolution, unauthorized access, and unsupported payloads do not mutate it. The recipient-scoped database update remains idempotent, and the Centre refreshes the list/count after dispatch and on focus. A synchronous tap lock prevents duplicate navigation or read mutations before React can rerender. Mark-all-read's existing confirmation dialog and operation remain unchanged.

Under the existing navigation contract, dispatch after successful preflight resolution is the handling boundary. If a target is deleted in the narrow interval after resolver preflight but before the destination's independent load, that destination shows its safe localized error state; it cannot report that later load result back to the Centre, so the notification may already have been marked read.

## Regression coverage and validation

Static route review covered all eleven canonical event types above. Existing real database workflow/e2e suites exercise producer routing, recipient authorization, stale targets, read-state invariance, role separation, unread counts, and FR/EN/AR content. Added coverage verifies unsupported event fallback, prototype-like event rejection, duplicate taps, revalidation of a rendered row after an identity switch, and hiding correction details after a role switch.

| Command | Result |
|---|---|
| `npm test -- --runInBand --silent src/core/database/__tests__/notification-workflow.test.ts src/core/database/__tests__/notification-workflow-hardening.test.ts src/features/aes-guardian/__tests__/notification-centre.test.tsx src/features/aes-guardian/__tests__/notification-navigation.test.ts src/features/aes-guardian/__tests__/notification-e2e-journeys.test.ts src/features/aes-guardian/__tests__/correction-workflow.test.tsx src/features/aes-guardian/__tests__/admin-review-workflow.test.tsx src/features/aes-guardian/__tests__/declaration-coordination-status.test.tsx src/features/aes-guardian/__tests__/oh-coordination-detail-screen.test.tsx src/features/aes-guardian/__tests__/prevention-action-workflow.test.ts` | PASS — 10 suites, 254 tests |
| `npm test -- --runInBand --silent` | PASS — 66 suites, 1,380 tests |
| `npm run typecheck` | PASS — `tsc --noEmit` |
| `npx eslint src/features/aes-guardian/navigation/notification-navigation-resolver.ts src/features/aes-guardian/screens/NotificationCentreScreen.tsx src/features/aes-guardian/screens/AdminReviewActionScreen.tsx src/features/aes-guardian/screens/CorrectionResponseScreen.tsx src/features/aes-guardian/screens/DeclarationCoordinationStatusScreen.tsx src/features/aes-guardian/screens/DeclarationDetailsScreen.tsx src/features/aes-guardian/screens/OhCoordinationDetailScreen.tsx src/features/aes-guardian/__tests__/notification-centre.test.tsx src/features/aes-guardian/__tests__/notification-navigation.test.ts src/features/aes-guardian/__tests__/correction-workflow.test.tsx src/localization/index.ts` | PASS — 0 errors; 55 warnings (including existing warnings in these files) |
| `git diff --check` | PASS — whitespace check; Git reported an existing LF-to-CRLF warning for `prevention-date-format.ts` |

No device or Android acceptance was performed. No Android build was run.

## Remaining limitations

The role store and accounts are synthetic demonstration identities, not real authentication. The navigation API does not provide a destination-load acknowledgment while preserving the existing route parameter contracts; read state therefore follows the existing successful-resolution-and-dispatch semantics described above.

## Repository preservation

- Baseline: branch `migration/aes-guardian`, HEAD `490a302c3263c04d686ac85d0c96cc59220884ba`; 672 porcelain-v2 entries (21 tracked modified paths and 651 untracked paths).
- Final: same branch and HEAD; 680 entries (28 tracked modified paths and 652 untracked paths, including this report). All 672 baseline paths remain; no pre-existing path was removed. Seven previously clean tracked paths became modified by this wave.
- The 204 pre-existing untracked paths under `android/` are unchanged; no Android generated artifact was added or altered.
- No stage, commit, push, fetch, branch switch, reset, clean, or stash operation was performed.
