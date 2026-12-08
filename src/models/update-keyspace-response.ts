import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateKeyspaceResponse = {
  /** The unique identifier of the keyspace in the format of an Amazon Resource Name (ARN). */
  resourceArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateKeyspaceResponseSchema: Schema<UpdateKeyspaceResponse> = s.object<UpdateKeyspaceResponse>(
  {
    resourceArn: s.string(),
  },
  { additionalProperties: s.json() },
);
