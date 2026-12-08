import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonKeyspacesTablesApiSchema,
  type XAmzTargetAmazonKeyspacesTablesApi,
} from "../models/xamz-target-amazon-keyspaces-tables-api.js";
import {
  xAmzTargetDeleteTableSchema,
  type XAmzTargetDeleteTable,
} from "../models/xamz-target-delete-table.js";
import { xAmzTargetGetTableSchema, type XAmzTargetGetTable } from "../models/xamz-target-get-table.js";
import { xAmzTargetListTablesSchema, type XAmzTargetListTables } from "../models/xamz-target-list-tables.js";
import {
  xAmzTargetRestoreTableSchema,
  type XAmzTargetRestoreTable,
} from "../models/xamz-target-restore-table.js";
import {
  xAmzTargetUpdateTableSchema,
  type XAmzTargetUpdateTable,
} from "../models/xamz-target-update-table.js";
import type { Servers } from "../servers.js";

export class Tables {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Table
   *
   * @remarks
   * The CreateTable operation adds a new table to the specified keyspace. Within a keyspace, table
   * names must be unique. CreateTable is an asynchronous operation. When the request is received,
   * the status of the table is set to CREATING. You can monitor the creation status of the new
   * table by using the GetTable operation, which returns the current status of the table. You can
   * start using a table when the status is ACTIVE. For more information, see Create a table in the
   * Amazon Keyspaces Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Tables.CreateTableError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonKeyspacesError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createTable(
    request: Tables.CreateTableRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Tables.CreateTableError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateTable"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonKeyspacesTablesApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Tables.CreateTableError,
      },
      options,
    );
  }

  /**
   * Delete Table
   *
   * @remarks
   * The DeleteTable operation deletes a table and all of its data. After a DeleteTable request is
   * received, the specified table is in the DELETING state until Amazon Keyspaces completes the
   * deletion. If the table is in the ACTIVE state, you can delete it. If a table is either in the
   * CREATING or UPDATING states, then Amazon Keyspaces returns a ResourceInUseException. If the
   * specified table does not exist, Amazon Keyspaces returns a ResourceNotFoundException. If the
   * table is already in the DELETING state, no error is returned.
   *
   * @returns Success
   *
   * @throws {@link Tables.DeleteTableError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonKeyspacesError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteTable(
    request: Tables.DeleteTableRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Tables.DeleteTableError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteTable"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteTableSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Tables.DeleteTableError,
      },
      options,
    );
  }

  /**
   * Get Table
   *
   * @remarks
   * Returns information about the table, including the table's name and current status, the
   * keyspace name, configuration settings, and metadata. To read table metadata using GetTable, the
   * IAM principal needs Select action permissions for the table and the system keyspace.
   *
   * @returns Success
   *
   * @throws {@link Tables.GetTableError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonKeyspacesError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getTable(
    request: Tables.GetTableRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Tables.GetTableError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetTable"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetTableSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Tables.GetTableError,
      },
      options,
    );
  }

  /**
   * List Tables
   *
   * @remarks
   * The ListTables operation returns a list of tables for a specified keyspace. To read keyspace
   * metadata using ListTables, the IAM principal needs Select action permissions for the system
   * keyspace.
   *
   * @returns Success
   *
   * @throws {@link Tables.ListTablesError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonKeyspacesError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listTables(
    request: Tables.ListTablesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Tables.ListTablesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListTables"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListTablesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Tables.ListTablesError,
      },
      options,
    );
  }

  /**
   * Restore Table
   *
   * @remarks
   * Restores the table to the specified point in time within the earliest_restorable_timestamp and
   * the current time. For more information about restore points, see Time window for PITR
   * continuous backups in the Amazon Keyspaces Developer Guide. Any number of users can execute up
   * to 4 concurrent restores (any type of restore) in a given account. When you restore using point
   * in time recovery, Amazon Keyspaces restores your source table's schema and data to the state
   * based on the selected timestamp (day:hour:minute:second) to a new table. The Time to Live (TTL)
   * settings are also restored to the state based on the selected timestamp. In addition to the
   * table's schema, data, and TTL settings, RestoreTable restores the capacity mode, auto scaling
   * settings, encryption settings, and point-in-time recovery settings from the source table.
   * Unlike the table's schema data and TTL settings, which are restored based on the selected
   * timestamp, these settings are always restored based on the table's settings as of the current
   * time or when the table was deleted. You can also overwrite these settings during restore:
   * Read/write capacity mode Provisioned throughput capacity units Auto scaling settings Poin
   *
   * @returns Success
   *
   * @throws {@link Tables.RestoreTableError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonKeyspacesError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  restoreTable(
    request: Tables.RestoreTableRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Tables.RestoreTableError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#RestoreTable"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetRestoreTableSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Tables.RestoreTableError,
      },
      options,
    );
  }

  /**
   * Update Table
   *
   * @remarks
   * Adds new columns to the table or updates one of the table's settings, for example capacity
   * mode, auto scaling, encryption, point-in-time recovery, or ttl settings. Note that you can only
   * update one specific table setting per update operation.
   *
   * @returns Success
   *
   * @throws {@link Tables.UpdateTableError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonKeyspacesError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateTable(
    request: Tables.UpdateTableRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Tables.UpdateTableError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateTable"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateTableSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Tables.UpdateTableError,
      },
      options,
    );
  }
}

export namespace Tables {
  export type CreateTableRequestParams = {
    xAmzTarget: XAmzTargetAmazonKeyspacesTablesApi;
  };

  export class CreateTableError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateTableError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteTableRequestParams = {
    xAmzTarget: XAmzTargetDeleteTable;
  };

  export class DeleteTableError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteTableError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetTableRequestParams = {
    xAmzTarget: XAmzTargetGetTable;
  };

  export class GetTableError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetTableError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListTablesRequestParams = {
    xAmzTarget: XAmzTargetListTables;
  };

  export class ListTablesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTablesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type RestoreTableRequestParams = {
    xAmzTarget: XAmzTargetRestoreTable;
  };

  export class RestoreTableError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<RestoreTableError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateTableRequestParams = {
    xAmzTarget: XAmzTargetUpdateTable;
  };

  export class UpdateTableError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateTableError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
