import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { iteratorPositionSchema, type IteratorPosition } from "./iterator-position.js";

export type IteratorDescription = {
  /**
   * Indicates the current iterator's position within the shard. The possible values are: AT_TIP -
   * No more records are currently available. BEHIND_TIP - Additional records may be available.
   * Stream progresses in absence of customer records. BEHIND_TIP with an empty changeRecords list
   * indicates the stream is progressing but no customer records are available at this position.
   * Continue polling normally.
   */
  iteratorPosition?: IteratorPosition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const iteratorDescriptionSchema: Schema<IteratorDescription> = s.object<IteratorDescription>(
  {
    iteratorPosition: s.optional(s.lazy(() => iteratorPositionSchema)),
  },
  { additionalProperties: s.json() },
);
