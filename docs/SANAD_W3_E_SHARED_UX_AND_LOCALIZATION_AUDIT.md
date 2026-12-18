# SANAD Wave 3-E: Shared UX and Localization Audit

## Findings

- Root navigation, role-specific AES screens and the public Academy stack use the existing React Navigation architecture. No framework migration or dependency was made.
- Shared AES controls and `AppText`/`AppTextInput` remain in use. The Wave 3 changes add navigation and authority safeguards without changing the frozen app entrance, logo, green identity or theme architecture.
- Touched declaration, care and Academy screens resolve strings through localization helpers. The incident and care screens use layout-direction helpers; Academy text layout provides both `textAlign` and `writingDirection`.
- French, English and Arabic code paths exist. Tests exercise representative localized strings and Arabic input direction. This is code-level evidence, not proof of device-rendered translation quality or Arabic text shaping.
- Navigation feedback for a failed draft save is localized and retains the user's entered values. Existing loading/error/empty states are retained.
- No broad redesign or new accessibility acceptance gate was introduced.

## Integration correction

The clinician-mode home now offers a direct route to independent Academy access. This does not change the app entrance, role authorization for clinical screens, or clinical content.

## Pending checks

- No connected Android device/emulator was available (`adb devices -l` returned no devices). Arabic RTL layout, date formatting, keyboard behavior and touch interactions require device acceptance.
- Bilingual/clinical linguistic approval remains a governed review activity. Code-level translation coverage cannot replace it.
- The repository baseline includes two unrelated touch-target tests that fail because expected `height` values are `undefined`; both failures were reproduced in the pre-change baseline and again after Wave 3.
