import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonKeyspacesOperationsApi = {
  KeyspacesServiceGetTableAutoScalingSettings: "KeyspacesService.GetTableAutoScalingSettings",
} as const;
export type XAmzTargetAmazonKeyspacesOperationsApi =
  | (typeof XAmzTargetAmazonKeyspacesOperationsApi)[keyof typeof XAmzTargetAmazonKeyspacesOperationsApi]
  | (string & {});

export const xAmzTargetAmazonKeyspacesOperationsApiSchema: EnumSchema<XAmzTargetAmazonKeyspacesOperationsApi> =
  s.enumOf<XAmzTargetAmazonKeyspacesOperationsApi>(XAmzTargetAmazonKeyspacesOperationsApi);
