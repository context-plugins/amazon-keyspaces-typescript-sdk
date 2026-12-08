import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clientSideTimestampsSchema, type ClientSideTimestamps } from "./client-side-timestamps.js";
import {
  replicationSpecificationSchema,
  type ReplicationSpecification,
} from "./replication-specification.js";

export type UpdateKeyspaceRequest = {
  /** The name of the keyspace. */
  keyspaceName: string;
  replicationSpecification: ReplicationSpecification;
  clientSideTimestamps?: ClientSideTimestamps;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateKeyspaceRequestSchema: Schema<UpdateKeyspaceRequest> = s.object<UpdateKeyspaceRequest>(
  {
    keyspaceName: s.string(),
    replicationSpecification: replicationSpecificationSchema,
    clientSideTimestamps: s.optional(s.lazy(() => clientSideTimestampsSchema)),
  },
  { additionalProperties: s.json() },
);
