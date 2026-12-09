# UiMessage

`type UiMessage = string | ((context: UiMessageContext) => string)`.

## API

### Import

```ts
import type { UiMessage } from '@uninterface/uninterface/i18n'
```

### Declaration

```ts
import type { UiMessageContext } from '@uninterface/uninterface/i18n'

export type UiMessage = string | ((context: UiMessageContext) => string)
```

## Usage

Text is literal; no implicit interpolation or HTML syntax. Functions use named parameters and standard Intl-backed helpers. They must return text synchronously and should be pure. Resource loading, rather than individual message rendering, can be asynchronous.

Verification: parameter/plural output changes with the selected message pack while markup-like text is rendered as text.
