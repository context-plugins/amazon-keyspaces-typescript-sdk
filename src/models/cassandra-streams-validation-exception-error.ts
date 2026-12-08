import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorCodeSchema, type ErrorCode } from "./error-code.js";

export type CassandraStreamsValidationExceptionError = {
  /**
   * The input fails to satisfy the constraints specified by the service. Check the error details
   * and modify your request.
   */
  message?: string;
  /** An error occurred validating your request. See the error message for details. */
  errorCode?: ErrorCode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cassandraStreamsValidationExceptionErrorSchema: Schema<CassandraStreamsValidationExceptionError> =
  s.object<CassandraStreamsValidationExceptionError>(
    {
      message: s.optional(s.string()),
      errorCode: s.optional(s.lazy(() => errorCodeSchema)),
    },
    { additionalProperties: s.json() },
  );
