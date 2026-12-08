import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListKeyspacesRequest = {
  /**
   * The pagination token. To resume pagination, provide the NextToken value as argument of a
   * subsequent API invocation.
   */
  nextToken?: string;
  /**
   * The total number of keyspaces to return in the output. If the total number of keyspaces
   * available is more than the value specified, a NextToken is provided in the output. To resume
   * pagination, provide the NextToken value as an argument of a subsequent API invocation.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listKeyspacesRequestSchema: Schema<ListKeyspacesRequest> = s.object<ListKeyspacesRequest>(
  {
    nextToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
