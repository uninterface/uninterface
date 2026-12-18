# UiBadgeVariant

A filled badge uses a strong fill
with a contrasting label. A soft badge uses a light tint and may have a
subtle border. An outline uses a visible boundary with a neutral or
transparent interior. The theme supplies the concrete colors, contrast and
geometry. All three treatments support the same semantic color roles.

## API

### Import

```ts
import type { UiBadgeVariant } from '@uninterface/uninterface'
```

### Declaration

```ts
export type UiBadgeVariant = 'filled' | 'soft' | 'outline'
```

### Values

| Value | Meaning |
| --- | --- |
| `'filled'` | Use a filled surface. |
| `'soft'` | Use a subdued tinted surface. |
| `'outline'` | Give the surface a visible outline. |

## Usage

Omitting the variant preserves the backend's default treatment. See
[`UiBadge`](../components/UiBadge.md) for examples and capability requirements.
