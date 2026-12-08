import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoScalingSpecificationSchema,
  type AutoScalingSpecification,
} from "./auto-scaling-specification.js";

export type ReplicaAutoScalingSpecification = {
  /** The Amazon Web Services Region. */
  region?: string;
  autoScalingSpecification?: AutoScalingSpecification;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replicaAutoScalingSpecificationSchema: Schema<ReplicaAutoScalingSpecification> =
  s.object<ReplicaAutoScalingSpecification>(
    {
      region: s.optional(s.string()),
      autoScalingSpecification: s.optional(s.lazy(() => autoScalingSpecificationSchema)),
    },
    { additionalProperties: s.json() },
  );
