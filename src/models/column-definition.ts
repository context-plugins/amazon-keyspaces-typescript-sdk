import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ColumnDefinition = {
  /** The name of the column. */
  name: string;
  /**
   * The data type of the column. For a list of available data types, see Data types in the Amazon
   * Keyspaces Developer Guide.
   */
  type: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const columnDefinitionSchema: Schema<ColumnDefinition> = s.object<ColumnDefinition>(
  {
    name: s.string(),
    type: s.string(),
  },
  { additionalProperties: s.json() },
);
