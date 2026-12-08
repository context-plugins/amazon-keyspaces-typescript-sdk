import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TableSummary = {
  /** The name of the keyspace that the table is stored in. */
  keyspaceName: string;
  /** The name of the table. */
  tableName: string;
  /** The unique identifier of the table in the format of an Amazon Resource Name (ARN). */
  resourceArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tableSummarySchema: Schema<TableSummary> = s.object<TableSummary>(
  {
    keyspaceName: s.string(),
    tableName: s.string(),
    resourceArn: s.string(),
  },
  { additionalProperties: s.json() },
);
