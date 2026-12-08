import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonKeyspacesTablesApi = {
  KeyspacesServiceCreateTable: "KeyspacesService.CreateTable",
} as const;
export type XAmzTargetAmazonKeyspacesTablesApi =
  | (typeof XAmzTargetAmazonKeyspacesTablesApi)[keyof typeof XAmzTargetAmazonKeyspacesTablesApi]
  | (string & {});

export const xAmzTargetAmazonKeyspacesTablesApiSchema: EnumSchema<XAmzTargetAmazonKeyspacesTablesApi> =
  s.enumOf<XAmzTargetAmazonKeyspacesTablesApi>(XAmzTargetAmazonKeyspacesTablesApi);
