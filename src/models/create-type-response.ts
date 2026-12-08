import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateTypeResponse = {
  /**
   * The unique identifier of the keyspace that contains the new type in the format of an Amazon
   * Resource Name (ARN).
   */
  keyspaceArn: string;
  /**
   * The formatted name of the user-defined type that was created. Note that Amazon Keyspaces
   * requires the formatted name of the type for other operations, for example GetType.
   */
  typeName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createTypeResponseSchema: Schema<CreateTypeResponse> = s.object<CreateTypeResponse>(
  {
    keyspaceArn: s.string(),
    typeName: s.string(),
  },
  { additionalProperties: s.json() },
);
