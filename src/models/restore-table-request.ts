import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoScalingSpecificationSchema,
  type AutoScalingSpecification,
} from "./auto-scaling-specification.js";
import { capacitySpecificationSchema, type CapacitySpecification } from "./capacity-specification.js";
import { encryptionSpecificationSchema, type EncryptionSpecification } from "./encryption-specification.js";
import { pointInTimeRecoverySchema, type PointInTimeRecovery } from "./point-in-time-recovery.js";
import { replicaSpecificationSchema, type ReplicaSpecification } from "./replica-specification.js";
import { tagSchema, type Tag } from "./tag.js";

export type RestoreTableRequest = {
  /** The keyspace name of the source table. */
  sourceKeyspaceName: string;
  /** The name of the source table. */
  sourceTableName: string;
  /** The name of the target keyspace. */
  targetKeyspaceName: string;
  /** The name of the target table. */
  targetTableName: string;
  /** The restore timestamp in ISO 8601 format. */
  restoreTimestamp?: Date;
  capacitySpecificationOverride?: CapacitySpecification;
  encryptionSpecificationOverride?: EncryptionSpecification;
  pointInTimeRecoveryOverride?: PointInTimeRecovery;
  /**
   * A list of key-value pair tags to be attached to the restored table. For more information, see
   * Adding tags and labels to Amazon Keyspaces resources in the Amazon Keyspaces Developer Guide.
   */
  tagsOverride?: Tag[];
  autoScalingSpecification?: AutoScalingSpecification;
  /** The optional Region specific settings of a multi-Regional table. */
  replicaSpecifications?: ReplicaSpecification[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const restoreTableRequestSchema: Schema<RestoreTableRequest> = s.object<RestoreTableRequest>(
  {
    sourceKeyspaceName: s.string(),
    sourceTableName: s.string(),
    targetKeyspaceName: s.string(),
    targetTableName: s.string(),
    restoreTimestamp: s.optional(s.dateTime()),
    capacitySpecificationOverride: s.optional(s.lazy(() => capacitySpecificationSchema)),
    encryptionSpecificationOverride: s.optional(s.lazy(() => encryptionSpecificationSchema)),
    pointInTimeRecoveryOverride: s.optional(s.lazy(() => pointInTimeRecoverySchema)),
    tagsOverride: s.optional(s.array(s.lazy(() => tagSchema))),
    autoScalingSpecification: s.optional(s.lazy(() => autoScalingSpecificationSchema)),
    replicaSpecifications: s.optional(s.array(s.lazy(() => replicaSpecificationSchema))),
  },
  { additionalProperties: s.json() },
);
