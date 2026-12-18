# SANAD Wave 3-F: Offline, Data Integrity and Privacy

## Static implementation findings

- A source search under `src` found no `fetch`, Axios, WebSocket, Supabase, Firebase, React Query or telemetry client usage. Academy content is bundled; no cloud CMS, OTA content or synchronization path was identified.
- AES/declaration/care state uses local SQLite methods. Existing migrations and ownership checks were not changed and no new migration was introduced.
- Nurse incident drafts are serialized through the screen's write queue and local database. Recovery and save-failure behavior have automated coverage. Care navigation and ordinary route removal now wait for successful persistence.
- Nurse care-plan projections omit clinician-private note and assigned-clinician fields. Clinical writes are scoped to assigned clinicians; nurse incident mutations are scoped to their owner.
- Academy learner state is in-memory and keyed to the content pack/version. It has no database persistence or AES record linkage in the inspected architecture.
- The application/test workflows use synthetic demo records. No T0/T1 research scores or source-patient identifiers were added to Academy state or SQLite.

## Limits and privacy observations

- No actual device was connected, so offline startup, force-stop recovery, database-file access, Android log output and device restart durability were not exercised. These remain acceptance items, not verified claims.
- `AuditLogger` explicitly describes its local audit records as demonstration coordination records, not tamper-proof legal evidence. Its catch logs an error object; `AccessScreen` also logs an onboarding-storage error object. Source inspection did not identify patient values in these log calls, but device-log verification was not performed and error-object logging should be reviewed against the eventual production diagnostics policy.
- No encryption, retention period, cloud synchronization, hospital/HIS connection or legal compliance claim is made by this report.
- Synthetic data only was used. No new persistence architecture or clinical data flow was introduced.

## Change and regression

The care-role boundary and capture-save interruption fixes are the only data-integrity corrections in this wave. Existing migration/schema behavior was preserved. Database regressions verify role and ownership enforcement; screen regressions verify the latest draft is retained when a save fails during navigation.

## Required follow-up

Before any real clinical deployment, obtain the applicable privacy/legal/institutional decisions and perform an authorized device-level storage and diagnostics review. This operation did not initiate that review.
