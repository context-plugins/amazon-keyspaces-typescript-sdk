<!-- Generated file — do not edit; regenerated with the SDK. -->

# Tables — operations

Accessor: `client.tables` · Source: `src/resources/tables.ts` · 6 operations · Request and error types: namespace `Tables`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-keyspaces`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createTable

- **Signature**: `createTable(request: Tables.CreateTableRequestParams, options?: RequestOptions): ApiPromise<undefined, Tables.CreateTableError>`
- **Wire**: `POST /#CreateTable`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKeyspacesError` with `kind: "api"`, an instance of `Tables.CreateTableError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tables.CreateTableRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonKeyspacesTablesApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonKeyspacesTablesApi` | `xAmzTargetAmazonKeyspacesTablesApiSchema` | `src/models/xamz-target-amazon-keyspaces-tables-api.ts` |

### deleteTable

- **Signature**: `deleteTable(request: Tables.DeleteTableRequestParams, options?: RequestOptions): ApiPromise<undefined, Tables.DeleteTableError>`
- **Wire**: `POST /#DeleteTable`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKeyspacesError` with `kind: "api"`, an instance of `Tables.DeleteTableError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tables.DeleteTableRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteTable` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteTable` | `xAmzTargetDeleteTableSchema` | `src/models/xamz-target-delete-table.ts` |

### getTable

- **Signature**: `getTable(request: Tables.GetTableRequestParams, options?: RequestOptions): ApiPromise<undefined, Tables.GetTableError>`
- **Wire**: `POST /#GetTable`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKeyspacesError` with `kind: "api"`, an instance of `Tables.GetTableError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tables.GetTableRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetTable` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetTable` | `xAmzTargetGetTableSchema` | `src/models/xamz-target-get-table.ts` |

### listTables

- **Signature**: `listTables(request: Tables.ListTablesRequestParams, options?: RequestOptions): ApiPromise<undefined, Tables.ListTablesError>`
- **Wire**: `POST /#ListTables`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKeyspacesError` with `kind: "api"`, an instance of `Tables.ListTablesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tables.ListTablesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListTables` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListTables` | `xAmzTargetListTablesSchema` | `src/models/xamz-target-list-tables.ts` |

### restoreTable

- **Signature**: `restoreTable(request: Tables.RestoreTableRequestParams, options?: RequestOptions): ApiPromise<undefined, Tables.RestoreTableError>`
- **Wire**: `POST /#RestoreTable`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKeyspacesError` with `kind: "api"`, an instance of `Tables.RestoreTableError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tables.RestoreTableRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRestoreTable` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRestoreTable` | `xAmzTargetRestoreTableSchema` | `src/models/xamz-target-restore-table.ts` |

### updateTable

- **Signature**: `updateTable(request: Tables.UpdateTableRequestParams, options?: RequestOptions): ApiPromise<undefined, Tables.UpdateTableError>`
- **Wire**: `POST /#UpdateTable`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKeyspacesError` with `kind: "api"`, an instance of `Tables.UpdateTableError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tables.UpdateTableRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateTable` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateTable` | `xAmzTargetUpdateTableSchema` | `src/models/xamz-target-update-table.ts` |

