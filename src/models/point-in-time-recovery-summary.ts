import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PointInTimeRecoverySummary = {
  /** Shows if point-in-time recovery is enabled or disabled for the specified table. */
  status: string;
  /** Specifies the earliest possible restore point of the table in ISO 8601 format. */
  earliestRestorableTimestamp?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pointInTimeRecoverySummarySchema: Schema<PointInTimeRecoverySummary> =
  s.object<PointInTimeRecoverySummary>(
    {
      status: s.string(),
      earliestRestorableTimestamp: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
