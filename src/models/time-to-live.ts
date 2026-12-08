import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TimeToLive = {
  /** Shows how to enable custom Time to Live (TTL) settings for the specified table. */
  status: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const timeToLiveSchema: Schema<TimeToLive> = s.object<TimeToLive>(
  {
    status: s.string(),
  },
  { additionalProperties: s.json() },
);
