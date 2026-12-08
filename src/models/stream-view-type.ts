import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The format of the data records in this stream. Currently, this can be one of the following
 * options: NEW_AND_OLD_IMAGES - both versions of the row, before and after the change. This is the
 * default. NEW_IMAGE - the version of the row after the change. OLD_IMAGE - the version of the row
 * before the change. KEYS_ONLY - the partition and clustering keys of the row that was changed.
 */
export const StreamViewType = {
  NewImage: "NEW_IMAGE",
  OldImage: "OLD_IMAGE",
  NewAndOldImages: "NEW_AND_OLD_IMAGES",
  KeysOnly: "KEYS_ONLY",
} as const;
export type StreamViewType = (typeof StreamViewType)[keyof typeof StreamViewType] | (string & {});

export const streamViewTypeSchema: EnumSchema<StreamViewType> = s.enumOf<StreamViewType>(StreamViewType);
