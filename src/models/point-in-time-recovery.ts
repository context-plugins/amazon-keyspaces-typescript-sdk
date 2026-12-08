import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PointInTimeRecovery = {
  /** The options are: status=ENABLED status=DISABLED */
  status: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pointInTimeRecoverySchema: Schema<PointInTimeRecovery> = s.object<PointInTimeRecovery>(
  {
    status: s.string(),
  },
  { additionalProperties: s.json() },
);
