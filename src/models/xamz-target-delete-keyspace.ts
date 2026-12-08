import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteKeyspace = {
  KeyspacesServiceDeleteKeyspace: "KeyspacesService.DeleteKeyspace",
} as const;
export type XAmzTargetDeleteKeyspace =
  | (typeof XAmzTargetDeleteKeyspace)[keyof typeof XAmzTargetDeleteKeyspace]
  | (string & {});

export const xAmzTargetDeleteKeyspaceSchema: EnumSchema<XAmzTargetDeleteKeyspace> =
  s.enumOf<XAmzTargetDeleteKeyspace>(XAmzTargetDeleteKeyspace);
