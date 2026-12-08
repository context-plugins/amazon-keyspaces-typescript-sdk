# Reference

> Source: [AmazonKeyspacesClient](src/client.ts)

## Keyspaces

> Source: [Keyspaces](src/resources/keyspaces.ts)

<details>
<summary><code>createKeyspace(request: Keyspaces.CreateKeyspaceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Keyspaces.CreateKeyspaceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The CreateKeyspace operation adds a new keyspace to your account. In an Amazon Web Services account, keyspace names must be unique within each Region. CreateKeyspace is an asynchronous operation. You can monitor the creation status of the new keyspace by using the GetKeyspace operation. For more information, see Create a keyspace in the Amazon Keyspaces Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.keyspaces.createKeyspace({ xAmzTarget: XAmzTarget.KeyspacesServiceCreateKeyspace });
} catch (err) {
  // TODO: Handle 'err' of type Keyspaces.CreateKeyspaceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.keyspaces
  .createKeyspace({ xAmzTarget: XAmzTarget.KeyspacesServiceCreateKeyspace })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTarget](src/models/xamz-target.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.keyspaces.createKeyspace(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Keyspaces.CreateKeyspaceError](src/resources/keyspaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.keyspaces.createKeyspace(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Keyspaces.CreateKeyspaceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKeyspacesError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteKeyspace(request: Keyspaces.DeleteKeyspaceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Keyspaces.DeleteKeyspaceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The DeleteKeyspace operation deletes a keyspace and all of its tables.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.keyspaces.deleteKeyspace({
    xAmzTarget: XAmzTargetDeleteKeyspace.KeyspacesServiceDeleteKeyspace,
  });
} catch (err) {
  // TODO: Handle 'err' of type Keyspaces.DeleteKeyspaceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.keyspaces
  .deleteKeyspace({ xAmzTarget: XAmzTargetDeleteKeyspace.KeyspacesServiceDeleteKeyspace })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteKeyspace](src/models/xamz-target-delete-keyspace.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.keyspaces.deleteKeyspace(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Keyspaces.DeleteKeyspaceError](src/resources/keyspaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.keyspaces.deleteKeyspace(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Keyspaces.DeleteKeyspaceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKeyspacesError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getKeyspace(request: Keyspaces.GetKeyspaceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Keyspaces.GetKeyspaceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the name of the specified keyspace, the Amazon Resource Name (ARN), the replication strategy, the Amazon Web Services Regions of a multi-Region keyspace, and the status of newly added Regions after an UpdateKeyspace operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.keyspaces.getKeyspace({ xAmzTarget: XAmzTargetGetKeyspace.KeyspacesServiceGetKeyspace });
} catch (err) {
  // TODO: Handle 'err' of type Keyspaces.GetKeyspaceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.keyspaces
  .getKeyspace({ xAmzTarget: XAmzTargetGetKeyspace.KeyspacesServiceGetKeyspace })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetKeyspace](src/models/xamz-target-get-keyspace.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.keyspaces.getKeyspace(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Keyspaces.GetKeyspaceError](src/resources/keyspaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.keyspaces.getKeyspace(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Keyspaces.GetKeyspaceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKeyspacesError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listKeyspaces(request: Keyspaces.ListKeyspacesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Keyspaces.ListKeyspacesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The ListKeyspaces operation returns a list of keyspaces.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.keyspaces.listKeyspaces({ xAmzTarget: XAmzTargetListKeyspaces.KeyspacesServiceListKeyspaces });
} catch (err) {
  // TODO: Handle 'err' of type Keyspaces.ListKeyspacesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.keyspaces
  .listKeyspaces({ xAmzTarget: XAmzTargetListKeyspaces.KeyspacesServiceListKeyspaces })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListKeyspaces](src/models/xamz-target-list-keyspaces.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.keyspaces.listKeyspaces(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Keyspaces.ListKeyspacesError](src/resources/keyspaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.keyspaces.listKeyspaces(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Keyspaces.ListKeyspacesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKeyspacesError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateKeyspace(request: Keyspaces.UpdateKeyspaceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Keyspaces.UpdateKeyspaceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds a new Amazon Web Services Region to the keyspace. You can add a new Region to a keyspace that is either a single or a multi-Region keyspace. Amazon Keyspaces is going to replicate all tables in the keyspace to the new Region. To successfully replicate all tables to the new Region, they must use client-side timestamps for conflict resolution. To enable client-side timestamps, specify clientSideTimestamps.status = enabled when invoking the API. For more information about client-side timestamps, see Client-side timestamps in Amazon Keyspaces in the Amazon Keyspaces Developer Guide. To add a Region to a keyspace using the UpdateKeyspace API, the IAM principal needs permissions for the following IAM actions: cassandra:Alter cassandra:AlterMultiRegionResource cassandra:Create cassandra:CreateMultiRegionResource cassandra:Select cassandra:SelectMultiRegionResource cassandra:Modify cassandra:ModifyMultiRegionResource If the keyspace contains a table that is configured in provisioned mode with auto scaling enabled, the following additional IAM actions need to be allowed. application-autoscaling:RegisterScalableTarget application-autoscaling:DeregisterScalableTarget application-autoscal

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.keyspaces.updateKeyspace({
    xAmzTarget: XAmzTargetUpdateKeyspace.KeyspacesServiceUpdateKeyspace,
  });
} catch (err) {
  // TODO: Handle 'err' of type Keyspaces.UpdateKeyspaceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.keyspaces
  .updateKeyspace({ xAmzTarget: XAmzTargetUpdateKeyspace.KeyspacesServiceUpdateKeyspace })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateKeyspace](src/models/xamz-target-update-keyspace.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.keyspaces.updateKeyspace(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Keyspaces.UpdateKeyspaceError](src/resources/keyspaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.keyspaces.updateKeyspace(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Keyspaces.UpdateKeyspaceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKeyspacesError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>getRecords(request: Operations.GetRecordsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetRecordsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves data records from a specified shard in an Amazon Keyspaces data stream. This operation returns a collection of data records from the shard, including the primary key columns and information about modifications made to the captured table data. Each record represents a single data modification in the Amazon Keyspaces table and includes metadata about when the change occurred.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getRecords({ xAmzTarget: XAmzTargetGetRecords.KeyspacesStreamsGetRecords });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetRecordsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getRecords({ xAmzTarget: XAmzTargetGetRecords.KeyspacesStreamsGetRecords })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetRecords](src/models/xamz-target-get-records.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getRecords(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetRecordsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getRecords(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetRecordsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKeyspacesError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getShardIterator(request: Operations.GetShardIteratorRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetShardIteratorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a shard iterator that serves as a bookmark for reading data from a specific position in an Amazon Keyspaces data stream's shard. The shard iterator specifies the shard position from which to start reading data records sequentially. You can specify whether to begin reading at the latest record, the oldest record, or at a particular sequence number within the shard.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getShardIterator({
    xAmzTarget: XAmzTargetGetShardIterator.KeyspacesStreamsGetShardIterator,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetShardIteratorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getShardIterator({ xAmzTarget: XAmzTargetGetShardIterator.KeyspacesStreamsGetShardIterator })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetShardIterator](src/models/xamz-target-get-shard-iterator.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getShardIterator(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetShardIteratorError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getShardIterator(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetShardIteratorError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKeyspacesError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getStream(request: Operations.GetStreamRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetStreamError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns detailed information about a specific data capture stream for an Amazon Keyspaces table. The information includes the stream's Amazon Resource Name (ARN), creation time, current status, retention period, shard composition, and associated table details. This operation helps you monitor and manage the configuration of your Amazon Keyspaces data streams.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getStream({ xAmzTarget: XAmzTargetGetStream.KeyspacesStreamsGetStream });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetStreamError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getStream({ xAmzTarget: XAmzTargetGetStream.KeyspacesStreamsGetStream })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetStream](src/models/xamz-target-get-stream.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getStream(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetStreamError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getStream(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetStreamError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKeyspacesError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTableAutoScalingSettings(request: Operations.GetTableAutoScalingSettingsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetTableAutoScalingSettingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns auto scaling related settings of the specified table in JSON format. If the table is a multi-Region table, the Amazon Web Services Region specific auto scaling settings of the table are included. Amazon Keyspaces auto scaling helps you provision throughput capacity for variable workloads efficiently by increasing and decreasing your table's read and write capacity automatically in response to application traffic. For more information, see Managing throughput capacity automatically with Amazon Keyspaces auto scaling in the Amazon Keyspaces Developer Guide. GetTableAutoScalingSettings can't be used as an action in an IAM policy. To define permissions for GetTableAutoScalingSettings, you must allow the following two actions in the IAM policy statement's Action element: application-autoscaling:DescribeScalableTargets application-autoscaling:DescribeScalingPolicies

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getTableAutoScalingSettings({
    xAmzTarget: XAmzTargetAmazonKeyspacesOperationsApi.KeyspacesServiceGetTableAutoScalingSettings,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetTableAutoScalingSettingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getTableAutoScalingSettings({
    xAmzTarget: XAmzTargetAmazonKeyspacesOperationsApi.KeyspacesServiceGetTableAutoScalingSettings,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonKeyspacesOperationsApi](src/models/xamz-target-amazon-keyspaces-operations-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getTableAutoScalingSettings(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetTableAutoScalingSettingsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getTableAutoScalingSettings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetTableAutoScalingSettingsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKeyspacesError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listStreams(request: Operations.ListStreamsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListStreamsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of all data capture streams associated with your Amazon Keyspaces account or for a specific keyspace or table. The response includes information such as stream ARNs, table associations, creation timestamps, and current status. This operation helps you discover and manage all active data streams in your Amazon Keyspaces environment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listStreams({ xAmzTarget: XAmzTargetListStreams.KeyspacesStreamsListStreams });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListStreamsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listStreams({ xAmzTarget: XAmzTargetListStreams.KeyspacesStreamsListStreams })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListStreams](src/models/xamz-target-list-streams.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listStreams(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListStreamsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listStreams(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListStreamsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKeyspacesError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTagsForResource(request: Operations.ListTagsForResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of all tags associated with the specified Amazon Keyspaces resource. To read keyspace metadata using ListTagsForResource, the IAM principal needs Select action permissions for the specified resource and the system keyspace.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listTagsForResource({
    xAmzTarget: XAmzTargetListTagsForResource.KeyspacesServiceListTagsForResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listTagsForResource({ xAmzTarget: XAmzTargetListTagsForResource.KeyspacesServiceListTagsForResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListTagsForResource](src/models/xamz-target-list-tags-for-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listTagsForResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListTagsForResourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKeyspacesError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: Operations.TagResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Associates a set of tags with a Amazon Keyspaces resource. You can then activate these user-defined tags so that they appear on the Cost Management Console for cost allocation tracking. For more information, see Adding tags and labels to Amazon Keyspaces resources in the Amazon Keyspaces Developer Guide. For IAM policy examples that show how to control access to Amazon Keyspaces resources based on tags, see Amazon Keyspaces resource access based on tags in the Amazon Keyspaces Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.tagResource({ xAmzTarget: XAmzTargetTagResource.KeyspacesServiceTagResource });
} catch (err) {
  // TODO: Handle 'err' of type Operations.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .tagResource({ xAmzTarget: XAmzTargetTagResource.KeyspacesServiceTagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetTagResource](src/models/xamz-target-tag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.tagResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.TagResourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.TagResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKeyspacesError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Operations.UntagResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the association of tags from a Amazon Keyspaces resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.untagResource({
    xAmzTarget: XAmzTargetUntagResource.KeyspacesServiceUntagResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .untagResource({ xAmzTarget: XAmzTargetUntagResource.KeyspacesServiceUntagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUntagResource](src/models/xamz-target-untag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.untagResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UntagResourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UntagResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKeyspacesError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Tables

> Source: [Tables](src/resources/tables.ts)

<details>
<summary><code>createTable(request: Tables.CreateTableRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Tables.CreateTableError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The CreateTable operation adds a new table to the specified keyspace. Within a keyspace, table names must be unique. CreateTable is an asynchronous operation. When the request is received, the status of the table is set to CREATING. You can monitor the creation status of the new table by using the GetTable operation, which returns the current status of the table. You can start using a table when the status is ACTIVE. For more information, see Create a table in the Amazon Keyspaces Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tables.createTable({
    xAmzTarget: XAmzTargetAmazonKeyspacesTablesApi.KeyspacesServiceCreateTable,
  });
} catch (err) {
  // TODO: Handle 'err' of type Tables.CreateTableError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tables
  .createTable({ xAmzTarget: XAmzTargetAmazonKeyspacesTablesApi.KeyspacesServiceCreateTable })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonKeyspacesTablesApi](src/models/xamz-target-amazon-keyspaces-tables-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tables.createTable(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Tables.CreateTableError](src/resources/tables.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tables.createTable(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Tables.CreateTableError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKeyspacesError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteTable(request: Tables.DeleteTableRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Tables.DeleteTableError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The DeleteTable operation deletes a table and all of its data. After a DeleteTable request is received, the specified table is in the DELETING state until Amazon Keyspaces completes the deletion. If the table is in the ACTIVE state, you can delete it. If a table is either in the CREATING or UPDATING states, then Amazon Keyspaces returns a ResourceInUseException. If the specified table does not exist, Amazon Keyspaces returns a ResourceNotFoundException. If the table is already in the DELETING state, no error is returned.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tables.deleteTable({ xAmzTarget: XAmzTargetDeleteTable.KeyspacesServiceDeleteTable });
} catch (err) {
  // TODO: Handle 'err' of type Tables.DeleteTableError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tables
  .deleteTable({ xAmzTarget: XAmzTargetDeleteTable.KeyspacesServiceDeleteTable })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteTable](src/models/xamz-target-delete-table.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tables.deleteTable(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Tables.DeleteTableError](src/resources/tables.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tables.deleteTable(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Tables.DeleteTableError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKeyspacesError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTable(request: Tables.GetTableRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Tables.GetTableError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about the table, including the table's name and current status, the keyspace name, configuration settings, and metadata. To read table metadata using GetTable, the IAM principal needs Select action permissions for the table and the system keyspace.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tables.getTable({ xAmzTarget: XAmzTargetGetTable.KeyspacesServiceGetTable });
} catch (err) {
  // TODO: Handle 'err' of type Tables.GetTableError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tables
  .getTable({ xAmzTarget: XAmzTargetGetTable.KeyspacesServiceGetTable })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetTable](src/models/xamz-target-get-table.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tables.getTable(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Tables.GetTableError](src/resources/tables.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tables.getTable(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Tables.GetTableError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKeyspacesError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTables(request: Tables.ListTablesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Tables.ListTablesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The ListTables operation returns a list of tables for a specified keyspace. To read keyspace metadata using ListTables, the IAM principal needs Select action permissions for the system keyspace.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tables.listTables({ xAmzTarget: XAmzTargetListTables.KeyspacesServiceListTables });
} catch (err) {
  // TODO: Handle 'err' of type Tables.ListTablesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tables
  .listTables({ xAmzTarget: XAmzTargetListTables.KeyspacesServiceListTables })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListTables](src/models/xamz-target-list-tables.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tables.listTables(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Tables.ListTablesError](src/resources/tables.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tables.listTables(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Tables.ListTablesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKeyspacesError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>restoreTable(request: Tables.RestoreTableRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Tables.RestoreTableError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Restores the table to the specified point in time within the earliest_restorable_timestamp and the current time. For more information about restore points, see Time window for PITR continuous backups in the Amazon Keyspaces Developer Guide. Any number of users can execute up to 4 concurrent restores (any type of restore) in a given account. When you restore using point in time recovery, Amazon Keyspaces restores your source table's schema and data to the state based on the selected timestamp (day:hour:minute:second) to a new table. The Time to Live (TTL) settings are also restored to the state based on the selected timestamp. In addition to the table's schema, data, and TTL settings, RestoreTable restores the capacity mode, auto scaling settings, encryption settings, and point-in-time recovery settings from the source table. Unlike the table's schema data and TTL settings, which are restored based on the selected timestamp, these settings are always restored based on the table's settings as of the current time or when the table was deleted. You can also overwrite these settings during restore: Read/write capacity mode Provisioned throughput capacity units Auto scaling settings Poin

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tables.restoreTable({ xAmzTarget: XAmzTargetRestoreTable.KeyspacesServiceRestoreTable });
} catch (err) {
  // TODO: Handle 'err' of type Tables.RestoreTableError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tables
  .restoreTable({ xAmzTarget: XAmzTargetRestoreTable.KeyspacesServiceRestoreTable })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRestoreTable](src/models/xamz-target-restore-table.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tables.restoreTable(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Tables.RestoreTableError](src/resources/tables.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tables.restoreTable(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Tables.RestoreTableError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKeyspacesError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateTable(request: Tables.UpdateTableRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Tables.UpdateTableError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds new columns to the table or updates one of the table's settings, for example capacity mode, auto scaling, encryption, point-in-time recovery, or ttl settings. Note that you can only update one specific table setting per update operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tables.updateTable({ xAmzTarget: XAmzTargetUpdateTable.KeyspacesServiceUpdateTable });
} catch (err) {
  // TODO: Handle 'err' of type Tables.UpdateTableError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tables
  .updateTable({ xAmzTarget: XAmzTargetUpdateTable.KeyspacesServiceUpdateTable })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateTable](src/models/xamz-target-update-table.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tables.updateTable(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Tables.UpdateTableError](src/resources/tables.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tables.updateTable(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Tables.UpdateTableError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKeyspacesError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## TypeApi

> Source: [TypeApi](src/resources/type-api.ts)

<details>
<summary><code>createType(request: TypeApi.CreateTypeRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, TypeApi.CreateTypeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The CreateType operation creates a new user-defined type in the specified keyspace. To configure the required permissions, see Permissions to create a UDT in the Amazon Keyspaces Developer Guide. For more information, see User-defined types (UDTs) in the Amazon Keyspaces Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.typeApi.createType({
    xAmzTarget: XAmzTargetAmazonKeyspacesTypeApi.KeyspacesServiceCreateType,
  });
} catch (err) {
  // TODO: Handle 'err' of type TypeApi.CreateTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.typeApi
  .createType({ xAmzTarget: XAmzTargetAmazonKeyspacesTypeApi.KeyspacesServiceCreateType })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonKeyspacesTypeApi](src/models/xamz-target-amazon-keyspaces-type-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.typeApi.createType(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TypeApi.CreateTypeError](src/resources/type-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.typeApi.createType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TypeApi.CreateTypeError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKeyspacesError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteType(request: TypeApi.DeleteTypeRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, TypeApi.DeleteTypeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The DeleteType operation deletes a user-defined type (UDT). You can only delete a type that is not used in a table or another UDT. To configure the required permissions, see Permissions to delete a UDT in the Amazon Keyspaces Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.typeApi.deleteType({ xAmzTarget: XAmzTargetDeleteType.KeyspacesServiceDeleteType });
} catch (err) {
  // TODO: Handle 'err' of type TypeApi.DeleteTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.typeApi
  .deleteType({ xAmzTarget: XAmzTargetDeleteType.KeyspacesServiceDeleteType })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteType](src/models/xamz-target-delete-type.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.typeApi.deleteType(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TypeApi.DeleteTypeError](src/resources/type-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.typeApi.deleteType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TypeApi.DeleteTypeError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKeyspacesError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getType(request: TypeApi.GetTypeRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, TypeApi.GetTypeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The GetType operation returns information about the type, for example the field definitions, the timestamp when the type was last modified, the level of nesting, the status, and details about if the type is used in other types and tables. To read keyspace metadata using GetType, the IAM principal needs Select action permissions for the system keyspace. To configure the required permissions, see Permissions to view a UDT in the Amazon Keyspaces Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.typeApi.getType({ xAmzTarget: XAmzTargetGetType.KeyspacesServiceGetType });
} catch (err) {
  // TODO: Handle 'err' of type TypeApi.GetTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.typeApi
  .getType({ xAmzTarget: XAmzTargetGetType.KeyspacesServiceGetType })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetType](src/models/xamz-target-get-type.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.typeApi.getType(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TypeApi.GetTypeError](src/resources/type-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.typeApi.getType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TypeApi.GetTypeError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKeyspacesError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTypes(request: TypeApi.ListTypesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, TypeApi.ListTypesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The ListTypes operation returns a list of types for a specified keyspace. To read keyspace metadata using ListTypes, the IAM principal needs Select action permissions for the system keyspace. To configure the required permissions, see Permissions to view a UDT in the Amazon Keyspaces Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.typeApi.listTypes({ xAmzTarget: XAmzTargetListTypes.KeyspacesServiceListTypes });
} catch (err) {
  // TODO: Handle 'err' of type TypeApi.ListTypesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.typeApi
  .listTypes({ xAmzTarget: XAmzTargetListTypes.KeyspacesServiceListTypes })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListTypes](src/models/xamz-target-list-types.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.typeApi.listTypes(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TypeApi.ListTypesError](src/resources/type-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.typeApi.listTypes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TypeApi.ListTypesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKeyspacesError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

