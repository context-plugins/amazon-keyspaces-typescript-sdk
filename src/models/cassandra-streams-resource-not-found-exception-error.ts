import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CassandraStreamsResourceNotFoundExceptionError = {
  /** The requested resource wasn't found. Verify that the resource exists and try again. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cassandraStreamsResourceNotFoundExceptionErrorSchema: Schema<CassandraStreamsResourceNotFoundExceptionError> =
  s.object<CassandraStreamsResourceNotFoundExceptionError>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
