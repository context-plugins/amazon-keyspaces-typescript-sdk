import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Stream = {
  /** The Amazon Resource Name (ARN) that uniquely identifies this stream. */
  streamArn: string;
  /** The name of the keyspace containing the table associated with this stream. */
  keyspaceName: string;
  /** The name of the table associated with this stream. */
  tableName: string;
  /** A unique identifier for this stream that can be used in stream operations. */
  streamLabel: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const streamSchema: Schema<Stream> = s.object<Stream>(
  {
    streamArn: s.string(),
    keyspaceName: s.string(),
    tableName: s.string(),
    streamLabel: s.string(),
  },
  { additionalProperties: s.json() },
);
