import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetTypeRequest = {
  /** The name of the keyspace that contains this type. */
  keyspaceName: string;
  /**
   * The formatted name of the type. For example, if the name of the type was created without double
   * quotes, Amazon Keyspaces saved the name in lower-case characters. If the name was created in
   * double quotes, you must use double quotes to specify the type name.
   */
  typeName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTypeRequestSchema: Schema<GetTypeRequest> = s.object<GetTypeRequest>(
  {
    keyspaceName: s.string(),
    typeName: s.string(),
  },
  { additionalProperties: s.json() },
);
