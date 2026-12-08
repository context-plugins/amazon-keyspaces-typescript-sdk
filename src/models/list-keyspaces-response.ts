import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { keyspaceSummarySchema, type KeyspaceSummary } from "./keyspace-summary.js";

export type ListKeyspacesResponse = {
  /**
   * A token to specify where to start paginating. This is the NextToken from a previously truncated
   * response.
   */
  nextToken?: string;
  /** A list of keyspaces. */
  keyspaces: KeyspaceSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listKeyspacesResponseSchema: Schema<ListKeyspacesResponse> = s.object<ListKeyspacesResponse>(
  {
    nextToken: s.optional(s.string()),
    keyspaces: s.array(s.lazy(() => keyspaceSummarySchema)),
  },
  { additionalProperties: s.json() },
);
