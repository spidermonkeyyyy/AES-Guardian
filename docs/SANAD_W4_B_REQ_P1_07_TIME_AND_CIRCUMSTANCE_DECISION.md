# SANAD Wave 4-B — REQ-P1-07 Time and Circumstance Decision

## Decision status

`REQ-P1-07` remains `awaiting_user_approval` in the master requirements and decision register. No time/circumstance schema, validation or UI relaxation was implemented in Wave 4. The present nurse form still requires exact date/time and circumstances. Programme II Batch 5 and Programme III Batch 3 support a proposal, not authorization.

## Candidate representations

| Candidate | User interaction and representation | Validation / requiredness | Compatibility, display and provenance |
|---|---|---|---|
| Exact date and time | User explicitly selects “Exact”; enters calendar date and local `HH:MM`. Store exact date/time with existing timezone ID and offset. | Require syntactically valid values only when “Exact” is selected. Never prefill current time. | Existing exact nurse rows remain exact. Later views label the value “Exact as recorded”; exactness is user-reported, not independently verified. Preserve owner and update provenance. |
| Approximate time or range | User selects “Approximate”; chooses an approximate interval, such as “between 10:00 and 12:00” or a shift-period option only if locally approved. Store lower and upper local bounds; do not derive a midpoint. | Require both bounds, ordered and associated with the selected date/date range. For overnight ranges, collect an explicit next-day boundary rather than guessing. | Additive precision/range fields require an approved migration. Display as “Approx. 10:00–12:00”; never collapse to one time. |
| Unknown time | User explicitly selects “Unknown”; time and range fields remain null. | Valid explicit state; distinct from no answer or a partially completed form. No “now” default. | Add explicit precision state. Existing null time cannot be silently reinterpreted as intentionally unknown; preserve as legacy/unresolved until reviewed. Display “Time unknown.” |
| Partially known time | User identifies a bounded interval or the known portion (for example, approximate hour with uncertain minutes). | Represent as a range/precision, not a fabricated `HH:MM`. If the known information cannot be represented without an arbitrary bound, choose “Unknown” and optionally explain. | Do not round or synthesize an exact value. Display the entered range with an “Approx.” qualifier. |
| Date known, time unknown | User records the known date and selects unknown time separately. | Date and time certainty are independent; date can be exact while time is unknown. | Additive time precision is needed. This is the simplest high-value case and must not require a fictitious hour. |
| Approximate or unknown date | User selects exact, approximate/range, or unknown date independently of time. | Require an explicit date-certainty selection if the owner authorizes unknown dates. Approximate date needs explicit bounds; no automatic current date. | Requires additive date precision/range fields. Preserve existing dates as recorded; do not infer certainty beyond legacy UI behavior. |
| Uncertain circumstances | User can select “Known,” “Partly known,” or “Unknown/not recorded,” then optionally add a short explanation. | Circumstances narrative is optional under the proposal. Distinguish untouched from explicit unknown. Free text must warn against patient/source-patient identifiers. | Existing text remains untouched. Proposed certainty state is additive; later care views retain the “uncertain” qualifier. |
| Additional context | Optional short text when structured choices do not fit. | Optional, length-limited, non-identifying; no clinical interpretation or automated severity. | Existing `circumstances` can hold text but currently has different semantics in each workflow; do not silently repurpose it. Record actor and edit time using existing ownership/update fields; any new audit history needs separate approval. |

## Proposed requirement for owner approval

> **REQ-P1-07 proposal:** In nurse incident capture, do not require a falsely precise time or circumstance narrative. Ask the user to select an explicit time precision (`exact`, `approximate range`, or `unknown`) and represent date certainty independently (`exact`, `approximate range`, or `unknown`) if the owner approves unknown dates. Retain the current timezone context for any provided time. Keep circumstances optional, distinguish no answer from an explicit “unknown,” and permit a brief non-identifying explanation. Never default incident time/date to the current moment, compute a midpoint, or convert an unknown value to an exact timestamp. Display precision labels in incident detail and care views.

### Recommended representation (not implemented)

```text
incident_date_precision = exact | approximate | unknown
incident_date = YYYY-MM-DD | null
incident_date_start = YYYY-MM-DD | null
incident_date_end = YYYY-MM-DD | null

incident_time_precision = exact | approximate | unknown
incident_time = HH:MM | null
incident_time_start = HH:MM | null
incident_time_end = HH:MM | null
timezone_id = existing IANA zone
timezone_offset_minutes = existing offset

circumstances_certainty = known | partial | unknown | unanswered
circumstances = optional non-identifying text | null
```

For exact time, only `incident_time` is set. For approximate time, both bounds are set and no single exact value is persisted. For unknown time, all time values are null and precision is explicitly `unknown`. A `legacy/unresolved` compatibility value may be needed because existing null values do not prove a deliberate “unknown” selection. The final field names and migration version require owner approval and database review.

## Example later-view wording

| Stored knowledge | Example |
|---|---|
| Exact user-reported time | `Date: 12 May 2026 · Time: 10:15 (exact as recorded)` |
| Approximate range | `Date: 12 May 2026 · Time: approx. 10:00–12:00` |
| Date known, time unknown | `Date: 12 May 2026 · Time: unknown` |
| Approximate date and unknown time | `Date: approx. 11–12 May 2026 · Time: unknown` |
| Circumstances uncertain | `Circumstances: partly known — “noticed after the procedure”` |

These are display examples only, not clinical advice or a claim that the fields exist.

## Compatibility, migration and testing gates

- Do not alter the current database in this phase. A future design must be additive, retain existing `incident_time`, `incident_date`, timezone values and rows, and provide migration tests for existing exact values, nulls, invalid ranges, overnight ranges and rollback/read compatibility.
- Do not infer `unknown` from a legacy null time, and do not infer `exact` beyond existing recorded values. Existing records stay unchanged unless an owner-approved data policy says otherwise.
- Validate date certainty separately from time certainty. Validate range ordering and timezone display without converting ranges to UTC points or midpoints.
- Test unanswered versus explicit unknown; exact, approximate, unknown and partial inputs; Arabic RTL and French/English labels; save/resume; later care display; duplicate save; invalid range; date rollover; offline operation; and actual device keyboard/date-picker behavior.
- No migration, changed validation, current-time default, exact-time synthesis, clinical interpretation, or care schedule was added in Wave 4.
