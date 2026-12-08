<!-- Generated file — do not edit; regenerated with the SDK. -->

# TypeApi — operations

Accessor: `client.typeApi` · Source: `src/resources/type-api.ts` · 4 operations · Request and error types: namespace `TypeApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-keyspaces`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createType

- **Signature**: `createType(request: TypeApi.CreateTypeRequestParams, options?: RequestOptions): ApiPromise<undefined, TypeApi.CreateTypeError>`
- **Wire**: `POST /#CreateType`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKeyspacesError` with `kind: "api"`, an instance of `TypeApi.CreateTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TypeApi.CreateTypeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonKeyspacesTypeApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonKeyspacesTypeApi` | `xAmzTargetAmazonKeyspacesTypeApiSchema` | `src/models/xamz-target-amazon-keyspaces-type-api.ts` |

### deleteType

- **Signature**: `deleteType(request: TypeApi.DeleteTypeRequestParams, options?: RequestOptions): ApiPromise<undefined, TypeApi.DeleteTypeError>`
- **Wire**: `POST /#DeleteType`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKeyspacesError` with `kind: "api"`, an instance of `TypeApi.DeleteTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TypeApi.DeleteTypeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteType` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteType` | `xAmzTargetDeleteTypeSchema` | `src/models/xamz-target-delete-type.ts` |

### getType

- **Signature**: `getType(request: TypeApi.GetTypeRequestParams, options?: RequestOptions): ApiPromise<undefined, TypeApi.GetTypeError>`
- **Wire**: `POST /#GetType`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKeyspacesError` with `kind: "api"`, an instance of `TypeApi.GetTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TypeApi.GetTypeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetType` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetType` | `xAmzTargetGetTypeSchema` | `src/models/xamz-target-get-type.ts` |

### listTypes

- **Signature**: `listTypes(request: TypeApi.ListTypesRequestParams, options?: RequestOptions): ApiPromise<undefined, TypeApi.ListTypesError>`
- **Wire**: `POST /#ListTypes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKeyspacesError` with `kind: "api"`, an instance of `TypeApi.ListTypesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TypeApi.ListTypesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListTypes` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListTypes` | `xAmzTargetListTypesSchema` | `src/models/xamz-target-list-types.ts` |

