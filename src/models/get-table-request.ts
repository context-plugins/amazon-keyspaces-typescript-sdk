import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetTableRequest = {
  /** The name of the keyspace that the table is stored in. */
  keyspaceName: string;
  /** The name of the table. */
  tableName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTableRequestSchema: Schema<GetTableRequest> = s.object<GetTableRequest>(
  {
    keyspaceName: s.string(),
    tableName: s.string(),
  },
  { additionalProperties: s.json() },
);
