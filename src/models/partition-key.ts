import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PartitionKey = {
  /** The name(s) of the partition key column(s). */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const partitionKeySchema: Schema<PartitionKey> = s.object<PartitionKey>(
  {
    name: s.string(),
  },
  { additionalProperties: s.json() },
);
