import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListStreamsInput = {
  /**
   * The name of the keyspace for which to list streams. If specified, only streams associated with
   * tables in this keyspace are returned. If omitted, streams from all keyspaces are included in
   * the results.
   */
  keyspaceName?: string;
  /**
   * The name of the table for which to list streams. Must be used together with keyspaceName. If
   * specified, only streams associated with this specific table are returned.
   */
  tableName?: string;
  /**
   * The maximum number of streams to return in a single ListStreams request. The default value is
   * 100. The minimum value is 1 and the maximum value is 100.
   */
  maxResults?: number;
  /**
   * An optional pagination token provided by a previous ListStreams operation. If this parameter is
   * specified, the response includes only records beyond the token, up to the value specified by
   * maxResults.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listStreamsInputSchema: Schema<ListStreamsInput> = s.object<ListStreamsInput>(
  {
    keyspaceName: s.optional(s.string()),
    tableName: s.optional(s.string()),
    maxResults: s.optional(s.int()),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
