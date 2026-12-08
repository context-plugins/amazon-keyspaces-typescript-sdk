import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RestoreTableResponse = {
  /** The Amazon Resource Name (ARN) of the restored table. */
  restoredTableArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const restoreTableResponseSchema: Schema<RestoreTableResponse> = s.object<RestoreTableResponse>(
  {
    restoredTableArn: s.string(),
    _keysMap: {
      restoredTableArn: "restoredTableARN",
    },
  },
  { additionalProperties: s.json() },
);
