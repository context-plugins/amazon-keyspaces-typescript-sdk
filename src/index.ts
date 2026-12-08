export { AmazonKeyspacesClient } from "./client.js";
export type { ClientOptions } from "./client-options.js";

export type { SecretProvider } from "./core/auth/credentials.js";

export { Keyspaces } from "./resources/keyspaces.js";
export { Operations } from "./resources/operations.js";
export { Tables } from "./resources/tables.js";
export { TypeApi } from "./resources/type-api.js";

export { accessDeniedExceptionSchema, type AccessDeniedException } from "./models/access-denied-exception.js";
export {
  accessDeniedExceptionErrorSchema,
  type AccessDeniedExceptionError,
} from "./models/access-denied-exception-error.js";
export { autoScalingPolicySchema, type AutoScalingPolicy } from "./models/auto-scaling-policy.js";
export { autoScalingSettingsSchema, type AutoScalingSettings } from "./models/auto-scaling-settings.js";
export {
  autoScalingSpecificationSchema,
  type AutoScalingSpecification,
} from "./models/auto-scaling-specification.js";
export { capacitySpecificationSchema, type CapacitySpecification } from "./models/capacity-specification.js";
export {
  capacitySpecificationSummarySchema,
  type CapacitySpecificationSummary,
} from "./models/capacity-specification-summary.js";
export {
  cassandraStreamsAccessDeniedExceptionSchema,
  type CassandraStreamsAccessDeniedException,
} from "./models/cassandra-streams-access-denied-exception.js";
export {
  cassandraStreamsAccessDeniedExceptionErrorSchema,
  type CassandraStreamsAccessDeniedExceptionError,
} from "./models/cassandra-streams-access-denied-exception-error.js";
export {
  cassandraStreamsInternalServerExceptionSchema,
  type CassandraStreamsInternalServerException,
} from "./models/cassandra-streams-internal-server-exception.js";
export {
  cassandraStreamsInternalServerExceptionErrorSchema,
  type CassandraStreamsInternalServerExceptionError,
} from "./models/cassandra-streams-internal-server-exception-error.js";
export {
  cassandraStreamsResourceNotFoundExceptionSchema,
  type CassandraStreamsResourceNotFoundException,
} from "./models/cassandra-streams-resource-not-found-exception.js";
export {
  cassandraStreamsResourceNotFoundExceptionErrorSchema,
  type CassandraStreamsResourceNotFoundExceptionError,
} from "./models/cassandra-streams-resource-not-found-exception-error.js";
export {
  cassandraStreamsValidationExceptionSchema,
  type CassandraStreamsValidationException,
} from "./models/cassandra-streams-validation-exception.js";
export {
  cassandraStreamsValidationExceptionErrorSchema,
  type CassandraStreamsValidationExceptionError,
} from "./models/cassandra-streams-validation-exception-error.js";
export { cdcSpecificationSchema, type CdcSpecification } from "./models/cdc-specification.js";
export {
  cdcSpecificationSummarySchema,
  type CdcSpecificationSummary,
} from "./models/cdc-specification-summary.js";
export { clientSideTimestampsSchema, type ClientSideTimestamps } from "./models/client-side-timestamps.js";
export { clusteringKeySchema, type ClusteringKey } from "./models/clustering-key.js";
export { columnDefinitionSchema, type ColumnDefinition } from "./models/column-definition.js";
export { commentSchema, type Comment } from "./models/comment.js";
export { conflictExceptionSchema, type ConflictException } from "./models/conflict-exception.js";
export {
  conflictExceptionErrorSchema,
  type ConflictExceptionError,
} from "./models/conflict-exception-error.js";
export { createKeyspaceRequestSchema, type CreateKeyspaceRequest } from "./models/create-keyspace-request.js";
export {
  createKeyspaceResponseSchema,
  type CreateKeyspaceResponse,
} from "./models/create-keyspace-response.js";
export { createTableRequestSchema, type CreateTableRequest } from "./models/create-table-request.js";
export { createTableResponseSchema, type CreateTableResponse } from "./models/create-table-response.js";
export { createTypeRequestSchema, type CreateTypeRequest } from "./models/create-type-request.js";
export { createTypeResponseSchema, type CreateTypeResponse } from "./models/create-type-response.js";
export { deleteKeyspaceRequestSchema, type DeleteKeyspaceRequest } from "./models/delete-keyspace-request.js";
export { deleteTableRequestSchema, type DeleteTableRequest } from "./models/delete-table-request.js";
export { deleteTypeRequestSchema, type DeleteTypeRequest } from "./models/delete-type-request.js";
export { deleteTypeResponseSchema, type DeleteTypeResponse } from "./models/delete-type-response.js";
export {
  encryptionSpecificationSchema,
  type EncryptionSpecification,
} from "./models/encryption-specification.js";
export { ErrorCode, errorCodeSchema } from "./models/error-code.js";
export { fieldDefinitionSchema, type FieldDefinition } from "./models/field-definition.js";
export { getKeyspaceRequestSchema, type GetKeyspaceRequest } from "./models/get-keyspace-request.js";
export { getKeyspaceResponseSchema, type GetKeyspaceResponse } from "./models/get-keyspace-response.js";
export { getRecordsInputSchema, type GetRecordsInput } from "./models/get-records-input.js";
export { getRecordsOutputSchema, type GetRecordsOutput } from "./models/get-records-output.js";
export {
  getShardIteratorInputSchema,
  type GetShardIteratorInput,
} from "./models/get-shard-iterator-input.js";
export {
  getShardIteratorOutputSchema,
  type GetShardIteratorOutput,
} from "./models/get-shard-iterator-output.js";
export { getStreamInputSchema, type GetStreamInput } from "./models/get-stream-input.js";
export { getStreamOutputSchema, type GetStreamOutput } from "./models/get-stream-output.js";
export {
  getTableAutoScalingSettingsRequestSchema,
  type GetTableAutoScalingSettingsRequest,
} from "./models/get-table-auto-scaling-settings-request.js";
export {
  getTableAutoScalingSettingsResponseSchema,
  type GetTableAutoScalingSettingsResponse,
} from "./models/get-table-auto-scaling-settings-response.js";
export { getTableRequestSchema, type GetTableRequest } from "./models/get-table-request.js";
export { getTableResponseSchema, type GetTableResponse } from "./models/get-table-response.js";
export { getTypeRequestSchema, type GetTypeRequest } from "./models/get-type-request.js";
export { getTypeResponseSchema, type GetTypeResponse } from "./models/get-type-response.js";
export {
  internalServerExceptionSchema,
  type InternalServerException,
} from "./models/internal-server-exception.js";
export {
  internalServerExceptionErrorSchema,
  type InternalServerExceptionError,
} from "./models/internal-server-exception-error.js";
export { iteratorDescriptionSchema, type IteratorDescription } from "./models/iterator-description.js";
export { IteratorPosition, iteratorPositionSchema } from "./models/iterator-position.js";
export { keyspaceSummarySchema, type KeyspaceSummary } from "./models/keyspace-summary.js";
export { keyspacesCellSchema, type KeyspacesCell } from "./models/keyspaces-cell.js";
export {
  keyspacesCellMapDefinitionSchema,
  type KeyspacesCellMapDefinition,
} from "./models/keyspaces-cell-map-definition.js";
export { keyspacesCellValueSchema, type KeyspacesCellValue } from "./models/keyspaces-cell-value.js";
export { keyspacesMetadataSchema, type KeyspacesMetadata } from "./models/keyspaces-metadata.js";
export { keyspacesRowSchema, type KeyspacesRow } from "./models/keyspaces-row.js";
export { listKeyspacesRequestSchema, type ListKeyspacesRequest } from "./models/list-keyspaces-request.js";
export { listKeyspacesResponseSchema, type ListKeyspacesResponse } from "./models/list-keyspaces-response.js";
export { listStreamsInputSchema, type ListStreamsInput } from "./models/list-streams-input.js";
export { listStreamsOutputSchema, type ListStreamsOutput } from "./models/list-streams-output.js";
export { listTablesRequestSchema, type ListTablesRequest } from "./models/list-tables-request.js";
export { listTablesResponseSchema, type ListTablesResponse } from "./models/list-tables-response.js";
export {
  listTagsForResourceRequestSchema,
  type ListTagsForResourceRequest,
} from "./models/list-tags-for-resource-request.js";
export {
  listTagsForResourceResponseSchema,
  type ListTagsForResourceResponse,
} from "./models/list-tags-for-resource-response.js";
export { listTypesRequestSchema, type ListTypesRequest } from "./models/list-types-request.js";
export { listTypesResponseSchema, type ListTypesResponse } from "./models/list-types-response.js";
export { Origin, originSchema } from "./models/origin.js";
export { partitionKeySchema, type PartitionKey } from "./models/partition-key.js";
export { pointInTimeRecoverySchema, type PointInTimeRecovery } from "./models/point-in-time-recovery.js";
export {
  pointInTimeRecoverySummarySchema,
  type PointInTimeRecoverySummary,
} from "./models/point-in-time-recovery-summary.js";
export { recordModelSchema, type RecordModel } from "./models/record-model.js";
export {
  replicaAutoScalingSpecificationSchema,
  type ReplicaAutoScalingSpecification,
} from "./models/replica-auto-scaling-specification.js";
export { replicaSpecificationSchema, type ReplicaSpecification } from "./models/replica-specification.js";
export {
  replicaSpecificationSummarySchema,
  type ReplicaSpecificationSummary,
} from "./models/replica-specification-summary.js";
export {
  replicationGroupStatusSchema,
  type ReplicationGroupStatus,
} from "./models/replication-group-status.js";
export {
  replicationSpecificationSchema,
  type ReplicationSpecification,
} from "./models/replication-specification.js";
export {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "./models/resource-not-found-exception.js";
export {
  resourceNotFoundExceptionErrorSchema,
  type ResourceNotFoundExceptionError,
} from "./models/resource-not-found-exception-error.js";
export { restoreTableRequestSchema, type RestoreTableRequest } from "./models/restore-table-request.js";
export { restoreTableResponseSchema, type RestoreTableResponse } from "./models/restore-table-response.js";
export { schemaDefinitionSchema, type SchemaDefinition } from "./models/schema-definition.js";
export { sequenceNumberRangeSchema, type SequenceNumberRange } from "./models/sequence-number-range.js";
export {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "./models/service-quota-exceeded-exception.js";
export {
  serviceQuotaExceededExceptionErrorSchema,
  type ServiceQuotaExceededExceptionError,
} from "./models/service-quota-exceeded-exception-error.js";
export { shardSchema, type Shard } from "./models/shard.js";
export { shardFilterSchema, type ShardFilter } from "./models/shard-filter.js";
export { ShardIteratorType, shardIteratorTypeSchema } from "./models/shard-iterator-type.js";
export { staticColumnSchema, type StaticColumn } from "./models/static-column.js";
export { streamSchema, type Stream } from "./models/stream.js";
export { StreamStatus, streamStatusSchema } from "./models/stream-status.js";
export { StreamViewType, streamViewTypeSchema } from "./models/stream-view-type.js";
export { tableSummarySchema, type TableSummary } from "./models/table-summary.js";
export { tagSchema, type Tag } from "./models/tag.js";
export { tagResourceRequestSchema, type TagResourceRequest } from "./models/tag-resource-request.js";
export {
  targetTrackingScalingPolicyConfigurationSchema,
  type TargetTrackingScalingPolicyConfiguration,
} from "./models/target-tracking-scaling-policy-configuration.js";
export { throttlingExceptionSchema, type ThrottlingException } from "./models/throttling-exception.js";
export {
  throttlingExceptionErrorSchema,
  type ThrottlingExceptionError,
} from "./models/throttling-exception-error.js";
export { timeToLiveSchema, type TimeToLive } from "./models/time-to-live.js";
export { Type, typeSchema } from "./models/type.js";
export { untagResourceRequestSchema, type UntagResourceRequest } from "./models/untag-resource-request.js";
export { updateKeyspaceRequestSchema, type UpdateKeyspaceRequest } from "./models/update-keyspace-request.js";
export {
  updateKeyspaceResponseSchema,
  type UpdateKeyspaceResponse,
} from "./models/update-keyspace-response.js";
export { updateTableRequestSchema, type UpdateTableRequest } from "./models/update-table-request.js";
export { updateTableResponseSchema, type UpdateTableResponse } from "./models/update-table-response.js";
export { validationExceptionSchema, type ValidationException } from "./models/validation-exception.js";
export {
  validationExceptionErrorSchema,
  type ValidationExceptionError,
} from "./models/validation-exception-error.js";
export {
  warmThroughputSpecificationSchema,
  type WarmThroughputSpecification,
} from "./models/warm-throughput-specification.js";
export {
  warmThroughputSpecificationSummarySchema,
  type WarmThroughputSpecificationSummary,
} from "./models/warm-throughput-specification-summary.js";
export { XAmzTarget, xAmzTargetSchema } from "./models/xamz-target.js";
export {
  XAmzTargetAmazonKeyspacesOperationsApi,
  xAmzTargetAmazonKeyspacesOperationsApiSchema,
} from "./models/xamz-target-amazon-keyspaces-operations-api.js";
export {
  XAmzTargetAmazonKeyspacesTablesApi,
  xAmzTargetAmazonKeyspacesTablesApiSchema,
} from "./models/xamz-target-amazon-keyspaces-tables-api.js";
export {
  XAmzTargetAmazonKeyspacesTypeApi,
  xAmzTargetAmazonKeyspacesTypeApiSchema,
} from "./models/xamz-target-amazon-keyspaces-type-api.js";
export {
  XAmzTargetDeleteKeyspace,
  xAmzTargetDeleteKeyspaceSchema,
} from "./models/xamz-target-delete-keyspace.js";
export { XAmzTargetDeleteTable, xAmzTargetDeleteTableSchema } from "./models/xamz-target-delete-table.js";
export { XAmzTargetDeleteType, xAmzTargetDeleteTypeSchema } from "./models/xamz-target-delete-type.js";
export { XAmzTargetGetKeyspace, xAmzTargetGetKeyspaceSchema } from "./models/xamz-target-get-keyspace.js";
export { XAmzTargetGetRecords, xAmzTargetGetRecordsSchema } from "./models/xamz-target-get-records.js";
export {
  XAmzTargetGetShardIterator,
  xAmzTargetGetShardIteratorSchema,
} from "./models/xamz-target-get-shard-iterator.js";
export { XAmzTargetGetStream, xAmzTargetGetStreamSchema } from "./models/xamz-target-get-stream.js";
export { XAmzTargetGetTable, xAmzTargetGetTableSchema } from "./models/xamz-target-get-table.js";
export { XAmzTargetGetType, xAmzTargetGetTypeSchema } from "./models/xamz-target-get-type.js";
export {
  XAmzTargetListKeyspaces,
  xAmzTargetListKeyspacesSchema,
} from "./models/xamz-target-list-keyspaces.js";
export { XAmzTargetListStreams, xAmzTargetListStreamsSchema } from "./models/xamz-target-list-streams.js";
export { XAmzTargetListTables, xAmzTargetListTablesSchema } from "./models/xamz-target-list-tables.js";
export {
  XAmzTargetListTagsForResource,
  xAmzTargetListTagsForResourceSchema,
} from "./models/xamz-target-list-tags-for-resource.js";
export { XAmzTargetListTypes, xAmzTargetListTypesSchema } from "./models/xamz-target-list-types.js";
export { XAmzTargetRestoreTable, xAmzTargetRestoreTableSchema } from "./models/xamz-target-restore-table.js";
export { XAmzTargetTagResource, xAmzTargetTagResourceSchema } from "./models/xamz-target-tag-resource.js";
export {
  XAmzTargetUntagResource,
  xAmzTargetUntagResourceSchema,
} from "./models/xamz-target-untag-resource.js";
export {
  XAmzTargetUpdateKeyspace,
  xAmzTargetUpdateKeyspaceSchema,
} from "./models/xamz-target-update-keyspace.js";
export { XAmzTargetUpdateTable, xAmzTargetUpdateTableSchema } from "./models/xamz-target-update-table.js";

export {
  CoreError as AmazonKeyspacesError,
  ResponseError,
  DecodeError,
  EncodeError,
  ConnectionError,
  TimeoutError,
  AuthError,
  PaginationError,
  ConfigurationError,
} from "./core/errors.js";
export { ApiError } from "./core/api-error.js";
export { SchemaError } from "./core/validation/schema-error.js";
export {
  defaultLoggingOptions,
  type LoggingOptions,
  type RequestLoggingOptions,
  type Logger,
  type LogDetails,
  type HttpRequestDetails,
  type RequestHeadersDetails,
  type RequestBodyDetails,
  type HttpResponseDetails,
  type ResponseHeadersDetails,
  type HttpRetryingDetails,
  type HttpFailedDetails,
  type LogLevel,
} from "./core/logging.js";
export type { ApiPromise, ApiResult } from "./core/api-promise.js";
export type { Pageable, PageableApiResult } from "./core/pagination/pageable.js";
export type { HttpMethod, RequestOptions } from "./core/api-request.js";
export type { RetryOptions, RequestRetryOptions, RetryAttempt, RetryReason } from "./core/retry.js";
export type { HookOptions, BeforeRequestHook, AfterResponseHook, HookContext } from "./core/hooks.js";
export type { BinaryContent, BinaryData, BinaryErrorContent, FileData, FileInput } from "./core/binary.js";
export type { ErrorKind } from "./core/errors.js";
export type { Declared, Undeclared } from "./core/api-error.js";
export type { Schema, EnumSchema, Encoded, ValidationResult, JsonValue } from "./core/validation/schema.js";
