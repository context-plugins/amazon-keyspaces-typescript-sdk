import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type CdcSpecification = {
  /** The status of the CDC stream. You can enable or disable a stream for a table. */
  status: string;
  /**
   * The view type specifies the changes Amazon Keyspaces records for each changed row in the
   * stream. After you create the stream, you can't make changes to this selection. The options are:
   * NEW_AND_OLD_IMAGES - both versions of the row, before and after the change. This is the
   * default. NEW_IMAGE - the version of the row after the change. OLD_IMAGE - the version of the
   * row before the change. KEYS_ONLY - the partition and clustering keys of the row that was
   * changed.
   */
  viewType?: string;
  /** The tags (key-value pairs) that you want to apply to the stream. */
  tags?: Tag[];
  /** Specifies that the stream inherits the tags from the table. */
  propagateTags?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cdcSpecificationSchema: Schema<CdcSpecification> = s.object<CdcSpecification>(
  {
    status: s.string(),
    viewType: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    propagateTags: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
