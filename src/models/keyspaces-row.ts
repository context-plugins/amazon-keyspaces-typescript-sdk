import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { keyspacesCellSchema, type KeyspacesCell } from "./keyspaces-cell.js";
import { keyspacesMetadataSchema, type KeyspacesMetadata } from "./keyspaces-metadata.js";

export type KeyspacesRow = {
  /**
   * A map of regular (non-static) column cells in the row, where keys are column names and values
   * are the corresponding cells.
   */
  valueCells?: Record<string, KeyspacesCell>;
  /**
   * A map of static column cells shared by all rows with the same partition key, where keys are
   * column names and values are the corresponding cells.
   */
  staticCells?: Record<string, KeyspacesCell>;
  rowMetadata?: KeyspacesMetadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const keyspacesRowSchema: Schema<KeyspacesRow> = s.object<KeyspacesRow>(
  {
    valueCells: s.optional(
      s.record(
        s.string(),
        s.lazy(() => keyspacesCellSchema),
      ),
    ),
    staticCells: s.optional(
      s.record(
        s.string(),
        s.lazy(() => keyspacesCellSchema),
      ),
    ),
    rowMetadata: s.optional(s.lazy(() => keyspacesMetadataSchema)),
  },
  { additionalProperties: s.json() },
);
