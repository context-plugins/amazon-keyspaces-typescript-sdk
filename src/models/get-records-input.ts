import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetRecordsInput = {
  /**
   * The unique identifier of the shard iterator. A shard iterator specifies the position in the
   * shard from which you want to start reading data records sequentially. You obtain this value by
   * calling the GetShardIterator operation. Each shard iterator is valid for 15 minutes after
   * creation.
   */
  shardIterator: string;
  /**
   * The maximum number of records to return in a single GetRecords request. The default value is
   * 100. You can specify a limit between 1 and 1000, but the actual number returned might be less
   * than the specified maximum if the size of the data for the returned records exceeds the
   * internal size limit.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRecordsInputSchema: Schema<GetRecordsInput> = s.object<GetRecordsInput>(
  {
    shardIterator: s.string(),
    maxResults: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
