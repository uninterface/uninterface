<script setup lang="ts">
  import { onScopeDispose, ref } from 'vue'
  import {
    createUiFieldControl,
    createUiFormControl,
    UiApp,
    UiButton,
    UiContent,
    UiField,
    UiForm,
    UiFormSubmissionError,
    UiTextInput,
  } from '@uninterface/uninterface'

  const savedName = ref('Ada')
  const failNextSave = ref(false)
  const form = createUiFormControl(
    {
      name: createUiFieldControl(savedName.value, undefined, [
        (name) => (name.trim() ? null : 'Enter a name.'),
      ]),
    },
    { acceptOnSave: true },
  )
  onScopeDispose(() => form.dispose())

  async function save({ name }: { name: string }) {
    if (failNextSave.value) {
      failNextSave.value = false
      throw new UiFormSubmissionError({
        stage: 'submit',
        message: 'The record could not be saved. Try again.',
      })
    }
    savedName.value = name
  }
</script>

<template>
  <UiApp>
    <UiContent>
      <h1>Edit a record</h1>
      <UiForm
        :control="form"
        :save="save"
        label="Record editor"
      >
        <UiField
          :field="form.fields.name"
          label="Name"
          required
        >
          <UiTextInput />
        </UiField>
        <UiButton :binding="form.bindings.submitButton">Save</UiButton>
        <UiButton :binding="form.bindings.resetButton">Reset</UiButton>
      </UiForm>
      <label>
        <input
          v-model="failNextSave"
          type="checkbox"
        />
        Fail next save
      </label>
      <p
        v-if="form.state.outcome === 'failed'"
        role="alert"
      >
        {{ form.state.failure }}
      </p>
      <p role="status">Saved name: {{ savedName }}</p>
    </UiContent>
  </UiApp>
</template>
