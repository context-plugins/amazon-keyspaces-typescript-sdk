import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetDeleteKeyspaceSchema,
  type XAmzTargetDeleteKeyspace,
} from "../models/xamz-target-delete-keyspace.js";
import {
  xAmzTargetGetKeyspaceSchema,
  type XAmzTargetGetKeyspace,
} from "../models/xamz-target-get-keyspace.js";
import {
  xAmzTargetListKeyspacesSchema,
  type XAmzTargetListKeyspaces,
} from "../models/xamz-target-list-keyspaces.js";
import {
  xAmzTargetUpdateKeyspaceSchema,
  type XAmzTargetUpdateKeyspace,
} from "../models/xamz-target-update-keyspace.js";
import { xAmzTargetSchema, type XAmzTarget } from "../models/xamz-target.js";
import type { Servers } from "../servers.js";

export class Keyspaces {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Keyspace
   *
   * @remarks
   * The CreateKeyspace operation adds a new keyspace to your account. In an Amazon Web Services
   * account, keyspace names must be unique within each Region. CreateKeyspace is an asynchronous
   * operation. You can monitor the creation status of the new keyspace by using the GetKeyspace
   * operation. For more information, see Create a keyspace in the Amazon Keyspaces Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Keyspaces.CreateKeyspaceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKeyspacesError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createKeyspace(
    request: Keyspaces.CreateKeyspaceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Keyspaces.CreateKeyspaceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateKeyspace"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Keyspaces.CreateKeyspaceError,
      },
      options,
    );
  }

  /**
   * Delete Keyspace
   *
   * @remarks
   * The DeleteKeyspace operation deletes a keyspace and all of its tables.
   *
   * @returns Success
   *
   * @throws {@link Keyspaces.DeleteKeyspaceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKeyspacesError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteKeyspace(
    request: Keyspaces.DeleteKeyspaceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Keyspaces.DeleteKeyspaceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteKeyspace"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteKeyspaceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Keyspaces.DeleteKeyspaceError,
      },
      options,
    );
  }

  /**
   * Get Keyspace
   *
   * @remarks
   * Returns the name of the specified keyspace, the Amazon Resource Name (ARN), the replication
   * strategy, the Amazon Web Services Regions of a multi-Region keyspace, and the status of newly
   * added Regions after an UpdateKeyspace operation.
   *
   * @returns Success
   *
   * @throws {@link Keyspaces.GetKeyspaceError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonKeyspacesError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getKeyspace(
    request: Keyspaces.GetKeyspaceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Keyspaces.GetKeyspaceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetKeyspace"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetKeyspaceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Keyspaces.GetKeyspaceError,
      },
      options,
    );
  }

  /**
   * List Keyspaces
   *
   * @remarks
   * The ListKeyspaces operation returns a list of keyspaces.
   *
   * @returns Success
   *
   * @throws {@link Keyspaces.ListKeyspacesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonKeyspacesError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listKeyspaces(
    request: Keyspaces.ListKeyspacesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Keyspaces.ListKeyspacesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListKeyspaces"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListKeyspacesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Keyspaces.ListKeyspacesError,
      },
      options,
    );
  }

  /**
   * Update Keyspace
   *
   * @remarks
   * Adds a new Amazon Web Services Region to the keyspace. You can add a new Region to a keyspace
   * that is either a single or a multi-Region keyspace. Amazon Keyspaces is going to replicate all
   * tables in the keyspace to the new Region. To successfully replicate all tables to the new
   * Region, they must use client-side timestamps for conflict resolution. To enable client-side
   * timestamps, specify clientSideTimestamps.status = enabled when invoking the API. For more
   * information about client-side timestamps, see Client-side timestamps in Amazon Keyspaces in the
   * Amazon Keyspaces Developer Guide. To add a Region to a keyspace using the UpdateKeyspace API,
   * the IAM principal needs permissions for the following IAM actions: cassandra:Alter
   * cassandra:AlterMultiRegionResource cassandra:Create cassandra:CreateMultiRegionResource
   * cassandra:Select cassandra:SelectMultiRegionResource cassandra:Modify
   * cassandra:ModifyMultiRegionResource If the keyspace contains a table that is configured in
   * provisioned mode with auto scaling enabled, the following additional IAM actions need to be
   * allowed. application-autoscaling:RegisterScalableTarget
   * application-autoscaling:DeregisterScalableTarget application-autoscal
   *
   * @returns Success
   *
   * @throws {@link Keyspaces.UpdateKeyspaceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKeyspacesError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateKeyspace(
    request: Keyspaces.UpdateKeyspaceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Keyspaces.UpdateKeyspaceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateKeyspace"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateKeyspaceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Keyspaces.UpdateKeyspaceError,
      },
      options,
    );
  }
}

export namespace Keyspaces {
  export type CreateKeyspaceRequestParams = {
    xAmzTarget: XAmzTarget;
  };

  export class CreateKeyspaceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error402", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateKeyspaceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteKeyspaceRequestParams = {
    xAmzTarget: XAmzTargetDeleteKeyspace;
  };

  export class DeleteKeyspaceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteKeyspaceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetKeyspaceRequestParams = {
    xAmzTarget: XAmzTargetGetKeyspace;
  };

  export class GetKeyspaceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetKeyspaceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListKeyspacesRequestParams = {
    xAmzTarget: XAmzTargetListKeyspaces;
  };

  export class ListKeyspacesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListKeyspacesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateKeyspaceRequestParams = {
    xAmzTarget: XAmzTargetUpdateKeyspace;
  };

  export class UpdateKeyspaceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateKeyspaceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
