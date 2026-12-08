import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldDefinitionSchema, type FieldDefinition } from "./field-definition.js";

export type GetTypeResponse = {
  /** The name of the keyspace that contains this type. */
  keyspaceName: string;
  /** The name of the type. */
  typeName: string;
  /** The names and types that define this type. */
  fieldDefinitions?: FieldDefinition[];
  /** The timestamp that shows when this type was last modified. */
  lastModifiedTimestamp?: Date;
  /** The status of this type. */
  status?: string;
  /** The tables that use this type. */
  directReferringTables?: string[];
  /** The types that use this type. */
  directParentTypes?: string[];
  /** The level of nesting implemented for this type. */
  maxNestingDepth?: number;
  /**
   * The unique identifier of the keyspace that contains this type in the format of an Amazon
   * Resource Name (ARN).
   */
  keyspaceArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTypeResponseSchema: Schema<GetTypeResponse> = s.object<GetTypeResponse>(
  {
    keyspaceName: s.string(),
    typeName: s.string(),
    fieldDefinitions: s.optional(s.array(s.lazy(() => fieldDefinitionSchema))),
    lastModifiedTimestamp: s.optional(s.dateTime()),
    status: s.optional(s.string()),
    directReferringTables: s.optional(s.array(s.string())),
    directParentTypes: s.optional(s.array(s.string())),
    maxNestingDepth: s.optional(s.int()),
    keyspaceArn: s.string(),
  },
  { additionalProperties: s.json() },
);
