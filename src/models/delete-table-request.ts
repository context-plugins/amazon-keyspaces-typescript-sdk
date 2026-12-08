import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteTableRequest = {
  /** The name of the keyspace of the to be deleted table. */
  keyspaceName: string;
  /** The name of the table to be deleted. */
  tableName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteTableRequestSchema: Schema<DeleteTableRequest> = s.object<DeleteTableRequest>(
  {
    keyspaceName: s.string(),
    tableName: s.string(),
  },
  { additionalProperties: s.json() },
);
