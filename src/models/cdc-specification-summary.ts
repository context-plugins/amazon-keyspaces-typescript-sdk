import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CdcSpecificationSummary = {
  /** The status of the CDC stream. Specifies if the table has a CDC stream. */
  status: string;
  /**
   * The view type specifies the changes Amazon Keyspaces records for each changed row in the
   * stream. This setting can't be changed, after the stream has been created. The options are:
   * NEW_AND_OLD_IMAGES - both versions of the row, before and after the change. This is the
   * default. NEW_IMAGE - the version of the row after the change. OLD_IMAGE - the version of the
   * row before the change. KEYS_ONLY - the partition and clustering keys of the row that was
   * changed.
   */
  viewType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cdcSpecificationSummarySchema: Schema<CdcSpecificationSummary> =
  s.object<CdcSpecificationSummary>(
    {
      status: s.string(),
      viewType: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
