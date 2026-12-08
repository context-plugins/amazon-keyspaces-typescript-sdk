import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { shardSchema, type Shard } from "./shard.js";
import { streamStatusSchema, type StreamStatus } from "./stream-status.js";
import { streamViewTypeSchema, type StreamViewType } from "./stream-view-type.js";

export type GetStreamOutput = {
  /**
   * The Amazon Resource Name (ARN) that uniquely identifies the stream within Amazon Keyspaces.
   * This ARN can be used in other API operations to reference this specific stream.
   */
  streamArn: string;
  /**
   * A timestamp that serves as a unique identifier for this stream, used for debugging and
   * monitoring purposes. The stream label represents the point in time when the stream was created.
   */
  streamLabel: string;
  /**
   * The current status of the stream. Values can be ENABLING, ENABLED, DISABLING, or DISABLED.
   * Operations on the stream depend on its current status.
   */
  streamStatus: StreamStatus;
  /**
   * The format of the data records in this stream. Currently, this can be one of the following
   * options: NEW_AND_OLD_IMAGES - both versions of the row, before and after the change. This is
   * the default. NEW_IMAGE - the version of the row after the change. OLD_IMAGE - the version of
   * the row before the change. KEYS_ONLY - the partition and clustering keys of the row that was
   * changed.
   */
  streamViewType: StreamViewType;
  /**
   * The date and time when the request to create this stream was issued. The value is represented
   * in ISO 8601 format.
   */
  creationRequestDateTime: Date;
  /**
   * The name of the keyspace containing the table associated with this stream. The keyspace name is
   * part of the table's hierarchical identifier in Amazon Keyspaces.
   */
  keyspaceName: string;
  /**
   * The name of the table associated with this stream. The stream captures changes to rows in this
   * Amazon Keyspaces table.
   */
  tableName: string;
  /**
   * An array of shard objects associated with this stream. Each shard contains a subset of the
   * stream's data records and has its own unique identifier. The collection of shards represents
   * the complete stream data.
   */
  shards?: Shard[];
  /**
   * A pagination token that can be used in a subsequent GetStream request. This token is returned
   * if the response contains more shards than can be returned in a single response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getStreamOutputSchema: Schema<GetStreamOutput> = s.object<GetStreamOutput>(
  {
    streamArn: s.string(),
    streamLabel: s.string(),
    streamStatus: streamStatusSchema,
    streamViewType: streamViewTypeSchema,
    creationRequestDateTime: s.dateTime(),
    keyspaceName: s.string(),
    tableName: s.string(),
    shards: s.optional(s.array(s.lazy(() => shardSchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
