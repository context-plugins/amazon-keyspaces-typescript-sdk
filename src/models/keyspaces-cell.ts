import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { keyspacesCellValueSchema, type KeyspacesCellValue } from "./keyspaces-cell-value.js";
import { keyspacesMetadataSchema, type KeyspacesMetadata } from "./keyspaces-metadata.js";

export type KeyspacesCell = {
  /** Exactly one member is set. */
  value?: KeyspacesCellValue;
  metadata?: KeyspacesMetadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const keyspacesCellSchema: Schema<KeyspacesCell> = s.object<KeyspacesCell>(
  {
    value: s.optional(s.lazy(() => keyspacesCellValueSchema)),
    metadata: s.optional(s.lazy(() => keyspacesMetadataSchema)),
  },
  { additionalProperties: s.json() },
);
