<script setup lang="ts">
  import { onMounted, onScopeDispose, ref } from 'vue'
  import {
    createUiListControl,
    createUiLocalListSource,
    UiApp,
    UiButton,
    UiCollectionField,
    UiCollectionView,
    UiContent,
  } from '@uninterface/uninterface'

  type Order = { id: string; customer: string }

  const records: readonly Order[] = [
    { id: 'Order 101', customer: 'Ada' },
    { id: 'Order 102', customer: 'Grace' },
  ]
  const presentation = ref<'table' | 'cards-full-width'>('table')
  const readCount = ref(0)
  const readRecords = createUiLocalListSource<Order>({ items: () => records })
  const orders = createUiListControl<Order>({
    itemKey: (order) => order.id,
    query: { filters: {}, sort: [] },
    source(query) {
      readCount.value++
      return readRecords(query)
    },
  })

  onMounted(() => void orders.refresh())
  onScopeDispose(() => orders.dispose())

  function switchPresentation() {
    presentation.value =
      presentation.value === 'table' ? 'cards-full-width' : 'table'
  }
</script>

<template>
  <UiApp>
    <UiContent>
      <h1>Browse orders</h1>
      <UiButton @click="switchPresentation">
        {{ presentation === 'table' ? 'Show cards' : 'Show table' }}
      </UiButton>
      <p role="status">Source reads: {{ readCount }}</p>
      <UiCollectionView
        :binding="orders.bindings.list"
        :presentation="presentation"
        aria-label="Orders"
      >
        <!-- @vue-generic {Order} -->
        <UiCollectionField
          field-key="id"
          label="Order"
          role="title"
        >
          <template #default="{ item }">{{ item.id }}</template>
        </UiCollectionField>
        <!-- @vue-generic {Order} -->
        <UiCollectionField
          field-key="customer"
          label="Customer"
        >
          <template #default="{ item }">{{ item.customer }}</template>
        </UiCollectionField>
      </UiCollectionView>
    </UiContent>
  </UiApp>
</template>
