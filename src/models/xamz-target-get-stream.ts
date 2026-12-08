import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetStream = {
  KeyspacesStreamsGetStream: "KeyspacesStreams.GetStream",
} as const;
export type XAmzTargetGetStream =
  | (typeof XAmzTargetGetStream)[keyof typeof XAmzTargetGetStream]
  | (string & {});

export const xAmzTargetGetStreamSchema: EnumSchema<XAmzTargetGetStream> =
  s.enumOf<XAmzTargetGetStream>(XAmzTargetGetStream);
