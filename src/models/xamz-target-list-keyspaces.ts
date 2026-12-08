import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListKeyspaces = {
  KeyspacesServiceListKeyspaces: "KeyspacesService.ListKeyspaces",
} as const;
export type XAmzTargetListKeyspaces =
  | (typeof XAmzTargetListKeyspaces)[keyof typeof XAmzTargetListKeyspaces]
  | (string & {});

export const xAmzTargetListKeyspacesSchema: EnumSchema<XAmzTargetListKeyspaces> =
  s.enumOf<XAmzTargetListKeyspaces>(XAmzTargetListKeyspaces);
