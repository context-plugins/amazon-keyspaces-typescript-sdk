import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CassandraStreamsAccessDeniedExceptionError = {
  /** You don't have sufficient permissions to perform this action. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cassandraStreamsAccessDeniedExceptionErrorSchema: Schema<CassandraStreamsAccessDeniedExceptionError> =
  s.object<CassandraStreamsAccessDeniedExceptionError>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
