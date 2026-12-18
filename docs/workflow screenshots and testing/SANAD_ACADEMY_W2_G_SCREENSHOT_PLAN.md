# SANAD Academy — Wave 2G Screenshot Journey Plan

**Status:** Capture pending. This is a plan only; no Wave 2 screenshots were
captured. The existing 27-image SANAD journey and its report are preserved.

| # | Screen/state | Expected visible content | Interaction | Screenshot must demonstrate | Relevant automated test area |
|---:|---|---|---|---|---|
| 1 | Access screen with Academy independent entry | Academy entry separate from AES/role access | Select Academy | Independent access boundary | Academy navigation/access tests |
| 2 | Academy home/module index | Published modules only, localized titles and empty state if none | Open module list | No draft modules exposed | `loader` and Academy navigation tests |
| 3 | Published module detail | Published lessons and truthful module description | Open a lesson | Route and published-content boundary | Academy screen tests |
| 4 | Lesson opening | One clear title, objective and progress context | Scroll to objective | Objective is visible before practice | `academy-screens.test.tsx` |
| 5 | Explanation/source section | Authored explanation and available source card | Read and continue | Content/source references render without unsupported authority | Screen/content validation tests |
| 6 | Activity before response | Prompt and options; answer key not shown | Choose an incorrect answer, do not submit yet | No accidental answer leakage | Activity renderer tests |
| 7 | Submitted incorrect response | Outcome, authored rationale and relevant option feedback | Submit | Response-specific feedback appears after submission | Feedback renderer tests |
| 8 | Retry state | Retry affordance and retained session context | Retry and change answer | Retry behavior does not erase first-attempt evidence | Learner-progress tests |
| 9 | Submitted correct response | Correct outcome and authored explanation | Submit corrected response | Latest outcome updates without mastery language | Learner-progress/screen tests |
| 10 | Optional hint | Hint content is optional and localized | Open hint, then return | Hint use is not punitive or a correctness label | Hint renderer tests |
| 11 | Constructed-recall draft candidate | Private response field and optional model reveal | Enter synthetic text; reveal model | Text remains ephemeral; capture only if candidate is approved/published | Constructed-recall renderer tests |
| 12 | Fictional scenario | Fictional label, choices and debrief | Complete a synthetic path | Scenario remains ungraded | Scenario renderer tests |
| 13 | Progress view | Session-only completion/outcome summary | Open progress | Observations are not mastery/competence | Learner-progress/screen tests |
| 14 | Revision view | Provisional due suggestion and rationale | Open suggested lesson | Reminder is optional, not validated retention | Learning-engine/orchestrator tests |
| 15 | Academy glossary | Published term list or honest empty state | Open glossary | No unpublished term appears | Glossary/screen tests |
| 16 | Local search results | Published lesson/reference/term results only | Search a synthetic term | Search excludes answer keys and unpublished content | Search-index tests |
| 17 | Arabic lesson/activity | Correct RTL direction, text wrapping and option order | Switch locale to Arabic | No clipped/misordered mixed-script content | Arabic screen tests; physical-device acceptance pending |
| 18 | Return within session | Previously visited lesson and session-only progress | Navigate away and return | State preserved only within current session | Progress/session lifecycle tests |
| 19 | Session reset confirmation/state | Reset action and cleared progress | Reset session | First attempts, retries, hints and reminders clear | Learner-progress reset tests |

## Capture conditions

- Use an authorized Android emulator/device with a clean synthetic session; do
  not clear or reset application data belonging to another workflow/user.
- Capture only the app surface; do not include real patient, participant, or
  personal information.
- Record device/API level, locale, font scale, content pack/version and test
  fixture state for each capture.
- Do not manufacture a clinical lesson as published merely to obtain a
  screenshot. Steps 3–10 and 13–18 require a separately approved/published
  synthetic educational fixture or a permitted test-only route.
- Steps 11–12 are draft-only material today and must not be presented as
  production screens unless their publication gate is later met.
- Save new captures under a new, clearly labeled subfolder; do not overwrite
  the existing Welcome/access/nurse/clinician screenshots.
