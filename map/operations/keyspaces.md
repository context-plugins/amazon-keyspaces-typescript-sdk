<!-- Generated file — do not edit; regenerated with the SDK. -->

# Keyspaces — operations

Accessor: `client.keyspaces` · Source: `src/resources/keyspaces.ts` · 5 operations · Request and error types: namespace `Keyspaces`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-keyspaces`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createKeyspace

- **Signature**: `createKeyspace(request: Keyspaces.CreateKeyspaceRequestParams, options?: RequestOptions): ApiPromise<undefined, Keyspaces.CreateKeyspaceError>`
- **Wire**: `POST /#CreateKeyspace`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKeyspacesError` with `kind: "api"`, an instance of `Keyspaces.CreateKeyspaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error402"` [402] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Keyspaces.CreateKeyspaceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTarget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTarget` | `xAmzTargetSchema` | `src/models/xamz-target.ts` |

### deleteKeyspace

- **Signature**: `deleteKeyspace(request: Keyspaces.DeleteKeyspaceRequestParams, options?: RequestOptions): ApiPromise<undefined, Keyspaces.DeleteKeyspaceError>`
- **Wire**: `POST /#DeleteKeyspace`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKeyspacesError` with `kind: "api"`, an instance of `Keyspaces.DeleteKeyspaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Keyspaces.DeleteKeyspaceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteKeyspace` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteKeyspace` | `xAmzTargetDeleteKeyspaceSchema` | `src/models/xamz-target-delete-keyspace.ts` |

### getKeyspace

- **Signature**: `getKeyspace(request: Keyspaces.GetKeyspaceRequestParams, options?: RequestOptions): ApiPromise<undefined, Keyspaces.GetKeyspaceError>`
- **Wire**: `POST /#GetKeyspace`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKeyspacesError` with `kind: "api"`, an instance of `Keyspaces.GetKeyspaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Keyspaces.GetKeyspaceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetKeyspace` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetKeyspace` | `xAmzTargetGetKeyspaceSchema` | `src/models/xamz-target-get-keyspace.ts` |

### listKeyspaces

- **Signature**: `listKeyspaces(request: Keyspaces.ListKeyspacesRequestParams, options?: RequestOptions): ApiPromise<undefined, Keyspaces.ListKeyspacesError>`
- **Wire**: `POST /#ListKeyspaces`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKeyspacesError` with `kind: "api"`, an instance of `Keyspaces.ListKeyspacesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Keyspaces.ListKeyspacesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListKeyspaces` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListKeyspaces` | `xAmzTargetListKeyspacesSchema` | `src/models/xamz-target-list-keyspaces.ts` |

### updateKeyspace

- **Signature**: `updateKeyspace(request: Keyspaces.UpdateKeyspaceRequestParams, options?: RequestOptions): ApiPromise<undefined, Keyspaces.UpdateKeyspaceError>`
- **Wire**: `POST /#UpdateKeyspace`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKeyspacesError` with `kind: "api"`, an instance of `Keyspaces.UpdateKeyspaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Keyspaces.UpdateKeyspaceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateKeyspace` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateKeyspace` | `xAmzTargetUpdateKeyspaceSchema` | `src/models/xamz-target-update-keyspace.ts` |

