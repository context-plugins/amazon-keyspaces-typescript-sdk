import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListTypesResponse = {
  /**
   * The pagination token. To resume pagination, provide the NextToken value as an argument of a
   * subsequent API invocation.
   */
  nextToken?: string;
  /** The list of types contained in the specified keyspace. */
  types: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTypesResponseSchema: Schema<ListTypesResponse> = s.object<ListTypesResponse>(
  {
    nextToken: s.optional(s.string()),
    types: s.array(s.string()),
  },
  { additionalProperties: s.json() },
);
