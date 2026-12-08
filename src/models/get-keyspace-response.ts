import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { replicationGroupStatusSchema, type ReplicationGroupStatus } from "./replication-group-status.js";

export type GetKeyspaceResponse = {
  /** The name of the keyspace. */
  keyspaceName: string;
  /** Returns the ARN of the keyspace. */
  resourceArn: string;
  /**
   * Returns the replication strategy of the keyspace. The options are SINGLE_REGION or
   * MULTI_REGION.
   */
  replicationStrategy: string;
  /**
   * If the replicationStrategy of the keyspace is MULTI_REGION, a list of replication Regions is
   * returned.
   */
  replicationRegions?: string[];
  /**
   * A list of all Regions the keyspace is replicated in after the update keyspace operation and
   * their status.
   */
  replicationGroupStatuses?: ReplicationGroupStatus[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getKeyspaceResponseSchema: Schema<GetKeyspaceResponse> = s.object<GetKeyspaceResponse>(
  {
    keyspaceName: s.string(),
    resourceArn: s.string(),
    replicationStrategy: s.string(),
    replicationRegions: s.optional(s.array(s.string())),
    replicationGroupStatuses: s.optional(s.array(s.lazy(() => replicationGroupStatusSchema))),
  },
  { additionalProperties: s.json() },
);
