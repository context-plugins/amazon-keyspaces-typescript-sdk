import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type KeyspaceSummary = {
  /** The name of the keyspace. */
  keyspaceName: string;
  /** The unique identifier of the keyspace in the format of an Amazon Resource Name (ARN). */
  resourceArn: string;
  /**
   * This property specifies if a keyspace is a single Region keyspace or a multi-Region keyspace.
   * The available values are SINGLE_REGION or MULTI_REGION.
   */
  replicationStrategy: string;
  /**
   * If the replicationStrategy of the keyspace is MULTI_REGION, a list of replication Regions is
   * returned.
   */
  replicationRegions?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const keyspaceSummarySchema: Schema<KeyspaceSummary> = s.object<KeyspaceSummary>(
  {
    keyspaceName: s.string(),
    resourceArn: s.string(),
    replicationStrategy: s.string(),
    replicationRegions: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
