import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WarmThroughputSpecificationSummary = {
  /** The number of read capacity units per second currently configured for warm throughput. */
  readUnitsPerSecond: number;
  /** The number of write capacity units per second currently configured for warm throughput. */
  writeUnitsPerSecond: number;
  /**
   * The current status of the warm throughput configuration. Valid values are AVAILABLE when the
   * configuration is active, and UPDATING when changes are being applied.
   */
  status: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const warmThroughputSpecificationSummarySchema: Schema<WarmThroughputSpecificationSummary> =
  s.object<WarmThroughputSpecificationSummary>(
    {
      readUnitsPerSecond: s.int(),
      writeUnitsPerSecond: s.int(),
      status: s.string(),
    },
    { additionalProperties: s.json() },
  );
