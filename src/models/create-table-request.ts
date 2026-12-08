import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoScalingSpecificationSchema,
  type AutoScalingSpecification,
} from "./auto-scaling-specification.js";
import { capacitySpecificationSchema, type CapacitySpecification } from "./capacity-specification.js";
import { cdcSpecificationSchema, type CdcSpecification } from "./cdc-specification.js";
import { clientSideTimestampsSchema, type ClientSideTimestamps } from "./client-side-timestamps.js";
import { commentSchema, type Comment } from "./comment.js";
import { encryptionSpecificationSchema, type EncryptionSpecification } from "./encryption-specification.js";
import { pointInTimeRecoverySchema, type PointInTimeRecovery } from "./point-in-time-recovery.js";
import { replicaSpecificationSchema, type ReplicaSpecification } from "./replica-specification.js";
import { schemaDefinitionSchema, type SchemaDefinition } from "./schema-definition.js";
import { tagSchema, type Tag } from "./tag.js";
import { timeToLiveSchema, type TimeToLive } from "./time-to-live.js";
import {
  warmThroughputSpecificationSchema,
  type WarmThroughputSpecification,
} from "./warm-throughput-specification.js";

export type CreateTableRequest = {
  /** The name of the keyspace that the table is going to be created in. */
  keyspaceName: string;
  /** The name of the table. */
  tableName: string;
  schemaDefinition: SchemaDefinition;
  comment?: Comment;
  capacitySpecification?: CapacitySpecification;
  encryptionSpecification?: EncryptionSpecification;
  pointInTimeRecovery?: PointInTimeRecovery;
  ttl?: TimeToLive;
  /**
   * The default Time to Live setting in seconds for the table. For more information, see Setting
   * the default TTL value for a table in the Amazon Keyspaces Developer Guide.
   */
  defaultTimeToLive?: number;
  /**
   * A list of key-value pair tags to be attached to the resource. For more information, see Adding
   * tags and labels to Amazon Keyspaces resources in the Amazon Keyspaces Developer Guide.
   */
  tags?: Tag[];
  clientSideTimestamps?: ClientSideTimestamps;
  autoScalingSpecification?: AutoScalingSpecification;
  /**
   * The optional Amazon Web Services Region specific settings of a multi-Region table. These
   * settings overwrite the general settings of the table for the specified Region. For a
   * multi-Region table in provisioned capacity mode, you can configure the table's read capacity
   * differently for each Region's replica. The write capacity, however, remains synchronized
   * between all replicas to ensure that there's enough capacity to replicate writes across all
   * Regions. To define the read capacity for a table replica in a specific Region, you can do so by
   * configuring the following parameters. region: The Region
   */
  replicaSpecifications?: ReplicaSpecification[];
  cdcSpecification?: CdcSpecification;
  warmThroughputSpecification?: WarmThroughputSpecification;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createTableRequestSchema: Schema<CreateTableRequest> = s.object<CreateTableRequest>(
  {
    keyspaceName: s.string(),
    tableName: s.string(),
    schemaDefinition: schemaDefinitionSchema,
    comment: s.optional(s.lazy(() => commentSchema)),
    capacitySpecification: s.optional(s.lazy(() => capacitySpecificationSchema)),
    encryptionSpecification: s.optional(s.lazy(() => encryptionSpecificationSchema)),
    pointInTimeRecovery: s.optional(s.lazy(() => pointInTimeRecoverySchema)),
    ttl: s.optional(s.lazy(() => timeToLiveSchema)),
    defaultTimeToLive: s.optional(s.int()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    clientSideTimestamps: s.optional(s.lazy(() => clientSideTimestampsSchema)),
    autoScalingSpecification: s.optional(s.lazy(() => autoScalingSpecificationSchema)),
    replicaSpecifications: s.optional(s.array(s.lazy(() => replicaSpecificationSchema))),
    cdcSpecification: s.optional(s.lazy(() => cdcSpecificationSchema)),
    warmThroughputSpecification: s.optional(s.lazy(() => warmThroughputSpecificationSchema)),
  },
  { additionalProperties: s.json() },
);
