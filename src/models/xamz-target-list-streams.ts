import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListStreams = {
  KeyspacesStreamsListStreams: "KeyspacesStreams.ListStreams",
} as const;
export type XAmzTargetListStreams =
  | (typeof XAmzTargetListStreams)[keyof typeof XAmzTargetListStreams]
  | (string & {});

export const xAmzTargetListStreamsSchema: EnumSchema<XAmzTargetListStreams> =
  s.enumOf<XAmzTargetListStreams>(XAmzTargetListStreams);
