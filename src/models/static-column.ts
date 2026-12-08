import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StaticColumn = {
  /** The name of the static column. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const staticColumnSchema: Schema<StaticColumn> = s.object<StaticColumn>(
  {
    name: s.string(),
  },
  { additionalProperties: s.json() },
);
