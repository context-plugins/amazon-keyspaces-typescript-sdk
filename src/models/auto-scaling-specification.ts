import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { autoScalingSettingsSchema, type AutoScalingSettings } from "./auto-scaling-settings.js";

export type AutoScalingSpecification = {
  writeCapacityAutoScaling?: AutoScalingSettings;
  readCapacityAutoScaling?: AutoScalingSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const autoScalingSpecificationSchema: Schema<AutoScalingSpecification> =
  s.object<AutoScalingSpecification>(
    {
      writeCapacityAutoScaling: s.optional(s.lazy(() => autoScalingSettingsSchema)),
      readCapacityAutoScaling: s.optional(s.lazy(() => autoScalingSettingsSchema)),
    },
    { additionalProperties: s.json() },
  );
