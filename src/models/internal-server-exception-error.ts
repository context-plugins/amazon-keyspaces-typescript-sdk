import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InternalServerExceptionError = {
  /**
   * An internal service error occurred. Retry your request. If the problem persists, contact Amazon
   * Web Services Support.
   */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const internalServerExceptionErrorSchema: Schema<InternalServerExceptionError> =
  s.object<InternalServerExceptionError>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
