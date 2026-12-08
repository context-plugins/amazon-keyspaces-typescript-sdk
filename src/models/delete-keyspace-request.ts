import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteKeyspaceRequest = {
  /** The name of the keyspace to be deleted. */
  keyspaceName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteKeyspaceRequestSchema: Schema<DeleteKeyspaceRequest> = s.object<DeleteKeyspaceRequest>(
  {
    keyspaceName: s.string(),
  },
  { additionalProperties: s.json() },
);
