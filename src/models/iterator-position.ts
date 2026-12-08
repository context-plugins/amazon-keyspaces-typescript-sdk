import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates the current iterator's position within the shard. The possible values are: AT_TIP - No
 * more records are currently available. BEHIND_TIP - Additional records may be available. Stream
 * progresses in absence of customer records. BEHIND_TIP with an empty changeRecords list indicates
 * the stream is progressing but no customer records are available at this position. Continue
 * polling normally.
 */
export const IteratorPosition = {
  AtTip: "AT_TIP",
  BehindTip: "BEHIND_TIP",
} as const;
export type IteratorPosition = (typeof IteratorPosition)[keyof typeof IteratorPosition] | (string & {});

export const iteratorPositionSchema: EnumSchema<IteratorPosition> =
  s.enumOf<IteratorPosition>(IteratorPosition);
