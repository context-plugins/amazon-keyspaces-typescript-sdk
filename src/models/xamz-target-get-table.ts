import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetTable = {
  KeyspacesServiceGetTable: "KeyspacesService.GetTable",
} as const;
export type XAmzTargetGetTable = (typeof XAmzTargetGetTable)[keyof typeof XAmzTargetGetTable] | (string & {});

export const xAmzTargetGetTableSchema: EnumSchema<XAmzTargetGetTable> =
  s.enumOf<XAmzTargetGetTable>(XAmzTargetGetTable);
