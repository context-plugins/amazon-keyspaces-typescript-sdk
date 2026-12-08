import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRestoreTable = {
  KeyspacesServiceRestoreTable: "KeyspacesService.RestoreTable",
} as const;
export type XAmzTargetRestoreTable =
  | (typeof XAmzTargetRestoreTable)[keyof typeof XAmzTargetRestoreTable]
  | (string & {});

export const xAmzTargetRestoreTableSchema: EnumSchema<XAmzTargetRestoreTable> =
  s.enumOf<XAmzTargetRestoreTable>(XAmzTargetRestoreTable);
