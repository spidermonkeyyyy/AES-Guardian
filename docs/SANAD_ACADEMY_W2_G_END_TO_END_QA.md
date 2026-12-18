# SANAD Academy — Wave 2G End-to-End QA

## Verification result

Automated Academy tests passed in the full repository run. The complete Jest
suite ran 89 suites / 1,729 tests: 87 suites and 1,727 tests passed; two
unrelated AES-Guardian touch-target tests failed because their expected
flattened style `height` values were `undefined`. No Academy test failed.

`npm run typecheck`, repository ESLint, targeted ESLint for the changed Academy
files and `git diff --check` passed. Repository ESLint reported 0 errors and
377 warnings. No APK build/install was performed. `adb` is
available, but `adb devices -l` reported no connected emulator or device.
Consequently no screenshot in this wave is represented as a new device
capture.

The Academy screen tests exercise the reader, module, glossary, search,
assessment interactions, feedback, retries, Arabic RTL, progress and session
reset using synthetic published fixtures. They do not prove clinical content
approval or learner outcomes. Production currently publishes no core module;
the visible published supplementary lesson is the limited v1.0.0 baseline.

## Full learner-journey status

| Journey step | Status |
|---|---|
| Launch and independent Academy access | Automated navigation/access boundary tests pass; no device capture. |
| Browse core modules and open core lesson | Not available in production because core modules/lessons remain unpublished; synthetic screen tests cover routes. |
| Read objective and explanation | Covered with synthetic content; actual clinical draft is not production-visible. |
| Answer, receive feedback, hint and retry | Automated screen/activity tests pass. |
| Related concept and glossary search | Search/glossary code and tests pass; no Academy glossary terms are currently published. |
| Visual explanation | No production image asset; reader presents the unavailable-asset placeholder. |
| Progress and revision | Session-only state and provisional revision suggestions covered in unit/screen tests. |
| Leave and return in the same session | Reader lifecycle coverage is automated; no installed-app/device journey performed. |
| Reset and verify cleanup | Automated progress/reset regressions pass. |
| Arabic RTL | Selected automated screen tests pass; device font/bidi acceptance remains pending. |

## Screenshot journey plan

The pre-existing `docs/workflow screenshots and testing/` folder and 27-image
workflow are user-owned artifacts. They were not changed. Its prior report
states that core Academy modules/terms and Academy lesson/progress journeys
were not exercised. A supplementary plan for an authorized future run is at
[`workflow screenshots and testing/SANAD_ACADEMY_W2_G_SCREENSHOT_PLAN.md`](workflow%20screenshots%20and%20testing/SANAD_ACADEMY_W2_G_SCREENSHOT_PLAN.md).
All capture entries remain pending because no device was connected.

## Regression failure disposition

The two full-suite failures are in
`src/features/aes-guardian/__tests__/prevention-action-register-ui.test.tsx`
and `prevention-overview-ui.test.tsx`. Their 48dp checks receive `undefined`
from style flattening. They are outside the Academy change scope and were not
modified. All Academy suites, including content validation after this wave’s
changes, passed.

## Disposition

**AUTOMATED VERIFICATION: PASS for Academy.**
**FULL REPOSITORY: PARTIAL**, due to the two unrelated UI test failures.
**DEVICE/SCREENSHOT CAPTURE: NOT TESTABLE**, no emulator or physical Android
device connected. No native build or install was attempted.
