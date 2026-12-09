# Application examples

Follow [Vue setup](../getting-started.md), then copy an example into `src/App.vue`. Keep the
application entry and backend configuration from setup. The first two examples use in-memory
records and reset when the page reloads.

For an npm installation, open `node_modules/@uninterface/uninterface/docs/examples/README.md`
for the examples and capability requirements of the installed Core release.

Both examples use `app.root.v1`, `content.inset.v2`, `actions.v1` and `control.focus.v1`
for the app surface, content and buttons.

## Edit a record

Use [RecordEditor.vue](RecordEditor.vue) to edit a required name in a business-owned form.
Clear the name and select **Save** to see validation and focus recovery. Enter a new name,
select **Fail next save**, then select **Save**. The application reports a failure and retains
the draft. Select **Save** again to accept it. Edit the name and select **Reset** to restore
the most recently saved value.

- [`createUiFieldControl`](../api/functions/createUiFieldControl.md#parameters) takes the field's validation rules.
- Pass `acceptOnSave: true` to [`createUiFormControl`](../api/functions/createUiFormControl.md#parameters) to make the saved value the next reset baseline.
- [`UiForm`](../api/components/UiForm.md#props) takes the save callback. [`UiFormControl`](../api/types/UiFormControl.md#observations) exposes the Save and Reset bindings and the failure state.
- [`UiFormSubmissionError`](../api/classes/UiFormSubmissionError.md#constructor) carries the public message from the failed save.

Check `field.feedback.v1`, `input.text.v1`, `button.loading.v1` and `form.reset.v1`
in your backend's manifest. See [where to find the manifest](../getting-started.md#resolve-core-and-select-a-backend).
See [business-component ownership](../guides/business-components.md) for where to keep the editing session.

## Browse records as a table or cards

Use [RecordBrowser.vue](RecordBrowser.vue) to present the same orders as a table and as cards.
Switch using **Show cards** and **Show table**. Both orders remain visible and
**Source reads** stays at one.

For the two presentations, check `collection.view.v2` and `table.view.v2` in your backend's
manifest. See [where to find the manifest](../getting-started.md#resolve-core-and-select-a-backend).
See [list sessions](../guides/lists.md) for source and lifecycle choices and
[collection views](../guides/collection-views.md) for additional presentation options.

## Customize collection presentation

Use the [collection customization guide](../guides/collection-customization.md) with the [collection adaptation files](collection-adaptations/CollectionPresentation.vue). Copy the five files into an application with Uninterface configured. The example replaces the collection header, inline filters and search through the public adaptation APIs.
