# SANAD Wave 4-D — Draft Recovery and Duplicate Protection

## Fault-oriented review

This audit distinguishes code/test behavior from Android process-restart behavior. Test data is synthetic; no production database, APK, device or real record was touched.

| Fault / scenario | Evidence and result | Classification |
|---|---|---|
| Rapid repeated declaration save | `savingRef` guards the explicit action; new gated test fires repeated presses while the DB write is pending and asserts one draft. | Automated regression. |
| Rapid repeated declaration submit | Existing `isSubmittingRef` guard and repeated-tap test assert one submit call. | Automated regression. |
| Declaration Back while dirty | Changed from silent best-effort save to a confirmed, visible save. New failure test asserts the error, retained value and no `goBack`. | Fixed and tested. |
| Declaration external route removal | New `beforeRemove` guard prevents removal while dirty, dispatches original action only after successful write, and remains in place on failure. Both paths have tests. | Fixed and tested. |
| Declaration save failure during wizard step transition | Silent auto-save marks the existing error indicator but permits step movement by design. Values remain in the mounted form. | Automated behavior; leaving the screen is separately guarded. |
| Incident rapid edits / care transition | Existing queued persistence and latest-field reference; nurse test checks latest rapid edit is persisted before care navigation. | Automated regression. |
| Incident save failure before care navigation | Existing localized error and no navigation; form values remain visible. | Automated regression. |
| Incident system/back removal | Existing `beforeRemove` prevents removal on failed flush and dispatches after successful flush. | Automated listener test; real Android gesture remains unverified. |
| Reopen partial incident draft | Existing nurse screen test creates, leaves, and reopens a synthetic draft with same values and no extra draft. | Automated screen/database test, not process-death test. |
| Successful incident recording / duplicate prevention | Existing idempotency key and submission guards; tests verify recorded state, no draft resurrection, and pending write ordering. | Automated regression. |
| Duplicate care-plan creation | DB transaction checks for an existing incident plan; unique incident relationship remains. New migration-12 test asserts second creation is rejected and only one plan is listed. | Fixed by existing guard; regression added. |
| Database operation failure | Declaration `createDraft` and `submitDeclaration` failure tests, nurse update failure tests, and care DB authorization/ownership tests exercise failure paths. | Synthetic automated tests. |
| Stale or conflicting draft | Serialized save queues, session tokens/revision counters and owner checks prevent stale writes in source; tests cover pending writes and rapid edits. | Source-backed; not exhaustive concurrent process/device testing. |
| App background during pending save | Nurse code listens to application state and flushes locally. No device interruption/relaunch was performed. | Source inspection only for Android lifecycle. |
| Reopen after successful completion | Existing nurse test confirms recorded event is not restored or duplicated as a draft. Declaration submission tests keep submitted state distinct. | Automated suite; process restart remains unverified. |

## Wave 4 correction

The declaration wizard had an asymmetry: explicit Save Draft surfaced failure, while root Back and external route removal could silently attempt a save and continue. The change uses the same localized save error for a failed exit, holds navigation until the current revision is saved, and retains values in memory if persistence fails. A `beforeRemove` flag allows the original navigation action through once the write completes. No table, lifecycle state, route or migration changed.

## Remaining limits

- Unit/screen tests do not establish Android process-death durability, native gesture ordering, app background timing, or disk-full behavior on a physical device.
- Declaration autosave during internal step transitions remains non-blocking by design and reports failure in its existing status indicator; the newly guarded boundary is leaving the screen with unsaved edits.
- Repeated taps are tested, but multi-process contention and power-loss during SQLite commit are not.
- The database transaction/unique constraint covers duplicate care plans; this is not a claim of multi-device synchronization or institutional idempotency.

Final validation counts and remaining repository failures are recorded in `SANAD_W4_G_REGRESSION_AND_BASELINE_FAILURES.md` and the final handoff.
