# UiIconName

The 52 default literal names plus extensible strings. Type acceptance alone does not prove a runtime mapping exists: UiIcon rejects unknown names. Prefer namespaced plugin/domain names such as `billing.invoice`. See [the catalogue](../constants/uiIconNames.md) for default meanings.

## API

### Import

```ts
import type { UiIconName } from '@uninterface/uninterface/icons'
```

### Declaration

```ts
import { uiIconNames } from '@uninterface/uninterface/icons'

export type UiIconName = (typeof uiIconNames)[number] | (string & {})
```

## Usage

Verification: a registered extension renders; an unregistered extension fails visibly.
