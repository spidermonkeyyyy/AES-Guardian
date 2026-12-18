# SANAD Wave 3-H: End-to-End Workflow and Screenshot Plan

## Device status and artifact preservation

`adb devices -l` returned `List of devices attached` with no devices. No Wave 3 screenshots were captured and no APK was built or installed. The user-owned `docs/workflow screenshots and testing/` directory was left unchanged; it contains the existing 27 PNG workflow images plus `SANAD_ACADEMY_W2_G_SCREENSHOT_PLAN.md` and `SANAD_END_TO_END_WORKFLOW_TEST_REPORT.md`.

Run the following on an authorized connected device/emulator after clinical and content scope is confirmed. Use synthetic records only. Capture screenshots only during actual execution; annotate any unavailable or blocked step rather than fabricating a result.

## Sequenced execution matrix

| # | Journey / action | Expected observable result | Evidence/state |
|---:|---|---|---|
| 1 | Launch application | Existing entrance renders; language/theme state is retained. | Capture launch screen only if executed. |
| 2 | Open main access/dashboard | Synthetic demo path is available; Academy entry does not require a declaration. | Verify Academy entry is visible before role selection. |
| 3 | Enter nurse demo and start AES incident capture | Capture opens with no source-patient identifier field. | Use synthetic role/data. |
| 4 | Enter exposure circumstances | Required labels, approved categories and date/time controls render. | Do not invent clinical values. |
| 5 | Trigger validation, correct fields | Invalid/missing values remain visible with localized errors; no success state. | Test FR/EN/AR where device allows. |
| 6 | Save and leave an incomplete draft | Draft persists locally and is recoverable. | Record exact test input as synthetic. |
| 7 | Reopen/resume draft | Previously entered values return unchanged. | Verify no duplicate draft. |
| 8 | Interrupt or navigate away during a pending save | Failed save keeps capture open; successful save allows requested navigation. | Include ordinary back and app background cases. |
| 9 | Complete the synthetic declaration/incident record | Completion follows an actual successful database write; repeat taps do not duplicate. | Do not interpret as clinical approval. |
| 10 | Open care orientation for that incident | Correct incident and available clinician plan are shown. | Unknown clinical data remains unavailable. |
| 11 | Review consultation/follow-up information | Consultation and milestones have clear status/provenance; no universal schedule is implied. | Show empty/no-plan state if applicable. |
| 12 | Record permitted nurse attendance/status event | The event is saved with nurse provenance; J0 clinical status is not editable. | Verify J0 remains read-only. |
| 13 | Enter independent Academy | Academy opens from guest, nurse Education or clinician-mode entry without declaration. | Verify exit/back behavior. |
| 14 | Browse available published content | Only published learner content appears; empty core-curriculum state is truthful. | Keep preview mode visibly labeled. |
| 15 | Complete one activity | Feedback, optional hint and retry behavior match the existing lesson rules. | No clinical judgment or learner profile is implied. |
| 16 | View and reset session progress | Progress is session-only and reset clears it; content-version state is isolated. | Confirm no SQLite learner record. |
| 17 | Return to main application | Back/exit returns to the expected prior access or role screen without losing AES draft data. | Record actual navigation result. |

## Additional states to include

Repeat appropriate steps offline; test Academy bundled content without a network; exercise loading/error/retry and empty states; interrupt the app during draft save and reopen; test Arabic RTL and date presentation; verify no AES values appear in Academy progress or logs. Device and screenshot acceptance remains pending.
