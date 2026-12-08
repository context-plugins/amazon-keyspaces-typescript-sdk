import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { shardIteratorTypeSchema, type ShardIteratorType } from "./shard-iterator-type.js";

export type GetShardIteratorInput = {
  /**
   * The Amazon Resource Name (ARN) of the stream for which to get the shard iterator. The ARN
   * uniquely identifies the stream within Amazon Keyspaces.
   */
  streamArn: string;
  /**
   * The identifier of the shard within the stream. The shard ID uniquely identifies a subset of the
   * stream's data records that you want to access.
   */
  shardId: string;
  /**
   * Determines how the shard iterator is positioned. Must be one of the following: TRIM_HORIZON -
   * Start reading at the last untrimmed record in the shard, which is the oldest data record in the
   * shard. AT_SEQUENCE_NUMBER - Start reading exactly from the specified sequence number.
   * AFTER_SEQUENCE_NUMBER - Start reading right after the specified sequence number. LATEST - Start
   * reading just after the most recent record in the shard, so that you always read the most recent
   * data.
   */
  shardIteratorType: ShardIteratorType;
  /**
   * The sequence number of the data record in the shard from which to start reading. Required if
   * ShardIteratorType is AT_SEQUENCE_NUMBER or AFTER_SEQUENCE_NUMBER. This parameter is ignored for
   * other iterator types.
   */
  sequenceNumber?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getShardIteratorInputSchema: Schema<GetShardIteratorInput> = s.object<GetShardIteratorInput>(
  {
    streamArn: s.string(),
    shardId: s.string(),
    shardIteratorType: shardIteratorTypeSchema,
    sequenceNumber: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
