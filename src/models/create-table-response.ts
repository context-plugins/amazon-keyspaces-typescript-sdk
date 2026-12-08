import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateTableResponse = {
  /** The unique identifier of the table in the format of an Amazon Resource Name (ARN). */
  resourceArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createTableResponseSchema: Schema<CreateTableResponse> = s.object<CreateTableResponse>(
  {
    resourceArn: s.string(),
  },
  { additionalProperties: s.json() },
);
