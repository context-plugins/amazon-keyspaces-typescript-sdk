import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { autoScalingSettingsSchema, type AutoScalingSettings } from "./auto-scaling-settings.js";

export type ReplicaSpecification = {
  /** The Amazon Web Services Region. */
  region: string;
  /**
   * The provisioned read capacity units for the multi-Region table in the specified Amazon Web
   * Services Region.
   */
  readCapacityUnits?: number;
  readCapacityAutoScaling?: AutoScalingSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replicaSpecificationSchema: Schema<ReplicaSpecification> = s.object<ReplicaSpecification>(
  {
    region: s.string(),
    readCapacityUnits: s.optional(s.int()),
    readCapacityAutoScaling: s.optional(s.lazy(() => autoScalingSettingsSchema)),
  },
  { additionalProperties: s.json() },
);
