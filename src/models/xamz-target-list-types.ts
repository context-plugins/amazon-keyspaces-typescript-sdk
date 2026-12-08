import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListTypes = {
  KeyspacesServiceListTypes: "KeyspacesService.ListTypes",
} as const;
export type XAmzTargetListTypes =
  | (typeof XAmzTargetListTypes)[keyof typeof XAmzTargetListTypes]
  | (string & {});

export const xAmzTargetListTypesSchema: EnumSchema<XAmzTargetListTypes> =
  s.enumOf<XAmzTargetListTypes>(XAmzTargetListTypes);
