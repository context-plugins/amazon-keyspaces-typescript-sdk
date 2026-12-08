import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  targetTrackingScalingPolicyConfigurationSchema,
  type TargetTrackingScalingPolicyConfiguration,
} from "./target-tracking-scaling-policy-configuration.js";

export type AutoScalingPolicy = {
  targetTrackingScalingPolicyConfiguration?: TargetTrackingScalingPolicyConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const autoScalingPolicySchema: Schema<AutoScalingPolicy> = s.object<AutoScalingPolicy>(
  {
    targetTrackingScalingPolicyConfiguration: s.optional(
      s.lazy(() => targetTrackingScalingPolicyConfigurationSchema),
    ),
  },
  { additionalProperties: s.json() },
);
