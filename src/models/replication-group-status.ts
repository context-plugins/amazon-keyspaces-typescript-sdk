import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReplicationGroupStatus = {
  /** The name of the Region that was added to the keyspace. */
  region: string;
  /** The status of the keyspace. */
  keyspaceStatus: string;
  /**
   * This shows the replication progress of tables in the keyspace. The value is expressed as a
   * percentage of the newly replicated tables with status Active compared to the total number of
   * tables in the keyspace.
   */
  tablesReplicationProgress?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replicationGroupStatusSchema: Schema<ReplicationGroupStatus> = s.object<ReplicationGroupStatus>(
  {
    region: s.string(),
    keyspaceStatus: s.string(),
    tablesReplicationProgress: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
