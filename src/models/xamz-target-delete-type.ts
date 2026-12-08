import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteType = {
  KeyspacesServiceDeleteType: "KeyspacesService.DeleteType",
} as const;
export type XAmzTargetDeleteType =
  | (typeof XAmzTargetDeleteType)[keyof typeof XAmzTargetDeleteType]
  | (string & {});

export const xAmzTargetDeleteTypeSchema: EnumSchema<XAmzTargetDeleteType> =
  s.enumOf<XAmzTargetDeleteType>(XAmzTargetDeleteType);
