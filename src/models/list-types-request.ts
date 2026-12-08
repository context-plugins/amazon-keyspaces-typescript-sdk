import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListTypesRequest = {
  /**
   * The pagination token. To resume pagination, provide the NextToken value as an argument of a
   * subsequent API invocation.
   */
  nextToken?: string;
  /**
   * The total number of types to return in the output. If the total number of types available is
   * more than the value specified, a NextToken is provided in the output. To resume pagination,
   * provide the NextToken value as an argument of a subsequent API invocation.
   */
  maxResults?: number;
  /** The name of the keyspace that contains the listed types. */
  keyspaceName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTypesRequestSchema: Schema<ListTypesRequest> = s.object<ListTypesRequest>(
  {
    nextToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
    keyspaceName: s.string(),
  },
  { additionalProperties: s.json() },
);
