# SANAD Wave 4-F — Privacy and Operational Logging

## Static review

Reviewed `AuditLogger`, onboarding storage error handling in `AccessScreen` and `PrototypeDisclaimerScreen`, and role-stat loading in `AesGuardianWorkspaceScreen`, plus the local AES data paths and Wave 3 privacy findings.

Before Wave 4, four catches passed raw exception objects to `console.warn`. Exception messages and attached values can include storage paths, SQL/database details or runtime state. No patient value leak was reproduced, but the object-level logging was unnecessary for these recovery paths.

## Change made

Replaced raw exception-object logging with fixed, bounded diagnostics:

| File | Diagnostic retained | Recovery behavior retained |
|---|---|---|
| `src/core/audit/AuditLogger.ts` | Audit write failed. | Audit failure remains non-fatal to the caller. |
| `src/features/aes-guardian/screens/AccessScreen.tsx` | Onboarding state read failed; safe disclaimer route selected. | Demo entry continues through the disclaimer. |
| `src/features/aes-guardian/screens/PrototypeDisclaimerScreen.tsx` | Onboarding completion could not be persisted. | Existing navigation continues; no exception detail is exposed. |
| `src/features/aes-guardian/screens/AesGuardianWorkspaceScreen.tsx` | Role statistics could not be loaded. | Existing error state and retry remain available. |

The diagnostic does not include error messages, exception objects, user/incident IDs, form values, clinical details or database records. This is a local console diagnostic change only; no remote telemetry, analytics, cloud sync or new logging dependency was added.

## Data and claims boundaries

- AES/declaration/care state remains local SQLite; Academy content remains bundled and progress in-memory/session-only.
- No source-patient identifiers, research scores/codes, learner history or AES linkage were added to Academy or SQLite.
- Audit rows remain operational local records, not legally immutable, cryptographically signed or tamper-proof.
- No encryption, legal compliance, retention policy, institutional authorization or production authentication claim is made.

## Verification limits

Static inspection confirms the edited console calls no longer pass raw exceptions. Automated onboarding/workspace and database tests exercise their surrounding behavior, but no dedicated device logcat, crash-reporting service, storage-file inspection, Android restart, or production diagnostics review was performed. Those checks require an authorized device and an approved privacy/diagnostics policy.
