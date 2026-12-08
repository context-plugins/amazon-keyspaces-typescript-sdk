import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetType = {
  KeyspacesServiceGetType: "KeyspacesService.GetType",
} as const;
export type XAmzTargetGetType = (typeof XAmzTargetGetType)[keyof typeof XAmzTargetGetType] | (string & {});

export const xAmzTargetGetTypeSchema: EnumSchema<XAmzTargetGetType> =
  s.enumOf<XAmzTargetGetType>(XAmzTargetGetType);
