import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WarmThroughputSpecification = {
  /**
   * The number of read capacity units per second to pre-warm the table for read capacity
   * throughput. The minimum value is 1.
   */
  readUnitsPerSecond?: number;
  /**
   * The number of write capacity units per second to pre-warm the table for write capacity
   * throughput. The minimum value is 1.
   */
  writeUnitsPerSecond?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const warmThroughputSpecificationSchema: Schema<WarmThroughputSpecification> =
  s.object<WarmThroughputSpecification>(
    {
      readUnitsPerSecond: s.optional(s.int()),
      writeUnitsPerSecond: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
