import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetTableAutoScalingSettingsRequest = {
  /** The name of the keyspace. */
  keyspaceName: string;
  /** The name of the table. */
  tableName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTableAutoScalingSettingsRequestSchema: Schema<GetTableAutoScalingSettingsRequest> =
  s.object<GetTableAutoScalingSettingsRequest>(
    {
      keyspaceName: s.string(),
      tableName: s.string(),
    },
    { additionalProperties: s.json() },
  );
