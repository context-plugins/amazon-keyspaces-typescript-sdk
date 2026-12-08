import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ClientSideTimestamps = {
  /** Shows how to enable client-side timestamps settings for the specified table. */
  status: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clientSideTimestampsSchema: Schema<ClientSideTimestamps> = s.object<ClientSideTimestamps>(
  {
    status: s.string(),
  },
  { additionalProperties: s.json() },
);
