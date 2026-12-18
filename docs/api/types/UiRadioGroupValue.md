# UiRadioGroupValue

`string | undefined` is the radio group editing representation. Undefined means no selection; the empty string is a valid key. The field codec maps the whole representation to business data. See [`UiRadioGroup`](../components/UiRadioGroup.md).

## API

### Import

```ts
import type { UiRadioGroupValue } from '@uninterface/uninterface'
```

### Declaration

```ts
export type UiRadioGroupValue = string | undefined
```

## Usage

Check single selected keys and empty values through the field codec. See [form value ownership](../../contracts/form.md#values-requiredness-and-normalization).