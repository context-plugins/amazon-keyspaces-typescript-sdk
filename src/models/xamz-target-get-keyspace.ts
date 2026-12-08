import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetKeyspace = {
  KeyspacesServiceGetKeyspace: "KeyspacesService.GetKeyspace",
} as const;
export type XAmzTargetGetKeyspace =
  | (typeof XAmzTargetGetKeyspace)[keyof typeof XAmzTargetGetKeyspace]
  | (string & {});

export const xAmzTargetGetKeyspaceSchema: EnumSchema<XAmzTargetGetKeyspace> =
  s.enumOf<XAmzTargetGetKeyspace>(XAmzTargetGetKeyspace);
