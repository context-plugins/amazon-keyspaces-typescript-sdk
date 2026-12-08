import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonKeyspacesTypeApi = {
  KeyspacesServiceCreateType: "KeyspacesService.CreateType",
} as const;
export type XAmzTargetAmazonKeyspacesTypeApi =
  | (typeof XAmzTargetAmazonKeyspacesTypeApi)[keyof typeof XAmzTargetAmazonKeyspacesTypeApi]
  | (string & {});

export const xAmzTargetAmazonKeyspacesTypeApiSchema: EnumSchema<XAmzTargetAmazonKeyspacesTypeApi> =
  s.enumOf<XAmzTargetAmazonKeyspacesTypeApi>(XAmzTargetAmazonKeyspacesTypeApi);
