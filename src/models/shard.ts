import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sequenceNumberRangeSchema, type SequenceNumberRange } from "./sequence-number-range.js";

export type Shard = {
  /** A unique identifier for this shard within the stream. */
  shardId?: string;
  sequenceNumberRange?: SequenceNumberRange;
  /**
   * The identifiers of parent shards that this shard evolved from, if this shard was created
   * through resharding.
   */
  parentShardIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const shardSchema: Schema<Shard> = s.object<Shard>(
  {
    shardId: s.optional(s.string()),
    sequenceNumberRange: s.optional(s.lazy(() => sequenceNumberRangeSchema)),
    parentShardIds: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
