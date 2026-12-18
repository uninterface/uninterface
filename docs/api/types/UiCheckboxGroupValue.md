# UiCheckboxGroupValue

`string[]` is the checkbox group editing representation. It contains unique stable choice keys; [] is empty and membership is unordered. Configure a field inputEquals comparator for set-style dirty equality. Missing selected keys survive source refresh. See [`UiCheckboxGroup`](../components/UiCheckboxGroup.md).

## API

### Import

```ts
import type { UiCheckboxGroupValue } from '@uninterface/uninterface'
```

### Declaration

```ts
export type UiCheckboxGroupValue = string[]
```

## Usage

Check membership arrays through codec and field validation. See [form value ownership](../../contracts/form.md#values-requiredness-and-normalization).