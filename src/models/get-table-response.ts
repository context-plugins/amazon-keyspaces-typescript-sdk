import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  capacitySpecificationSummarySchema,
  type CapacitySpecificationSummary,
} from "./capacity-specification-summary.js";
import { cdcSpecificationSummarySchema, type CdcSpecificationSummary } from "./cdc-specification-summary.js";
import { clientSideTimestampsSchema, type ClientSideTimestamps } from "./client-side-timestamps.js";
import { commentSchema, type Comment } from "./comment.js";
import { encryptionSpecificationSchema, type EncryptionSpecification } from "./encryption-specification.js";
import {
  pointInTimeRecoverySummarySchema,
  type PointInTimeRecoverySummary,
} from "./point-in-time-recovery-summary.js";
import {
  replicaSpecificationSummarySchema,
  type ReplicaSpecificationSummary,
} from "./replica-specification-summary.js";
import { schemaDefinitionSchema, type SchemaDefinition } from "./schema-definition.js";
import { timeToLiveSchema, type TimeToLive } from "./time-to-live.js";
import {
  warmThroughputSpecificationSummarySchema,
  type WarmThroughputSpecificationSummary,
} from "./warm-throughput-specification-summary.js";

export type GetTableResponse = {
  /** The name of the keyspace that the specified table is stored in. */
  keyspaceName: string;
  /** The name of the specified table. */
  tableName: string;
  /** The Amazon Resource Name (ARN) of the specified table. */
  resourceArn: string;
  /** The creation timestamp of the specified table. */
  creationTimestamp?: Date;
  /** The current status of the specified table. */
  status?: string;
  schemaDefinition?: SchemaDefinition;
  capacitySpecification?: CapacitySpecificationSummary;
  encryptionSpecification?: EncryptionSpecification;
  pointInTimeRecovery?: PointInTimeRecoverySummary;
  ttl?: TimeToLive;
  /** The default Time to Live settings in seconds of the specified table. */
  defaultTimeToLive?: number;
  comment?: Comment;
  clientSideTimestamps?: ClientSideTimestamps;
  /**
   * Returns the Amazon Web Services Region specific settings of all Regions a multi-Region table is
   * replicated in.
   */
  replicaSpecifications?: ReplicaSpecificationSummary[];
  /** The Amazon Resource Name (ARN) of the stream. */
  latestStreamArn?: string;
  cdcSpecification?: CdcSpecificationSummary;
  warmThroughputSpecification?: WarmThroughputSpecificationSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTableResponseSchema: Schema<GetTableResponse> = s.object<GetTableResponse>(
  {
    keyspaceName: s.string(),
    tableName: s.string(),
    resourceArn: s.string(),
    creationTimestamp: s.optional(s.dateTime()),
    status: s.optional(s.string()),
    schemaDefinition: s.optional(s.lazy(() => schemaDefinitionSchema)),
    capacitySpecification: s.optional(s.lazy(() => capacitySpecificationSummarySchema)),
    encryptionSpecification: s.optional(s.lazy(() => encryptionSpecificationSchema)),
    pointInTimeRecovery: s.optional(s.lazy(() => pointInTimeRecoverySummarySchema)),
    ttl: s.optional(s.lazy(() => timeToLiveSchema)),
    defaultTimeToLive: s.optional(s.int()),
    comment: s.optional(s.lazy(() => commentSchema)),
    clientSideTimestamps: s.optional(s.lazy(() => clientSideTimestampsSchema)),
    replicaSpecifications: s.optional(s.array(s.lazy(() => replicaSpecificationSummarySchema))),
    latestStreamArn: s.optional(s.string()),
    cdcSpecification: s.optional(s.lazy(() => cdcSpecificationSummarySchema)),
    warmThroughputSpecification: s.optional(s.lazy(() => warmThroughputSpecificationSummarySchema)),
  },
  { additionalProperties: s.json() },
);
