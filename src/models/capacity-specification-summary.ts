import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CapacitySpecificationSummary = {
  /**
   * The read/write throughput capacity mode for a table. The options are:
   * throughputMode:PAY_PER_REQUEST and throughputMode:PROVISIONED - Provisioned capacity mode
   * requires readCapacityUnits and writeCapacityUnits as input. The default is
   * throughput_mode:PAY_PER_REQUEST. For more information, see Read/write capacity modes in the
   * Amazon Keyspaces Developer Guide.
   */
  throughputMode: string;
  /**
   * The throughput capacity specified for read operations defined in read capacity units (RCUs).
   */
  readCapacityUnits?: number;
  /**
   * The throughput capacity specified for write operations defined in write capacity units (WCUs).
   */
  writeCapacityUnits?: number;
  /**
   * The timestamp of the last operation that changed the provisioned throughput capacity of a
   * table.
   */
  lastUpdateToPayPerRequestTimestamp?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capacitySpecificationSummarySchema: Schema<CapacitySpecificationSummary> =
  s.object<CapacitySpecificationSummary>(
    {
      throughputMode: s.string(),
      readCapacityUnits: s.optional(s.int()),
      writeCapacityUnits: s.optional(s.int()),
      lastUpdateToPayPerRequestTimestamp: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
