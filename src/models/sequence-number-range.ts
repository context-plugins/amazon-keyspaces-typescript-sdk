import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SequenceNumberRange = {
  /** The starting sequence number of the range. */
  startingSequenceNumber?: string;
  /** The ending sequence number of the range, which may be null for open-ended ranges. */
  endingSequenceNumber?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sequenceNumberRangeSchema: Schema<SequenceNumberRange> = s.object<SequenceNumberRange>(
  {
    startingSequenceNumber: s.optional(s.string()),
    endingSequenceNumber: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
