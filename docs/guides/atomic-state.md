# Publish related state in a custom workflow

Use [createUiAtomicSnapshot](../api/functions/createUiAtomicSnapshot.md) when one business component owns values that must become observable together. For example, when a checkout looks up a shipping quote, the pending destination and the previous price must not appear together as a new quote.

This component accepts business input and lookup functions. The quote and stock reads can finish independently. A change to gift wrapping preserves both pending reads. Reset and unmount retire both reads.

```vue
<script setup lang="ts">
import { computed, onScopeDispose } from 'vue'
import { createUiAtomicSnapshot, type UiRequestState } from '@uninterface/uninterface/state'

type Quote = { readonly formattedPrice: string }
const props = defineProps<{
  postalCode: string
  sku: string
  quote(postalCode: string, signal: AbortSignal): Promise<Quote>
  inStock(sku: string, signal: AbortSignal): Promise<boolean>
}>()

type Checkout = {
  shipping: UiRequestState<string, Quote>
  stock: UiRequestState<string, boolean>
  giftWrap: boolean
}
const initial = (): Checkout => ({
  shipping: { status: 'idle' },
  stock: { status: 'idle' },
  giftWrap: false,
})
const checkout = createUiAtomicSnapshot(initial())
const view = computed(checkout.read)
const quote = checkout.latestRequest('shipping', (postalCode, { signal }) =>
  props.quote(postalCode, signal),
)
const stock = checkout.latestRequest('stock', (sku, { signal }) =>
  props.inStock(sku, signal),
)

function lookup() {
  void quote(props.postalCode)
  void stock(props.sku)
}
function toggleGiftWrap() {
  checkout.commit(current => ({ ...current, giftWrap: !current.giftWrap }))
}
function reset() {
  checkout.commit(initial)
}
onScopeDispose(reset)
</script>

<template>
  <button type="button" @click="lookup">Check shipping and availability</button>
  <button type="button" :aria-pressed="view.giftWrap" @click="toggleGiftWrap">
    Gift wrap
  </button>
  <button type="button" @click="reset">Reset</button>

  <p v-if="view.shipping.status === 'loading'">Getting the shipping quote…</p>
  <p v-else-if="view.shipping.status === 'ready'">
    Shipping to {{ view.shipping.input }} costs {{ view.shipping.result.formattedPrice }}.
  </p>
  <p v-else-if="view.shipping.status === 'error'">Shipping quote unavailable.</p>

  <p v-if="view.stock.status === 'loading'">Checking stock…</p>
  <p v-else-if="view.stock.status === 'ready'">
    {{ view.stock.result ? 'In stock' : 'Out of stock' }}
  </p>
  <p v-else-if="view.stock.status === 'error'">Stock information unavailable.</p>
</template>
```

The displayed results identify the input that produced them. Connect prop changes to a new lookup or reset when the workflow should invalidate results on a changed input. Render the current record, and use a per-call outcome only when the caller needs to know how its own operation ended.

For operations that don't fit field-scoped replacement, publish the related fields in a single `commit`. Prepare data before publication. Run cancellation, notifications or persistence through the owning operation after the commit, using captured resource identities. Cross-control changes and server persistence follow their own contracts.
