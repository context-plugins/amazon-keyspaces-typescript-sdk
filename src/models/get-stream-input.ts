import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { shardFilterSchema, type ShardFilter } from "./shard-filter.js";

export type GetStreamInput = {
  /**
   * The Amazon Resource Name (ARN) of the stream for which detailed information is requested. This
   * uniquely identifies the specific stream you want to get information about.
   */
  streamArn: string;
  /**
   * The maximum number of shard objects to return in a single GetStream request. The default value
   * is 100. The minimum value is 1 and the maximum value is 100.
   */
  maxResults?: number;
  shardFilter?: ShardFilter;
  /**
   * An optional pagination token provided by a previous GetStream operation. If this parameter is
   * specified, the response includes only records beyond the token, up to the value specified by
   * MaxResults.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getStreamInputSchema: Schema<GetStreamInput> = s.object<GetStreamInput>(
  {
    streamArn: s.string(),
    maxResults: s.optional(s.int()),
    shardFilter: s.optional(s.lazy(() => shardFilterSchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
