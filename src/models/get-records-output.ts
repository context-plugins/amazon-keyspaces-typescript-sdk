import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { iteratorDescriptionSchema, type IteratorDescription } from "./iterator-description.js";
import { recordModelSchema, type RecordModel } from "./record-model.js";

export type GetRecordsOutput = {
  /**
   * An array of change data records retrieved from the specified shard. Each record represents a
   * single data modification (insert, update, or delete) to a row in the Amazon Keyspaces table.
   * Records include the primary key columns and information about what data was modified.
   */
  changeRecords?: RecordModel[];
  /**
   * The next position in the shard from which to start sequentially reading data records. If null,
   * the shard has been closed and the requested iterator will not return any more data.
   */
  nextShardIterator?: string;
  iteratorDescription?: IteratorDescription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRecordsOutputSchema: Schema<GetRecordsOutput> = s.object<GetRecordsOutput>(
  {
    changeRecords: s.optional(s.array(s.lazy(() => recordModelSchema))),
    nextShardIterator: s.optional(s.string()),
    iteratorDescription: s.optional(s.lazy(() => iteratorDescriptionSchema)),
  },
  { additionalProperties: s.json() },
);
