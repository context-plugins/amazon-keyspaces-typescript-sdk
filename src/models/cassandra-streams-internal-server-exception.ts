import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CassandraStreamsInternalServerException = {
  /** The service encountered an internal error. Try your request again. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cassandraStreamsInternalServerExceptionSchema: Schema<CassandraStreamsInternalServerException> =
  s.object<CassandraStreamsInternalServerException>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
