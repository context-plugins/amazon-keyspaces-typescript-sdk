import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetRecords = {
  KeyspacesStreamsGetRecords: "KeyspacesStreams.GetRecords",
} as const;
export type XAmzTargetGetRecords =
  | (typeof XAmzTargetGetRecords)[keyof typeof XAmzTargetGetRecords]
  | (string & {});

export const xAmzTargetGetRecordsSchema: EnumSchema<XAmzTargetGetRecords> =
  s.enumOf<XAmzTargetGetRecords>(XAmzTargetGetRecords);
