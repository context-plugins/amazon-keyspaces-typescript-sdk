import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListTagsForResourceRequest = {
  /** The Amazon Resource Name (ARN) of the Amazon Keyspaces resource. */
  resourceArn: string;
  /**
   * The pagination token. To resume pagination, provide the NextToken value as argument of a
   * subsequent API invocation.
   */
  nextToken?: string;
  /**
   * The total number of tags to return in the output. If the total number of tags available is more
   * than the value specified, a NextToken is provided in the output. To resume pagination, provide
   * the NextToken value as an argument of a subsequent API invocation.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTagsForResourceRequestSchema: Schema<ListTagsForResourceRequest> =
  s.object<ListTagsForResourceRequest>(
    {
      resourceArn: s.string(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
