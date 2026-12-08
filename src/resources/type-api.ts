import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonKeyspacesTypeApiSchema,
  type XAmzTargetAmazonKeyspacesTypeApi,
} from "../models/xamz-target-amazon-keyspaces-type-api.js";
import { xAmzTargetDeleteTypeSchema, type XAmzTargetDeleteType } from "../models/xamz-target-delete-type.js";
import { xAmzTargetGetTypeSchema, type XAmzTargetGetType } from "../models/xamz-target-get-type.js";
import { xAmzTargetListTypesSchema, type XAmzTargetListTypes } from "../models/xamz-target-list-types.js";
import type { Servers } from "../servers.js";

export class TypeApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Type
   *
   * @remarks
   * The CreateType operation creates a new user-defined type in the specified keyspace. To
   * configure the required permissions, see Permissions to create a UDT in the Amazon Keyspaces
   * Developer Guide. For more information, see User-defined types (UDTs) in the Amazon Keyspaces
   * Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link TypeApi.CreateTypeError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonKeyspacesError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createType(
    request: TypeApi.CreateTypeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, TypeApi.CreateTypeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateType"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetAmazonKeyspacesTypeApiSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: TypeApi.CreateTypeError,
      },
      options,
    );
  }

  /**
   * Delete Type
   *
   * @remarks
   * The DeleteType operation deletes a user-defined type (UDT). You can only delete a type that is
   * not used in a table or another UDT. To configure the required permissions, see Permissions to
   * delete a UDT in the Amazon Keyspaces Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link TypeApi.DeleteTypeError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonKeyspacesError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteType(
    request: TypeApi.DeleteTypeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, TypeApi.DeleteTypeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteType"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteTypeSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: TypeApi.DeleteTypeError,
      },
      options,
    );
  }

  /**
   * Get Type
   *
   * @remarks
   * The GetType operation returns information about the type, for example the field definitions,
   * the timestamp when the type was last modified, the level of nesting, the status, and details
   * about if the type is used in other types and tables. To read keyspace metadata using GetType,
   * the IAM principal needs Select action permissions for the system keyspace. To configure the
   * required permissions, see Permissions to view a UDT in the Amazon Keyspaces Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link TypeApi.GetTypeError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonKeyspacesError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getType(
    request: TypeApi.GetTypeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, TypeApi.GetTypeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetType"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetTypeSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: TypeApi.GetTypeError,
      },
      options,
    );
  }

  /**
   * List Types
   *
   * @remarks
   * The ListTypes operation returns a list of types for a specified keyspace. To read keyspace
   * metadata using ListTypes, the IAM principal needs Select action permissions for the system
   * keyspace. To configure the required permissions, see Permissions to view a UDT in the Amazon
   * Keyspaces Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link TypeApi.ListTypesError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonKeyspacesError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listTypes(
    request: TypeApi.ListTypesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, TypeApi.ListTypesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListTypes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListTypesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: TypeApi.ListTypesError,
      },
      options,
    );
  }
}

export namespace TypeApi {
  export type CreateTypeRequestParams = {
    xAmzTarget: XAmzTargetAmazonKeyspacesTypeApi;
  };

  export class CreateTypeError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateTypeError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteTypeRequestParams = {
    xAmzTarget: XAmzTargetDeleteType;
  };

  export class DeleteTypeError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteTypeError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetTypeRequestParams = {
    xAmzTarget: XAmzTargetGetType;
  };

  export class GetTypeError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetTypeError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListTypesRequestParams = {
    xAmzTarget: XAmzTargetListTypes;
  };

  export class ListTypesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTypesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
