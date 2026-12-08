import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { keyspacesCellValueSchema, type KeyspacesCellValue } from "./keyspaces-cell-value.js";
import { keyspacesRowSchema, type KeyspacesRow } from "./keyspaces-row.js";
import { originSchema, type Origin } from "./origin.js";

export type RecordModel = {
  /**
   * The version of the record format, used to track the evolution of the record structure over
   * time.
   */
  eventVersion?: string;
  /** The timestamp indicating when this change data capture record was created. */
  createdAt?: Date;
  /** The origin or source of this change data capture record. */
  origin?: Origin;
  /** The partition key columns and their values for the affected row. */
  partitionKeys?: Record<string, KeyspacesCellValue>;
  /**
   * The clustering key columns and their values for the affected row, which determine the order of
   * rows within a partition.
   */
  clusteringKeys?: Record<string, KeyspacesCellValue>;
  newImage?: KeyspacesRow;
  oldImage?: KeyspacesRow;
  /**
   * A unique identifier assigned to this record within the shard, used for ordering and tracking
   * purposes.
   */
  sequenceNumber?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recordModelSchema: Schema<RecordModel> = s.object<RecordModel>(
  {
    eventVersion: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    origin: s.optional(s.lazy(() => originSchema)),
    partitionKeys: s.optional(
      s.record(
        s.string(),
        s.lazy(() => keyspacesCellValueSchema),
      ),
    ),
    clusteringKeys: s.optional(
      s.record(
        s.string(),
        s.lazy(() => keyspacesCellValueSchema),
      ),
    ),
    newImage: s.optional(s.lazy(() => keyspacesRowSchema)),
    oldImage: s.optional(s.lazy(() => keyspacesRowSchema)),
    sequenceNumber: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
