import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ValidationException = {
  /**
   * The request parameters are invalid or malformed. Review the API documentation and correct the
   * request format.
   */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validationExceptionSchema: Schema<ValidationException> = s.object<ValidationException>(
  {
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
