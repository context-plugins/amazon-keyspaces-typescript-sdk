import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonKeyspacesOperationsApiSchema,
  type XAmzTargetAmazonKeyspacesOperationsApi,
} from "../models/xamz-target-amazon-keyspaces-operations-api.js";
import { xAmzTargetGetRecordsSchema, type XAmzTargetGetRecords } from "../models/xamz-target-get-records.js";
import {
  xAmzTargetGetShardIteratorSchema,
  type XAmzTargetGetShardIterator,
} from "../models/xamz-target-get-shard-iterator.js";
import { xAmzTargetGetStreamSchema, type XAmzTargetGetStream } from "../models/xamz-target-get-stream.js";
import {
  xAmzTargetListStreamsSchema,
  type XAmzTargetListStreams,
} from "../models/xamz-target-list-streams.js";
import {
  xAmzTargetListTagsForResourceSchema,
  type XAmzTargetListTagsForResource,
} from "../models/xamz-target-list-tags-for-resource.js";
import {
  xAmzTargetTagResourceSchema,
  type XAmzTargetTagResource,
} from "../models/xamz-target-tag-resource.js";
import {
  xAmzTargetUntagResourceSchema,
  type XAmzTargetUntagResource,
} from "../models/xamz-target-untag-resource.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Records
   *
   * @remarks
   * Retrieves data records from a specified shard in an Amazon Keyspaces data stream. This
   * operation returns a collection of data records from the shard, including the primary key
   * columns and information about modifications made to the captured table data. Each record
   * represents a single data modification in the Amazon Keyspaces table and includes metadata about
   * when the change occurred.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetRecordsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonKeyspacesError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getRecords(
    request: Operations.GetRecordsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetRecordsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#GetRecords"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetRecordsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetRecordsError,
      },
      options,
    );
  }

  /**
   * Get Shard Iterator
   *
   * @remarks
   * Returns a shard iterator that serves as a bookmark for reading data from a specific position in
   * an Amazon Keyspaces data stream's shard. The shard iterator specifies the shard position from
   * which to start reading data records sequentially. You can specify whether to begin reading at
   * the latest record, the oldest record, or at a particular sequence number within the shard.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetShardIteratorError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKeyspacesError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getShardIterator(
    request: Operations.GetShardIteratorRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetShardIteratorError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#GetShardIterator"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetShardIteratorSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetShardIteratorError,
      },
      options,
    );
  }

  /**
   * Get Stream
   *
   * @remarks
   * Returns detailed information about a specific data capture stream for an Amazon Keyspaces
   * table. The information includes the stream's Amazon Resource Name (ARN), creation time, current
   * status, retention period, shard composition, and associated table details. This operation helps
   * you monitor and manage the configuration of your Amazon Keyspaces data streams.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetStreamError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonKeyspacesError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getStream(
    request: Operations.GetStreamRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetStreamError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#GetStream"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetStreamSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetStreamError,
      },
      options,
    );
  }

  /**
   * Get Table Auto Scaling Settings
   *
   * @remarks
   * Returns auto scaling related settings of the specified table in JSON format. If the table is a
   * multi-Region table, the Amazon Web Services Region specific auto scaling settings of the table
   * are included. Amazon Keyspaces auto scaling helps you provision throughput capacity for
   * variable workloads efficiently by increasing and decreasing your table's read and write
   * capacity automatically in response to application traffic. For more information, see Managing
   * throughput capacity automatically with Amazon Keyspaces auto scaling in the Amazon Keyspaces
   * Developer Guide. GetTableAutoScalingSettings can't be used as an action in an IAM policy. To
   * define permissions for GetTableAutoScalingSettings, you must allow the following two actions in
   * the IAM policy statement's Action element: application-autoscaling:DescribeScalableTargets
   * application-autoscaling:DescribeScalingPolicies
   *
   * @returns Success
   *
   * @throws {@link Operations.GetTableAutoScalingSettingsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKeyspacesError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getTableAutoScalingSettings(
    request: Operations.GetTableAutoScalingSettingsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetTableAutoScalingSettingsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetTableAutoScalingSettings"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonKeyspacesOperationsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetTableAutoScalingSettingsError,
      },
      options,
    );
  }

  /**
   * List Streams
   *
   * @remarks
   * Returns a list of all data capture streams associated with your Amazon Keyspaces account or for
   * a specific keyspace or table. The response includes information such as stream ARNs, table
   * associations, creation timestamps, and current status. This operation helps you discover and
   * manage all active data streams in your Amazon Keyspaces environment.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListStreamsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonKeyspacesError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listStreams(
    request: Operations.ListStreamsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListStreamsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#ListStreams"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListStreamsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListStreamsError,
      },
      options,
    );
  }

  /**
   * List Tags For Resource
   *
   * @remarks
   * Returns a list of all tags associated with the specified Amazon Keyspaces resource. To read
   * keyspace metadata using ListTagsForResource, the IAM principal needs Select action permissions
   * for the specified resource and the system keyspace.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListTagsForResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKeyspacesError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listTagsForResource(
    request: Operations.ListTagsForResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListTagsForResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListTagsForResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListTagsForResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListTagsForResourceError,
      },
      options,
    );
  }

  /**
   * Tag Resource
   *
   * @remarks
   * Associates a set of tags with a Amazon Keyspaces resource. You can then activate these
   * user-defined tags so that they appear on the Cost Management Console for cost allocation
   * tracking. For more information, see Adding tags and labels to Amazon Keyspaces resources in the
   * Amazon Keyspaces Developer Guide. For IAM policy examples that show how to control access to
   * Amazon Keyspaces resources based on tags, see Amazon Keyspaces resource access based on tags in
   * the Amazon Keyspaces Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.TagResourceError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonKeyspacesError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  tagResource(
    request: Operations.TagResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.TagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#TagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetTagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.TagResourceError,
      },
      options,
    );
  }

  /**
   * Untag Resource
   *
   * @remarks
   * Removes the association of tags from a Amazon Keyspaces resource.
   *
   * @returns Success
   *
   * @throws {@link Operations.UntagResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKeyspacesError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  untagResource(
    request: Operations.UntagResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UntagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UntagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUntagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UntagResourceError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type GetRecordsRequest = {
    xAmzTarget: XAmzTargetGetRecords;
  };

  export class GetRecordsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRecordsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetShardIteratorRequest = {
    xAmzTarget: XAmzTargetGetShardIterator;
  };

  export class GetShardIteratorError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetShardIteratorError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetStreamRequest = {
    xAmzTarget: XAmzTargetGetStream;
  };

  export class GetStreamError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetStreamError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetTableAutoScalingSettingsRequestParams = {
    xAmzTarget: XAmzTargetAmazonKeyspacesOperationsApi;
  };

  export class GetTableAutoScalingSettingsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetTableAutoScalingSettingsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListStreamsRequest = {
    xAmzTarget: XAmzTargetListStreams;
  };

  export class ListStreamsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListStreamsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListTagsForResourceRequestParams = {
    xAmzTarget: XAmzTargetListTagsForResource;
  };

  export class ListTagsForResourceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsForResourceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type TagResourceRequestParams = {
    xAmzTarget: XAmzTargetTagResource;
  };

  export class TagResourceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TagResourceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UntagResourceRequestParams = {
    xAmzTarget: XAmzTargetUntagResource;
  };

  export class UntagResourceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UntagResourceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
