import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AccessDeniedExceptionError = {
  /**
   * You don't have the required permissions to perform this operation. Verify your IAM permissions
   * and try again.
   */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accessDeniedExceptionErrorSchema: Schema<AccessDeniedExceptionError> =
  s.object<AccessDeniedExceptionError>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
