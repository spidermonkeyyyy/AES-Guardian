# SANAD Visual & Interaction Quality — Batch E20
## Isolated Synthetic Clinician Android Acceptance

**Outcome: PASS for isolated clinician queue/detail and FR/EN/AR headers.**
The original `l3andalib` app data was not used for clinical UI acceptance.
The installed build ran on a fresh, separate AVD with two explicitly
synthetic, unassigned fixtures. No plan action was activated.

## Preservation, build, and installation

- Repository: `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
- Branch / HEAD before and after: `migration/aes-guardian` /
  `6613859de9978f0de6ad048cfd758fcd26a70a35` (expected HEAD matched).
- Initial porcelain: 46 entries — 25 modified tracked, 21 untracked,
  0 staged, 0 deleted.
- Final porcelain: 47 entries — 25 modified tracked, 22 untracked,
  0 staged, 0 deleted. The only new repository file is this report.
- Existing source/test changes, reports, generated Gradle files, and
  app data were preserved. No source or test files were edited in E20.
- Authorized `:app:assembleDebug`: **PASS**. No uninstall, app-data clear,
  or database reset was performed.
- APK: `android\app\build\outputs\apk\debug\app-debug.apk`,
  156,537,479 bytes; SHA-256
  `63B45BEC7F808EC1135D37258F282334C1E14A36B6F3C51A9A383E98FABDA082`.
- Installed APK SHA-256 on the isolated device exactly matches the build.
- Package `com.sanad`, version `0.1.0`, code 1, target SDK 35.
- Android displayed its 16 KB page-size compatibility notice on first
  launch; it was dismissed. App launch and subsequent navigation worked.

## Isolation strategy and proof

- Original AVD: `l3andalib`, serial `emulator-5554`.
- Isolated AVD: `sanad-e20-isolated`, serial `emulator-5556`, created
  under its own host AVD directory and virtual-device filesystem.
- The isolated AVD had no `com.sanad` installation before this batch.
  The package was installed only on `emulator-5556`.
- Both AVDs use the same application ID, but have separate package
  sandboxes and separate virtual data disks. No production ID, build
  variant, source configuration, or original database was changed.
- The original app remained installed at its existing path on
  `emulator-5554`; all fixture writes were directed only to
  `emulator-5556` after its empty incident/plan tables were confirmed.
- No AVD reset or modification of `l3andalib` was performed.

## Synthetic fixture provenance

- The isolated database initially contained zero incidents and zero plans.
- Two rows were inserted directly into the isolated app database after
  confirming its distinct AVD sandbox. Both were verified in SQLite
  before opening the clinician queue.
- Fixture IDs: `1` and `2`. Both have the same date
  (`2026-12-03`), exposure type (`percutaneous_exposure`), and recorded
  status; both have `is_synthetic=1`.
- The fixtures contain no source/patient or employee identity, source
  context reference, institution identifier, research code, or risk
  interpretation. Both remain unassigned; isolated care-plan count is 0.
- No additional fixture or assigned plan was created.

## Android configuration

- AVD/model: `sanad-e20-isolated` / `sdk_gphone16k_x86_64`.
- Android 16, API 36; physical resolution 1080 x 2400; density 420 dpi.
- Font scale 1.0; gesture navigation mode 2.
- Locale was restored to French using the existing welcome language
  selector after acceptance.

## Runtime acceptance results

| Check | Result | Observation |
|---|---|---|
| Current build installed on isolated AVD | **PASS** | On-device APK hash matches build. |
| French queue references/date/exposure | **PASS** | Cards show #1 and #2 with the same date/type; readable and not clipped. |
| French detail and selected-ID match | **PASS** | Opened #2 then #1; each detail showed its matching reference and metadata. |
| French Back to queue | **PASS** | Returned to the same queue with both records visible. |
| English native detail header | **PASS** | Header reads “Care plan”; no raw route key or overlap. |
| English Back to queue | **PASS** | Returned to queue with both references still present. |
| Arabic native header and RTL Back | **PASS** | Header reads “خطة الرعاية”; RTL title is legible and Back is on the right. |
| Arabic queue/detail references | **PASS** | #1/#2, date, and exposure type remain legible; Back returns to queue. |
| Unassigned queue/actions | **PASS** | Two unassigned cards and their actions are visible; no action was activated. |
| Assigned-plan card navigation | **NOT TESTED** | No safe assigned fixture existed; no plan was created to test it. |
| Nurse workspace/navigation | **PASS** | Returned to nurse Home, Education, and Help using existing navigation. |
| E19 Education Help notice spacing | **PASS** | Actual Help tab shows a comfortable, approximately 16-DP text inset. |

No create-plan control was pressed. Queue/detail references and IDs
matched for both records; this verifies visible selection behavior without
creating or assigning a clinical plan. No assigned-plan filter/navigation
claim is made because the isolated database had no assigned plan.

## Original app data integrity

- Read-only checks on `emulator-5554` confirm `com.sanad` remains installed.
- Original database still contains 3 incidents: 2 recorded and 1 draft;
  all 3 have `is_synthetic=0`. Original care-plan count remains 0.
- E18 reported original incident-row hash:
  `747861AF6BCAF08BF4E875484D005DC21A931D3B6F3D63F7AA604ABE74CC3401`.
- Full-column row comparison of preserved E18 pre-test snapshot, E20
  pre-test snapshot, and final read-only original database matched. The
  canonical full-row JSON SHA-256 for all three is
  `09C218D021B012AFCD455543C7C2B3C700A7D1C61603B2F27D3A9E97F0B42D2E`.
- The E18-reported hash value is retained above; no hash recipe was
  specified there. The independent full-row equality check confirms the
  original rows and draft are unchanged.
- Two synthetic incidents were created only in the isolated test sandbox.
  No original incident, draft, care plan, or source record was created,
  modified, submitted, or deleted.

## Genuine emulator evidence

Evidence directory:
`C:\Users\User\.copilot\session-state\9835575b-bb68-4e36-86bf-b18dfd396fd7\files\E20-isolated-20261203`

- `E20-FR-queue.png` — both French queue cards with local references.
- `E20-FR-detail-2.png`, `E20-FR-detail-1.png` — matching selected details.
- `E20-FR-queue-return.png` — French Back-to-queue behavior.
- `E20-EN-detail.png`, `E20-EN-queue-back.png` — English title and Back.
- `E20-AR-queue.png`, `E20-AR-detail.png`,
  `E20-AR-queue-return.png` — Arabic references, title, RTL Back.
- `E20-E19-Help-notice-AR.png` — Help notice with visible text inset.
- Screenshots are genuine captures from the running isolated app, not
  mockups. Database snapshots and APK evidence remain in the same folder.

## Limitations and closeout

- Assigned-plan detail navigation remains untested because creating a plan
  was explicitly prohibited and no isolated assigned fixture existed.
- Android 16 showed the 16 KB compatibility advisory; this did not prevent
  runtime acceptance. No source correction was made for that advisory.
- Existing original data was queried read-only and compared to preserved
  E18/E20 snapshots. No original data or existing worktree content was
  cleared, overwritten, or deleted.
- No real clinical incident was submitted. No care plan was created.
