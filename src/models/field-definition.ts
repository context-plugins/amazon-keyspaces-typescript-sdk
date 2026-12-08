import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FieldDefinition = {
  /** The identifier. */
  name: string;
  /**
   * Any supported Cassandra data type, including collections and other user-defined types that are
   * contained in the same keyspace. For more information, see Cassandra data type support in the
   * Amazon Keyspaces Developer Guide.
   */
  type: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldDefinitionSchema: Schema<FieldDefinition> = s.object<FieldDefinition>(
  {
    name: s.string(),
    type: s.string(),
  },
  { additionalProperties: s.json() },
);
