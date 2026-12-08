import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type KeyspacesMetadata = {
  /** The time at which the associated data will expire, based on the time-to-live (TTL) setting. */
  expirationTime?: string;
  /** The timestamp at which the associated data was written to the database. */
  writeTime?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const keyspacesMetadataSchema: Schema<KeyspacesMetadata> = s.object<KeyspacesMetadata>(
  {
    expirationTime: s.optional(s.string()),
    writeTime: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
