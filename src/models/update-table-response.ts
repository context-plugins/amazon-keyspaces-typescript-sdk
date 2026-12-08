import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateTableResponse = {
  /** The Amazon Resource Name (ARN) of the modified table. */
  resourceArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateTableResponseSchema: Schema<UpdateTableResponse> = s.object<UpdateTableResponse>(
  {
    resourceArn: s.string(),
  },
  { additionalProperties: s.json() },
);
