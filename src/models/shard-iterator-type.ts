import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Determines how the shard iterator is positioned. Must be one of the following: TRIM_HORIZON -
 * Start reading at the last untrimmed record in the shard, which is the oldest data record in the
 * shard. AT_SEQUENCE_NUMBER - Start reading exactly from the specified sequence number.
 * AFTER_SEQUENCE_NUMBER - Start reading right after the specified sequence number. LATEST - Start
 * reading just after the most recent record in the shard, so that you always read the most recent
 * data.
 */
export const ShardIteratorType = {
  TrimHorizon: "TRIM_HORIZON",
  Latest: "LATEST",
  AtSequenceNumber: "AT_SEQUENCE_NUMBER",
  AfterSequenceNumber: "AFTER_SEQUENCE_NUMBER",
} as const;
export type ShardIteratorType = (typeof ShardIteratorType)[keyof typeof ShardIteratorType] | (string & {});

export const shardIteratorTypeSchema: EnumSchema<ShardIteratorType> =
  s.enumOf<ShardIteratorType>(ShardIteratorType);
