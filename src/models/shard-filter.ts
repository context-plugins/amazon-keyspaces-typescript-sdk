import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeSchema, type Type } from "./type.js";

export type ShardFilter = {
  /** The type of shard filter to use, which determines how the shardId parameter is interpreted. */
  type?: Type;
  /**
   * The identifier of a specific shard used to filter results based on the specified filter type.
   */
  shardId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const shardFilterSchema: Schema<ShardFilter> = s.object<ShardFilter>(
  {
    type: s.optional(s.lazy(() => typeSchema)),
    shardId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
