import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TargetTrackingScalingPolicyConfiguration = {
  /**
   * Specifies if scale-in is enabled. When auto scaling automatically decreases capacity for a
   * table, the table scales in. When scaling policies are set, they can't scale in the table lower
   * than its minimum capacity.
   */
  disableScaleIn?: boolean;
  /**
   * Specifies a scale-in cool down period. A cooldown period in seconds between scaling activities
   * that lets the table stabilize before another scaling activity starts.
   */
  scaleInCooldown?: number;
  /**
   * Specifies a scale out cool down period. A cooldown period in seconds between scaling activities
   * that lets the table stabilize before another scaling activity starts.
   */
  scaleOutCooldown?: number;
  /**
   * Specifies the target value for the target tracking auto scaling policy. Amazon Keyspaces auto
   * scaling scales up capacity automatically when traffic exceeds this target utilization rate, and
   * then back down when it falls below the target. This ensures that the ratio of consumed capacity
   * to provisioned capacity stays at or near this value. You define targetValue as a percentage. A
   * double between 20 and 90.
   */
  targetValue: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const targetTrackingScalingPolicyConfigurationSchema: Schema<TargetTrackingScalingPolicyConfiguration> =
  s.object<TargetTrackingScalingPolicyConfiguration>(
    {
      disableScaleIn: s.optional(s.boolean()),
      scaleInCooldown: s.optional(s.int()),
      scaleOutCooldown: s.optional(s.int()),
      targetValue: s.float64(),
    },
    { additionalProperties: s.json() },
  );
