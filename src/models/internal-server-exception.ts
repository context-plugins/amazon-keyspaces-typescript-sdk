import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InternalServerException = {
  /**
   * An internal service error occurred. Retry your request. If the problem persists, contact Amazon
   * Web Services Support.
   */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const internalServerExceptionSchema: Schema<InternalServerException> =
  s.object<InternalServerException>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
