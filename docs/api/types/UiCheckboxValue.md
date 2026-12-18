# UiCheckboxValue

`boolean | 'indeterminate'` is the standalone checkbox editing representation. Binary mode accepts only booleans; tristate accepts the sentinel. Activation resolves indeterminate to true, then toggles booleans. Codecs may map it to a business value such as null. See [`UiCheckbox`](../components/UiCheckbox.md).

## API

### Import

```ts
import type { UiCheckboxValue } from '@uninterface/uninterface'
```

### Declaration

```ts
export type UiCheckboxValue = boolean | 'indeterminate'
```

## Usage

Check binary and nullable three-state values through the associated checkbox. See [form value ownership](../../contracts/form.md#values-requiredness-and-normalization).