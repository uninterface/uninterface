# UiChoiceFilterEditorOptions

[`createUiChoiceFilterEditor`](../functions/createUiChoiceFilterEditor.md) accepts two options.

- `selection: 'single' | 'multiple'` matches the criterion's string or readonly string-array value.
- `options` accepts a static or asynchronous [`UiEntrySource`](UiEntrySource.md). Choices use stable string keys and localized text. They can be disabled or organized into one level of groups.

## API

### Import

```ts
import type { UiChoiceFilterEditorOptions } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiEntrySource } from '@uninterface/uninterface'

export interface UiChoiceFilterEditorOptions {
  readonly selection: 'single' | 'multiple'
  readonly options: UiEntrySource
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `selection` | `'single' \| 'multiple'` | Read-only. Use `'single'` for a string criterion or `'multiple'` for an array criterion. |
| `options` | [`UiEntrySource`](UiEntrySource.md) | Read-only. Entry source that supplies available choices. |

## Usage

The helper's overloads enforce matching context/value and selection mode. Candidate loading is independent of collection data reads. The helper owns its entry source control for the filter session lifetime; ordinary view changes do not dispose it. Selection is field-owned; no competing entry selection scope is created. Retained unknown keys remain visible/repairable through the existing select contract.

The common editor chooses radios/checkboxes for a small flat column popup and select/multi-select elsewhere. Query meaning, policy and summary/removal remain definition concerns. This is an optional reusable editor, not a closed schema of possible filters. Custom editors remain supported.

Verify candidate identity, multiple-value membership, source lifecycle and context adaptation. See [createUiChoiceFilterEditor](../functions/createUiChoiceFilterEditor.md).
