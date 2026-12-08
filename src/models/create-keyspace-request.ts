import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  replicationSpecificationSchema,
  type ReplicationSpecification,
} from "./replication-specification.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateKeyspaceRequest = {
  /** The name of the keyspace to be created. */
  keyspaceName: string;
  /**
   * A list of key-value pair tags to be attached to the keyspace. For more information, see Adding
   * tags and labels to Amazon Keyspaces resources in the Amazon Keyspaces Developer Guide.
   */
  tags?: Tag[];
  replicationSpecification?: ReplicationSpecification;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createKeyspaceRequestSchema: Schema<CreateKeyspaceRequest> = s.object<CreateKeyspaceRequest>(
  {
    keyspaceName: s.string(),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    replicationSpecification: s.optional(s.lazy(() => replicationSpecificationSchema)),
  },
  { additionalProperties: s.json() },
);
