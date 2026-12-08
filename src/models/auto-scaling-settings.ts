import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { autoScalingPolicySchema, type AutoScalingPolicy } from "./auto-scaling-policy.js";

export type AutoScalingSettings = {
  /** This optional parameter enables auto scaling for the table if set to false. */
  autoScalingDisabled?: boolean;
  /**
   * The minimum level of throughput the table should always be ready to support. The value must be
   * between 1 and the max throughput per second quota for your account (40,000 by default).
   */
  minimumUnits?: number;
  /**
   * Manage costs by specifying the maximum amount of throughput to provision. The value must be
   * between 1 and the max throughput per second quota for your account (40,000 by default).
   */
  maximumUnits?: number;
  scalingPolicy?: AutoScalingPolicy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const autoScalingSettingsSchema: Schema<AutoScalingSettings> = s.object<AutoScalingSettings>(
  {
    autoScalingDisabled: s.optional(s.boolean()),
    minimumUnits: s.optional(s.int()),
    maximumUnits: s.optional(s.int()),
    scalingPolicy: s.optional(s.lazy(() => autoScalingPolicySchema)),
  },
  { additionalProperties: s.json() },
);
