import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoScalingSpecificationSchema,
  type AutoScalingSpecification,
} from "./auto-scaling-specification.js";
import { capacitySpecificationSchema, type CapacitySpecification } from "./capacity-specification.js";
import { cdcSpecificationSchema, type CdcSpecification } from "./cdc-specification.js";
import { clientSideTimestampsSchema, type ClientSideTimestamps } from "./client-side-timestamps.js";
import { columnDefinitionSchema, type ColumnDefinition } from "./column-definition.js";
import { encryptionSpecificationSchema, type EncryptionSpecification } from "./encryption-specification.js";
import { pointInTimeRecoverySchema, type PointInTimeRecovery } from "./point-in-time-recovery.js";
import { replicaSpecificationSchema, type ReplicaSpecification } from "./replica-specification.js";
import { timeToLiveSchema, type TimeToLive } from "./time-to-live.js";
import {
  warmThroughputSpecificationSchema,
  type WarmThroughputSpecification,
} from "./warm-throughput-specification.js";

export type UpdateTableRequest = {
  /** The name of the keyspace the specified table is stored in. */
  keyspaceName: string;
  /** The name of the table. */
  tableName: string;
  /**
   * For each column to be added to the specified table: name - The name of the column. type - An
   * Amazon Keyspaces data type. For more information, see Data types in the Amazon Keyspaces
   * Developer Guide.
   */
  addColumns?: ColumnDefinition[];
  capacitySpecification?: CapacitySpecification;
  encryptionSpecification?: EncryptionSpecification;
  pointInTimeRecovery?: PointInTimeRecovery;
  ttl?: TimeToLive;
  /**
   * The default Time to Live setting in seconds for the table. For more information, see Setting
   * the default TTL value for a table in the Amazon Keyspaces Developer Guide.
   */
  defaultTimeToLive?: number;
  clientSideTimestamps?: ClientSideTimestamps;
  autoScalingSpecification?: AutoScalingSpecification;
  /** The Region specific settings of a multi-Regional table. */
  replicaSpecifications?: ReplicaSpecification[];
  cdcSpecification?: CdcSpecification;
  warmThroughputSpecification?: WarmThroughputSpecification;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateTableRequestSchema: Schema<UpdateTableRequest> = s.object<UpdateTableRequest>(
  {
    keyspaceName: s.string(),
    tableName: s.string(),
    addColumns: s.optional(s.array(s.lazy(() => columnDefinitionSchema))),
    capacitySpecification: s.optional(s.lazy(() => capacitySpecificationSchema)),
    encryptionSpecification: s.optional(s.lazy(() => encryptionSpecificationSchema)),
    pointInTimeRecovery: s.optional(s.lazy(() => pointInTimeRecoverySchema)),
    ttl: s.optional(s.lazy(() => timeToLiveSchema)),
    defaultTimeToLive: s.optional(s.int()),
    clientSideTimestamps: s.optional(s.lazy(() => clientSideTimestampsSchema)),
    autoScalingSpecification: s.optional(s.lazy(() => autoScalingSpecificationSchema)),
    replicaSpecifications: s.optional(s.array(s.lazy(() => replicaSpecificationSchema))),
    cdcSpecification: s.optional(s.lazy(() => cdcSpecificationSchema)),
    warmThroughputSpecification: s.optional(s.lazy(() => warmThroughputSpecificationSchema)),
  },
  { additionalProperties: s.json() },
);
