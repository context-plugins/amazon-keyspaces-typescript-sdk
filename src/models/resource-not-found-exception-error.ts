import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResourceNotFoundExceptionError = {
  /**
   * The specified resource was not found. Verify the resource identifier and ensure the resource
   * exists and is in an ACTIVE state.
   */
  message?: string;
  /**
   * The unique identifier in the format of Amazon Resource Name (ARN) for the resource couldn't be
   * found.
   */
  resourceArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceNotFoundExceptionErrorSchema: Schema<ResourceNotFoundExceptionError> =
  s.object<ResourceNotFoundExceptionError>(
    {
      message: s.optional(s.string()),
      resourceArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
