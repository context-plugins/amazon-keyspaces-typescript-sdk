import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetKeyspaceRequest = {
  /** The name of the keyspace. */
  keyspaceName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getKeyspaceRequestSchema: Schema<GetKeyspaceRequest> = s.object<GetKeyspaceRequest>(
  {
    keyspaceName: s.string(),
  },
  { additionalProperties: s.json() },
);
