# UiUploadTask

File acquisition and upload: `UiUploadTask` is exported from `@uninterface/uninterface`.

## API

```ts
export interface UiUploadTask<H,M=unknown> {
 readonly state:Readonly<UiUploadTaskState<H,M>>
 readonly result:Promise<UiFileDescriptor<H,M>>
 cancel():void
 retry():UiUploadTask<H,M>
}
```

## Ownership and implementation

Local acquisition and remote persistence have separate owners. Descriptors carry identity and business values; transports own network requests and credentials. The upload controller owns task state and cancellation. Terminal status, error and value become visible together and agree with `result`. A cancellation observed before transport dispatch prevents the call. Later progress or settlement from a cancelled transport has no effect. Dispose it at the end of its business session. Views never invent a server endpoint.

See the [file acquisition and upload guide](../../guides/files.md) for usage and supported examples. Backends consume resolved view bindings rather than importing a particular business controller.

## Observable verification

Verify rejected replacement preserves the current file, cancellation prevents late result commitment, retry creates a new task, and preview-owned object URLs are revoked.
