# Date and time input family

## Control and optional field presentation

Use [`createUiDateControl`](../api/functions/createUiDateControl.md), [`createUiTimeControl`](../api/functions/createUiTimeControl.md) or [`createUiDateTimeControl`](../api/functions/createUiDateTimeControl.md) to combine one field owner with temporal normalization, eligibility and editing coordination. The [temporal guide](../guides/temporal-inputs.md) shows how to bind the controls. See [`UiTemporalOptions`](../api/types/UiTemporalOptions.md) and [`UiTemporalInputBinding`](../api/types/UiTemporalInputBinding.md) for the API.

Each control exposes its field for form participation and target-specific bindings such as bindings.dateInput, bindings.timeInput or bindings.dateTimeInput. UiField is optional presentation. A bound standalone input gets its value, validation and semantic editing context from the control, without depending on an enclosing UiField. The application supplies an accessible name on the actual editing target and presents relevant validation feedback when UiField is absent. Composite/range views must preserve a meaningful group name and localized endpoint names. The same field description associations reach the endpoint editors.

With UiField, its field must match the binding's owning field; mismatches must be rejected rather than selecting one owner implicitly. Without UiField, the same field can still be registered with UiForm's control: form participation is independent of wrapper presence. A standalone editor can use the binding directly, with or without form registration.

Views own focus, popup/highlight state and presentation. Controls own temporal semantics and validation coordination. Multiple compatible views may borrow one control intentionally; concurrent unfinished editing sessions require explicit coordination to avoid lost drafts or validation against stale values. Business owners control lifetime; a borrowing view must not dispose a shared control on unmount. Custom views can consume public target contracts without depending on the concrete factory.

## Values, codecs and presentation

Date values use canonical date strings such as `2026-10-20`; time values use strings such as `09:30` or `09:30:45` under an explicit precision contract. Local datetime values use strings such as `2026-10-20T09:30`; instant representations and timezone context must be distinguished explicitly. No backend date-library class becomes the required public value type.

Local datetime strings have no zone suffix. UTC datetime strings end in `Z`. Set a fixed offset through `timeZone`. Datetime strings with numeric-offset suffixes fail validation. [`createUiDateTimeCodec`](../api/functions/createUiDateTimeCodec.md) supports `Date`, Unix seconds and Unix milliseconds as explicit output choices. Converting a local datetime to an instant requires a configured zone. That zone stays separate from the returned instant. Date and time codecs return canonical strings or ranges.

The field and codec own interpretation, validation, dirty/reset behavior and accepted values. Temporal codecs provide calendar and clock validation, precision, timezone conversion for datetime, and ranges. Reusable business compositions own this configuration. Backend-native value coercion must preserve the business value.

Displayed date/time is a view-owned projection of the represented value. Locale, date order, separators and hour-cycle presentation do not redefine its canonical representation. UiTemporalPresentation provides optional locale and hourCycle preferences; the backend owns actual appearance and localized editing. Business codecs parse the fixed-format temporal representation into business values and format back to that representation. Arbitrary display format/parse adapters are not part of the public API. Decoding localized edits produces canonical candidate/draft information for semantic codec validation. An opaque codec does not implicitly supply picker eligibility or display-timezone context; a shared definition or paired binding must coordinate these without duplicating rules.

Unfinished/invalid editing must remain distinguishable from empty input and intentional open endpoints. Views may retain interaction drafts, but every relevant change must participate in field invalidation, dirty state, reset and submission checks. The previous valid value must not be submitted while a conflicting unfinished edit is displayed. Invalid strings remain field drafts and fail parsing before submission. The canonical codec rejects nonzero units below its configured precision. Free-form text entry follows its separate [normalization rules](../guides/temporal-inputs.md). Changing presentation must preserve unfinished input and the meaning of accepted values.

Temporal dirty comparison normalizes valid drafts and compares invalid drafts structurally. Validation remains independent of dirty state. An explicitly configured `defaultTime` can complete a date-only datetime entry. The completed value follows the same zone and eligibility rules. Incomplete or malformed supplied time stays invalid.

Omitted seconds and fractional seconds are zero. Equivalent spellings normalize to the same value for codec and dirty comparisons.

## Datetime timezone context

Within this family, local-time-to-instant ambiguity concerns datetime; date-only and time-only values do not implicitly acquire a timezone. A local datetime need not denote an instant. If converting it, timezone interpretation, view projection and date/time eligibility must share explicit context.

Use an IANA timezone, `UTC` or an explicit fixed offset such as `+08:00` for `timeZone`. In `valueMode: 'utc'`, the zone controls the projection of stored instants and is required to convert local editor input. A nonexistent local time fails validation. For repeated local times, `disambiguation` defaults to `'reject'` and accepts `'earlier'` or `'later'` to choose the corresponding instant. See the [temporal guide](../guides/temporal-inputs.md#timezone-conversion-limit) for an example of how timezone conversion affects the displayed date.

## Ranges

Date-only ranges are **[start, end]**, inclusive at both ends. A date range from `2026-10-20` to `2026-10-21` includes both days; equal dates mean one included day. If a business operation needs an equivalent datetime interval, use midnight of the start date through **excluding midnight after the end date**, in its explicit timezone. This includes fractional seconds without manufacturing a last instant such as 23:59:59.

Time and datetime ranges are **[start, end)**, start inclusive and end exclusive. A datetime interval ending at midnight excludes that midnight. Equal datetime boundaries form an empty interval, accepted only with `allowEmptyRange`.

A range represents one business field and one coherent UiInputFrame, even when the backend renders two editors. Ranges use named start/end members with the range option on the control. Unrelated date/time fields need not become a range.

Bounded time ranges use ordinary clock editing: an end clock at or before start means the following day. Equal clocks mean 24 hours, not an empty interval. The start must be within the clock day and duration must be positive and at most 24 hours. Canonical extended-hour ends preserve day displacement: `[22:00,26:00)` represents 22:00 to 02:00 next day; `[00:00,24:00)` represents a whole clock day. The backend shows ordinary end clocks with a next-day indication. Longer spans use datetime or another representation. A zoned midnight-to-midnight datetime interval need not last exactly 24 elapsed hours around offset transitions.

Both boundaries are specified by default. A leading boundary-mode selector offers both specified, start only, end only and unrestricted, filtered by `allowOpenStart`, `allowOpenEnd` and `allowUnrestricted`. These modes describe whether boundaries exist; they do not change endpoint inclusion. Hidden endpoint drafts survive mode switches; reset, Clear and external replacement discard retained drafts. Unfinished supplied text remains invalid, never implicitly unbounded. Backends prioritize native range controls for bounded mode and scalar controls for one-sided modes. Native partial models do not establish intentional-open semantics.

Use `null` for an empty whole field. Use `{ start: value, end: null }` for an unbounded upper end and `{ start: null, end: value }` for an unbounded lower end. Null endpoints are valid only when the corresponding policy permits them. `{ start: null, end: null }` means an unrestricted interval, not an empty field, and is rejected unless explicitly enabled. Invalid/unfinished endpoint drafts must not be encoded as a valid null endpoint. Avoid Infinity, empty strings and sentinel dates as open-bound values.

## Allowed and disallowed values

[`UiTemporalEligibility`](../api/types/UiTemporalEligibility.md) accepts a synchronous boolean predicate or a `{ values, otherwise }` lookup. Use `otherwise: false` for an allowlist and `otherwise: true` for a denylist. The same configured rules feed field validation and picker eligibility for individual candidates.

`allowed` receives canonical values, including UTC strings with `Z` in UTC mode and normalized extended-hour endpoints in overnight time ranges. In datetime controls, `dateAllowed` and `timeAllowed` receive the displayed date and time parts in the configured zone for UTC values. Every applicable rule must permit the candidate. An omitted rule adds no restriction. Picker increments and display formatting are independent of these rules.

The parser checks each supplied endpoint, including an exclusive end. If a boundary is valid in a domain where the covered values immediately following it are blocked, express that distinction in the business rules. `rangeAllowed` receives the normalized range after boundary and ordering checks and can enforce covered-value rules. Endpoint eligibility alone cannot establish that an interval has no blocked interior.

Keep predicates synchronous, side-effect-free and inexpensive. Load remote availability separately and supply its resolved decisions to the control. Asynchronous eligibility and a shared provider or cache protocol are outside the current API.

Backends should allow navigation into dates whose time availability is unknown and evaluate concrete candidates without scanning the full time domain. A failed check for one time does not establish that the whole date is unavailable. Whole-interval policies belong in `rangeAllowed`, including rules over unbounded ranges. If a backend caches eligibility, it must invalidate cached decisions when the rule or its input context changes. Measure callback counts and interaction latency for expensive availability rules.

## Implementation responsibility and acceptance

Backends own presentation, native integration, focus/keyboard behavior and accessible grouping. They adapt native range normalization, date objects and partial-state behavior to the shared contract. Strong native datepicker support does not establish all range, codec or timezone guarantees.

Verify strict dates/leap days, time precision, codec round trips, canonical/display separation, unfinished drafts, reset/dirty/submission, no date-only timezone shifts, zoned datetime gaps/overlaps/conflicts, allow/deny combinations, blocked range interiors, inclusive date and exclusive time/datetime boundary behavior, overnight inference and the 24-hour limit, open-end options and malformed endpoints. Browser acceptance covers names/feedback, field and endpoint focus, keyboard/IME editing, locale/format changes, mobile/RTL and popup hosting. Readonly and disabled prevent editing. One coherent range frame retains its focus treatment while an adapter-owned picker is open; browser-owned pickers follow native focus behavior. Check range geometry at narrow allocations and supported sizes. Verify physical presentation in a real browser in addition to core and DOM behavior.

Related: [codec contract](../api/types/UiCodec.md), [forms](form.md), [control ownership](ui-state.md).
