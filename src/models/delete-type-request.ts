import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteTypeRequest = {
  /** The name of the keyspace of the to be deleted type. */
  keyspaceName: string;
  /** The name of the type to be deleted. */
  typeName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteTypeRequestSchema: Schema<DeleteTypeRequest> = s.object<DeleteTypeRequest>(
  {
    keyspaceName: s.string(),
    typeName: s.string(),
  },
  { additionalProperties: s.json() },
);
