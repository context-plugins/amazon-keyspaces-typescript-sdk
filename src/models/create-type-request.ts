import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldDefinitionSchema, type FieldDefinition } from "./field-definition.js";

export type CreateTypeRequest = {
  /** The name of the keyspace. */
  keyspaceName: string;
  /**
   * The name of the user-defined type. UDT names must contain 48 characters or less, must begin
   * with an alphabetic character, and can only contain alpha-numeric characters and underscores.
   * Amazon Keyspaces converts upper case characters automatically into lower case characters.
   * Alternatively, you can declare a UDT name in double quotes. When declaring a UDT name inside
   * double quotes, Amazon Keyspaces preserves upper casing and allows special characters. You can
   * also use double quotes as part of the name when you create the UDT, but you must escape each
   * double quote character with an additional dou
   */
  typeName: string;
  /** The field definitions, consisting of names and types, that define this type. */
  fieldDefinitions: FieldDefinition[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createTypeRequestSchema: Schema<CreateTypeRequest> = s.object<CreateTypeRequest>(
  {
    keyspaceName: s.string(),
    typeName: s.string(),
    fieldDefinitions: s.array(s.lazy(() => fieldDefinitionSchema)),
  },
  { additionalProperties: s.json() },
);
