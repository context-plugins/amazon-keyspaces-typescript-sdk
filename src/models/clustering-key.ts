import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ClusteringKey = {
  /** The name(s) of the clustering column(s). */
  name: string;
  /** Sets the ascendant (ASC) or descendant (DESC) order modifier. */
  orderBy: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clusteringKeySchema: Schema<ClusteringKey> = s.object<ClusteringKey>(
  {
    name: s.string(),
    orderBy: s.string(),
  },
  { additionalProperties: s.json() },
);
