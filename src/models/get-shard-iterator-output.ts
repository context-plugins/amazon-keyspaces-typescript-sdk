import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetShardIteratorOutput = {
  /**
   * The unique identifier for the shard iterator. This value is used in the GetRecords operation to
   * retrieve data records from the specified shard. Each shard iterator expires 15 minutes after it
   * is returned to the requester.
   */
  shardIterator?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getShardIteratorOutputSchema: Schema<GetShardIteratorOutput> = s.object<GetShardIteratorOutput>(
  {
    shardIterator: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
