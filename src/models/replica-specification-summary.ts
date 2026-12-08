import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  capacitySpecificationSummarySchema,
  type CapacitySpecificationSummary,
} from "./capacity-specification-summary.js";
import {
  warmThroughputSpecificationSummarySchema,
  type WarmThroughputSpecificationSummary,
} from "./warm-throughput-specification-summary.js";

export type ReplicaSpecificationSummary = {
  /** The Amazon Web Services Region. */
  region?: string;
  /** The status of the multi-Region table in the specified Amazon Web Services Region. */
  status?: string;
  capacitySpecification?: CapacitySpecificationSummary;
  warmThroughputSpecification?: WarmThroughputSpecificationSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replicaSpecificationSummarySchema: Schema<ReplicaSpecificationSummary> =
  s.object<ReplicaSpecificationSummary>(
    {
      region: s.optional(s.string()),
      status: s.optional(s.string()),
      capacitySpecification: s.optional(s.lazy(() => capacitySpecificationSummarySchema)),
      warmThroughputSpecification: s.optional(s.lazy(() => warmThroughputSpecificationSummarySchema)),
    },
    { additionalProperties: s.json() },
  );
