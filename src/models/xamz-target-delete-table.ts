import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteTable = {
  KeyspacesServiceDeleteTable: "KeyspacesService.DeleteTable",
} as const;
export type XAmzTargetDeleteTable =
  | (typeof XAmzTargetDeleteTable)[keyof typeof XAmzTargetDeleteTable]
  | (string & {});

export const xAmzTargetDeleteTableSchema: EnumSchema<XAmzTargetDeleteTable> =
  s.enumOf<XAmzTargetDeleteTable>(XAmzTargetDeleteTable);
