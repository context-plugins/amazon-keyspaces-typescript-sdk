import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoScalingSpecificationSchema,
  type AutoScalingSpecification,
} from "./auto-scaling-specification.js";
import {
  replicaAutoScalingSpecificationSchema,
  type ReplicaAutoScalingSpecification,
} from "./replica-auto-scaling-specification.js";

export type GetTableAutoScalingSettingsResponse = {
  /** The name of the keyspace. */
  keyspaceName: string;
  /** The name of the table. */
  tableName: string;
  /** The Amazon Resource Name (ARN) of the table. */
  resourceArn: string;
  autoScalingSpecification?: AutoScalingSpecification;
  /**
   * The Amazon Web Services Region specific settings of a multi-Region table. Returns the settings
   * for all Regions the table is replicated in.
   */
  replicaSpecifications?: ReplicaAutoScalingSpecification[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTableAutoScalingSettingsResponseSchema: Schema<GetTableAutoScalingSettingsResponse> =
  s.object<GetTableAutoScalingSettingsResponse>(
    {
      keyspaceName: s.string(),
      tableName: s.string(),
      resourceArn: s.string(),
      autoScalingSpecification: s.optional(s.lazy(() => autoScalingSpecificationSchema)),
      replicaSpecifications: s.optional(s.array(s.lazy(() => replicaAutoScalingSpecificationSchema))),
    },
    { additionalProperties: s.json() },
  );
