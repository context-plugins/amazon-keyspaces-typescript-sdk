import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clusteringKeySchema, type ClusteringKey } from "./clustering-key.js";
import { columnDefinitionSchema, type ColumnDefinition } from "./column-definition.js";
import { partitionKeySchema, type PartitionKey } from "./partition-key.js";
import { staticColumnSchema, type StaticColumn } from "./static-column.js";

export type SchemaDefinition = {
  /** The regular columns of the table. */
  allColumns: ColumnDefinition[];
  /** The columns that are part of the partition key of the table . */
  partitionKeys: PartitionKey[];
  /** The columns that are part of the clustering key of the table. */
  clusteringKeys?: ClusteringKey[];
  /**
   * The columns that have been defined as STATIC. Static columns store values that are shared by
   * all rows in the same partition.
   */
  staticColumns?: StaticColumn[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const schemaDefinitionSchema: Schema<SchemaDefinition> = s.object<SchemaDefinition>(
  {
    allColumns: s.array(s.lazy(() => columnDefinitionSchema)),
    partitionKeys: s.array(s.lazy(() => partitionKeySchema)),
    clusteringKeys: s.optional(s.array(s.lazy(() => clusteringKeySchema))),
    staticColumns: s.optional(s.array(s.lazy(() => staticColumnSchema))),
  },
  { additionalProperties: s.json() },
);
