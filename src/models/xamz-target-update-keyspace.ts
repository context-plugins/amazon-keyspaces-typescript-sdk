import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateKeyspace = {
  KeyspacesServiceUpdateKeyspace: "KeyspacesService.UpdateKeyspace",
} as const;
export type XAmzTargetUpdateKeyspace =
  | (typeof XAmzTargetUpdateKeyspace)[keyof typeof XAmzTargetUpdateKeyspace]
  | (string & {});

export const xAmzTargetUpdateKeyspaceSchema: EnumSchema<XAmzTargetUpdateKeyspace> =
  s.enumOf<XAmzTargetUpdateKeyspace>(XAmzTargetUpdateKeyspace);
