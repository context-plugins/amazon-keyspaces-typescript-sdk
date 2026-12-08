import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReplicationSpecification = {
  /** The replicationStrategy of a keyspace, the required value is SINGLE_REGION or MULTI_REGION. */
  replicationStrategy: string;
  /**
   * The regionList contains the Amazon Web Services Regions where the keyspace is replicated in.
   */
  regionList?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replicationSpecificationSchema: Schema<ReplicationSpecification> =
  s.object<ReplicationSpecification>(
    {
      replicationStrategy: s.string(),
      regionList: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
