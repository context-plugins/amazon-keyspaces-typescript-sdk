import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { keyspacesCellValueSchema, type KeyspacesCellValue } from "./keyspaces-cell-value.js";
import { keyspacesMetadataSchema, type KeyspacesMetadata } from "./keyspaces-metadata.js";

export type KeyspacesCellMapDefinition = {
  /** Exactly one member is set. */
  key?: KeyspacesCellValue;
  /** Exactly one member is set. */
  value?: KeyspacesCellValue;
  metadata?: KeyspacesMetadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const keyspacesCellMapDefinitionSchema: Schema<KeyspacesCellMapDefinition> =
  s.object<KeyspacesCellMapDefinition>(
    {
      key: s.optional(s.lazy(() => keyspacesCellValueSchema)),
      value: s.optional(s.lazy(() => keyspacesCellValueSchema)),
      metadata: s.optional(s.lazy(() => keyspacesMetadataSchema)),
    },
    { additionalProperties: s.json() },
  );
