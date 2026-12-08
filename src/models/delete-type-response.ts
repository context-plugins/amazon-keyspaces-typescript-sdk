import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteTypeResponse = {
  /**
   * The unique identifier of the keyspace from which the type was deleted in the format of an
   * Amazon Resource Name (ARN).
   */
  keyspaceArn: string;
  /** The name of the type that was deleted. */
  typeName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteTypeResponseSchema: Schema<DeleteTypeResponse> = s.object<DeleteTypeResponse>(
  {
    keyspaceArn: s.string(),
    typeName: s.string(),
  },
  { additionalProperties: s.json() },
);
