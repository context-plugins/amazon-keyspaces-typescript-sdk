import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tableSummarySchema, type TableSummary } from "./table-summary.js";

export type ListTablesResponse = {
  /**
   * A token to specify where to start paginating. This is the NextToken from a previously truncated
   * response.
   */
  nextToken?: string;
  /** A list of tables. */
  tables?: TableSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTablesResponseSchema: Schema<ListTablesResponse> = s.object<ListTablesResponse>(
  {
    nextToken: s.optional(s.string()),
    tables: s.optional(s.array(s.lazy(() => tableSummarySchema))),
  },
  { additionalProperties: s.json() },
);
